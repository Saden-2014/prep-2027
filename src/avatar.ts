/**
 * Student character + accent.
 *
 * There is no upload flow: every student already has an account name, so the
 * hero character is derived from it and stays the same on every device. A
 * student who wants a different character picks one of the bundled ones in the
 * menu; that pick is remembered on this device.
 *
 * Each character brings its own accent pair, so the app's colour follows the
 * student. Anyone without an account (or without a pick) gets the base palette:
 * navy + electric blue + violet, with gold kept for achievements only.
 */

export type AvatarId = 'av-1' | 'av-2' | 'av-3' | 'av-4';

export type AvatarDef = {
    id: AvatarId;
    ar: string;
    en: string;
    /** the two accent colours this character brings to the app */
    a: string;
    b: string;
    /** the light/glow colour behind the character */
    glow: string;
};

export const AVATARS: AvatarDef[] = [
    { id: 'av-1', ar: 'المستكشف', en: 'Explorer', a: '#4f8dff', b: '#22d3ee', glow: 'rgba(79, 141, 255, 0.42)' },
    { id: 'av-2', ar: 'المتفوقة', en: 'Scholar', a: '#8b5cf6', b: '#c084fc', glow: 'rgba(139, 92, 246, 0.42)' },
    { id: 'av-3', ar: 'الباحث', en: 'Thinker', a: '#22d3ee', b: '#4f8dff', glow: 'rgba(34, 211, 238, 0.42)' },
    { id: 'av-4', ar: 'الكاتبة', en: 'Writer', a: '#a855f7', b: '#f0abfc', glow: 'rgba(168, 85, 247, 0.42)' },
];

const BASE = (import.meta as any).env?.BASE_URL || '/';
const KEY = 'p2-avatar:v1';

/** The character ages with the school stage: the same student is drawn as a
 *  child in KG and primary, a teenager in preparatory and a young adult in
 *  secondary. Everything else about the character stays the same. */
export type StageKey = 'kg' | 'primary' | 'prep' | 'sec';

export function avatarArt(id: AvatarId, stage?: StageKey | string | null): string {
    const suffix = stage === 'prep' ? '-prep' : stage === 'sec' ? '-sec' : '';
    return `${BASE}avatars/${id}${suffix}.webp`;
}

export function avatarDef(id: AvatarId): AvatarDef {
    return AVATARS.find((a) => a.id === id) || AVATARS[0];
}

export function isAvatarId(v: unknown): v is AvatarId {
    return typeof v === 'string' && AVATARS.some((a) => a.id === v);
}

export function readAvatar(): AvatarId | null {
    try {
        const raw = localStorage.getItem(KEY);
        if (isAvatarId(raw)) return raw;
    } catch (e) {
        /* storage may be blocked */
    }
    return null;
}

export function saveAvatar(id: AvatarId | null) {
    try {
        if (id) localStorage.setItem(KEY, id);
        else localStorage.removeItem(KEY);
    } catch (e) {
        /* ignore */
    }
}

/** The character a student gets before they pick one.
 *
 *  Deliberately the same for everyone: guessing a character from a name can
 *  hand a boy a girl's illustration. One tap in the menu sets the real one. */
export function avatarFor(name: string | null): AvatarId | null {
    if (!name || !name.trim()) return null;
    return AVATARS[0].id;
}
