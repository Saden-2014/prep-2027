import re

p = 'src/App.tsx'
s = open(p).read()

# ---- 1. brand + document title ----
s = s.replace("""                    <span className="p2-brand-txt">
                        <strong>تانية إعدادي</strong>
                        <small>{t.brandSub}</small>
                    </span>""",
"""                    <span className="p2-brand-txt">
                        <strong>Prep 2027</strong>
                        <small>{t.brandSub}</small>
                    </span>""")

# ---- 2. splash screen component ----
splash = '''
/* ---------- splash ---------- */

function Splash({ lang, onDone }: { lang: Lang; onDone: () => void }) {
    const t = T[lang];
    const [leaving, setLeaving] = useState(false);
    useEffect(() => {
        const a = window.setTimeout(() => setLeaving(true), 1400);
        const b = window.setTimeout(() => onDone(), 2000);
        return () => {
            window.clearTimeout(a);
            window.clearTimeout(b);
        };
    }, [onDone]);
    return (
        <div className={`p2-splash${leaving ? ' is-leaving' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'} onClick={() => onDone()}>
            <div className="p2-splash-glow" aria-hidden="true" />
            <div className="p2-splash-mark" aria-hidden="true">٢</div>
            <h1 className="p2-splash-name">Prep 2027</h1>
            <p className="p2-splash-sub">{t.brandSub}</p>
            <p className="p2-splash-line">{t.splashLine}</p>
            <div className="p2-splash-bar" aria-hidden="true"><span /></div>
        </div>
    );
}

/* ---------- home ---------- */'''
s = s.replace("/* ---------- home ---------- */", splash, 1)

# ---- 3. home cover ----
s = s.replace("""            <header className="p2-hero">
                <p className="p2-kicker">{t.homeKicker}</p>
                <h1 className="p2-title">
                    {solve ? t.homeSolveTitle : t.homeExplainTitle}
                </h1>
                <p className="p2-sub">{solve ? t.homeSolveSub : t.homeExplainSub}</p>
                <div className="p2-stats">
                    <span><strong>{subjects.length}</strong> {t.statSubjects}</span>
                    <span><strong>{lessonCount}</strong> {t.statLessons}</span>
                    <span><strong>{qCount}</strong> {t.statQuestions}</span>
                </div>
            </header>""",
"""            <header className="p2-cover">
                <div className="p2-cover-glow" aria-hidden="true" />
                <p className="p2-cover-kicker">{t.homeKicker}</p>
                <h1 className="p2-cover-name">Prep 2027</h1>
                <p className="p2-cover-sub">{t.brandSub}</p>
                <p className="p2-cover-line">{solve ? t.homeSolveSub : t.homeExplainSub}</p>
                <div className="p2-cover-stats">
                    <span><strong>{subjects.length}</strong> {t.statSubjects}</span>
                    <span><strong>{lessonCount}</strong> {t.statLessons}</span>
                    <span><strong>{qCount}</strong> {t.statQuestions}</span>
                </div>
            </header>

            <h2 className="p2-section-title">{solve ? t.homeSolveTitle : t.homeExplainTitle}</h2>""")

# ---- 4. splash state in App ----
s = s.replace("""    const [lang, setLang] = useState<Lang>(() => readLang());""",
"""    const [lang, setLang] = useState<Lang>(() => readLang());
    const [splash, setSplash] = useState(true);""")

s = s.replace("""    useEffect(() => {
        init();
    }, []);""",
"""    useEffect(() => {
        init();
        try {
            document.title = 'Prep 2027 — تانية إعدادي';
        } catch (e) {
            /* title is unavailable in some viewers */
        }
    }, []);""")

s = s.replace("""        <div className={`p2-shell${lang === 'ar' ? ' p2-shell-ar' : ''}`}>
            <TopBar""",
"""        <div className={`p2-shell${lang === 'ar' ? ' p2-shell-ar' : ''}`}>
            {splash && <Splash lang={lang} onDone={() => setSplash(false)} />}
            <TopBar""")
open(p, 'w').write(s)
print('app patched:', s.count('p2-cover'), s.count('Splash'))
