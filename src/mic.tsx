import { useEffect, useRef, useState } from 'react';

/**
 * Dictation for written answers using the browser's own speech recognition.
 * The button is always visible: when the browser cannot dictate we say so
 * instead of leaving a dead button, and every failure gets a short message.
 */

type SREvent = { results: ArrayLike<ArrayLike<{ transcript: string }>> };
type SRError = { error?: string };

type SR = {
    lang: string;
    continuous: boolean;
    interimResults: boolean;
    maxAlternatives: number;
    start: () => void;
    stop: () => void;
    abort: () => void;
    onresult: ((e: SREvent) => void) | null;
    onerror: ((e: SRError) => void) | null;
    onend: (() => void) | null;
    onstart: (() => void) | null;
};

function engine(): (new () => SR) | null {
    const w = window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR };
    return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

const MSG = {
    ar: {
        unsupported: 'الكتابة بالكلام مش متاحة في المتصفح ده. افتح الموقع من كروم أو اكتب الإجابة.',
        insecure: 'المايك بيشتغل على https بس. افتح الموقع من كروم.',
        denied: 'لازم تسمح للموقع باستخدام المايك من إعدادات المتصفح، وبعدين جرّب تاني.',
        noMic: 'مفيش مايك متاح على الجهاز.',
        noSpeech: 'ماسمعتش حاجة — دوس على المايك واتكلم تاني.',
        network: 'التعرف على الكلام محتاج اتصال بالإنترنت.',
        generic: 'حصلت مشكلة في المايك. جرّب تاني.',
        listening: 'بيسمع… اتكلم دلوقتي',
    },
    en: {
        unsupported: 'Dictation is not available in this browser. Open the site in Chrome or type your answer.',
        insecure: 'The microphone needs https. Open the site in Chrome.',
        denied: 'Allow the microphone for this site in your browser settings, then try again.',
        noMic: 'No microphone is available on this device.',
        noSpeech: 'I did not hear anything - tap the mic and speak again.',
        network: 'Speech recognition needs an internet connection.',
        generic: 'Something went wrong with the microphone. Try again.',
        listening: 'Listening… speak now',
    },
} as const;

export function MicButton({ lang, onText, disabled }: { lang: 'ar' | 'en'; onText: (t: string) => void; disabled?: boolean }) {
    const [on, setOn] = useState(false);
    const [msg, setMsg] = useState<string>('');
    const rec = useRef<SR | null>(null);
    const t = MSG[lang];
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

    useEffect(() => {
        if (!msg || on) return;
        const id = window.setTimeout(() => setMsg(''), 6000);
        return () => window.clearTimeout(id);
    }, [msg, on]);

    const fail = (code?: string) => {
        setOn(false);
        if (code === 'not-allowed' || code === 'service-not-allowed') setMsg(t.denied);
        else if (code === 'audio-capture') setMsg(t.noMic);
        else if (code === 'no-speech') setMsg(t.noSpeech);
        else if (code === 'network') setMsg(t.network);
        else setMsg(t.generic);
    };

    const stop = () => {
        try {
            rec.current?.stop();
        } catch (e) {
            /* ignore */
        }
        setOn(false);
    };

    const start = async () => {
        if (typeof window !== 'undefined' && !window.isSecureContext) {
            setMsg(t.insecure);
            return;
        }
        const Ctor = engine();
        if (!Ctor) {
            setMsg(t.unsupported);
            return;
        }
        // Ask for the microphone first so the browser shows its permission prompt
        // and we learn the real reason when it is blocked.
        const md = navigator.mediaDevices;
        if (md && md.getUserMedia) {
            try {
                const stream = await md.getUserMedia({ audio: true });
                stream.getTracks().forEach((tr) => tr.stop());
            } catch (e) {
                const name = (e as { name?: string }).name || '';
                setMsg(name === 'NotAllowedError' || name === 'SecurityError' ? t.denied : name === 'NotFoundError' ? t.noMic : t.generic);
                return;
            }
        }
        const r = new Ctor();
        r.lang = lang === 'ar' ? 'ar-EG' : 'en-US';
        r.continuous = false;
        r.interimResults = false;
        r.maxAlternatives = 1;
        r.onstart = () => {
            setOn(true);
            setMsg(t.listening);
        };
        r.onresult = (e) => {
            let text = '';
            for (let i = 0; i < e.results.length; i += 1) text += e.results[i][0].transcript;
            if (text.trim()) {
                onText(text.trim());
                setMsg('');
            } else {
                setMsg(t.noSpeech);
            }
        };
        r.onerror = (e) => fail(e?.error);
        r.onend = () => setOn(false);
        rec.current = r;
        try {
            r.start();
            setOn(true);
            setMsg(t.listening);
        } catch (e) {
            fail((e as { name?: string }).name === 'InvalidStateError' ? 'generic' : undefined);
        }
    };

    const toggle = () => {
        if (on) stop();
        else void start();
    };

    return (
        <>
            <button
                type="button"
                className={`p2-mic${on ? ' is-on' : ''}${supported ? '' : ' is-unsupported'}`}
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
            {msg && (
                <span className={`p2-mic-note${on ? ' is-live' : ''}`} role="status">
                    {msg}
                </span>
            )}
        </>
    );
}
