import React from 'react';

export const LETTERS = ['A', 'B', 'C', 'D'];
export const AR_LETTERS = ['أ', 'ب', 'ج', 'د'];

/** Option letters follow the paper: A/B/C/D for English text, أ/ب/ج/د for Arabic. */
export function itemLetters(text: string) {
    return /[\u0600-\u06FF]/.test(text) ? AR_LETTERS : LETTERS;
}

export function Ico({ back = false, play = false }: { back?: boolean; play?: boolean }) {
    if (play) {
        return (
            <svg className="p2-ico p2-ico-play" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8.5 5.5 19 12 8.5 18.5z" />
            </svg>
        );
    }
    return (
        <svg className="p2-ico" viewBox="0 0 24 24" aria-hidden="true">
            {back ? <path d="M19.5 12H5M10.5 6l-6 6 6 6" /> : <path d="M4.5 12h14.5M13.5 6l6 6-6 6" />}
        </svg>
    );
}

export function Bar({ done, total }: { done: number; total: number }) {
    const pct = total ? Math.round((done / total) * 100) : 0;
    return (
        <span className="p2-bar" aria-hidden="true">
            <span className="p2-bar-fill" style={{ width: `${pct}%` }} />
        </span>
    );
}

/** mm:ss for countdowns. */
export function clockText(sec: number) {
    const s = Math.max(0, sec);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
