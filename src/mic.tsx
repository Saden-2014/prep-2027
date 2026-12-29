import { useEffect, useRef, useState } from 'react';

/**
 * Dictation for written answers using the browser's own speech recognition.
 * Arabic or English follows the interface language. When the browser has no
 * support the button is simply not rendered, so nothing breaks.
 */

type SR = {
    lang: string;
    continuous: boolean;
    interimResults: boolean;
    start: () => void;
    stop: () => void;
    abort: () => void;
    onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
    onerror: (() => void) | null;
    onend: (() => void) | null;
};

function engine(): (new () => SR) | null {
    const w = window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR };
    return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

export function MicButton({ lang, onText, disabled }: { lang: 'ar' | 'en'; onText: (t: string) => void; disabled?: boolean }) {
    const [on, setOn] = useState(false);
    const rec = useRef<SR | null>(null);
    const supported = typeof window !== 'undefined' && !!engine();

    useEffect(() => {
        return () => {
            try {
                rec.current?.abort();
            } catch (e) {
                /* ignore */
            }
        };
    }, []);

    if (!supported) return null;

    const toggle = () => {
        if (on) {
            try {
                rec.current?.stop();
            } catch (e) {
                /* ignore */
            }
            setOn(false);
            return;
        }
        const Ctor = engine();
        if (!Ctor) return;
        const r = new Ctor();
        r.lang = lang === 'ar' ? 'ar-EG' : 'en-US';
        r.continuous = false;
        r.interimResults = false;
        r.onresult = (e) => {
            let text = '';
            for (let i = 0; i < e.results.length; i += 1) text += e.results[i][0].transcript;
            if (text.trim()) onText(text.trim());
        };
        r.onerror = () => setOn(false);
        r.onend = () => setOn(false);
        rec.current = r;
        try {
            r.start();
            setOn(true);
        } catch (e) {
            setOn(false);
        }
    };

    return (
        <button
            type="button"
            className={`p2-mic${on ? ' is-on' : ''}`}
            onClick={toggle}
            disabled={disabled}
            aria-pressed={on}
            aria-label={lang === 'ar' ? 'اكتب بالكلام' : 'Dictate your answer'}
            title={lang === 'ar' ? 'اكتب بالكلام' : 'Dictate your answer'}
        >
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path
                    d="M12 3a3 3 0 013 3v6a3 3 0 01-6 0V6a3 3 0 013-3zM5.5 11a6.5 6.5 0 0013 0M12 17.5V21M9 21h6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                />
            </svg>
        </button>
    );
}
