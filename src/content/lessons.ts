import { context } from './context';
import { device } from './device';
import { responsive } from './responsive';
import { security } from './security';
import { supabase } from './supabase';
import type { Lesson } from './types';

export const lessons: Lesson[] = [context, supabase, security, device, responsive];
