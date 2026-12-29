import React, { useEffect, useMemo, useState } from 'react';
import type { Lang } from './i18n';

/**
 * DAHDOHY — Egyptian meme stickers.
 *
 * The artwork is 13 AI-generated caricature illustrations kept in
 * `public/stickers/*.webp` (see CREDITS.md there). The Arabic caption is real
 * HTML text under the image, never baked into the picture, so it always reads
 * correctly. Stickers are shown as cards: image, thin white edge, soft shadow,
 * caption strip.
 */

const BASE = (import.meta as any).env?.BASE_URL || '/';
const art = (file: string) => `${BASE}stickers/${file}`;

const INTRO_KEY = 'p2-intro:v1';
const GUIDE_KEY = 'p2-guide:v1';

export type GuideMode = 'guided' | 'solo';

export function readGuideMode(): GuideMode {
    try {
        return localStorage.getItem(GUIDE_KEY) === 'guided' ? 'guided' : 'solo';
    } catch (e) {
        return 'solo';
    }
}

export function markGuideMode(mode: GuideMode) {
    try {
        localStorage.setItem(GUIDE_KEY, mode);
    } catch (e) {}
}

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

export type Sticker = { text: string; file: string };

/** The 12 gallery stickers: 5 Einstein, 4 El Daheeh, 3 reactions. */
export const STICKER_GROUPS: { id: string; ar: string; en: string; rows: Sticker[] }[] = [
    {
        id: 'einstein',
        ar: 'أينشتاين',
        en: 'Einstein',
        rows: [
            { text: 'يا ذكي!', file: 'einstein-1.webp' },
            { text: 'عبقري يا عالم!', file: 'einstein-2.webp' },
            { text: 'أهو كده الكلام!', file: 'einstein-3.webp' },
            { text: 'المخ اشتغل!', file: 'einstein-4.webp' },
            { text: 'إجابة عالمية!', file: 'einstein-5.webp' },
        ],
    },
    {
        id: 'daheeh',
        ar: 'الضحيه',
        en: 'El Daheeh',
        rows: [
            { text: 'يا دحيح!', file: 'daheeh-1.webp' },
            { text: 'المعلومة وصلت؟', file: 'daheeh-2.webp' },
            { text: 'ركز معايا بقى!', file: 'daheeh-3.webp' },
            { text: 'إيه الجمال ده؟!', file: 'daheeh-4.webp' },
        ],
    },
    {
        id: 'reactions',
        ar: 'تعليقات',
        en: 'Reactions',
        rows: [
            { text: 'مش هتذاكر؟', file: 'kid-1.webp' },
            { text: 'أنا اتصدمت!', file: 'kid-2.webp' },
            { text: 'دي سهلة أوي!', file: 'kid-3.webp' },
        ],
    },
];

/** The full pool the app reacts with (gallery + the extra "got it" pose). */
const REACTIONS = {
    correct: [
        { text: 'يا ذكي!', file: 'einstein-1.webp' },
        { text: 'المخ اشتغل!', file: 'einstein-4.webp' },
        { text: 'إجابة عالمية!', file: 'einstein-5.webp' },
        { text: 'دي سهلة أوي!', file: 'kid-3.webp' },
    ],
    wrong: [
        { text: 'ركز معايا بقى!', file: 'daheeh-3.webp' },
        { text: 'أنا اتصدمت!', file: 'kid-2.webp' },
        { text: 'المعلومة وصلت؟', file: 'daheeh-2.webp' },
    ],
    done: [
        { text: 'فهمت يا نجم؟', file: 'kid-4.webp' },
        { text: 'عبقري يا عالم!', file: 'einstein-2.webp' },
        { text: 'أهو كده الكلام!', file: 'einstein-3.webp' },
    ],
    challenge: [
        { text: 'إيه الجمال ده؟!', file: 'daheeh-4.webp' },
        { text: 'إجابة عالمية!', file: 'einstein-5.webp' },
    ],
} as const;

