/**
 * A pretend Supabase that runs inside the app, so the lessons work without an
 * account. The app still uses the real supabase-js client: only the network is
 * replaced. You do not need to read this file to follow the lessons.
 *
 * Never build a real backend like this. It runs on the phone, so it protects nothing.
 */
import 'react-native-url-polyfill/auto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export const PRACTICE_URL = 'https://practice.local';
export const PRACTICE_PASSWORD = 'practice1';
export const ANA = 'ana@school.edu';
export const BEN = 'ben@school.edu';

type Account = { id: string; email: string; password: string };
type Row = { id: number; user_id: string; title: string; created_at: string };
export type PracticeData = { accounts: Account[]; notes: Row[] };

/** What the SQL in supabase/notes.sql sets up, one switch per part. */
export type Rules = { grant: boolean; rls: boolean; policy: boolean; confirmEmail: boolean };

type Options = {
  rules?: Partial<Rules>;
  /** Keeps the data after a restart. Left out, the data lives in memory. */
  saved?: { load: () => Promise<PracticeData | null>; save: (data: PracticeData) => Promise<void> };
};

const seed = (): PracticeData => ({
  accounts: [
    { id: '00000000-0000-4000-8000-00000000000a', email: ANA, password: PRACTICE_PASSWORD },
    { id: '00000000-0000-4000-8000-00000000000b', email: BEN, password: PRACTICE_PASSWORD },
  ],
  notes: [
    { id: 1, user_id: '00000000-0000-4000-8000-00000000000a', title: "Ana's lab report", created_at: '2026-11-02T01:00:00Z' },
    { id: 2, user_id: '00000000-0000-4000-8000-00000000000a', title: "Ana's grocery list", created_at: '2026-11-03T01:00:00Z' },
    { id: 3, user_id: '00000000-0000-4000-8000-00000000000b', title: "Ben's practice schedule", created_at: '2026-11-04T01:00:00Z' },
  ],
});

