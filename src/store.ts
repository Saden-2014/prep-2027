export type Answers = Record<string, string>;

import { bumpAnswer as countAnswer } from './activity';
export type Backend = 'localStorage' | 'sessionStorage' | 'indexedDB' | 'device' | 'memory';

const KEY = 'p2-answers:v2';

const state: { data: Answers; backend: Backend; ready: boolean } = {
    data: {},
    backend: 'memory',
    ready: false,
};

const listeners = new Set<() => void>();

function emit() {
    listeners.forEach((fn) => fn());
}

export function subscribe(fn: () => void) {
    listeners.add(fn);
    return () => {
        listeners.delete(fn);
    };
}

export function snapshot() {
    return state;
}

function parse(raw: string | null | undefined): Answers {
    if (!raw) return {};
    try {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed as Answers;
    } catch (e) {
        /* ignore a corrupted value */
    }
    return {};
}

function openStorage(kind: 'localStorage' | 'sessionStorage'): Storage | null {
    try {
        const s = (window as any)[kind] as Storage;
        const probe = '__sci_probe__';
        s.setItem(probe, '1');
        s.removeItem(probe);
        return s;
    } catch (e) {
        return null;
    }
}

let local: Storage | null = null;
let session: Storage | null = null;
let idb: IDBDatabase | null = null;

export function init() {
    if (state.ready) return;
    state.ready = true;

    local = openStorage('localStorage');
    if (local) {
        state.backend = 'localStorage';
        state.data = parse(local.getItem(KEY));
        emit();
        return;
    }

    session = openStorage('sessionStorage');
    if (session) {
        state.backend = 'sessionStorage';
        state.data = parse(session.getItem(KEY));
        emit();
        return;
    }

    try {
        const request = window.indexedDB.open('sci-answers', 1);
        request.onupgradeneeded = () => {
            request.result.createObjectStore('kv');
        };
        request.onsuccess = () => {
            idb = request.result;
            state.backend = 'indexedDB';
            try {
                const tx = idb.transaction('kv', 'readonly');
                const get = tx.objectStore('kv').get(KEY);
                get.onsuccess = () => {
                    state.data = parse(get.result as string);
                    emit();
                };
            } catch (e) {
                /* keep what we have */
            }
        };
        request.onerror = () => {
            state.backend = 'memory';
            emit();
        };
    } catch (e) {
        state.backend = 'memory';
        emit();
    }
}

function persist() {
    const payload = JSON.stringify(state.data);
    if (local) {
        try {
            local.setItem(KEY, payload);
            return;
        } catch (e) {
            /* fall through to the next store */
        }
    }
    if (session) {
        try {
            session.setItem(KEY, payload);
            return;
        } catch (e) {
            /* fall through */
        }
    }
    if (idb) {
        try {
            const tx = idb.transaction('kv', 'readwrite');
            tx.objectStore('kv').put(payload, KEY);
            return;
        } catch (e) {
            /* fall through */
        }
    }
    state.backend = 'memory';
}

export function getAnswer(key: string): string {
    return state.data[key] || '';
}

export function setAnswer(key: string, value: string) {
    const before = state.data[key];
    if (value) state.data[key] = value;
    else delete state.data[key];
    persist();
    emit();
    // only real lesson answers count towards the daily goal
    if (value && value !== before && !/^(x|p|q):/.test(key)) countAnswer();
}

export function clearAnswer(key: string) {
    delete state.data[key];
    persist();
    emit();
}

export function mergeAnswers(remote: Record<string, string>) {
    let changed = false;
    Object.keys(remote).forEach((k) => {
        if (!state.data[k] && remote[k]) {
            state.data[k] = remote[k];
            changed = true;
        }
    });
    if (changed) {
        persist();
        emit();
    }
}

export function clearAll() {
    state.data = {};
    persist();
    emit();
}

export function setBackend(b: Backend) {
    if (state.backend === b) return;
    state.backend = b;
    emit();
}

/** Merge answers kept by the File viewer on this device. */
export function hydrate(data: Answers) {
    const incoming = Object.keys(data || {});
    if (!incoming.length) return;
    let changed = false;
    for (const k of incoming) {
        if (state.data[k] !== data[k]) {
            state.data[k] = data[k];
            changed = true;
        }
    }
    if (changed) {
        persist();
        emit();
    }
}

/** Called with the whole answer set after every change. */
export function onChange(fn: (data: Answers) => void) {
    return subscribe(() => fn({ ...state.data }));
}

export function answeredCount(): number {
    return Object.keys(state.data).length;
}

export function backendLabel(b: Backend): string {
    if (b === 'localStorage') return 'saved in this browser';
    if (b === 'sessionStorage') return 'saved for this session';
    if (b === 'indexedDB') return 'saved in this browser';
    if (b === 'device') return 'saved on this device';
    return 'kept only while this page stays open';
}
