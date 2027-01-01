import { Sorter } from '../shared/sorter';

const places = ['useState', 'Route params', 'Context', 'Context + useReducer', 'Data-fetching library'] as const;

export function WhereState() {
  return (
    <Sorter
      question="Where should it live?"
      options={places}
      items={[
        { item: 'The text in a search box on one screen', answer: 'useState', why: 'Only that screen uses it.' },
        { item: 'Which dish to open on the next screen', answer: 'Route params', why: 'Pass the id. The next screen looks up the rest.' },
        { item: 'The signed-in user', answer: 'Context', why: 'Many screens read it and it rarely changes.' },
        { item: 'A cart with add, remove and clear', answer: 'Context + useReducer', why: 'It is shared and has several rules, so keep the rules in a reducer.' },
        { item: 'Is this pop-up open?', answer: 'useState', why: 'No other screen needs to know.' },
        { item: 'Posts from a server, kept fresh in a large app', answer: 'Data-fetching library', why: 'TanStack Query adds caching and refetching. In a small app, Context or a hook is enough.' },
      ]}
    />
  );
}