export function StickerCard({ row, w = 104, big = false }: { row: Sticker; w?: number; big?: boolean }) {
    return (
        <figure className={`p2-stk${big ? ' big' : ''}`} style={{ width: w }}>
            <span className="p2-stk-art">
                <img src={art(row.file)} alt="" width={320} height={320} loading="lazy" decoding="async" />
            </span>
            <figcaption className="p2-stk-cap">{row.text}</figcaption>
        </figure>
    );
}

export function StickerGallery({ lang }: { lang: Lang }) {
    return (
        <div className="p2-stickgal">
            {STICKER_GROUPS.map((g) => (
                <section key={g.id} className="p2-stickgal-sec">
                    <h3 className="p2-stickgal-h">{lang === 'ar' ? g.ar : g.en}</h3>
                    <div className="p2-stickgal-row">
                        {g.rows.map((r) => (
                            <div key={r.text} className="p2-stickgal-cell">
                                <StickerCard row={r} w={104} />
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
    const [ask, setAsk] = useState(false);
    const calm = useMemo(reduced, []);
    useEffect(() => {
        const t = window.setTimeout(() => setPhase(1), calm ? 1500 : 2200);
        const a = window.setTimeout(() => setAsk(true), calm ? 1800 : 3000);
        return () => {
            window.clearTimeout(t);
            window.clearTimeout(a);
        };
    }, [calm]);
    const finish = (mode: GuideMode) => {
        markIntroSeen();
        markGuideMode(mode);
        onDone();
    };
    return (
        <div className={`p2-intro${calm ? ' calm' : ''}`} role="dialog" aria-modal="true">
            <div className="p2-intro-bg" aria-hidden="true">
                <span /><span /><span /><span /><span />
            </div>
            <div className="p2-intro-card">
                <div className="p2-intro-stage">
                    <img className={`p2-intro-img${phase === 0 ? ' on' : ''}`} src={art('kid-1.webp')} alt="" width={320} height={320} />
                    <img className={`p2-intro-img${phase === 1 ? ' on' : ''}`} src={art('einstein-4.webp')} alt="" width={320} height={320} />
                    <p className={`p2-intro-line${phase === 0 ? ' on' : ''}`}>مش هتذاكر؟</p>
                    <p className={`p2-intro-line${phase === 1 ? ' on' : ''}`}>يلا بينا نبدأ!</p>
                </div>
                <p className="p2-intro-sub">{lang === 'ar' ? 'دحيح صغير… يلا نخلّص حاجة النهاردة.' : 'A little study, a lot of progress.'}</p>
                {ask && (
                    <div className="p2-bubble p2-bubble-intro">
                        <p className="p2-bubble-text">
                            {lang === 'ar' ? 'أنا دحدوحي. تحب أساعدك خطوة بخطوة؟' : "I'm DAHDOHY. Want me to walk you through it?"}
                        </p>
                        <div className="p2-bubble-actions">
                            <button type="button" className="p2-btn" onClick={() => finish('guided')}>
                                {lang === 'ar' ? 'ساعدني' : 'Help me'}
                            </button>
                            <button type="button" className="p2-btn-ghost" onClick={() => finish('solo')}>
                                {lang === 'ar' ? 'هعمل لوحدي' : "I'll do it myself"}
                            </button>
                        </div>
                    </div>
                )}
                {!ask && (
                    <div className="p2-intro-actions">
                        <button type="button" className="p2-intro-skip" onClick={() => finish('solo')}>
                            {lang === 'ar' ? 'تخطي' : 'Skip'}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

/** A big sticker that pops up in reaction to what the student just did. */
export function Reaction({ kind, w = 128 }: { kind: keyof typeof REACTIONS; w?: number }) {
    const row = useMemo(() => {
        const pool = REACTIONS[kind] as readonly Sticker[];
        return pool[Math.floor(Math.random() * pool.length)];
    }, [kind]);
    return (
        <div className="p2-reaction">
            <StickerCard row={row} w={w} big />
        </div>
    );
}

export function dahdohyLine(kind: 'correct' | 'wrong' | 'done'): string {
    const pool = REACTIONS[kind] as readonly Sticker[];
    return pool[Math.floor(Math.random() * pool.length)].text;
}
