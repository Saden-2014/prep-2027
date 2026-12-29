import { praiseFor, bandOf, type Moment } from './praise';
import { readGrade } from './grade-store';

/**
 * Illustrated praise stickers.
 *
 * Each sticker is a single lightweight SVG (no bitmaps, no network): a mascot
 * drawn from simple shapes plus the Arabic/English line *inside* the sticker.
 * The palette comes from the active theme, the mascot and type size from the
 * student's stage, and the wording from the grade itself.
 */

function wrap(text: string, max = 15): string[] {
    const words = text.split(' ');
    const lines: string[] = [];
    let cur = '';
    words.forEach((w) => {
        if (!cur) cur = w;
        else if ((cur + ' ' + w).length <= max) cur += ' ' + w;
        else {
            lines.push(cur);
            cur = w;
        }
    });
    if (cur) lines.push(cur);
    return lines.slice(0, 2);
}

/** Subject mascots: a light caricature per subject, drawn from simple shapes. */
export function subjectKeyFromLesson(id: string): string {
    const parts = id.split('-');
    return parts[0] === 'p4' ? parts[1] || '' : parts[0] || '';
}

const SUBJECT_AR: Record<string, string[]> = {
    sci: ['عبقري! زي أينشتاين', 'يا عالم صغير', 'تجربة ناجحة'],
    math: ['حساب صح!', 'يا عبقري رياضة', 'الرقم معاك'],
    ar: ['لسانك حلو!', 'يا أديب', 'كلمة صح'],
    ss: ['يا مستكشف', 'خريطة صح', 'عاش يا بطل'],
    ict: ['برمجة صح!', 'يا روبوت', 'كمبيوتر شاطر'],
    rel: ['بارك الله فيك', 'كلام طيب', 'أحسنت'],
};

const SUBJECT_EN: Record<string, string[]> = {
    sci: ['Genius!', 'Little scientist', 'Experiment done'],
    math: ['Maths on point!', 'Number genius', 'Correct sum'],
    ar: ['Sweet words!', 'Young writer', 'Right word'],
    ss: ['Explorer!', 'Map master', 'Well done'],
    ict: ['Code correct!', 'Robot brain', 'Smart machine'],
    rel: ['Well said', 'Kind words', 'Excellent'],
};

