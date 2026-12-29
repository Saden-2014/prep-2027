import { useEffect, useRef, useState } from 'react';

/**
 * Dictation for written answers using the browser's own speech recognition.
 * The button is always visible and every failure says why in plain Arabic.
 * We never pre-ask for the microphone with getUserMedia: on Android Chrome the
 * recognition engine raises its own prompt, and an extra prompt was swallowing
 * the whole flow when it was dismissed.
 */

type SREvent = { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal?: boolean }>; resultIndex?: number };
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
        inApp: 'أنت فاتح الموقع من جوه تطبيق. افتحه من كروم (أو سفاري على الآيفون) عشان المايك يشتغل.',
        insecure: 'المايك بيشتغل على https بس. افتح الموقع من كروم.',
        denied: 'لازم تسمح للموقع باستخدام المايك من إعدادات المتصفح، وبعدين جرّب تاني.',
        noMic: 'مفيش مايك متاح على الجهاز.',
        noSpeech: 'ماسمعتش حاجة — دوس على المايك واتكلم تاني.',
        network: 'التعرف على الكلام محتاج اتصال بالإنترنت.',
        aborted: 'اتلغى التسجيل.',
        generic: 'حصلت مشكلة في المايك. جرّب تاني.',
        listening: 'بيسمع… اتكلم دلوقتي',
        stopping: 'ثانية واحدة…',
        switched: 'سمعت لغة تانية — الكتابة بالكلام اتحوّلت.',
    },
    en: {
        unsupported: 'Dictation is not available in this browser. Open the site in Chrome or type your answer.',
        inApp: 'You opened this inside an app. Open it in Chrome (or Safari on iPhone) so the microphone works.',
        insecure: 'The microphone needs https. Open the site in Chrome.',
        denied: 'Allow the microphone for this site in your browser settings, then try again.',
        noMic: 'No microphone is available on this device.',
        noSpeech: 'I did not hear anything - tap the mic and speak again.',
        network: 'Speech recognition needs an internet connection.',
        aborted: 'Recording was cancelled.',
        generic: 'Something went wrong with the microphone. Try again.',
        listening: 'Listening… speak now',
        stopping: 'One moment…',
        switched: 'Heard the other language - dictation switched.',
    },
} as const;

const MIC_LANG_KEY = 'p2-mic-lang:v1';

function readMicLang(fallback: 'ar' | 'en'): 'ar' | 'en' {
    try {
        const v = localStorage.getItem(MIC_LANG_KEY);
        if (v === 'ar' || v === 'en') return v;
    } catch (e) {
        /* storage may be blocked */
    }
    return fallback;
}

function saveMicLang(v: 'ar' | 'en') {
    try {
        localStorage.setItem(MIC_LANG_KEY, v);
    } catch (e) {
        /* ignore */
    }
}

/* Which language the student actually spoke: Arabic script vs Latin script. */
function heardLang(text: string): 'ar' | 'en' | null {
    const ar = (text.match(/[\u0600-\u06FF]/g) || []).length;
    const en = (text.match(/[A-Za-z]/g) || []).length;
    if (!ar && !en) return null;
    return ar >= en ? 'ar' : 'en';
}

/* One dictation language for the whole page: every answer box shows the same
   choice, so a page never shows ع in one field and EN in the next. */
let sharedLang: 'ar' | 'en' | null = null;
const langListeners = new Set<(v: 'ar' | 'en') => void>();

function publishMicLang(v: 'ar' | 'en') {
    sharedLang = v;
    saveMicLang(v);
    langListeners.forEach((fn) => fn(v));
}

