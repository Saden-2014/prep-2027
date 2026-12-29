/**
 * Light / Dark / Follow system.
 *
 * Light is the default for a new student (One UI base: calm surfaces, white
 * cards). The choice is remembered on the device; "system" follows the phone
 * and keeps following it when the phone changes.
 */

export type ColorMode = 'light' | 'dark' | 'system';

const KEY = 'p2-mode:v1';

export function readMode(): ColorMode {
    try {
        const raw = localStorage.getItem(KEY);
        if (raw === 'light' || raw === 'dark' || raw === 'system') return raw;
    } catch (e) {
        /* storage may be blocked */
    }
    return 'light';
}

export function saveMode(mode: ColorMode) {
    try {
        localStorage.setItem(KEY, mode);
    } catch (e) {}
}

export function systemPrefersDark(): boolean {
    try {
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch (e) {
        return false;
    }
}

export function resolveMode(mode: ColorMode): 'light' | 'dark' {
    if (mode === 'system') return systemPrefersDark() ? 'dark' : 'light';
    return mode;
}
