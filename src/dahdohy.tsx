import React, { useEffect, useState } from 'react';
import type { Lang } from './i18n';

/**
 * DAHDOHY — the Egyptian meme layer.
 *
 * Everything here is drawn as SVG (no photos, no emoji, no network requests):
 * a welcome screen that shows once per student, a sticker gallery grouped by
 * character, and the lines that react to a correct answer. Every animation is
 * skipped when the student asks for reduced motion.
 */

const INTRO_KEY = 'p2-intro:v1';

export function introSeen(): boolean {
    try {
        return localStorage.getItem(INTRO_KEY) === '1';
    } catch (e) {
        return true;
    }
}

export function markIntroSeen() {
    try {
        localStorage.setItem(INTRO_KEY, '1');
    } catch (e) {}
}

function reduced(): boolean {
    try {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (e) {
        return false;
    }
}

export type Face = 'einstein' | 'daheeh' | 'shock' | 'laugh' | 'wink';

function Character({ face }: { face: Face }) {
    const skin = '#f6c9a0';
    const hair = face === 'einstein' ? '#e8e8ee' : '#2b2118';
    return (
        <g>
            {face === 'einstein' && (
                <g stroke={hair} strokeWidth="7" strokeLinecap="round" fill="none">
                    <path d="M62 62 C50 40 66 34 70 48" />
                    <path d="M78 54 C74 30 90 26 94 42" />
                    <path d="M96 54 C100 30 116 34 112 50" />
                    <path d="M110 62 C120 44 134 52 126 64" />
                    <path d="M58 76 C44 66 44 80 56 82" />
                    <path d="M128 76 C142 66 142 80 130 82" />
                </g>
            )}
            {/* head */}
            <ellipse cx="100" cy="96" rx="46" ry="48" fill={skin} />
            {/* ears */}
            <circle cx="54" cy="98" r="8" fill={skin} />
            <circle cx="146" cy="98" r="8" fill={skin} />
            {face === 'daheeh' && (
                <g fill={hair}>
                    <path d="M56 84 C52 52 148 52 144 84 C140 66 124 58 100 58 C76 58 60 66 56 84 Z" />
                    <path d="M58 78 C64 62 78 56 100 56 C122 56 136 62 142 78 C132 66 118 62 100 62 C82 62 68 66 58 78 Z" opacity=".55" />
                </g>
            )}
            {/* brows */}
            <g stroke="#3a2a1c" strokeWidth="4" strokeLinecap="round">
                <path d={face === 'shock' ? 'M74 78 L92 74' : 'M74 80 L92 82'} />
                <path d={face === 'shock' ? 'M108 74 L126 78' : 'M108 82 L126 80'} />
            </g>
            {/* eyes */}
            {face === 'wink' ? (
                <g>
                    <circle cx="83" cy="94" r="6" fill="#241a12" />
                    <path d="M108 95 q9 -6 18 0" stroke="#241a12" strokeWidth="4" fill="none" strokeLinecap="round" />
                </g>
            ) : (
                <g>
                    <circle cx="83" cy="94" r={face === 'shock' ? 9 : 6} fill="#241a12" />
                    <circle cx="117" cy="94" r={face === 'shock' ? 9 : 6} fill="#241a12" />
                </g>
            )}
            {/* glasses for the two characters */}
            {(face === 'einstein' || face === 'daheeh') && (
                <g stroke="#3b3b46" strokeWidth="4" fill="none">
                    <rect x="68" y="84" width="30" height="22" rx="8" />
                    <rect x="102" y="84" width="30" height="22" rx="8" />
                    <path d="M98 94 h4" />
                </g>
            )}
            {/* moustache / beard */}
            {face === 'einstein' && <path d="M88 116 q12 -8 24 0 q-12 8 -24 0" fill="#e8e8ee" />}
            {face === 'daheeh' && (
                <g fill={hair}>
                    <path d="M64 104 C64 140 78 152 100 152 C122 152 136 140 136 104 C136 138 124 146 100 146 C76 146 64 138 64 104 Z" />
                    <path d="M88 136 q12 8 24 0 q-12 10 -24 0" />
                </g>
            )}
            {/* mouth */}
            {face === 'shock' ? (
                <ellipse cx="100" cy="126" rx="10" ry="12" fill="#8d3b3b" />
            ) : (
                <path d="M84 120 q16 16 32 0" stroke="#8d3b3b" strokeWidth="5" fill="none" strokeLinecap="round" />
            )}
        </g>
    );
}

const PALETTE: Record<Face, [string, string]> = {
    einstein: ['#1f2a44', '#3b4f7a'],
    daheeh: ['#2a1f3d', '#4a3468'],
    shock: ['#3a1f2a', '#6b3049'],
    laugh: ['#12333a', '#1f5a63'],
    wink: ['#2b2a1c', '#5a5330'],
};

export function MemeSticker({ text, face, w = 132 }: { text: string; face: Face; w?: number }) {
    const [c1, c2] = PALETTE[face];
    const id = `st-${face}-${text.length}-${text.charCodeAt(0)}`;
    const lines = text.length > 16 ? [text.slice(0, 16), text.slice(16)] : [text];
    return (
        <svg width={w} height={w * 1.16} viewBox="0 0 200 232" role="img" aria-label={text} style={{ flex: '0 0 auto' }}>
            <defs>
                <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor={c2} />
                    <stop offset="1" stopColor={c1} />
                </linearGradient>
            </defs>
            <rect x="3" y="3" width="194" height="226" rx="26" fill={`url(#${id})`} stroke="rgba(255,255,255,.28)" strokeWidth="3" />
            <g transform="translate(0,6) scale(1)">
                <Character face={face} />
            </g>
            {lines.map((ln, i) => (
                <text
                    key={i}
                    x="100"
                    y={196 + i * 22}
                    textAnchor="middle"
                    fill="#fff"
                    fontSize="19"
                    fontWeight="800"
                    fontFamily="'Cairo','Tajawal',system-ui,sans-serif"
                >
                    {ln}
                </text>
            ))}
        </svg>
    );
}

export type StickerRow = { text: string; face: Face };

export const STICKER_GROUPS: { id: string; ar: string; en: string; rows: StickerRow[] }[] = [
    {
        id: 'einstein',
        ar: 'أينشتاين',
        en: 'Einstein',
        rows: [
            { text: 'يا ذكي!', face: 'einstein' },
            { text: 'عبقري يا عالم!', face: 'einstein' },
            { text: 'أهو كده الكلام!', face: 'einstein' },
            { text: 'المخ اشتغل!', face: 'einstein' },
            { text: 'إجابة عالمية!', face: 'einstein' },
        ],
    },
    {
        id: 'daheeh',
        ar: 'الضحيه',
        en: 'El Daheeh',
        rows: [
            { text: 'يا دحيح!', face: 'daheeh' },
            { text: 'ركز معايا بقى!', face: 'daheeh' },
            { text: 'المعلومة وصلت؟', face: 'daheeh' },
            { text: 'إيه الجمال ده؟!', face: 'daheeh' },
        ],
    },
    {
        id: 'reactions',
        ar: 'تعليقات',
        en: 'Reactions',
        rows: [
            { text: 'مش هتذاكر؟', face: 'wink' },
            { text: 'يا نهار أبيض!', face: 'shock' },
            { text: 'أنا اتصدمت!', face: 'shock' },
            { text: 'فهمت يا نجم؟', face: 'laugh' },
            { text: 'ركز يا بطل!', face: 'daheeh' },
            { text: 'دي سهلة أوي!', face: 'wink' },
        ],
    },
];

export function StickerGallery({ lang }: { lang: Lang }) {
    return (
        <div className="p2-stickgal">
            {STICKER_GROUPS.map((g) => (
                <section key={g.id} className="p2-stickgal-sec">
                    <h3 className="p2-stickgal-h">{lang === 'ar' ? g.ar : g.en}</h3>
                    <div className="p2-stickgal-row">
                        {g.rows.map((r) => (
                            <div key={r.text} className="p2-stickgal-cell">
                                <MemeSticker text={r.text} face={r.face} w={104} />
                            </div>
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
}

export function Intro({ lang, onDone }: { lang: Lang; onDone: () => void }) {
    const [phase, setPhase] = useState(0);
    const calm = reduced();
    useEffect(() => {
        const t1 = window.setTimeout(() => setPhase(1), calm ? 900 : 1700);
        return () => window.clearTimeout(t1);
    }, [calm]);
    const finish = () => {
        markIntroSeen();
        onDone();
    };
    return (
        <div className={`p2-intro${calm ? ' calm' : ''}`} role="dialog" aria-modal="true">
            <div className="p2-intro-bg" aria-hidden="true">
                <span /><span /><span /><span /><span />
            </div>
            <div className="p2-intro-card">
                <div className="p2-intro-art">
                    <MemeSticker text={phase === 0 ? 'مش هتذاكر؟' : 'يلا بينا نبدأ!'} face={phase === 0 ? 'wink' : 'einstein'} w={168} />
                </div>
                <p className="p2-intro-sub">
                    {lang === 'ar' ? 'دحيح صغير… يلا نخلّص حاجة النهاردة.' : 'A little study, a lot of progress.'}
                </p>
                <div className="p2-intro-actions">
                    <button type="button" className="p2-intro-start" onClick={finish}>
                        {lang === 'ar' ? 'يلا بينا نبدأ' : 'Start learning'}
                    </button>
                    <button type="button" className="p2-intro-skip" onClick={finish}>
                        {lang === 'ar' ? 'تخطي' : 'Skip'}
                    </button>
                </div>
            </div>
        </div>
    );
}

/** Lines used when a sticker reacts to what the student just did. */
export function dahdohyLine(kind: 'correct' | 'wrong' | 'done'): string {
    const pool =
        kind === 'correct'
            ? ['يا ذكي!', 'المخ اشتغل!', 'إجابة عالمية!', 'دي سهلة أوي!', 'أهو كده الكلام!']
            : kind === 'wrong'
              ? ['ركز يا بطل!', 'ركز معايا بقى!', 'يا نهار أبيض!']
              : ['فهمت يا نجم؟', 'المعلومة وصلت؟', 'إيه الجمال ده؟!'];
    return pool[Math.floor(Math.random() * pool.length)];
}