export function MicButton({ lang, onText, disabled }: { lang: 'ar' | 'en'; onText: (t: string) => void; disabled?: boolean }) {
    const [on, setOn] = useState(false);
    /* Dictation language is the student's choice, not the site's: an answer can be
       Arabic with English terms in it. It follows the site language until the
       student switches it, and it switches itself when the words it hears are in
       the other language. */
    const [micLang, setMicLang] = useState<'ar' | 'en'>(() => {
        const start = sharedLang ?? readMicLang(lang);
        sharedLang = start;
        return start;
    });
    useEffect(() => {
        const fn = (v: 'ar' | 'en') => setMicLang(v);
        langListeners.add(fn);
        return () => {
            langListeners.delete(fn);
        };
    }, []);
    const [msg, setMsg] = useState<string>('');
    const [code, setCode] = useState<string>('');
    const rec = useRef<SR | null>(null);
    const t = MSG[lang];
    const supported = typeof window !== 'undefined' && !!engine();
    const inApp = typeof navigator !== 'undefined' && /FBAN|FBAV|FB_IAB|Instagram|Line\/|WhatsApp|Twitter/i.test(navigator.userAgent || '');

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
        const id = window.setTimeout(() => setMsg(''), 7000);
        return () => window.clearTimeout(id);
    }, [msg, on]);

    const fail = (raw?: string) => {
        setOn(false);
        setCode(raw || '');
        if (raw === 'not-allowed' || raw === 'service-not-allowed') setMsg(t.denied);
        else if (raw === 'audio-capture') setMsg(t.noMic);
        else if (raw === 'no-speech') setMsg(t.noSpeech);
        else if (raw === 'network') setMsg(t.network);
        else if (raw === 'aborted') setMsg(t.aborted);
        else setMsg(t.generic);
    };

    const stop = () => {
        setMsg(t.stopping);
        try {
            rec.current?.stop();
        } catch (e) {
            /* ignore */
        }
    };

    const start = () => {
        if (typeof window !== 'undefined' && !window.isSecureContext) {
            setMsg(t.insecure);
            return;
        }
        const Ctor = engine();
        if (!Ctor) {
            setMsg(inApp ? t.inApp : t.unsupported);
            return;
        }
        const r = new Ctor();
        r.lang = micLang === 'ar' ? 'ar-EG' : 'en-US';
        r.continuous = false;
        r.interimResults = true;
        r.maxAlternatives = 1;
        r.onstart = () => {
            setOn(true);
            setCode('');
            setMsg(t.listening);
        };
        r.onresult = (e) => {
            let finalText = '';
            let interim = '';
            for (let i = 0; i < e.results.length; i += 1) {
                const alt = e.results[i][0];
                if (e.results[i].isFinal === false) interim += alt.transcript;
                else finalText += alt.transcript;
            }
            if (interim.trim()) setMsg(interim.trim());
            if (finalText.trim()) {
                const said = finalText.trim();
                onText(said);
                setMsg('');
                const spoken = heardLang(said);
                if (spoken && spoken !== micLang) {
                    publishMicLang(spoken);
                    setMsg(spoken === 'ar' ? MSG.ar.switched : MSG.en.switched);
                }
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
            fail((e as { name?: string }).name === 'InvalidStateError' ? 'busy' : undefined);
        }
    };

    const toggle = () => {
        if (on) stop();
        else start();
    };

    return (
        <>
            <button
                type="button"
                className="p2-mic-lang"
                onClick={() => publishMicLang(micLang === 'ar' ? 'en' : 'ar')}
                disabled={disabled || on}
                aria-label={lang === 'ar' ? 'لغة الكتابة بالكلام' : 'Dictation language'}
                title={lang === 'ar' ? 'لغة الكتابة بالكلام' : 'Dictation language'}
            >
                {micLang === 'ar' ? 'ع' : 'EN'}
            </button>
            <button
                type="button"
                className={`p2-mic${on ? ' is-on' : ''}${supported ? '' : ' is-unsupported'}`}
                onClick={toggle}
                disabled={disabled}
                aria-pressed={on}
                aria-label={lang === 'ar' ? 'اكتب بالكلام' : 'Dictate your answer'}
                title={lang === 'ar' ? 'اكتب بالكلام' : 'Dictate your answer'}
                data-mic-state={on ? 'listening' : 'idle'}
                data-mic-code={code}
            >
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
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