function SubjectMascot({ k }: { k: string }) {
    if (k === 'sci') {
        return (
            <g>
                <circle cx="34" cy="30" r="15" fill="var(--p2-ac)" />
                <path d="M22 20c3-6 6 1 9-4s5 5 8 1 5 4 7 1" stroke="var(--p2-ac2)" strokeWidth="3" fill="none" strokeLinecap="round" />
                <circle cx="29" cy="29" r="2" fill="var(--p2-cta-ink)" />
                <circle cx="39" cy="29" r="2" fill="var(--p2-cta-ink)" />
                <path d="M29 35c2 2.6 8 2.6 10 0" stroke="var(--p2-cta-ink)" strokeWidth="2" fill="none" strokeLinecap="round" />
                <path d="M40 40h9l-4 10h-9z" fill="var(--p2-ac2)" opacity="0.9" />
            </g>
        );
    }
    if (k === 'math') {
        return (
            <g>
                <rect x="20" y="14" width="28" height="36" rx="5" fill="var(--p2-ac)" />
                <rect x="24" y="18" width="20" height="9" rx="2" fill="var(--p2-bg)" opacity="0.55" />
                <circle cx="29" cy="33" r="2" fill="var(--p2-cta-ink)" />
                <circle cx="39" cy="33" r="2" fill="var(--p2-cta-ink)" />
                <path d="M29 39c2 2.4 8 2.4 10 0" stroke="var(--p2-cta-ink)" strokeWidth="2" fill="none" strokeLinecap="round" />
            </g>
        );
    }
    if (k === 'ar') {
        return (
            <g>
                <path d="M18 18c6-3 11-3 16 0v26c-5-3-10-3-16 0z" fill="var(--p2-ac)" />
                <path d="M50 18c-6-3-11-3-16 0v26c5-3 10-3 16 0z" fill="var(--p2-ac2)" opacity="0.85" />
                <circle cx="26" cy="30" r="1.8" fill="var(--p2-cta-ink)" />
                <circle cx="34" cy="30" r="1.8" fill="var(--p2-cta-ink)" />
                <path d="M26 36c2 2 6 2 8 0" stroke="var(--p2-cta-ink)" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            </g>
        );
    }
    if (k === 'ss') {
        return (
            <g>
                <path d="M16 22l12-6 12 6 12-6v28l-12 6-12-6-12 6z" fill="var(--p2-ac)" opacity="0.9" />
                <path d="M28 16v34M40 22v28" stroke="var(--p2-bg)" strokeWidth="1.6" opacity="0.5" />
                <circle cx="34" cy="32" r="6" fill="none" stroke="var(--p2-cta-ink)" strokeWidth="2" />
                <path d="M34 26v2M34 36v2M28 32h2M38 32h2" stroke="var(--p2-cta-ink)" strokeWidth="1.6" strokeLinecap="round" />
            </g>
        );
    }
    if (k === 'ict') {
        return (
            <g>
                <rect x="18" y="18" width="32" height="26" rx="6" fill="var(--p2-ac)" />
                <circle cx="28" cy="30" r="2.6" fill="var(--p2-cta-ink)" />
                <circle cx="40" cy="30" r="2.6" fill="var(--p2-cta-ink)" />
                <path d="M28 37c3 2.6 9 2.6 12 0" stroke="var(--p2-cta-ink)" strokeWidth="2" fill="none" strokeLinecap="round" />
                <path d="M34 12v6M22 44h24" stroke="var(--p2-ac2)" strokeWidth="2.4" strokeLinecap="round" />
            </g>
        );
    }
    if (k === 'rel') {
        return (
            <g>
                <path d="M38 14a18 18 0 100 36 14 14 0 010-36z" fill="var(--p2-ac)" />
                <path d="M46 22l2.4 5.4 5.6.6-4.2 4 1.2 5.6-5-2.9-5 2.9 1.2-5.6-4.2-4 5.6-.6z" fill="var(--p2-ac2)" />
                <circle cx="30" cy="30" r="1.8" fill="var(--p2-cta-ink)" />
                <circle cx="34" cy="36" r="1.8" fill="var(--p2-cta-ink)" />
            </g>
        );
    }
    return null;
}

function Mascot({ band }: { band: string }) {
    if (band === 'kg' || band === 'early') {
        return (
            <g>
                <circle cx="34" cy="32" r="21" fill="var(--p2-ac2)" opacity="0.35" />
                <circle cx="34" cy="32" r="16" fill="var(--p2-ac)" />
                <circle cx="28" cy="29" r="2.4" fill="var(--p2-cta-ink)" />
                <circle cx="40" cy="29" r="2.4" fill="var(--p2-cta-ink)" />
                <path d="M27 37c2.4 3.4 11.6 3.4 14 0" stroke="var(--p2-cta-ink)" strokeWidth="2.2" strokeLinecap="round" fill="none" />
                <circle cx="22" cy="35" r="2" fill="var(--p2-cta-ink)" opacity="0.25" />
                <circle cx="46" cy="35" r="2" fill="var(--p2-cta-ink)" opacity="0.25" />
                <path d="M34 8l3 5.4 6 .8-4.4 4.2 1 5.9-5.6-3-5.6 3 1-5.9L25.6 14.2l6-.8z" fill="var(--p2-ac2)" opacity="0.9" />
            </g>
        );
    }
    if (band === 'mid') {
        return (
            <g>
                <path d="M34 10l5.2 11.4 12.4 1.5-9 8.6 2.3 12.2L34 38.9 22.9 43.7l2.3-12.2-9-8.6 12.4-1.5z" fill="var(--p2-ac)" />
                <circle cx="30" cy="28" r="2.2" fill="var(--p2-cta-ink)" />
                <circle cx="38" cy="28" r="2.2" fill="var(--p2-cta-ink)" />
                <path d="M29.5 34c1.9 2.6 7.1 2.6 9 0" stroke="var(--p2-cta-ink)" strokeWidth="2" strokeLinecap="round" fill="none" />
            </g>
        );
    }
    if (band === 'prep') {
        return (
            <g>
                <circle cx="34" cy="32" r="16" fill="none" stroke="var(--p2-ac)" strokeWidth="3" />
                <path d="M34 20v24M22 32h24" stroke="var(--p2-ac)" strokeWidth="2" opacity="0.5" />
                <circle cx="34" cy="32" r="5" fill="var(--p2-ac)" />
                <path d="M34 8l4 7h-8z" fill="var(--p2-ac2)" />
            </g>
        );
    }
    return (
        <g>
            <rect x="22" y="20" width="24" height="24" rx="4" fill="none" stroke="var(--p2-ac)" strokeWidth="2.5" />
            <path d="M28 32l4.5 4.5L41 27" stroke="var(--p2-ac)" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
    );
}

