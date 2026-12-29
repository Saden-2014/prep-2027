import { praiseFor, type Moment, type StickerId } from './praise';
import { readGrade } from './grade-store';

/**
 * A sticker + one short line. The colour comes from the active theme
 * (--p2-ac / --p2-ac2), the size and roundness from the grade's stage, and the
 * wording from the grade itself, so KG, primary, prep and secondary each read
 * differently without any separate asset set.
 */

const PATHS: Record<StickerId, React.ReactNode> = {
    star: <path d="M16 3.2l3.6 7.4 8.1 1.2-5.9 5.7 1.4 8-7.2-3.8-7.2 3.8 1.4-8L4.3 11.8l8.1-1.2z" />,
    sparkle: (
        <>
            <path d="M16 3l2.4 8.6L27 14l-8.6 2.4L16 25l-2.4-8.6L5 14l8.6-2.4z" />
            <circle cx="24.5" cy="7.5" r="2" opacity="0.75" />
        </>
    ),
    heart: <path d="M16 26.5S4.5 19.4 4.5 12.6A5.9 5.9 0 0116 9.2a5.9 5.9 0 0111.5 3.4C27.5 19.4 16 26.5 16 26.5z" />,
    paw: (
        <>
            <ellipse cx="16" cy="20" rx="6.2" ry="5" />
            <circle cx="8.6" cy="13.4" r="2.6" />
            <circle cx="14" cy="10.2" r="2.6" />
            <circle cx="19.6" cy="10.4" r="2.6" />
            <circle cx="24" cy="14.2" r="2.4" />
        </>
    ),
    rocket: (
        <>
            <path d="M16 3.5c4.2 3.1 6.4 7.6 6.4 12.4L16 22.2l-6.4-6.3c0-4.8 2.2-9.3 6.4-12.4z" />
            <circle cx="16" cy="12.4" r="2.3" fill="var(--p2-bg)" />
            <path d="M11.6 18.8l-2.4 6 5.2-2.1M20.4 18.8l2.4 6-5.2-2.1" opacity="0.8" />
        </>
    ),
    leaf: <path d="M26 5.5C13.4 4.9 6 10.4 6 18.2c0 3.4 2.2 5.9 5.6 5.9 8 0 13.5-7.3 14.4-18.6zM8.5 27.5C11.4 20.6 16.4 15.6 23 12.6" />,
    medal: (
        <>
            <path d="M11 3.5h4l1.6 8h-4zM21 3.5h-4l-1.6 8h4z" opacity="0.85" />
            <circle cx="16" cy="20" r="8" />
            <path d="M16 15.6l1.5 3.1 3.4.5-2.5 2.4.6 3.4-3-1.6-3 1.6.6-3.4-2.5-2.4 3.4-.5z" fill="var(--p2-bg)" />
        </>
    ),
    trophy: (
        <>
            <path d="M9.5 5h13v5.5a6.5 6.5 0 01-13 0z" />
            <path d="M9.5 7H6a3.5 3.5 0 003.5 3.5M22.5 7H26a3.5 3.5 0 01-3.5 3.5" opacity="0.8" />
            <path d="M14 17h4v4h-4zM11 21h10v3.5H11z" />
        </>
    ),
    book: (
        <>
            <path d="M5 7.5c3.6-1.4 7.3-1.4 11 0v17c-3.7-1.4-7.4-1.4-11 0z" />
            <path d="M27 7.5c-3.6-1.4-7.3-1.4-11 0v17c3.7-1.4 7.4-1.4 11 0z" opacity="0.75" />
        </>
    ),
    flame: <path d="M16 3.5c1.2 5 5.6 6.4 5.6 11.2A5.6 5.6 0 0116 20.3a5.6 5.6 0 01-5.6-5.6c0-2.4 1.2-3.9 2.6-5.6.4 2 1.4 3 2.6 3.4C15.2 9.4 14.6 6.4 16 3.5z" />,
};

export function Sticker({ id }: { id: StickerId }) {
    return (
        <span className="p2-sticker" aria-hidden="true">
            <svg viewBox="0 0 32 32" focusable="false">
                <g fill="var(--p2-ac)">{PATHS[id]}</g>
            </svg>
        </span>
    );
}

export function Cheer({ moment, lang, grade }: { moment: Moment; lang: 'ar' | 'en'; grade?: string }) {
    const g = grade || readGrade();
    const { text, sticker } = praiseFor(g, moment, lang);
    return (
        <div className={`p2-cheer p2-cheer-${moment}`} role="status" aria-live="polite">
            <Sticker id={sticker} />
            <span className="p2-cheer-txt">{text}</span>
        </div>
    );
}
