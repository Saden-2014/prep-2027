/** Tiny synthesised button pops — no audio files, no network. */

const KEY = 'p2-sound:v1';

let ctx: AudioContext | null = null;
let enabled = true;

export function readSound(): boolean {
    try {
        return window.localStorage.getItem(KEY) !== 'off';
    } catch (e) {
        return true;
    }
}

export function saveSound(on: boolean) {
    try {
        window.localStorage.setItem(KEY, on ? 'on' : 'off');
    } catch (e) {
        /* not persisted in this viewer */
    }
}

export function setSoundEnabled(on: boolean) {
    enabled = on;
}

export function pop(kind: 'tap' | 'select' | 'open' = 'tap') {
    if (!enabled) return;
    try {
        const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!Ctor) return;
        ctx = ctx || new Ctor();
        if (ctx.state === 'suspended') void ctx.resume();
        const t = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const base = kind === 'select' ? 690 : kind === 'open' ? 560 : 500;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(base, t);
        osc.frequency.exponentialRampToValueAtTime(base * 1.28, t + 0.05);
        const peak = kind === 'select' ? 0.055 : 0.04;
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(peak, t + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.11);
    } catch (e) {
        /* audio is a nicety, never a failure */
    }
}
