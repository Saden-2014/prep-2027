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

export function Cheer({ moment, lang, grade }: { moment: Moment; lang: 'ar' | 'en'; grade?: string }) {
    const g = grade || readGrade();
    const band = bandOf(g);
    const { text } = praiseFor(g, moment, lang);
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
                    <Mascot band={band} />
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
