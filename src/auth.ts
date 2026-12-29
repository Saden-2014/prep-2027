/**
 * Student accounts.
 *
 * Sign-up is username + password only: the username is mapped to a synthetic
 * address the student never sees, because the auth provider needs one. Answers and
 * grades are stored per user in the `progress` table, guarded by row level security
 * so a student can only read and write their own rows.
 */
import { createClient, type Session } from '@supabase/supabase-js';
import { mergeAnswers } from './store';
import { loadGrades, setAllGrades } from './grade';

const URL = 'https://xhppxbdmuojsthncxlbs.supabase.co';
const KEY = 'sb_publishable_fBYPTbN4rC9BKjvFYLHD7g_kkxoMT5d';
const DOMAIN = 'students.prep2027.app';

export const sb = createClient(URL, KEY, {
    auth: { persistSession: true, autoRefreshToken: true },
});

export type Student = { id: string; username: string };

const USER_KEY = 'p2-user:v1';

export function rememberUsername(name: string | null) {
    try {
        if (name) localStorage.setItem(USER_KEY, name);
        else localStorage.removeItem(USER_KEY);
    } catch (e) {
        /* storage may be blocked */
    }
    /* the shell listens for this so the hero character and accents follow
       whoever is signed in, without a reload */
    try {
        window.dispatchEvent(new CustomEvent('p2-user', { detail: name }));
    } catch (e) {
        /* older browsers */
    }
}

export function rememberedUsername(): string | null {
    try {
        return localStorage.getItem(USER_KEY);
    } catch (e) {
        return null;
    }
}

function mail(username: string): string {
    return `${username.trim().toLowerCase()}@${DOMAIN}`;
}

export function validUsername(u: string): string | null {
    const name = u.trim();
    if (name.length < 3) return 'short';
    if (!/^[a-zA-Z0-9._-]+$/.test(name)) return 'chars';
    return null;
}

export function makeRecoveryCode(): string {
    const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const buf = new Uint32Array(8);
    crypto.getRandomValues(buf);
    return Array.from(buf).map((n) => abc[n % abc.length]).join('');
}

export async function saveRecoveryCode(code: string) {
    const { error } = await sb.rpc('set_recovery', { code });
    if (error) throw new Error(error.message);
}

/** Returns the server's verdict: ok | no_account | bad_code | locked | weak | no_code */
export async function resetPassword(username: string, code: string, next: string): Promise<string> {
    const { data, error } = await sb.rpc('reset_password', {
        p_username: username.trim().toLowerCase(),
        p_code: code.trim(),
        p_new: next,
    });
    if (error) throw new Error(error.message);
    return String(data);
}

export async function usernameExists(u: string): Promise<boolean> {
    const { data, error } = await sb.rpc('username_exists', { p: u.trim().toLowerCase() });
    if (error) return false;
    return !!data;
}

export async function signUp(username: string, password: string): Promise<Student> {
    const name = username.trim().toLowerCase();
    const { data, error } = await sb.auth.signUp({ email: mail(name), password });
    if (error) throw new Error(error.message);
    if (!data.user) throw new Error('signup failed');
    await sb.from('profiles').upsert({ user_id: data.user.id, username: name });
    return { id: data.user.id, username: name };
}

export async function signIn(username: string, password: string): Promise<Student> {
    const name = username.trim().toLowerCase();
    const { data, error } = await sb.auth.signInWithPassword({ email: mail(name), password });
    if (error) throw new Error(error.message);
    return { id: data.user!.id, username: name };
}

export async function signOut() {
    await sb.auth.signOut();
}

export async function currentStudent(): Promise<Student | null> {
    const { data } = await sb.auth.getSession();
    const s: Session | null = data.session;
    if (!s?.user) return null;
    return { id: s.user.id, username: (s.user.email || '').split('@')[0] };
}

/** Copy this student's saved answers and grades into the local stores. */
export async function pullProgress(student: Student) {
    const { data, error } = await sb.from('progress').select('item_key,answer,score').eq('user_id', student.id);
    if (error) throw new Error(error.message);
    const answers: Record<string, string> = {};
    const grades: Record<string, number> = {};
    (data || []).forEach((row: { item_key: string; answer: string | null; score: number | null }) => {
        if (row.item_key.startsWith('g:')) {
            if (typeof row.score === 'number') grades[row.item_key.slice(2)] = row.score;
        } else if (typeof row.answer === 'string') {
            answers[row.item_key] = row.answer;
        }
    });
    mergeAnswers(answers);
    setAllGrades(grades);
    return { answers, grades };
}

let student: Student | null = null;
const pending = new Map<string, { answer?: string; score?: number }>();
let timer: number | null = null;

export function setStudent(s: Student | null) {
    student = s;
}

export function activeStudent(): Student | null {
    return student;
}

export function queueWrite(itemKey: string, patch: { answer?: string; score?: number }) {
    if (!student) return;
    const key = patch.score !== undefined ? `g:${itemKey}` : itemKey;
    pending.set(key, { ...(pending.get(key) || {}), ...patch });
    if (timer) window.clearTimeout(timer);
    timer = window.setTimeout(flush, 700);
}

export async function flush() {
    if (!student || pending.size === 0) return;
    const rows = [...pending.entries()].map(([item_key, v]) => ({
        user_id: student!.id,
        item_key,
        answer: v.answer ?? null,
        score: v.score ?? null,
        updated_at: new Date().toISOString(),
    }));
    pending.clear();
    await sb.from('progress').upsert(rows, { onConflict: 'user_id,item_key' });
}

export type AdminUser = { user_id: string; username: string; created_at: string; answered: number; points: number };
export type AdminRow = { item_key: string; answer: string | null; score: number | null; updated_at: string };

export async function amAdmin(): Promise<boolean> {
    const { data, error } = await sb.rpc('is_admin');
    if (error) return false;
    return !!data;
}

export async function adminListUsers(): Promise<AdminUser[]> {
    const { data, error } = await sb.rpc('admin_list_users');
    if (error) throw new Error(error.message);
    return (data || []) as AdminUser[];
}

export async function adminUserProgress(userId: string): Promise<AdminRow[]> {
    const { data, error } = await sb.rpc('admin_user_progress', { p_user: userId });
    if (error) throw new Error(error.message);
    return (data || []) as AdminRow[];
}

export async function adminDeleteUser(userId: string): Promise<boolean> {
    const { data, error } = await sb.rpc('admin_delete_user', { p_user: userId });
    if (error) throw new Error(error.message);
    return !!data;
}

export function localGradeCount() {
    return Object.keys(loadGrades()).length;
}