export function Cheer({
    moment,
    lang,
    grade,
    subject,
}: {
    moment: Moment;
    lang: 'ar' | 'en';
    grade?: string;
    subject?: string;
}) {
    const g = grade || readGrade();
    const band = bandOf(g);
    const base = praiseFor(g, moment, lang);
    const lines0 = subject && moment === 'correct' ? (lang === 'ar' ? SUBJECT_AR : SUBJECT_EN)[subject] : null;
    const text = lines0 && lines0.length
        ? lines0[g.split('').reduce((n, ch) => n + ch.charCodeAt(0), 0) % lines0.length]
        : base.text;
    const lines = wrap(text, band === 'kg' ? 11 : band === 'sec' ? 16 : 12);
    const fs = band === 'kg' ? 17 : band === 'early' ? 15 : band === 'mid' ? 14 : band === 'prep' ? 13 : 12;
    const w = band === 'kg' ? 200 : band === 'sec' ? 168 : 184;
    const h = band === 'kg' ? 74 : 62;
    const rtl = lang === 'ar';
    /* text sits in the free half, centred, so RTL/LTR both stay clear of the mascot */
    const tx = rtl ? (w - 54) / 2 : 54 + (w - 54) / 2;
    const anchor = 'middle';
    const baseY = lines.length === 1 ? h / 2 + fs / 3 : h / 2 - 2;

    return (
        <div className={`p2-sticker-card p2-sticker-${band}`} role="status" aria-live="polite">
            <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} aria-label={text} role="img">
                <defs>
                    <linearGradient id={`g-${moment}-${band}`} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="var(--p2-ac)" stopOpacity="0.22" />
                        <stop offset="100%" stopColor="var(--p2-ac2)" stopOpacity="0.3" />
                    </linearGradient>
                </defs>
                <rect x="1" y="1" width={w - 2} height={h - 2} rx={band === 'sec' ? 6 : 18} fill={`url(#g-${moment}-${band})`} stroke="var(--p2-ac)" strokeWidth="1.5" />
                <g transform={`translate(${rtl ? w - 54 : 8} ${(h - 60) / 2}) scale(0.92)`}>
                    {subject && moment === 'correct' && SubjectMascot({ k: subject }) ? (
                        SubjectMascot({ k: subject })
                    ) : (
                        <Mascot band={band} />
                    )}
                </g>
                {lines.map((ln, i) => (
                    <text
                        key={i}
                        x={tx}
                        y={baseY + i * (fs + 4)}
                        textAnchor={anchor}
                        direction={rtl ? 'rtl' : 'ltr'}
                        fill="var(--p2-ink)"
                        fontSize={fs}
                        fontWeight="700"
                        fontFamily="'IBM Plex Sans Arabic','IBM Plex Sans',system-ui,sans-serif"
                    >
                        {ln}
                    </text>
                ))}
            </svg>
        </div>
    );
}