const reply = (status: number, body?: unknown) =>
  new Response(body === undefined ? null : JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
const authError = (status: number, error_code: string, msg: string) => reply(status, { code: status, error_code, msg });
const dbError = (status: number, code: string, message: string) =>
  reply(status, { code, message, details: null, hint: null });

const encode = (value: object) =>
  btoa(JSON.stringify(value)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');

/** Reads the middle part of a token. Anyone can do this: it is encoded, not encrypted. */
export function readToken(token: string): { sub?: string; email?: string; role?: string; exp?: number } | null {
  try {
    const part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(part.padEnd(Math.ceil(part.length / 4) * 4, '=')));
  } catch {
    return null;
  }
}

const newId = () =>
  '00000000-0000-4000-8000-' + Math.floor(Math.random() * 16 ** 12).toString(16).padStart(12, '0');

export function createPracticeServer({ rules: given, saved }: Options = {}) {
  const rules: Rules = { grant: true, rls: true, policy: true, confirmEmail: false, ...given };
  let data: PracticeData | null = null;

  const publicUser = ({ id, email }: Account) => ({
    id,
    aud: 'authenticated',
    role: 'authenticated',
    email,
    app_metadata: {},
    user_metadata: {},
    created_at: '2026-11-01T00:00:00Z',
  });

  const session = (account: Account) => {
    const exp = Math.floor(Date.now() / 1000) + 3600;
    const claims = { sub: account.id, email: account.email, role: 'authenticated', exp };
    return {
      access_token: `${encode({ alg: 'HS256', typ: 'JWT' })}.${encode(claims)}.practice-signature`,
      token_type: 'bearer',
      expires_in: 3600,
      expires_at: exp,
      refresh_token: `practice-refresh-${account.id}`,
      user: publicUser(account),
    };
  };

  function auth(path: string, url: URL, body: Record<string, string>, db: PracticeData) {
    const account = db.accounts.find((a) => a.email === body.email?.toLowerCase());
    if (path === 'signup') {
      if (!/^\S+@\S+\.\S+$/.test(body.email ?? '')) return authError(400, 'validation_failed', 'Unable to validate email address: invalid format');
      if (account) return authError(422, 'user_already_exists', 'User already registered');
      if ((body.password ?? '').length < 6) return authError(422, 'weak_password', 'Password should be at least 6 characters.');
      const added = { id: newId(), email: body.email.toLowerCase(), password: body.password };
      db.accounts.push(added);
      return reply(200, rules.confirmEmail ? publicUser(added) : session(added));
    }
    if (path === 'token' && url.searchParams.get('grant_type') === 'password') {
      if (!account || account.password !== body.password) return authError(400, 'invalid_credentials', 'Invalid login credentials');
      if (rules.confirmEmail && !account.email.endsWith('@school.edu')) return authError(400, 'email_not_confirmed', 'Email not confirmed');
      return reply(200, session(account));
    }
    if (path === 'token') {
      const owner = db.accounts.find((a) => body.refresh_token === `practice-refresh-${a.id}`);
      return owner ? reply(200, session(owner)) : authError(400, 'refresh_token_not_found', 'Invalid Refresh Token: Refresh Token Not Found');
    }
    return path === 'logout' ? reply(204) : authError(404, 'not_found', 'Not in the practice server');
  }

  function notes(method: string, url: URL, headers: Headers, body: { title?: string } | null, db: PracticeData) {
    const uid = readToken((headers.get('authorization') ?? '').replace('Bearer ', ''))?.sub;
    if (!rules.grant || !uid) return dbError(uid ? 403 : 401, '42501', 'permission denied for table notes');

    // Row level security: without a policy, nothing passes.
    const allowed = (row: Row) => !rules.rls || (rules.policy && row.user_id === uid);
    const wanted = url.searchParams.get('id')?.replace('eq.', '');
    const matches = db.notes.filter((row) => allowed(row) && (!wanted || String(row.id) === wanted));

    const badTitle = body?.title !== undefined && (body.title.length < 1 || body.title.length > 100);
    if (badTitle) return dbError(400, '23514', 'new row for relation "notes" violates check constraint "notes_title_check"');

    let rows = matches;
    if (method === 'POST') {
      const row: Row = {
        id: Math.max(0, ...db.notes.map((n) => n.id)) + 1,
        user_id: uid,
        title: body?.title ?? '',
        created_at: new Date().toISOString(),
      };
      if (!allowed(row)) return dbError(403, '42501', 'new row violates row-level security policy for table "notes"');
      db.notes.push(row);
      rows = [row];
    } else if (method === 'PATCH') {
      rows.forEach((row) => Object.assign(row, { title: body?.title ?? row.title }));
    } else if (method === 'DELETE') {
      db.notes = db.notes.filter((row) => !rows.includes(row));
    }

    const wantsRows = method === 'GET' || headers.get('prefer')?.includes('return=representation');
    if (!wantsRows) return reply(method === 'POST' ? 201 : 204);
    // The newest first: the only order the lessons use.
    const sorted = [...rows].sort((a, b) => b.created_at.localeCompare(a.created_at) || b.id - a.id);
    const columns = url.searchParams.get('select')?.split(',') ?? ['*'];
    const shown = sorted.map((row) =>
      columns[0] === '*' ? row : Object.fromEntries(Object.entries(row).filter(([name]) => columns.includes(name))),
    );
    if (headers.get('accept')?.includes('pgrst.object')) {
      return shown.length === 1 ? reply(200, shown[0]) : dbError(406, 'PGRST116', 'Cannot coerce the result to a single JSON object');
    }
    return reply(method === 'POST' ? 201 : 200, shown);
  }

  const practiceFetch = async (input: unknown, init: RequestInit = {}) => {
    const db = (data ??= (await saved?.load()) ?? seed());
    const url = new URL(String(input));
    const method = init.method ?? 'GET';
    const body = typeof init.body === 'string' ? JSON.parse(init.body) : null;
    await new Promise((done) => setTimeout(done, 150)); // a real server takes time too

    let response = reply(404, { message: 'Not in the practice server' });
    if (url.pathname.startsWith('/auth/v1/')) response = auth(url.pathname.slice(9), url, body ?? {}, db);
    if (url.pathname === '/rest/v1/notes') response = notes(method, url, new Headers(init.headers), body, db);
    if (method !== 'GET') await saved?.save(db);
    return response;
  };

  return { fetch: practiceFetch as typeof fetch, rules };
}

let count = 0;

/** A client with its own practice server and its own data. Used by the demos and the tests. */
export function createPracticeClient(rules?: Partial<Rules>): { client: SupabaseClient; rules: Rules } {
  const server = createPracticeServer({ rules });
  const client = createClient(PRACTICE_URL, 'practice-key', {
    global: { fetch: server.fetch },
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
      storageKey: `practice-${(count += 1)}`,
    },
  });
  return { client, rules: server.rules };
}
