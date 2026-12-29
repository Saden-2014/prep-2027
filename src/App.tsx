import React, { useEffect, useMemo, useRef, useState } from 'react';
import { gradeWritten, loadGrades, loadLocked, lockAnswer, saveGrade } from './grade';
import { activeStudent, adminDeleteUser, adminListUsers, adminUserProgress, amAdmin, currentStudent, rememberUsername, rememberedUsername, makeRecoveryCode, pullProgress, queueWrite, resetPassword, saveRecoveryCode, setStudent, signIn, signOut, signUp, usernameExists, validUsername, type AdminRow, type AdminUser, type Student } from './auth';
import { CopyButton } from '@instinct/files';
import { subjects, subjectGlyph } from './subjects';
import { applyGrade } from './active-grade';
import { THEMES, hasPickedTheme, readThemeId, saveThemeId, type ThemeId } from './themes';
import { STYLE_MODES, readStyleMode, saveStyleMode, styleForStage, type StyleMode } from './style-mode';
import { readMode, saveMode, resolveMode, type ColorMode } from './theme-mode';
import { AVATARS, avatarArt, avatarFor, readAvatar, saveAvatar, type AvatarId } from './avatar';
import { Cheer } from './cheer';
import { Intro, StickerGallery, introSeen, Reaction, readGuideMode, markGuideMode, type GuideMode } from './dahdohy';
import { MicButton } from './mic';
import { isSubmitted, markSubmitted } from './submit';
import type { Lesson, Q, QKind, Subject, Unit } from './types';
import { clearAnswer, init, setAnswer, snapshot, subscribe } from './store';
import { lessonNo, readLang, saveLang, T, type Lang } from './i18n';
import type { ExamStage } from './exams';

const ExamScreen = React.lazy(() => import('./ExamSection'));
import { pop, readSound, saveSound, setSoundEnabled } from './sound';
import { goalTarget, logActivity, recentActivity, saveGoal, streak, todayAnswers, touchDay } from './activity';
import { Bar, Ico, clockText } from './ui';
import { isMarked, loadMarks, readTheme, saveTheme, toggleMark, isQMarked, toggleQMark, qMarks } from './marks';
import { getNote, listNotes, noteKey, setNote } from './notes';
import { COUNTRIES, CURRICULA, GRADES, PROFILE_KEY, STAGES, TRACKS, gradeById, hasContent, needsTrack, parseProfile, profileLabel, stageRank, type Profile } from './grades';

type Mode = 'explain' | 'solve' | 'exam';
type Route = { mode: Mode; subject: string | null; lesson: string | null; stage: ExamStage | null; exam: string | null; dash: boolean; books: boolean; quick: boolean; games: boolean; mistakes: boolean; report: boolean; daily: boolean; saved: boolean; cards: boolean; plan: boolean };

const KIND: Record<QKind, { en: string; ar: string }> = {
    mcq: { en: 'Multiple choice', ar: 'اختيار من متعدد' },
    tf: { en: 'True or false', ar: 'صح أو خطأ' },
    fill: { en: 'Fill in the blank', ar: 'أكمل' },
    why: { en: 'Explain why', ar: 'علّل' },
    calc: { en: 'Problems and applications', ar: 'مسائل وتطبيقات' },
};
const KIND_ORDER: QKind[] = ['mcq', 'tf', 'fill', 'why', 'calc'];
const SEG_ORDER: Mode[] = ['explain', 'solve', 'exam'];
const LETTERS = ['A', 'B', 'C', 'D'];
const AR_LETTERS = ['أ', 'ب', 'ج', 'د'];

function itemLetters(text: string) {
    return /[\u0600-\u06FF]/.test(text) ? AR_LETTERS : LETTERS;
}

function useAnswers() {
    const [snap, setSnap] = useState(() => ({ ...snapshot() }));
    useEffect(() => {
        init();
        setSnap({ ...snapshot() });
        return subscribe(() => setSnap({ ...snapshot() }));
    }, []);
    return snap;
}

function parseRoute(): Route {
    try {
        const p = new URLSearchParams(window.location.search);
        const s = p.get('s');
        const l = p.get('l');
        const m = p.get('m');
        const st = p.get('st');
        const ex = p.get('e');
        return {
            dash: p.get('v') === 'dash',
            books: p.get('v') === 'books',
            quick: p.get('v') === 'quick',
            games: p.get('v') === 'games',
            mistakes: p.get('v') === 'mistakes',
            report: p.get('v') === 'report',
            daily: p.get('v') === 'daily',
            saved: p.get('v') === 'saved',
            cards: p.get('v') === 'cards',
            plan: p.get('v') === 'plan',
            mode: m === 'solve' ? 'solve' : m === 'exam' ? 'exam' : 'explain',
            subject: s && subjects.some((x) => x.id === s) ? s : null,
            lesson: l || null,
            stage: st === 'nov' || st === 'final' ? st : st === 'oct' ? 'oct' : null,
            exam: ex,
        };
    } catch (e) {
        return { dash: false, books: false, quick: false, games: false, mistakes: false, report: false, daily: false, saved: false, cards: false, plan: false, mode: 'explain', subject: null, lesson: null, stage: null, exam: null };
    }
}

function writeRoute(r: Route) {
    try {
        const p = new URLSearchParams();
        if (r.dash) p.set('v', 'dash');
        if (r.books) p.set('v', 'books');
        if (r.quick) p.set('v', 'quick');
        if (r.games) p.set('v', 'games');
        if (r.mistakes) p.set('v', 'mistakes');
        if (r.report) p.set('v', 'report');
        if (r.daily) p.set('v', 'daily');
        if (r.saved) p.set('v', 'saved');
        if (r.cards) p.set('v', 'cards');
        if (r.plan) p.set('v', 'plan');
        if (r.mode === 'solve') p.set('m', 'solve');
        if (r.mode === 'exam') p.set('m', 'exam');
        if (r.subject) p.set('s', r.subject);
        if (r.lesson) p.set('l', r.lesson);
        if (r.mode === 'exam' && r.stage) p.set('st', r.stage);
        if (r.mode === 'exam' && r.exam) p.set('e', r.exam);
        const qs = p.toString();
        window.history.pushState({}, '', qs ? '?' + qs : window.location.pathname);
    } catch (e) {
        /* history is unavailable in some viewers */
    }
}

function findSubject(id: string | null): Subject | null {
    return id ? subjects.find((s) => s.id === id) || null : null;
}

function findLesson(subject: Subject | null, id: string | null): { unit: Unit; lesson: Lesson } | null {
    if (!subject || !id) return null;
    for (const u of subject.units) {
        const l = u.lessons.find((x) => x.id === id);
        if (l) return { unit: u, lesson: l };
    }
    return null;
}

function key(lessonId: string, i: number) {
    return `${lessonId}:${i}`;
}

/** Pick the lesson text in the site language, falling back to the language it was written in. */
function lessonText(lesson: Lesson, subject: Subject, lang: Lang) {
    const variant = lang === 'ar' ? lesson.ar : lesson.en;
    if (variant) return { t: variant, rtl: lang === 'ar', translated: true as const };
    return {
        t: { title: lesson.title, terms: lesson.terms, secs: lesson.secs, qs: lesson.qs },
        rtl: subject.lang === 'ar',
        translated: subject.lang === lang,
    };
}

/** Unit title and blurb in the site language, falling back to the language they were written in. */
function unitText(u: Unit, lang: Lang) {
    if (lang === 'ar' && u.ar) return u.ar;
    if (lang === 'en' && u.en) return u.en;
    return { title: u.title, blurb: u.blurb };
}

function lessonStats(lesson: Lesson, data: Record<string, string>) {
    const total = lesson.qs.length;
    const grades = loadGrades();
    let done = 0;
    let right = 0;
    lesson.qs.forEach((q, i) => {
        const v = data[key(lesson.id, i)];
        if (v) done += 1;
        if (v && (q.k === 'mcq' || q.k === 'tf')) {
            const correct = q.k === 'mcq' ? q.a : q.a ? 0 : 1;
            if (Number(v) === correct) right += 1;
        } else if (v) {
            const g = grades[key(lesson.id, i)];
            if (typeof g === 'number') right += g;
        }
    });
    return { done, total, right: Math.round(right * 10) / 10 };
}

function subjectStats(s: Subject, data: Record<string, string>) {
    let done = 0;
    let total = 0;
    let points = 0;
    s.units.forEach((u) =>
        u.lessons.forEach((l) => {
            const st = lessonStats(l, data);
            done += st.done;
            total += st.total;
            points += st.right;
        }),
    );
    return { done, total, points: Math.round(points * 10) / 10 };
}

/* ---------- top bar ---------- */

function exportUsers(users: AdminUser[]) {
    const lines = ['username,answered,points,joined'];
    users.forEach((u) => {
        lines.push(`${u.username.replace(/,/g, ' ')},${u.answered},${Number(u.points).toFixed(1)},${u.created_at || ''}`);
    });
    try {
        const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'prep-2027-students.csv';
        a.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 2000);
    } catch (e) {
        /* the browser may block downloads */
    }
}

function AdminSheet({ lang, onClose }: { lang: Lang; onClose: () => void }) {
    const t = T[lang];
    const [users, setUsers] = useState<AdminUser[] | null>(null);
    const [sel, setSel] = useState<AdminUser | null>(null);
    const [rows, setRows] = useState<AdminRow[] | null>(null);
    const [err, setErr] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    const [confirmId, setConfirmId] = useState<string | null>(null);
    const [q, setQ] = useState('');
    const [sort, setSort] = useState<'answered' | 'name'>('answered');

    const load = () => {
        adminListUsers()
            .then(setUsers)
            .catch((e) => setErr(String(e.message || e)));
    };
    useEffect(load, []);

    const open = (u: AdminUser) => {
        setSel(u);
        setRows(null);
        adminUserProgress(u.user_id).then(setRows).catch((e) => setErr(String(e.message || e)));
    };

    const remove = async (u: AdminUser) => {
        if (confirmId !== u.user_id) {
            setConfirmId(u.user_id);
            window.setTimeout(() => setConfirmId((c) => (c === u.user_id ? null : c)), 5000);
            return;
        }
        setConfirmId(null);
        setBusy(true);
        try {
            await adminDeleteUser(u.user_id);
            setSel(null);
            setRows(null);
            load();
        } catch (e) {
            setErr(String((e as Error).message || e));
        }
        setBusy(false);
    };

    return (
        <div className="p2-sheet" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <div className="p2-sheet-in">
                <div className="p2-sheet-top">
                    <button type="button" className="p2-auth-btn" onClick={sel ? () => { setSel(null); setRows(null); } : onClose}>
                        {sel ? t.adminBack : '✕'}
                    </button>
                    <strong>{sel ? sel.username : t.adminTitle}</strong>
                    <span className="p2-sheet-spacer" />
                </div>
                {err && <p className="p2-auth-err">{err}</p>}
                {!sel && (
                    users === null ? (
                        <p className="p2-auth-note">...</p>
                    ) : users.length === 0 ? (
                        <p className="p2-auth-note">{t.adminEmpty}</p>
                    ) : (
                        <>
                            <input
                                className="p2-input"
                                value={q}
                                onChange={(ev) => setQ(ev.target.value)}
                                placeholder={t.adminSearch}
                                aria-label={t.adminSearch}
                            />
                            <div className="p2-admin-tools">
                                <button
                                    type="button"
                                    className={`p2-admin-sort${sort === 'answered' ? ' is-on' : ''}`}
                                    onClick={() => setSort('answered')}
                                >
                                    {t.adminSortAnswered}
                                </button>
                                <button
                                    type="button"
                                    className={`p2-admin-sort${sort === 'name' ? ' is-on' : ''}`}
                                    onClick={() => setSort('name')}
                                >
                                    {t.adminSortName}
                                </button>
                                <button type="button" className="p2-admin-sort" onClick={() => exportUsers(users)}>
                                    {t.adminExport}
                                </button>
                            </div>
                        <ul className="p2-userlist">
                            {[...users]
                                .filter((u) => u.username.toLowerCase().includes(q.trim().toLowerCase()))
                                .sort((a, b) => (sort === 'name' ? a.username.localeCompare(b.username) : b.answered - a.answered))
                                .map((u) => (
                                <li key={u.user_id}>
                                    <span className="p2-user-name">{u.username}</span>
                                    <span className="p2-user-stat">{u.answered} {t.adminAnswered} · {Number(u.points).toFixed(1)} {t.adminPoints}</span>
                                    <button type="button" className="p2-auth-btn" onClick={() => open(u)}>{t.adminView}</button>
                                    <button
                                        type="button"
                                        className={`p2-auth-btn is-danger${confirmId === u.user_id ? ' is-armed' : ''}`}
                                        disabled={busy}
                                        onClick={() => remove(u)}
                                    >
                                        {confirmId === u.user_id ? t.adminConfirm : t.adminDelete}
                                    </button>
                                </li>
                            ))}
                        </ul>
                        </>
                    )
                )}
                {sel && rows !== null && rows.length > 0 && (
                    <div className="p2-admin-sum">
                        <p className="p2-admin-sum-t">{t.adminSummary}</p>
                        <ul className="p2-admin-facts">
                            <li><strong>{rows.filter((r) => !r.item_key.startsWith('g:') && !r.item_key.startsWith('x:') && !r.item_key.startsWith('p:')).length}</strong> {t.adminAnswered}</li>
                            <li><strong>{rows.filter((r) => r.item_key.startsWith('x:')).length}</strong> {t.adminExams}</li>
                            <li>
                                <strong>
                                    {new Set(rows.filter((r) => /^[a-z0-9]+:/.test(r.item_key) && !/^(x|p|q):/.test(r.item_key)).map((r) => r.item_key.split(':')[0])).size}
                                </strong>{' '}
                                {t.adminLessons}
                            </li>
                        </ul>
                        {rows.length > 0 && (
                            <p className="p2-admin-last">
                                {t.adminLast}: {new Date(rows.map((r) => r.updated_at).sort().slice(-1)[0]).toLocaleString()}
                            </p>
                        )}
                    </div>
                )}
                {sel && (
                    rows === null ? (
                        <p className="p2-auth-note">...</p>
                    ) : rows.length === 0 ? (
                        <p className="p2-auth-note">{t.adminNoAnswers}</p>
                    ) : (
                        <ul className="p2-answerlist">
                            {rows.map((r) => (
                                <li key={r.item_key}>
                                    <span className="p2-answer-key">{r.item_key.replace('g:', '')}</span>
                                    <span className="p2-answer-val">{r.answer || (r.score !== null ? `${Number(r.score).toFixed(1)} / 1` : '—')}</span>
                                </li>
                            ))}
                        </ul>
                    )
                )}
            </div>
        </div>
    );
}

function AuthBar({ lang }: { lang: Lang }) {
    const t = T[lang];
    const [me, setMe] = useState<Student | null>(null);
    const [open, setOpen] = useState(false);
    const [mode, setMode] = useState<'in' | 'up' | 'reset'>('in');
    const [code, setCode] = useState('');
    const [fresh, setFresh] = useState<string | null>(null);
    const [ok, setOk] = useState<string | null>(null);
    const [name, setName] = useState('');
    const [pass, setPass] = useState('');
    const [err, setErr] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    const [admin, setAdmin] = useState(false);

    useEffect(() => {
        currentStudent()
            .then((s) => {
                if (!s) return;
                setMe(s);
                setStudent(s);
                rememberUsername(s.username);
                amAdmin().then(setAdmin).catch(() => undefined);
                pullProgress(s).catch(() => undefined);
            })
            .catch(() => undefined);
    }, []);

    async function go() {
        setErr(null);
        const bad = validUsername(name);
        if (bad === 'short') {
            setErr(t.authShortUser);
            return;
        }
        if (bad === 'chars') {
            setErr(t.authChars);
            return;
        }
        if (pass.length < 6) {
            setErr(t.authShortPass);
            return;
        }
        setBusy(true);
        try {
            if (mode === 'up' && (await usernameExists(name))) {
                setErr(t.authTaken);
                setBusy(false);
                return;
            }
            if (mode === 'reset') {
                const verdict = await resetPassword(name, code, pass);
                if (verdict === 'ok') {
                    setOk(t.recoverOk);
                    setMode('in');
                    setPass('');
                } else if (verdict === 'no_account') setErr(t.recoverNoAccount);
                else if (verdict === 'locked') setErr(t.recoverLocked);
                else if (verdict === 'weak') setErr(t.authShortPass);
                else setErr(t.recoverBad);
                setBusy(false);
                return;
            }
            const s = mode === 'in' ? await signIn(name, pass) : await signUp(name, pass);
            setStudent(s);
            setMe(s);
            rememberUsername(s.username);
            amAdmin().then(setAdmin).catch(() => undefined);
            await pullProgress(s).catch(() => undefined);
            setOpen(false);
            setPass('');
            if (mode === 'up') {
                const rc = makeRecoveryCode();
                saveRecoveryCode(rc).catch(() => undefined);
                setFresh(rc);
            }
        } catch (e) {
            const msg = String((e as Error)?.message || '');
            if (/already registered|already exists|duplicate/i.test(msg)) setErr(t.authTaken);
            else if (/at least 6|password should be/i.test(msg)) setErr(t.authShortPass);
            else if (/rate limit|too many/i.test(msg)) setErr(t.authWait);
            else if (mode === 'in') {
                const exists = await usernameExists(name).catch(() => true);
                if (!exists) {
                    setErr(t.authNoAccount);
                    setMode('up');
                } else {
                    setErr(t.authBad);
                }
            } else setErr(t.authBad);
        }
        setBusy(false);
    }

    if (fresh) {
        return (
            <span className="p2-auth is-in">
                <span className="p2-auth-name">{me?.username}</span>
                <div className="p2-auth-panel is-code" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                    <strong className="p2-code-title">{t.codeSavedTitle}</strong>
                    <code className="p2-code">{fresh}</code>
                    <p className="p2-auth-note">{t.codeSavedNote}</p>
                    <button type="button" className="p2-btn p2-auth-go" onClick={() => setFresh(null)}>OK</button>
                </div>
            </span>
        );
    }

    if (me) {
        return (
            <span className="p2-auth is-in">
                <span className="p2-auth-name" title={t.authSaved}>{me.username}</span>
                {admin && (
                    <a className="p2-auth-btn is-admin" href="?v=admin">
                        {t.admin}
                    </a>
                )}
                <button
                    type="button"
                    className="p2-auth-btn"
                    onClick={() => {
                        setStudent(null);
                        setMe(null);
                        setAdmin(false);
                        rememberUsername(null);
                        signOut().catch(() => undefined);
                    }}
                >
                    {t.signOut}
                </button>
            </span>
        );
    }

    return (
        <span className="p2-auth">
            <button type="button" className="p2-auth-btn" onClick={() => setOpen(!open)}>
                {t.login}
            </button>
            {open && (
                <div className="p2-auth-panel" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                    <div className="p2-auth-tabs">
                        <button type="button" className={mode !== 'up' ? 'is-on' : ''} onClick={() => { setMode('in'); setErr(null); setOk(null); }}>{t.login}</button>
                        <button type="button" className={mode === 'up' ? 'is-on' : ''} onClick={() => { setMode('up'); setErr(null); setOk(null); }}>{t.signup}</button>
                    </div>
                    <label className="p2-auth-field">
                        <span>{t.usernameLabel}</span>
                        <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="username" />
                    </label>
                    {mode === 'reset' && (
                        <label className="p2-auth-field">
                            <span>{t.codeLabel}</span>
                            <input value={code} onChange={(e) => setCode(e.target.value)} autoComplete="one-time-code" />
                        </label>
                    )}
                    <label className="p2-auth-field">
                        <span>{mode === 'reset' ? t.newPassLabel : t.passwordLabel}</span>
                        <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} autoComplete={mode === 'reset' ? 'new-password' : 'current-password'} />
                    </label>
                    <p className="p2-auth-note">{t.authNote}</p>
                    {err && <p className="p2-auth-err">{err}</p>}
                    {ok && <p className="p2-auth-ok">{ok}</p>}
                    <button
                        type="button"
                        className="p2-btn p2-auth-go"
                        disabled={busy}
                        aria-busy={busy}
                        onClick={go}
                    >
                        {busy ? (
                            <>
                                <span className="p2-spin" aria-hidden="true" />
                                {mode === 'in' ? t.login : mode === 'up' ? t.signup : t.recover}
                            </>
                        ) : mode === 'in' ? (
                            t.login
                        ) : mode === 'up' ? (
                            t.signup
                        ) : (
                            t.recover
                        )}
                    </button>
                    {mode === 'in' && (
                        <button type="button" className="p2-auth-link" onClick={() => { setMode('reset'); setErr(null); }}>
                            {t.forgot}
                        </button>
                    )}
                    {mode === 'reset' && (
                        <button type="button" className="p2-auth-link" onClick={() => { setMode('in'); setErr(null); }}>
                            {t.login}
                        </button>
                    )}
                </div>
            )}
        </span>
    );
}

function TopBar({
    route,
    lang,
    onMode,
    onLang,
    onHome,
    sound,
    onSound,
    theme,
    mode,
    onMode2,
    onTheme,
    themeId,
    onThemeId,
    avatarId,
    onAvatar,
    stage,
    styleMode,
    stylePicked,
    onSaved,
    onCards,
    onPlan,
    onStyle,
    onGuide,
    onRail,
    onGames,
    onMistakes,
    onReport,
}: {
    route: Route;
    lang: Lang;
    onMode: (m: Mode) => void;
    onLang: (l: Lang) => void;
    onHome: () => void;
    sound: boolean;
    onSound: (v: boolean) => void;
    theme: 'dark' | 'light';
    mode: ColorMode;
    onMode2: (m: ColorMode) => void;
    onTheme: () => void;
    themeId: ThemeId;
    onThemeId: (id: ThemeId) => void;
    avatarId: AvatarId | null;
    onAvatar: (id: AvatarId) => void;
    stage: string;
    styleMode: StyleMode;
    stylePicked: boolean;
    onSaved: () => void;
    onCards: () => void;
    onPlan: () => void;
    onStyle: (m: StyleMode | null) => void;
    onLesson: (subject: string, lesson: string) => void;
    onGuide: () => void;
    onRail: () => void;
    onGames: () => void;
    onMistakes: () => void;
    onReport: () => void;
}) {
    const t = T[lang];
    const [menu, setMenu] = useState(false);
    /* Search lives in the bar itself: the control swaps the bar's row for a field
       and a results list, so the caret is in the field the moment it appears. */
    const [searchOpen, setSearchOpen] = useState(false);
    const [sq, setSq] = useState('');
    const needle = sq.trim().toLowerCase();
    const found = needle.length >= 2
        ? searchRows(lang)
              .filter((r) => r.hay.indexOf(needle) >= 0)
              .slice(0, 8)
              .map((r) => r.hit)
        : [];
    return (
        <div className="p2-top">
            <div className="p2-top-in">
                <button type="button" className="p2-brand" onClick={onHome} aria-label={t.allSubjects}>
                    <span className="p2-mark" aria-hidden="true">{lang === 'ar' ? 'د' : 'D'}</span>
                    <span className="p2-brand-txt">
                        <strong>{t.brandName}</strong>
                        <small>{t.brandSub}</small>
                    </span>
                </button>
                <div className="p2-seg p2-seg-3" role="tablist" aria-label="Section">
                    <span
                        className="p2-seg-pill"
                        style={{ transform: `translateX(${SEG_ORDER.indexOf(route.mode) * 100}%)` }}
                        aria-hidden="true"
                    />
                    {SEG_ORDER.map((m) => (
                        <button
                            key={m}
                            type="button"
                            role="tab"
                            aria-selected={route.mode === m}
                            className={`p2-seg-btn${route.mode === m ? ' is-on' : ''}`}
                            onClick={() => onMode(m)}
                        >
                            <span className="p2-seg-ar">{m === 'explain' ? t.explain : m === 'solve' ? t.solve : t.exams}</span>
                        </button>
                    ))}
                </div>
                <button
                    type="button"
                    className="p2-search-btn"
                    onClick={() => { setSearchOpen(true); setSq(''); }}
                    aria-label={t.searchPlaceholder}
                    title={t.searchPlaceholder}
                >
                    <span aria-hidden="true">⌕</span>
                </button>
                <button
                    type="button"
                    className="p2-menu-btn"
                    onClick={() => setMenu(true)}
                    aria-label={t.menuLabel}
                    aria-expanded={menu}
                    title={t.menuLabel}
                >
                    <span aria-hidden="true">⋮</span>
                </button>
            </div>

            {searchOpen && (
                <div className="p2-topsearch" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                    <div className="p2-topsearch-in">
                        <span aria-hidden="true">⌕</span>
                        <input
                            autoFocus
                            type="search"
                            value={sq}
                            onChange={(ev) => setSq(ev.target.value)}
                            onKeyDown={(ev) => {
                                if (ev.key === 'Escape') { setSearchOpen(false); setSq(''); }
                                if (ev.key === 'Enter' && found[0]) {
                                    onLesson(found[0].subject, found[0].lesson);
                                    setSearchOpen(false);
                                    setSq('');
                                }
                            }}
                            placeholder={t.searchPlaceholder}
                            aria-label={t.searchPlaceholder}
                        />
                        <button
                            type="button"
                            className="p2-topsearch-x"
                            onClick={() => { setSearchOpen(false); setSq(''); }}
                            aria-label={t.closeLabel}
                        >
                            ✕
                        </button>
                    </div>
                    {needle.length >= 2 && (
                        found.length === 0 ? (
                            <p className="p2-empty">{t.searchEmpty}</p>
                        ) : (
                            <ul className="p2-topsearch-list">
                                {found.map((h) => (
                                    <li key={h.key}>
                                        <button
                                            type="button"
                                            className="p2-hit"
                                            onClick={() => { onLesson(h.subject, h.lesson); setSearchOpen(false); setSq(''); }}
                                        >
                                            <span className="p2-hit-glyph" aria-hidden="true">{h.glyph}</span>
                                            <span className="p2-hit-main">
                                                <span className="p2-hit-title">{h.title}</span>
                                                <span className="p2-hit-sub">{h.subjectName} · {h.unitTitle}</span>
                                            </span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )
                    )}
                </div>
            )}

            {menu && (
                <div className="p2-modal p2-menu-wrap" role="dialog" aria-modal="true" onClick={() => setMenu(false)}>
                    <div className="p2-menu" dir={lang === 'ar' ? 'rtl' : 'ltr'} onClick={(ev) => ev.stopPropagation()}>
                        <div className="p2-menu-hero">
                            <img
                                className="p2-menu-hero-av"
                                src={avatarArt(avatarId || AVATARS[0].id, stage)}
                                alt=""
                                width={56}
                                height={56}
                            />
                        </div>
                        <div className="p2-menu-top">
                            <strong>{t.menuTitle}</strong>
                            <button type="button" className="p2-icon-btn" onClick={() => setMenu(false)} aria-label={t.closeLabel}>
                                ✕
                            </button>
                        </div>

                        <div className="p2-menu-row">
                            <span>{t.allSubjects}</span>
                            <button type="button" className="p2-menu-pill" onClick={() => { setMenu(false); onRail(); }}>
                                ☰
                            </button>
                        </div>
                        <div className="p2-menu-row">
                            <span>{t.reportTitle}</span>
                            <button type="button" className="p2-menu-pill" onClick={() => { setMenu(false); onReport(); }}>
                                ▤
                            </button>
                        </div>
                        <div className="p2-menu-row">
                            <span>{t.mistakesTitle}</span>
                            <button type="button" className="p2-menu-pill" onClick={() => { setMenu(false); onMistakes(); }}>
                                ✗
                            </button>
                        </div>
                        <div className="p2-menu-row">
                            <span>{t.gamesTitle}</span>
                            <button type="button" className="p2-menu-pill" onClick={() => { setMenu(false); onGames(); }}>
                                ✦
                            </button>
                        </div>

                        <AuthBar lang={lang} />

                        <div className="p2-menu-row">
                            <span>{t.langSwitch}</span>
                            <button type="button" className="p2-menu-pill" onClick={() => onLang(lang === 'ar' ? 'en' : 'ar')}>
                                {lang === 'ar' ? 'EN' : 'ع'}
                            </button>
                        </div>
                        <div className="p2-menu-row">
                            <span>{t.soundOn}</span>
                            <button
                                type="button"
                                className={`p2-menu-pill${sound ? ' is-on' : ''}`}
                                aria-pressed={sound}
                                onClick={() => onSound(!sound)}
                            >
                                {sound ? '♪' : '×'}
                            </button>
                        </div>
                        <div className="p2-menu-row p2-menu-mode">
                            <span>{lang === 'ar' ? 'الوضع' : 'Appearance'}</span>
                            <div className="p2-sw-row" role="group" aria-label={lang === 'ar' ? 'الوضع' : 'Appearance'}>
                                {([
                                    { id: 'light' as ColorMode, ar: 'فاتح', en: 'Light', glyph: '☀' },
                                    { id: 'dark' as ColorMode, ar: 'غامق', en: 'Dark', glyph: '☾' },
                                    { id: 'system' as ColorMode, ar: 'النظام', en: 'System', glyph: '⚙' },
                                ]).map((m) => (
                                    <button
                                        key={m.id}
                                        type="button"
                                        className={`p2-style-pill${mode === m.id ? ' is-on' : ''}`}
                                        aria-pressed={mode === m.id}
                                        onClick={() => onMode2(m.id)}
                                    >
                                        <span aria-hidden="true">{m.glyph}</span> {lang === 'ar' ? m.ar : m.en}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="p2-menu-row p2-menu-avatars">
                            <span>{lang === 'ar' ? 'الشخصية' : 'Character'}</span>
                            <div className="p2-av-row" role="group" aria-label={lang === 'ar' ? 'الشخصية' : 'Character'}>
                                {AVATARS.map((av) => (
                                    <button
                                        key={av.id}
                                        type="button"
                                        className={`p2-av-pick${avatarId === av.id ? ' is-on' : ''}`}
                                        aria-pressed={avatarId === av.id}
                                        aria-label={lang === 'ar' ? av.ar : av.en}
                                        title={lang === 'ar' ? av.ar : av.en}
                                        onClick={() => onAvatar(av.id)}
                                    >
                                        <img src={avatarArt(av.id, stage)} alt="" width={44} height={44} loading="lazy" />
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="p2-menu-row p2-menu-style">
                            <span>{lang === 'ar' ? 'شكل الموقع' : 'Look & feel'}</span>
                            <div className="p2-sw-row" role="group" aria-label={lang === 'ar' ? 'شكل الموقع' : 'Look & feel'}>
                                <button
                                    type="button"
                                    className={`p2-style-pill${!stylePicked ? ' is-on' : ''}`}
                                    aria-pressed={!stylePicked}
                                    onClick={() => onStyle(null)}
                                >
                                    {lang === 'ar' ? 'تلقائي' : 'Auto'}
                                </button>
                                {STYLE_MODES.map((m) => (
                                    <button
                                        key={m.id}
                                        type="button"
                                        className={`p2-style-pill${stylePicked && styleMode === m.id ? ' is-on' : ''}`}
                                        aria-pressed={stylePicked && styleMode === m.id}
                                        onClick={() => onStyle(m.id)}
                                    >
                                        {lang === 'ar' ? m.ar : m.en}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="p2-menu-row">
                            <span>{lang === 'ar' ? 'المخطط' : 'Planner'}</span>
                            <button type="button" className="p2-menu-pill" onClick={onPlan}>
                                ▦
                            </button>
                        </div>
                        <div className="p2-menu-row">
                            <span>{lang === 'ar' ? 'الفلاش كاردز' : 'Flashcards'}</span>
                            <button type="button" className="p2-menu-pill" onClick={onCards}>
                                ▤
                            </button>
                        </div>
                        <div className="p2-menu-row">
                            <span>{lang === 'ar' ? 'المحفوظات' : 'Bookmarks'}</span>
                            <button type="button" className="p2-menu-pill" onClick={onSaved}>
                                ★
                            </button>
                        </div>
                        <div className="p2-menu-row p2-menu-guide">
                            <span>{lang === 'ar' ? 'المساعدة' : 'Help'}</span>
                            <button type="button" className="p2-menu-pill" onClick={onGuide}>
                                {lang === 'ar' ? 'ساعدني' : 'Guide me'}
                            </button>
                        </div>
                        <div className="p2-menu-row p2-menu-themes">
                            <span>{lang === 'ar' ? 'الثيم' : 'Theme'}</span>
                            <div className="p2-sw-row" role="group" aria-label={lang === 'ar' ? 'الثيم' : 'Theme'}>
                                {THEMES.map((th) => (
                                    <button
                                        key={th.id}
                                        type="button"
                                        className={`p2-sw${themeId === th.id ? ' is-on' : ''}`}
                                        style={{ background: `linear-gradient(135deg, ${th.swatch[0]}, ${th.swatch[1]})` }}
                                        aria-label={lang === 'ar' ? th.ar : th.en}
                                        aria-pressed={themeId === th.id}
                                        title={lang === 'ar' ? th.ar : th.en}
                                        onClick={() => onThemeId(th.id)}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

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
            {/* launch animation: the bar traces a square around the dot, the dot
                bounces, then the wordmark lands. Plays once, never loops. */}
            <div className="p2-launch" aria-hidden="true">
                <span className="p2-launch-dot" />
                <span className="p2-launch-bar" />
            </div>
            <h1 className="p2-splash-name p2-launch-word">DAHDOHY</h1>
            <p className="p2-splash-sub p2-launch-word p2-launch-word-2">{t.brandName}</p>
            <p className="p2-splash-sub">{t.brandSub}</p>
            <p className="p2-splash-line">{t.splashLine}</p>
            <div className="p2-splash-bar" aria-hidden="true"><span /></div>
        </div>
    );
}

/* ---------- home ---------- */

function Home({
    route,
    lang,
    avatar,
    stage,
    onOpen,
    onDash,
    onLesson,
    profile,
    onGrade,
    onRail,
    onBooks,
    onDaily,
    guide,
    onGuideOff,
}: {
    route: Route;
    lang: Lang;
    avatar: AvatarId | null;
    stage: string;
    onOpen: (id: string) => void;
    onDash: () => void;
    onLesson: (subject: string, lesson: string) => void;
    profile: Profile;
    onGrade: () => void;
    onRail: () => void;
    onBooks: () => void;
    onDaily: () => void;
    guide: boolean;
    onGuideOff: () => void;
}) {
    const { data } = useAnswers();
    const t = T[lang];
    const solve = route.mode === 'solve';
    const [me] = useState<string | null>(() => rememberedUsername());
    const last = useMemo<{ subject: Subject; lesson: Lesson } | null>(() => {
        try {
            const raw = localStorage.getItem('p2-last:v1');
            if (!raw) return null;
            const [sid, lid] = raw.split(':');
            const sub = subjects.find((x) => x.id === sid);
            const les = sub && sub.units.flatMap((u) => u.lessons).find((l) => l.id === lid);
            return sub && les ? { subject: sub, lesson: les } : null;
        } catch (e) {
            return null;
        }
    }, [subjects]);

    const lessonCount = subjects.reduce((n, s) => n + s.units.reduce((m, u) => m + u.lessons.length, 0), 0);
    const qCount = subjects.reduce(
        (n, s) => n + s.units.reduce((m, u) => m + u.lessons.reduce((k, l) => k + l.qs.length, 0), 0),
        0,
    );

    const totals = useMemo(() => {
        let done = 0;
        let total = 0;
        let points = 0;
        subjects.forEach((s) => {
            const st = subjectStats(s, data);
            done += st.done;
            total += st.total;
            points += st.points;
        });
        return { done, total, points };
    }, [data]);
    const { done, total, points } = totals;
    const answeredLessons = subjects.reduce(
        (n, s) => n + s.units.reduce((m, u) => m + u.lessons.filter((l) => lessonStats(l, data).done > 0).length, 0),
        0,
    );
    const pct = total ? Math.round((points / total) * 100) : 0;

    return (
        <div className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <header className="p2-hero">
                <div className="p2-hero-glow" aria-hidden="true" />
                <div className="p2-hero-top">
                    <div className="p2-hero-art" aria-hidden="true">
                        {avatar ? (
                            <img
                                className="p2-hero-avatar"
                                src={avatarArt(avatar, stage)}
                                alt=""
                                width={512}
                                height={512}
                                decoding="async"
                            />
                        ) : (
                            <span className="p2-hero-mark">{lang === 'ar' ? 'د' : 'D'}</span>
                        )}
                    </div>
                    <div className="p2-hero-copy">
                        <p className="p2-hero-kicker">{me ? t.welcomeBack : t.homeKicker}</p>
                        <h1 className="p2-hero-name">{me ? me : t.brandName}</h1>
                        <p className="p2-hero-sub">
                            {lang === 'ar'
                                ? `منصة مذاكرة · ${profileLabel(profile, lang)} · الترم الأول`
                                : `Study platform · ${profileLabel(profile, lang)} · Term 1`}
                        </p>
                    </div>
                    <div className="p2-ring" aria-hidden="true">
                        <svg viewBox="0 0 44 44">
                            <circle cx="22" cy="22" r="18" className="p2-ring-bg" />
                            <circle
                                cx="22"
                                cy="22"
                                r="18"
                                className="p2-ring-fg"
                                style={{ strokeDasharray: `${(pct / 100) * 113} 113` }}
                            />
                        </svg>
                        <span>{pct}%</span>
                    </div>
                </div>

                <div className="p2-hero-stats">
                    <span><strong>{answeredLessons}</strong> {t.statLessonsDone}</span>
                    <span><strong>{done}</strong> {t.statAnswered}</span>
                    <span><strong>{lessonCount}</strong> {t.statLessons}</span>
                    <span><strong>{qCount}</strong> {t.statQuestions}</span>
                </div>

                {solve && <Bar done={done} total={total} />}

                <div className="p2-hero-actions">
                    <button type="button" className="p2-hero-dash" onClick={onDash}>
                        <span aria-hidden="true">◧</span> {t.dashOpen}
                    </button>
                    <button type="button" className="p2-grade-chip" onClick={onGrade}>
                        <span aria-hidden="true">◈</span> {profileLabel(profile, lang)}
                    </button>
                    <button type="button" className="p2-grade-chip" onClick={onBooks}>
                        <span aria-hidden="true">▤</span> {t.booksBtn}
                    </button>
                    <button type="button" className="p2-grade-chip p2-rail-open-btn" onClick={onRail}>
                        <span aria-hidden="true">☰</span> {t.railOpen}
                    </button>
                </div>
            </header>

            {guide && (
                <div className="p2-bubble p2-bubble-guide" role="status">
                    <img className="p2-bubble-av" src={avatarArt(avatar || AVATARS[0].id, stage)} alt="" width={56} height={56} />
                    <div className="p2-bubble-body">
                        <p className="p2-bubble-text">
                            {!profile.grade
                                ? lang === 'ar'
                                    ? 'اختار صفك الأول عشان أجهّزلك موادك.'
                                    : 'Pick your grade first so I can set up your subjects.'
                                : answeredLessons === 0
                                  ? lang === 'ar'
                                      ? 'افتح مادة وابدأ أول درس — هقف معاك خطوة بخطوة.'
                                      : 'Open a subject and start the first lesson — I will walk you through it.'
                                  : lang === 'ar'
                                    ? 'جاوب أول سؤال، وبعدها أوريك «حل» و«امتحانات» و«أخطائي».'
                                    : 'Answer the first question, then I will show you Solve, Exams and Mistakes.'}
                        </p>
                        <div className="p2-bubble-actions">
                            <button
                                type="button"
                                className="p2-btn"
                                onClick={() => {
                                    if (!profile.grade) onGrade();
                                    else if (answeredLessons === 0) onOpen(subjects[0]?.id || '');
                                    else if (last) onOpen(last.subject.id);
                                    else onOpen(subjects[0]?.id || '');
                                }}
                            >
                                {!profile.grade
                                    ? lang === 'ar'
                                        ? 'اختار الصف'
                                        : 'Pick grade'
                                    : lang === 'ar'
                                      ? 'يلا نبدأ'
                                      : "Let's go"}
                            </button>
                            <button type="button" className="p2-btn-ghost" onClick={onGuideOff}>
                                {lang === 'ar' ? 'أنا عارف طريقي' : 'I know my way'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {last && (
                <button
                    type="button"
                    className="p2-continue"
                    style={{ '--ac': last.subject.accent, '--ac2': last.subject.accent2 } as React.CSSProperties}
                    onClick={() => onOpen(last.subject.id)}
                >
                    <span className="p2-continue-label">{t.continueLearning}</span>
                    <span className="p2-continue-title">{lessonText(last.lesson, last.subject, lang).t.title}</span>
                    <span className="p2-continue-sub">
                        {lang === 'ar' ? last.subject.nameAr : last.subject.name} · {lessonNo(last.lesson.n, lang)}
                    </span>
                    <Ico />
                </button>
            )}

            <DailyGoal lang={lang} />

            <DailyChallengeCard lang={lang} onStart={onDaily} />

            <MyNotes lang={lang} onLesson={onLesson} />
            <Recommended lang={lang} data={data} onLesson={onLesson} />


            <h2 className="p2-section-title">{solve ? t.homeSolveTitle : t.homeExplainTitle}</h2>

            <div className="p2-grid">
                {subjects.map((s) => {
                    const lessons = s.units.reduce((m, u) => m + u.lessons.length, 0);
                    const st = subjectStats(s, data);
                    const primary = lang === 'ar' ? s.nameAr : s.name;
                    const secondary = lang === 'ar' ? s.name : s.nameAr;
                    const spct = st.total ? Math.round((st.points / st.total) * 100) : 0;
                    return (
                        <button
                            key={s.id}
                            type="button"
                            className="p2-subj"
                            style={{ '--ac': s.accent, '--ac2': s.accent2 } as React.CSSProperties}
                            onClick={() => onOpen(s.id)}
                        >
                            <span className="p2-subj-glow" aria-hidden="true" />
                            <span className={`p2-subj-glyph${subjectGlyph(s, lang).length > 1 ? ' is-word' : ''}`} aria-hidden="true">{subjectGlyph(s, lang)}</span>
                            <span className="p2-subj-body">
                                <span className="p2-subj-name">{primary}</span>
                                <span className="p2-subj-ar">{secondary}</span>
                                <span className="p2-subj-meta">
                                    {s.units.length} {t.units} · {lessons} {t.lessons}
                                </span>
                                <span className="p2-subj-prog">
                                    <Bar done={st.done} total={st.total} />
                                    <span className="p2-subj-prog-txt" dir="ltr">{st.done} / {st.total}</span>
                                    <span className="p2-subj-score">{spct}%</span>
                                </span>
                            </span>
                            <span className="p2-subj-arrow" aria-hidden="true"><Ico /></span>
                        </button>
                    );
                })}
            </div>

            {solve && <AnswersCard lang={lang} />}

            <p className="p2-foot">{t.homeFoot}</p>
        </div>
    );
}

/* ---------- subject ---------- */

function SubjectView({
    subject,
    route,
    lang,
    onOpen,
    onBack,
}: {
    subject: Subject;
    route: Route;
    lang: Lang;
    onOpen: (lessonId: string) => void;
    onBack: () => void;
}) {
    const { data } = useAnswers();
    const t = T[lang];
    const solve = route.mode === 'solve';
    const lessons = subject.units.reduce((m, u) => m + u.lessons.length, 0);
    const st = subjectStats(subject, data);
    const primary = lang === 'ar' ? subject.nameAr : subject.name;
    const secondary = lang === 'ar' ? subject.name : subject.nameAr;
    const [openUnits, setOpenUnits] = useState<number[]>(() =>
        subject.units.map((u) => u.n).filter((n) => typeof n === 'number'),
    );
    const toggleUnit = (n: number) =>
        setOpenUnits((cur) => (cur.includes(n) ? cur.filter((x) => x !== n) : [...cur, n]));

    return (
        <div
            className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`}
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            style={{ '--ac': subject.accent, '--ac2': subject.accent2 } as React.CSSProperties}
        >
            <button type="button" className="p2-back" onClick={onBack}>
                <Ico back /> {t.allSubjects}
            </button>

            <header className="p2-subj-hero">
                <span className="p2-subj-hero-glow" aria-hidden="true" />
                <span className={`p2-subj-glyph p2-subj-glyph-lg${subjectGlyph(subject, lang).length > 1 ? ' is-word' : ''}`} aria-hidden="true">{subjectGlyph(subject, lang)}</span>
                <div className="p2-subj-hero-body">
                    <h1 className="p2-h1">{primary}</h1>
                    <p className="p2-h1-ar" dir={lang === 'ar' ? 'ltr' : 'rtl'}>{secondary}</p>
                    <p className="p2-subj-blurb">{lang === 'en' && subject.blurbEn ? subject.blurbEn : subject.blurb}</p>
                    <p className="p2-subj-meta2">
                        {subject.units.length} {t.units} · {lessons} {t.lessons}
                        {solve ? ` · ${t.answeredOf(st.done, st.total)}` : ''}
                    </p>
                    {solve && (
                        <div className="p2-subj-hero-prog">
                            <Bar done={st.done} total={st.total} />
                            <span className="p2-subj-hero-pct">
                                {st.total ? Math.round((st.points / st.total) * 100) : 0}%
                            </span>
                        </div>
                    )}
                </div>
            </header>

            {subject.bookUrl && (
                <a className="p2-book" href={subject.bookUrl} target="_blank" rel="noreferrer">
                    <span aria-hidden="true">▤</span>
                    <span>
                        <strong>{t.officialBook}</strong>
                        <small>{subject.book}</small>
                    </span>
                </a>
            )}

            {subject.units.map((u, ui) => {
                const open = openUnits.includes(u.n);
                const uDone = u.lessons.reduce((n, l) => n + lessonStats(l, data).done, 0);
                const uTotal = u.lessons.reduce((n, l) => n + l.qs.length, 0);
                return (
                    <section className={`p2-card p2-unit${open ? ' is-open' : ''}`} key={u.n}>
                        <button
                            type="button"
                            className="p2-unit-head"
                            aria-expanded={open}
                            onClick={() => toggleUnit(u.n)}
                        >
                            <span className="p2-unit-num">{u.n}</span>
                            <span className="p2-unit-head-body">
                                <span className="p2-h2">
                                    {t.unit} {u.n} · {unitText(u, lang).title}
                                </span>
                                <span className="p2-unit-blurb">{unitText(u, lang).blurb}</span>
                                <span className="p2-unit-meta">
                                    {u.lessons.length} {t.lessons}
                                    {solve && uTotal > 0 ? ` · ${uDone}/${uTotal}` : ''}
                                </span>
                            </span>
                            <span className={`p2-chev p2-unit-chev${open ? ' is-open' : ''}`} aria-hidden="true">▾</span>
                        </button>

                        {open && (
                            <ul className="p2-lessons">
                                {u.lessons.map((l) => {
                                    const ls = lessonStats(l, data);
                                    const title = lang === 'ar' && l.ar ? l.ar.title : lang === 'en' && l.en ? l.en.title : l.title;
                                    const state = ls.done === 0 ? 'idle' : ls.done >= ls.total ? 'done' : 'part';
                                    return (
                                        <li key={l.id}>
                                            <button type="button" className={`p2-lesson is-${state}`} onClick={() => onOpen(l.id)}>
                                                <span className="p2-lesson-dot" aria-hidden="true" />
                                                <span className="p2-lesson-main">
                                                    <span className="p2-lesson-n">{lessonNo(l.n, lang)}</span>
                                                    <span className="p2-lesson-t">{title}</span>
                                                </span>
                                                <span className="p2-lesson-side">
                                                    {solve ? (
                                                        <span className="p2-lesson-prog">
                                                            <Bar done={ls.done} total={ls.total} />
                                                            <span>{ls.done}/{ls.total}</span>
                                                        </span>
                                                    ) : (
                                                        <span className="p2-lesson-go"><Ico /></span>
                                                    )}
                                                </span>
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                    </section>
                );
            })}
        </div>
    );
}

/* ---------- video ---------- */

function VideoCard({ v, lang }: { v: NonNullable<Lesson['video']>; lang: Lang }) {
    const t = T[lang];
    const href = `https://drive.google.com/file/d/${v.id}/view`;
    return (
        <section className="p2-card p2-video">
            <div className="p2-video-in">
                <a className="p2-video-poster" href={href} target="_blank" rel="noreferrer">
                    <span className="p2-video-play" aria-hidden="true"><Ico play /></span>
                    <span className="p2-video-t">{v.title}</span>
                    {v.meta && <span className="p2-video-meta">{v.meta}</span>}
                    <span className="p2-video-open">{t.videoOpen}</span>
                </a>
            </div>
            <div className="p2-video-foot">{t.videoNote}</div>
        </section>
    );
}

/* ---------- question ---------- */

function Question({ q, index, lessonId, lang, submitted }: { q: Q; index: number; lessonId: string; lang: Lang; submitted: boolean }) {
    const { data } = useAnswers();
    const t = T[lang];
    const k = key(lessonId, index);
    const raw = data[k] || '';
    const [open, setOpen] = useState(false);
    const [showHint, setShowHint] = useState(false);
    const [graded, setGraded] = useState<number | null>(() => {
        const g = loadGrades()[k];
        return typeof g === 'number' ? g : null;
    });
    const [locked, setLocked] = useState<boolean>(() => !!loadLocked()[k]);
    const [qMarked, setQMarked] = useState<boolean>(() => isQMarked(`${lessonId}:${index}`));

    const isChoice = q.k === 'mcq' || q.k === 'tf';
    const picked = isChoice && raw !== '' ? Number(raw) : null;
    const correct = q.k === 'mcq' ? q.a : q.k === 'tf' ? (q.a ? 0 : 1) : -1;
    const answerText = q.k === 'mcq' ? `${LETTERS[q.a]}. ${q.o[q.a]}` : q.k === 'tf' ? (q.a ? t.trueLabel : t.falseLabel) : q.a;
    const done = isChoice ? picked !== null : raw.length > 0;

    return (
        <div className={`p2-q${done ? ' is-done' : ''}`}>
            <div className="p2-q-head">
                <span className="p2-q-num">{index + 1}</span>
                <p className="p2-q-text">{q.q}</p>
                <button
                    type="button"
                    className={`p2-q-star${qMarked ? ' is-on' : ''}`}
                    aria-pressed={qMarked}
                    aria-label={lang === 'ar' ? 'احفظ السؤال' : 'Save this question'}
                    title={lang === 'ar' ? 'احفظ السؤال' : 'Save this question'}
                    onClick={() => setQMarked(toggleQMark(`${lessonId}:${index}`))}
                >
                    <span aria-hidden="true">★</span>
                </button>
            </div>

            {q.k === 'mcq' && (
                <div className="p2-opts">
                    {q.o.map((opt, i) => {
                        const state = picked === null ? '' : i === correct ? ' is-right' : i === picked ? ' is-wrong' : '';
                        return (
                            <button
                                key={i}
                                type="button"
                                className={`p2-opt${state}`}
                                aria-pressed={picked === i}
                                disabled={picked !== null}
                                onClick={() => {
                                    if (picked !== null) return;
                                    setAnswer(k, String(i));
                                    queueWrite(k, { answer: String(i) });
                                }}
                            >
                                <span className="p2-opt-letter">{LETTERS[i] || i + 1}</span>
                                <span className="p2-opt-text">{opt}</span>
                            </button>
                        );
                    })}
                </div>
            )}

            {q.k === 'tf' && (
                <div className="p2-opts p2-opts-tf">
                    {[t.trueLabel, t.falseLabel].map((opt, i) => {
                        const state = picked === null ? '' : i === correct ? ' is-right' : i === picked ? ' is-wrong' : '';
                        return (
                            <button
                                key={opt}
                                type="button"
                                className={`p2-opt${state}`}
                                aria-pressed={picked === i}
                                disabled={picked !== null}
                                onClick={() => {
                                    if (picked !== null) return;
                                    setAnswer(k, String(i));
                                    queueWrite(k, { answer: String(i) });
                                }}
                            >
                                <span className="p2-opt-text">{opt}</span>
                            </button>
                        );
                    })}
                </div>
            )}

            {isChoice && picked !== null && (
                <p className={`p2-q-res${submitted ? (picked === correct ? ' is-right' : ' is-wrong') : ''}`}>
                    {submitted ? (picked === correct ? t.correctChip : t.wrongChip) : t.lockedNote}
                    {submitted && <span className="p2-q-res-note">{t.lockedNote}</span>}
                </p>
            )}

            {isChoice && picked !== null && picked === correct && <Reaction kind="correct" />}
            {isChoice && picked !== null && picked !== correct && <Reaction kind="wrong" />}

            {!isChoice && (
                <div className="p2-answer-box">
                    <textarea
                        className="p2-input p2-input-answer"
                        rows={2}
                        value={raw}
                        placeholder={locked ? t.lockedNote : t.placeholder}
                        aria-label={t.placeholder}
                        disabled={locked}
                        onChange={(ev) => !locked && setAnswer(k, ev.target.value)}
                    />
                    {!locked && (
                        <MicButton
                            lang={lang}
                            onText={(txt) => setAnswer(k, raw ? `${raw} ${txt}` : txt)}
                        />
                    )}
                    {locked && <span className="p2-lock-chip" aria-hidden="true">🔒</span>}
                </div>
            )}

            {!isChoice && !locked && raw.trim().length > 0 && (
                <button
                    type="button"
                    className="p2-btn p2-submit"
                    onClick={() => {
                        const sc = gradeWritten(raw, q.a);
                        saveGrade(k, sc);
                        lockAnswer(k);
                        queueWrite(k, { answer: raw, score: sc });
                        setGraded(sc);
                        setLocked(true);
                    }}
                >
                    {t.submitAnswer}
                </button>
            )}

            {!isChoice && (locked || graded !== null) && (
                <Reaction kind={graded !== null ? (graded >= 0.6 ? 'correct' : 'wrong') : 'done'} />
            )}

            {!isChoice && graded !== null && (
                <p className={`p2-q-res ${graded >= 0.6 ? 'is-right' : 'is-wrong'}`}>
                    {t.gradeChip(Math.round(graded * 10) / 10)}
                    <span className="p2-q-res-note">{t.lockedNote}</span>
                </p>
            )}

            {q.h && (
                <div className="p2-hint-wrap">
                    <button
                        type="button"
                        className={`p2-hint-btn${showHint ? ' is-open' : ''}`}
                        onClick={() => setShowHint(!showHint)}
                        aria-expanded={showHint}
                    >
                        <span className="p2-bulb" aria-hidden="true">◐</span>
                        {showHint ? t.hideHint : t.hint}
                    </button>
                    {showHint && <p className="p2-hint">{q.h}</p>}
                </div>
            )}

            <div className="p2-q-foot">
                {submitted && (
                <button
                    type="button"
                    className={`p2-reveal${open ? ' is-open' : ''}`}
                    onClick={() => setOpen(!open)}
                    aria-expanded={open}
                >
                    {open ? t.hideAnswer : t.showAnswer}
                    <span className="p2-chev" aria-hidden="true">▾</span>
                </button>
                )}
                {!isChoice && raw.length > 0 && (
                    <button type="button" className="p2-clear" onClick={() => clearAnswer(k)}>
                        {t.clear}
                    </button>
                )}
            </div>

            {submitted && open && (
                <div className="p2-answer">
                    <p><span className="p2-answer-label">{t.answerLabel} </span>{answerText}</p>
                    {q.e && <p className="p2-answer-note">{q.e}</p>}
                </div>
            )}
        </div>
    );
}

function QuestionList({ lesson, qs, lang, onSubmitted }: { lesson: Lesson; qs: Q[]; lang: Lang; onSubmitted?: () => void }) {
    const groups = KIND_ORDER.map((kd) => ({ kd, items: qs.filter((q) => q.k === kd) })).filter((g) => g.items.length);
    const { data } = useAnswers();
    const [submitted, setSubmitted] = useState<boolean>(() => isSubmitted(lesson.id));
    const t = T[lang];
    const answered = qs.reduce((n, q, i) => n + ((data[key(lesson.id, i)] || '') !== '' ? 1 : 0), 0);
    const left = qs.length - answered;
    const submit = () => {
        markSubmitted(lesson.id);
        setSubmitted(true);
        onSubmitted?.();
    };
    let counter = 0;
    return (
        <div className="p2-qs">
            {groups.map((g) => (
                <div className="p2-qgroup" key={g.kd}>
                    <h3 className="p2-h3">
                        <span className="p2-h3-en">{KIND[g.kd][lang]}</span>
                        <span className="p2-count">{g.items.length}</span>
                    </h3>
                    {g.items.map((q) => {
                        const at = counter;
                        counter += 1;
                        return <Question key={at} q={q} index={at} lessonId={lesson.id} lang={lang} submitted={submitted} />;
                    })}
                </div>
            ))}

            {!submitted && (
                <div className="p2-submit-row">
                    <button type="button" className="p2-btn" disabled={left > 0} onClick={submit}>
                        {left > 0
                            ? (lang === 'ar' ? `سلّم — باقي ${left} سؤال` : `Submit — ${left} left`)
                            : (lang === 'ar' ? 'سلّم واعرض المراجعة' : 'Submit and review')}
                    </button>
                </div>
            )}
            {submitted && (
                <p className="p2-submit-done">
                    {lang === 'ar' ? 'اتسلّمت — راجع الإجابات والسبب تحت كل سؤال' : 'Submitted — review the answers and reasons under each question'}
                </p>
            )}
        </div>
    );
}

/* ---------- lesson ---------- */

function rememberLast(subject: Subject, lesson: Lesson) {
    try {
        localStorage.setItem('p2-last:v1', `${subject.id}:${lesson.id}`);
    } catch (e) {
        /* storage may be blocked */
    }
    logActivity('lesson', `${subject.id}:${lesson.id}`, lesson.title);
}

function LessonView({
    subject,
    unit,
    lesson,
    route,
    lang,
    avatar,
    stage,
    onMode,
    onBack,
    onGo,
}: {
    subject: Subject;
    unit: Unit;
    lesson: Lesson;
    route: Route;
    lang: Lang;
    avatar: AvatarId | null;
    stage: string;
    onMode: (m: Mode) => void;
    onBack: () => void;
    onGo: (lessonId: string) => void;
}) {
    const { data, backend } = useAnswers();
    const t = T[lang];
    const solve = route.mode === 'solve';
    const { t: text, rtl, translated } = lessonText(lesson, subject, lang);
    const st = lessonStats(lesson, data);
    const flat = subject.units.flatMap((u) => u.lessons);
    const at = flat.findIndex((l) => l.id === lesson.id);
    const next = at >= 0 && at < flat.length - 1 ? flat[at + 1] : null;
    const prev = at > 0 ? flat[at - 1] : null;
    const unitTitle = unitText(unit, lang).title;
    /* Primary 4 lessons put the questions first and the explanation after them. */
    const isP4 = subject.id.startsWith('p4-');
    const [submitted, setSubmitted] = useState<boolean>(() => isSubmitted(lesson.id));
    const markId = `${subject.id}:${lesson.id}`;
    const [marked, setMarked] = useState(() => isMarked(markId));
    const [note, setNoteText] = useState(() => getNote(markId));
    const [noteSaved, setNoteSaved] = useState(false);
    useEffect(() => {
        rememberLast(subject, lesson);
        setMarked(isMarked(markId));
        setNoteText(getNote(markId));
        setNoteSaved(false);
    }, [subject.id, lesson.id]);

    const saveNote = (text: string) => {
        setNoteText(text);
        setNote(markId, text);
        setNoteSaved(true);
    };

    return (
        <div
            className={`p2-view${rtl ? ' p2-rtl' : ''}`}
            dir={rtl ? 'rtl' : 'ltr'}
            style={{ '--ac': subject.accent, '--ac2': subject.accent2 } as React.CSSProperties}
        >
            <button type="button" className="p2-back" onClick={onBack}>
                <Ico back /> {lang === 'ar' ? subject.nameAr : subject.name}
            </button>

            <header className="p2-lesson-head">
                {!solve && (
                    <img
                        className="p2-lesson-av"
                        src={avatarArt(avatar || AVATARS[0].id, stage)}
                        alt=""
                        width={52}
                        height={52}
                        decoding="async"
                    />
                )}
                <p className="p2-kicker">
                    {lang === 'ar' ? subject.nameAr : subject.name} · {t.unit} {unit.n} · {lessonNo(lesson.n, lang)}
                </p>
                <div className="p2-lesson-title-row">
                    <h1 className="p2-h1">{text.title}</h1>
                    <button
                        type="button"
                        className={`p2-star${marked ? ' is-on' : ''}`}
                        aria-pressed={marked}
                        aria-label={marked ? t.markRemove : t.markAdd}
                        title={marked ? t.markRemove : t.markAdd}
                        onClick={() => setMarked(toggleMark(markId))}
                    >
                        <span aria-hidden="true">★</span>
                    </button>
                </div>
                {!translated && (
                    <p className="p2-orig-chip">{t.originalChip(subject.lang)}</p>
                )}
                <div className="p2-lesson-meta">
                    <span>{text.terms.length} {t.terms}</span>
                    <span>{text.qs.length} {t.questions}</span>
                    {solve && <span className="p2-lesson-meta-prog">{t.answeredN(st.done, st.total)}</span>}
                    {solve && submitted && <span className="p2-score-chip">{t.scoreN(st.right, st.total)}</span>}
                    {solve && (
                        <span className={`p2-save-chip${backend === 'memory' ? ' is-off' : ''}`}>
                            {backend === 'memory' ? t.saveOff : t.autoSaved}
                        </span>
                    )}
                </div>
                {solve && <Bar done={st.done} total={st.total} />}
            </header>

            {!solve && (
                <>
                    {isP4 && (
                        <section className="p2-card p2-card-qs">
                            <h2 className="p2-h2">{lang === 'ar' ? 'الأسئلة' : 'Questions'}</h2>
                            <p className="p2-notes-hint">
                                {lang === 'ar'
                                    ? 'جاوب كل الأسئلة الأول، وبعدين دوس «سلّم» عشان تشوف المراجعة والسكور. الشرح بعد كده.'
                                    : 'Answer every question first, then press Submit to see the review and your score. The explanation comes after.'}
                            </p>
                            <QuestionList lesson={lesson} qs={text.qs} lang={lang} onSubmitted={() => setSubmitted(true)} />
                        </section>
                    )}

                    {lesson.video && <VideoCard v={lesson.video} lang={lang} />}

                    {isP4 && (
                        <h2 className="p2-h2 p2-explain-h">{lang === 'ar' ? 'الشرح' : 'Explanation'}</h2>
                    )}

                    {text.terms.length > 0 && (
                        <section className="p2-card">
                            <h2 className="p2-h2">{t.keyTerms}</h2>
                            <dl className="p2-terms" dir={rtl ? 'rtl' : 'ltr'}>
                                {text.terms.map((term) => (
                                    <div className="p2-term" key={term.t}>
                                        <dt dir="ltr">{term.t}</dt>
                                        {term.d && <dd>{term.d}</dd>}
                                    </div>
                                ))}
                            </dl>
                        </section>
                    )}

                    {text.secs.map((s, i) => (
                        <section className="p2-card" key={s.h}>
                            <h2 className="p2-h2">
                                <span className="p2-h2-num">{i + 1}</span>
                                {s.h}
                            </h2>
                            <div className="p2-prose" dir={rtl ? 'rtl' : 'ltr'}>
                                {s.p.map((p, j) => (
                                    <p key={j}>{p}</p>
                                ))}
                            </div>
                        </section>
                    ))}

                    <section className="p2-card p2-notes">
                        <h2 className="p2-h2">{t.notesTitle}</h2>
                        <textarea
                            className="p2-notes-in"
                            value={note}
                            rows={4}
                            placeholder={t.notesPh}
                            onChange={(ev) => saveNote(ev.target.value)}
                            aria-label={t.notesTitle}
                        />
                        <p className="p2-notes-hint">{noteSaved ? t.notesSaved : t.notesHint}</p>
                    </section>

                    <div className="p2-cta">
                        <button type="button" className="p2-btn" onClick={() => onMode('solve')}>
                            {t.solveCta} <Ico />
                        </button>
                    </div>

                    <div className="p2-lesson-nav">
                        {prev && (
                            <button type="button" className="p2-btn-ghost" onClick={() => onGo(prev.id)}>
                                <Ico back /> {prev.n}
                            </button>
                        )}
                        {next && (
                            <button type="button" className="p2-btn-ghost" onClick={() => onGo(next.id)}>
                                {next.n} <Ico />
                            </button>
                        )}
                    </div>
                </>
            )}

            {solve && (
                <>
                    <QuestionList lesson={lesson} qs={text.qs} lang={lang} onSubmitted={() => setSubmitted(true)} />
                    {submitted && st.total > 0 && st.done >= st.total && (
                        <section className="p2-done-card">
                            <span className="p2-done-badge" aria-hidden="true">✓</span>
                            <h2 className="p2-done-title">{t.lessonDoneTitle}</h2>
                            <p className="p2-done-score">
                                {t.scoreLabel(st.right, st.total)} · {Math.round((st.right / st.total) * 100)}%
                            </p>
                            <Reaction kind="done" />
                            <p className="p2-done-note">{t.lessonDoneNote}</p>
                            <div className="p2-done-actions">
                                <button type="button" className="p2-btn-ghost" onClick={() => onMode('explain')}>
                                    <Ico back /> {t.backToExplain}
                                </button>
                                {next && (
                                    <button type="button" className="p2-btn" onClick={() => onGo(next.id)}>
                                        {t.nextLesson} <Ico />
                                    </button>
                                )}
                            </div>
                        </section>
                    )}
                    {!(st.total > 0 && st.done >= st.total) && (
                    <div className="p2-lesson-nav">
                        <button type="button" className="p2-btn-ghost" onClick={() => onMode('explain')}>
                            <Ico back /> {t.backToExplain}
                        </button>
                        {next && (
                            <button type="button" className="p2-btn-ghost" onClick={() => onGo(next.id)}>
                                {next.n} <Ico />
                            </button>
                        )}
                    </div>
                    )}
                </>
            )}
        </div>
    );
}

/* ---------- answers ---------- */

function buildExport(data: Record<string, string>, lang: Lang): string {
    const t = T[lang];
    const lines: string[] = [`تانية إعدادي — الترم الأول · ${t.myAnswers}`, `Saved ${new Date().toLocaleString()}`, ''];
    let total = 0;
    subjects.forEach((s) => {
        const subjLines: string[] = [];
        s.units.forEach((u) => {
            u.lessons.forEach((l) => {
                const text = lessonText(l, s, lang).t;
                const lessonLines: string[] = [];
                l.qs.forEach((q, i) => {
                    const v = data[key(l.id, i)];
                    if (!v) return;
                    total += 1;
                    let mine = v;
                    if (q.k === 'mcq') mine = `${LETTERS[Number(v)] || v}. ${q.o[Number(v)] || ''}`;
                    if (q.k === 'tf') mine = Number(v) === 0 ? t.trueLabel : t.falseLabel;
                    lessonLines.push(`Q${i + 1}. ${text.qs[i]?.q || q.q}`);
                    lessonLines.push(`My answer: ${mine}`);
                    lessonLines.push('');
                });
                if (lessonLines.length) subjLines.push(`${l.n} — ${text.title}`, ...lessonLines);
            });
        });
        if (subjLines.length) lines.push(`== ${lang === 'ar' ? s.nameAr : s.name} ==`, ...subjLines);
    });
    if (total === 0) lines.push(t.noAnswersYet);
    return lines.join('\n');
}

function AnswersCard({ lang }: { lang: Lang }) {
    const { data, backend } = useAnswers();
    const t = T[lang];
    const [show, setShow] = useState(false);
    const count = Object.keys(data).length;
    const text = buildExport(data, lang);

    return (
        <section className="p2-card p2-answers">
            <h2 className="p2-h2">
                {t.myAnswers}
                <span className="p2-count">{count}</span>
            </h2>
            <p className="p2-prose p2-answers-note">
                {count === 0 ? t.answersEmpty : `${t.answersCount(count)} · ${t.savedIn(backend)}.`}
            </p>
            {backend === 'memory' && <p className="p2-warn">{t.memoryWarn}</p>}
            <div className="p2-answers-actions">
                <button type="button" className="p2-btn-sm" onClick={() => setShow(!show)}>
                    {show ? t.hideMine : t.showMine}
                </button>
                <CopyButton text={text} label={t.copyMine} variant="secondary" />
            </div>
            {show && <textarea className="p2-input p2-input-read" readOnly value={text} aria-label={t.myAnswers} />}
        </section>
    );
}

/* ---------- official books ---------- */

function BooksView({ lang, onSubject }: { lang: Lang; onSubject: (id: string) => void }) {
    const t = T[lang];
    return (
        <div className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <header className="p2-subj-head">
                <span className="p2-subj-glyph p2-subj-glyph-lg" aria-hidden="true">▤</span>
                <div>
                    <h1 className="p2-h1">{t.booksTitle}</h1>
                    <p className="p2-subj-blurb">{t.booksSub}</p>
                    <p className="p2-subj-meta2">{t.booksNote}</p>
                </div>
            </header>

            <ul className="p2-books">
                {subjects.map((s) => (
                    <li key={s.id}>
                        <div className="p2-book" style={{ '--ac': s.accent, '--ac2': s.accent2 } as React.CSSProperties}>
                            <span className="p2-book-glyph" aria-hidden="true">{subjectGlyph(s, lang)}</span>
                            <div className="p2-book-main">
                                <p className="p2-book-sub">{lang === 'ar' ? s.nameAr : s.name}</p>
                                <p className="p2-book-title">{s.book}</p>
                                <div className="p2-book-actions">
                                    {s.bookUrl && (
                                        <a className="p2-btn p2-book-open" href={s.bookUrl} target="_blank" rel="noreferrer">
                                            {t.bookOpen}
                                        </a>
                                    )}
                                    <button type="button" className="p2-btn-ghost" onClick={() => onSubject(s.id)}>
                                        {t.openSubject}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

/* ---------- quick quiz ---------- */

type QuickQ = { q: string; o: string[]; a: number; e?: string; subject: string; lesson: string };

function quickPool(subjectId: string, lang: Lang): QuickQ[] {
    const s = subjects.find((x) => x.id === subjectId);
    if (!s) return [];
    const out: QuickQ[] = [];
    s.units.forEach((u) =>
        u.lessons.forEach((l) => {
            const text = lessonText(l, s, lang).t;
            text.qs.forEach((q) => {
                if (q.k !== 'mcq') return;
                out.push({ q: q.q, o: q.o, a: q.a, e: q.e, subject: s.id, lesson: l.id });
            });
        }),
    );
    return out;
}

function pickRandom<T>(list: T[], n: number): T[] {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = copy[i];
        copy[i] = copy[j];
        copy[j] = t;
    }
    return copy.slice(0, Math.min(n, copy.length));
}

function QuickQuiz({ lang, onClose }: { lang: Lang; onClose: () => void }) {
    const t = T[lang];
    const [subject, setSubject] = useState<string>('sci');
    const [count, setCount] = useState(10);
    const [items, setItems] = useState<QuickQ[]>([]);
    const [answers, setAnswers] = useState<Record<number, string>>({});
    const [idx, setIdx] = useState(0);
    const [phase, setPhase] = useState<'setup' | 'run' | 'result'>('setup');
    const [secs, setSecs] = useState(0);
    const [ask, setAsk] = useState(false);

    const pool = quickPool(subject, lang);

    const start = () => {
        const picked = pickRandom(pool, count);
        if (!picked.length) return;
        setItems(picked);
        setAnswers({});
        setIdx(0);
        setSecs(picked.length * 60);
        setPhase('run');
        setAsk(false);
    };

    const finish = () => {
        let r = 0;
        items.forEach((q, i) => {
            if (answers[i] !== undefined && Number(answers[i]) === q.a) r += 1;
        });
        const payload = JSON.stringify({ r, t: items.length, at: Date.now(), m: Math.round((items.length * 60 - secs) / 60) });
        setAnswer(`x:quick-${subject}`, payload);
        queueWrite(`x:quick-${subject}`, { answer: payload });
        setPhase('result');
        setAsk(false);
    };

    useEffect(() => {
        if (phase !== 'run') return;
        const id = window.setInterval(() => setSecs((s) => (s > 0 ? s - 1 : 0)), 1000);
        return () => window.clearInterval(id);
    }, [phase]);

    useEffect(() => {
        if (phase === 'run' && secs === 0 && items.length) finish();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [phase, secs]);

    const q = items[idx];
    const answered = items.reduce((n, _q, i) => n + (answers[i] ? 1 : 0), 0);

    if (phase === 'setup') {
        return (
            <div className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                <button type="button" className="p2-back" onClick={onClose}>
                    <Ico back /> {t.backToExams}
                </button>
                <section className="p2-card p2-xintro">
                    <span className="p2-xintro-badge" aria-hidden="true">⚡</span>
                    <h1 className="p2-h1">{t.quickTitle}</h1>
                    <p className="p2-xintro-note">{t.quickSub}</p>

                    <p className="p2-grade-step">{t.allSubjects}</p>
                    <div className="p2-grade-chips">
                        {subjects.map((s) => (
                            <button
                                key={s.id}
                                type="button"
                                className={`p2-grade-chip${subject === s.id ? ' is-on' : ''}`}
                                onClick={() => setSubject(s.id)}
                            >
                                {lang === 'ar' ? s.nameAr : s.name}
                            </button>
                        ))}
                    </div>

                    <p className="p2-grade-step">{t.questions}</p>
                    <div className="p2-grade-chips">
                        {[10, 20, 30].map((n) => (
                            <button
                                key={n}
                                type="button"
                                className={`p2-grade-chip${count === n ? ' is-on' : ''}`}
                                onClick={() => setCount(n)}
                            >
                                {t.quickCount(n)}
                            </button>
                        ))}
                    </div>

                    <p className="p2-xq-marks">{pool.length} {t.questions}</p>
                    <button type="button" className="p2-btn p2-xintro-cta" onClick={start} disabled={!pool.length}>
                        {pool.length ? t.quickStart : t.quickNeed} <Ico />
                    </button>
                </section>
            </div>
        );
    }

    if (phase === 'run' && q) {
        return (
            <div className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                <div className="p2-xr-top">
                    <button type="button" className="p2-xr-icon" onClick={onClose} aria-label={t.closeLabel}>
                        ✕
                    </button>
                    <span className={`p2-xr-timer${secs <= 60 ? ' is-low' : ''}`}>{clockText(secs)}</span>
                    <span className="p2-xr-icon" aria-hidden="true">⚡</span>
                </div>
                <Bar done={answered} total={items.length} />
                <p className="p2-xr-count">{t.examProgress(answered, items.length)}</p>

                <section className="p2-card p2-xq">
                    <div className="p2-xq-head">
                        <span className="p2-q-num">{idx + 1}</span>
                        <p className="p2-q-text">{q.q}</p>
                    </div>
                    <div className="p2-opts">
                        {q.o.map((opt, i) => (
                            <button
                                key={i}
                                type="button"
                                className={`p2-opt${answers[idx] === String(i) ? ' is-picked' : ''}`}
                                aria-pressed={answers[idx] === String(i)}
                                onClick={() => setAnswers({ ...answers, [idx]: String(i) })}
                            >
                                <span className="p2-opt-letter">{itemLetters(q.q)[i] || i + 1}</span>
                                <span className="p2-opt-text">{opt}</span>
                            </button>
                        ))}
                    </div>
                </section>

                <div className="p2-xr-foot">
                    <button type="button" className="p2-btn-ghost" disabled={idx === 0} onClick={() => setIdx(Math.max(0, idx - 1))}>
                        {t.examPrev}
                    </button>
                    {idx < items.length - 1 ? (
                        <button type="button" className="p2-btn" onClick={() => setIdx(idx + 1)}>
                            {t.examNext} <Ico />
                        </button>
                    ) : (
                        <button type="button" className="p2-btn" onClick={() => setAsk(true)}>
                            {t.examFinish} <Ico />
                        </button>
                    )}
                </div>

                {ask && (
                    <div className="p2-modal" role="dialog" aria-modal="true">
                        <div className="p2-modal-in">
                            <h2 className="p2-h2">{t.examSubmitTitle}</h2>
                            <p className="p2-modal-note">{t.examSubmitNote(answered, items.length)}</p>
                            <div className="p2-modal-actions">
                                <button type="button" className="p2-btn-ghost" onClick={() => setAsk(false)}>
                                    {t.examCancel}
                                </button>
                                <button type="button" className="p2-btn" onClick={finish}>
                                    {t.examSubmitYes}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        );
    }

    let right = 0;
    items.forEach((item, i) => {
        if (answers[i] !== undefined && Number(answers[i]) === item.a) right += 1;
    });

    return (
        <div className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <section className="p2-card p2-xres">
                <p className="p2-xres-kicker">{t.quickResult}</p>
                <p className="p2-xres-score">{t.examResultScore(right, items.length)}</p>
                <p className="p2-xres-pct">{t.examResultPercent(items.length ? Math.round((right / items.length) * 100) : 0)}</p>
                <div className="p2-done-actions">
                    <button type="button" className="p2-btn" onClick={() => setPhase('setup')}>
                        {t.examRetake} <Ico />
                    </button>
                    <button type="button" className="p2-btn-ghost" onClick={onClose}>
                        {t.backToExams}
                    </button>
                </div>
            </section>

            <h2 className="p2-h2">{t.examReviewTitle}</h2>
            <ol className="p2-xrev">
                {items.map((item, i) => {
                    const mine = answers[i] || '';
                    const ok = mine !== '' && Number(mine) === item.a;
                    return (
                        <li key={i} className={`p2-xrev-i ${ok ? 'is-right' : 'is-wrong'}`}>
                            <div className="p2-q-head">
                                <span className="p2-q-num">{i + 1}</span>
                                <p className="p2-q-text">{item.q}</p>
                            </div>
                            <p className="p2-xrev-line">
                                <span>{t.examYourAnswer}</span>
                                {mine !== '' ? `${itemLetters(item.q)[Number(mine)]}. ${item.o[Number(mine)]}` : t.examSkipped}
                            </p>
                            <p className="p2-xrev-line is-good">
                                <span>{t.examCorrectAnswer}</span>
                                {`${itemLetters(item.q)[item.a]}. ${item.o[item.a]}`}
                            </p>
                            {item.e && <p className="p2-xrev-exp">{item.e}</p>}
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}

/* ---------- games ---------- */

function mathQuestion(level: number): { text: string; answer: number } {
    const rnd = (n: number) => Math.floor(Math.random() * n);
    const ops = level <= 0 ? ['+', '-'] : level === 1 ? ['+', '-', '×'] : ['+', '-', '×', '÷'];
    const op = ops[rnd(ops.length)];
    const top = level <= 0 ? 10 : level === 1 ? 20 : level === 2 ? 40 : 100;
    if (op === '×') {
        const a = 2 + rnd(level <= 1 ? 5 : 9);
        const b = 2 + rnd(level <= 1 ? 5 : 9);
        return { text: `${a} × ${b}`, answer: a * b };
    }
    if (op === '÷') {
        const b = 2 + rnd(8);
        const q = 2 + rnd(9);
        return { text: `${b * q} ÷ ${b}`, answer: q };
    }
    const a = 1 + rnd(top);
    const b = 1 + rnd(top);
    if (op === '-') {
        const hi = Math.max(a, b);
        const lo = Math.min(a, b);
        return { text: `${hi} − ${lo}`, answer: hi - lo };
    }
    return { text: `${a} + ${b}`, answer: a + b };
}

function MathGame({ lang, level, onBack }: { lang: Lang; level: number; onBack: () => void }) {
    const t = T[lang];
    const TOTAL = 10;
    const [round, setRound] = useState(0);
    const [q, setQ] = useState(() => mathQuestion(level));
    const [options, setOptions] = useState<number[]>([]);
    const [idx, setIdx] = useState(0);
    const [score, setScore] = useState(0);
    const [picked, setPicked] = useState<number | null>(null);
    const [left, setLeft] = useState(60);
    const [phase, setPhase] = useState<'play' | 'done'>('play');

    const deal = () => {
        const next = mathQuestion(level);
        const opts = new Set<number>([next.answer]);
        while (opts.size < 4) {
            const delta = 1 + Math.floor(Math.random() * Math.max(3, Math.round(next.answer * 0.3)));
            const cand = next.answer + (Math.random() < 0.5 ? -delta : delta);
            if (cand >= 0 && cand !== next.answer) opts.add(cand);
        }
        setQ(next);
        setOptions(shuffle([...opts]));
        setPicked(null);
    };

    const start = () => {
        setIdx(0);
        setScore(0);
        setLeft(60);
        setPhase('play');
        setRound((r) => r + 1);
        deal();
    };

    useEffect(() => {
        deal();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [level, lang]);

    useEffect(() => {
        if (phase !== 'play') return;
        const id = window.setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
        return () => window.clearInterval(id);
    }, [phase, round]);

    useEffect(() => {
        if (phase === 'play' && left === 0) setPhase('done');
    }, [phase, left]);

    const pct = Math.round((score / TOTAL) * 100);

    useEffect(() => {
        if (phase !== 'done') return;
        const stars = starsFor(pct);
        const all = loadGameStars();
        if ((all.math || 0) < stars) {
            all.math = stars;
            saveGameStars(all);
        }
    }, [phase, pct]);

    const choose = (v: number) => {
        if (picked !== null || phase !== 'play') return;
        setPicked(v);
        if (v === q.answer) setScore((s) => s + 1);
        window.setTimeout(() => {
            if (idx + 1 < TOTAL) {
                setIdx(idx + 1);
                deal();
            } else {
                setPhase('done');
            }
        }, 550);
    };

    return (
        <div className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <button type="button" className="p2-back" onClick={onBack}>
                <Ico back /> {t.gamesTitle}
            </button>
            <header className="p2-dash-head">
                <div>
                    <p className="p2-kicker">{t.gameMath}</p>
                    <h1 className="p2-h1">{t.gameMathSub}</h1>
                </div>
                <span className={`p2-streak${left <= 15 ? '' : ' is-on'}`}>{t.gameTimeLeft(left)}</span>
            </header>

            {phase === 'done' ? (
                <section className="p2-card p2-xres">
                    <p className="p2-xres-kicker">{t.gameWon}</p>
                    <p className="p2-xres-score">{t.examResultScore(score, TOTAL)}</p>
                    <p className="p2-xres-pct">{t.examResultPercent(pct)}</p>
                    <StarRow n={starsFor(pct)} />
                    <div className="p2-done-actions">
                        <button type="button" className="p2-btn" onClick={start}>
                            {t.gameAgain} <Ico />
                        </button>
                        <button type="button" className="p2-btn-ghost" onClick={onBack}>
                            {t.gamesTitle}
                        </button>
                    </div>
                </section>
            ) : (
                <div key={round}>
                    <Bar done={idx} total={TOTAL} />
                    <section className="p2-card p2-xq">
                        <p className="p2-xq-sec">{t.gameMathAsk}</p>
                        <p className="p2-math-q">{q.text} = ?</p>
                        <div className="p2-opts p2-opts-tf">
                            {options.map((v) => {
                                const state = picked === null ? '' : v === q.answer ? ' is-right' : v === picked ? ' is-wrong' : '';
                                return (
                                    <button
                                        key={v}
                                        type="button"
                                        className={`p2-opt${state}`}
                                        disabled={picked !== null}
                                        onClick={() => choose(v)}
                                    >
                                        <span className="p2-opt-text">{v}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </section>
                </div>
            )}
        </div>
    );
}



type TermPair = { t: string; d: string };

function termsOf(subjectId: string, lang: Lang): TermPair[] {
    const s = subjects.find((x) => x.id === subjectId);
    if (!s) return [];
    const out: TermPair[] = [];
    s.units.forEach((u) =>
        u.lessons.forEach((l) => {
            lessonText(l, s, lang).t.terms.forEach((term) => {
                if (term.t && term.d) out.push({ t: term.t, d: term.d });
            });
        }),
    );
    return out;
}

function shuffle<T>(list: T[]): T[] {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = copy[i];
        copy[i] = copy[j];
        copy[j] = t;
    }
    return copy;
}

const GAMES_KEY = 'p2-games:v1';

function loadGameStars(): Record<string, number> {
    try {
        const raw = localStorage.getItem(GAMES_KEY);
        const parsed = raw ? JSON.parse(raw) : {};
        return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
        return {};
    }
}

function saveGameStars(map: Record<string, number>) {
    try {
        localStorage.setItem(GAMES_KEY, JSON.stringify(map));
    } catch (e) {
        /* storage may be blocked */
    }
}

function starsFor(pct: number) {
    if (pct >= 90) return 3;
    if (pct >= 70) return 2;
    return 1;
}

function StarRow({ n }: { n: number }) {
    return (
        <span className="p2-stars" aria-label={`${n}/3`}>
            {[1, 2, 3].map((i) => (
                <span key={i} className={i <= n ? 'is-on' : ''} aria-hidden="true">★</span>
            ))}
        </span>
    );
}

function SpellingGame({ lang, onBack }: { lang: Lang; onBack: () => void }) {
    const t = T[lang];
    const [items, setItems] = useState<{ word: string; clue: string }[]>([]);
    const [idx, setIdx] = useState(0);
    const [pool, setPool] = useState<string[]>([]);
    const [built, setBuilt] = useState<number[]>([]);
    const [state, setState] = useState<'play' | 'right' | 'wrong'>('play');
    const [score, setScore] = useState(0);
    const [phase, setPhase] = useState<'play' | 'done'>('play');

    const deal = (list: { word: string; clue: string }[], i: number) => {
        const letters = shuffle(list[i].word.split(''));
        setPool(letters);
        setBuilt([]);
        setState('play');
    };

    const start = () => {
        const terms = termsOf('eng', lang).filter((x) => /^[A-Za-z][A-Za-z ]{2,13}$/.test(x.t));
        const list = shuffle(terms).slice(0, 8).map((x) => ({ word: x.t.toLowerCase(), clue: x.d }));
        setItems(list);
        setIdx(0);
        setScore(0);
        setPhase('play');
        if (list.length) deal(list, 0);
    };

    useEffect(() => {
        start();
        /* deal once when the game opens */
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const tap = (i: number) => {
        if (state !== 'play' || built.includes(i)) return;
        const next = [...built, i];
        setBuilt(next);
        const target = items[idx].word;
        const guess = next.map((k) => pool[k]).join('');
        if (guess.length < target.length) return;
        const ok = guess === target;
        if (ok) setScore((v) => v + 1);
        setState(ok ? 'right' : 'wrong');
    };

    const next = () => {
        const n = idx + 1;
        if (n >= items.length) {
            const stars = starsFor(Math.round((score / items.length) * 100));
            const all = loadGameStars();
            if ((all.spelling || 0) < stars) {
                all.spelling = stars;
                saveGameStars(all);
            }
            setPhase('done');
            return;
        }
        setIdx(n);
        deal(items, n);
    };

    if (!items.length) {
        return (
            <div className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                <button type="button" className="p2-back" onClick={onBack}><Ico back /> {t.gamesTitle}</button>
                <p className="p2-empty">{t.gamesSub}</p>
            </div>
        );
    }

    const target = items[idx].word;
    const tileSize = target.length > 8 ? 30 : target.length > 6 ? 36 : 44;
    const tile = (ch: string, key: string, onTap?: () => void, dim?: boolean) => (
        <button
            key={key}
            type="button"
            onClick={onTap}
            disabled={!onTap || dim}
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                minWidth: tileSize,
                minHeight: tileSize + 4,
                margin: tileSize < 40 ? 3 : 4,
                padding: tileSize < 40 ? '0 2px' : '0 8px',
                fontSize: tileSize < 40 ? 16 : 20,
                fontWeight: 700,
                fontFamily: 'inherit',
                color: dim ? 'var(--p2-ink3)' : 'var(--p2-ink)',
                background: dim ? 'transparent' : 'var(--p2-surface2)',
                border: `1px solid ${dim ? 'transparent' : 'var(--p2-line2)'}`,
                borderRadius: 12,
                cursor: onTap && !dim ? 'pointer' : 'default',
                opacity: dim ? 0.35 : 1,
            }}
        >
            {ch === ' ' ? '␣' : ch}
        </button>
    );

    return (
        <div className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <button type="button" className="p2-back" onClick={onBack}><Ico back /> {t.gamesTitle}</button>
            <h1 className="p2-h1">{t.gameSpell}</h1>
            {phase === 'done' ? (
                <section className="p2-done-card">
                    <span className="p2-done-badge" aria-hidden="true">✓</span>
                    <h2 dir="ltr" className="p2-done-title">{score} / {items.length}</h2>
                    <StarRow n={starsFor(Math.round((score / items.length) * 100))} />
                    <div className="p2-done-actions">
                        <button type="button" className="p2-btn" onClick={start}>{t.spellAgain}</button>
                    </div>
                </section>
            ) : (
                <>
                    <p className="p2-kicker">{t.spellClue}</p>
                    <p className="p2-prose" style={{ fontSize: '1.15rem', fontWeight: 600 }}>{items[idx].clue}</p>
                    <div dir="ltr" style={{ display: 'flex', flexWrap: 'wrap', minHeight: 56, alignItems: 'center', justifyContent: 'center' }}>
                        {built.map((k, i) => tile(pool[k], `b${i}`))}
                        {Array.from({ length: Math.max(0, target.length - built.length) }).map((_, i) => (
                            <span
                                key={`e${i}`}
                                aria-hidden="true"
                                style={{
                                    display: 'inline-block',
                                    width: tileSize,
                                    height: tileSize + 4,
                                    margin: tileSize < 40 ? 3 : 4,
                                    borderRadius: 12,
                                    border: '1px dashed var(--p2-line2)',
                                    opacity: 0.6,
                                }}
                            />
                        ))}
                    </div>
                    <p className="p2-kicker">{t.spellBuild}</p>
                    <div dir="ltr" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
                        {pool.map((ch, i) => tile(ch, `p${i}`, () => tap(i), built.includes(i)))}
                    </div>
                    {state === 'right' && <p className="p2-prose" style={{ color: 'var(--p2-good)' }}>{t.spellRight}</p>}
                    {state === 'wrong' && (
                        <p className="p2-prose" style={{ color: 'var(--p2-bad)' }}>{t.spellWrong(target)}</p>
                    )}
                    {state !== 'play' && (
                        <button type="button" className="p2-btn" onClick={next}>
                            {idx + 1 >= items.length ? t.spellAgain : t.spellNext}
                        </button>
                    )}
                </>
            )}
        </div>
    );
}

function LogicGame({ lang, onBack }: { lang: Lang; onBack: () => void }) {
    const t = T[lang];
    const [qs, setQs] = useState<{ seq: number[]; options: number[]; answer: number }[]>([]);
    const [idx, setIdx] = useState(0);
    const [picked, setPicked] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [phase, setPhase] = useState<'play' | 'done'>('play');

    const start = () => {
        const list: { seq: number[]; options: number[]; answer: number }[] = [];
        const kinds = ['add', 'mul', 'square'] as const;
        for (let i = 0; i < 8; i++) {
            const kind = kinds[i % kinds.length];
            let seq: number[] = [];
            if (kind === 'add') {
                const a = 1 + Math.floor(Math.random() * 9);
                const d = 2 + Math.floor(Math.random() * 8);
                seq = [a, a + d, a + 2 * d, a + 3 * d];
            } else if (kind === 'mul') {
                const a = 1 + Math.floor(Math.random() * 4);
                const r = 2 + Math.floor(Math.random() * 2);
                seq = [a, a * r, a * r * r, a * r * r * r];
            } else {
                const a = 1 + Math.floor(Math.random() * 4);
                seq = [a * a, (a + 1) * (a + 1), (a + 2) * (a + 2), (a + 3) * (a + 3)];
            }
            const step = seq[3] - seq[2] || seq[3];
            const answer = kind === 'square' ? (Math.sqrt(seq[3]) + 1) ** 2 : seq[3] + step;
            const pool = new Set<number>([answer]);
            while (pool.size < 4) {
                const delta = (1 + Math.floor(Math.random() * 4)) * (Math.random() < 0.5 ? -1 : 1);
                const cand = answer + delta;
                if (cand > 0 && cand !== answer) pool.add(cand);
            }
            const options = shuffle([...pool]);
            list.push({ seq, options, answer: options.indexOf(answer) });
        }
        setQs(list);
        setIdx(0);
        setPicked(null);
        setScore(0);
        setPhase('play');
    };

    useEffect(() => {
        start();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (!qs.length) return null;
    const q = qs[idx];

    const pick = (i: number) => {
        if (picked !== null) return;
        setPicked(i);
        if (i === q.answer) setScore((v) => v + 1);
    };

    const next = () => {
        if (idx + 1 >= qs.length) {
            const stars = starsFor(Math.round((score / qs.length) * 100));
            const all = loadGameStars();
            if ((all.logic || 0) < stars) {
                all.logic = stars;
                saveGameStars(all);
            }
            setPhase('done');
            return;
        }
        setIdx(idx + 1);
        setPicked(null);
    };

    return (
        <div className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <button type="button" className="p2-back" onClick={onBack}><Ico back /> {t.gamesTitle}</button>
            <h1 className="p2-h1">{t.gameLogic}</h1>
            {phase === 'done' ? (
                <section className="p2-done-card">
                    <span className="p2-done-badge" aria-hidden="true">✓</span>
                    <h2 dir="ltr" className="p2-done-title">{score} / {qs.length}</h2>
                    <StarRow n={starsFor(Math.round((score / qs.length) * 100))} />
                    <div className="p2-done-actions">
                        <button type="button" className="p2-btn" onClick={start}>{t.logicAgain}</button>
                    </div>
                </section>
            ) : (
                <>
                    <p className="p2-kicker">{t.logicWhatNext}</p>
                    <p dir="ltr" className="p2-prose" style={{ fontSize: '1.3rem', fontWeight: 700, letterSpacing: '0.04em', textAlign: 'center' }}>
                        {q.seq.join(' , ')} , ?
                    </p>
                    <div className="p2-opts" style={{ display: 'grid', gap: 8, marginTop: 12 }}>
                        {q.options.map((o, i) => {
                            const isAnswer = i === q.answer;
                            const show = picked !== null;
                            return (
                                <button
                                    key={i}
                                    type="button"
                                    className="p2-btn-ghost"
                                    onClick={() => pick(i)}
                                    style={{
                                        minHeight: 48,
                                        fontSize: 18,
                                        fontWeight: 700,
                                        borderColor: show && isAnswer ? 'var(--p2-good)' : undefined,
                                        color: show ? (isAnswer ? 'var(--p2-good)' : picked === i ? 'var(--p2-bad)' : undefined) : undefined,
                                    }}
                                >
                                    {o}
                                </button>
                            );
                        })}
                    </div>
                    {picked !== null && (
                        <button type="button" className="p2-btn" onClick={next} style={{ marginTop: 12 }}>
                            {idx + 1 >= qs.length ? t.logicAgain : t.spellNext}
                        </button>
                    )}
                </>
            )}
        </div>
    );
}

const GEO: { ar: [string, string]; en: [string, string] }[] = [
    { ar: ['مصر', 'القاهرة'], en: ['Egypt', 'Cairo'] },
    { ar: ['السعودية', 'الرياض'], en: ['Saudi Arabia', 'Riyadh'] },
    { ar: ['الإمارات', 'أبو ظبي'], en: ['the UAE', 'Abu Dhabi'] },
    { ar: ['الأردن', 'عمّان'], en: ['Jordan', 'Amman'] },
    { ar: ['لبنان', 'بيروت'], en: ['Lebanon', 'Beirut'] },
    { ar: ['سوريا', 'دمشق'], en: ['Syria', 'Damascus'] },
    { ar: ['العراق', 'بغداد'], en: ['Iraq', 'Baghdad'] },
    { ar: ['الكويت', 'الكويت'], en: ['Kuwait', 'Kuwait City'] },
    { ar: ['قطر', 'الدوحة'], en: ['Qatar', 'Doha'] },
    { ar: ['البحرين', 'المنامة'], en: ['Bahrain', 'Manama'] },
    { ar: ['عُمان', 'مسقط'], en: ['Oman', 'Muscat'] },
    { ar: ['اليمن', 'صنعاء'], en: ['Yemen', 'Sanaa'] },
    { ar: ['السودان', 'الخرطوم'], en: ['Sudan', 'Khartoum'] },
    { ar: ['ليبيا', 'طرابلس'], en: ['Libya', 'Tripoli'] },
    { ar: ['تونس', 'تونس'], en: ['Tunisia', 'Tunis'] },
    { ar: ['الجزائر', 'الجزائر'], en: ['Algeria', 'Algiers'] },
    { ar: ['المغرب', 'الرباط'], en: ['Morocco', 'Rabat'] },
    { ar: ['موريتانيا', 'نواكشوط'], en: ['Mauritania', 'Nouakchott'] },
];

function GeoGame({ lang, onBack }: { lang: Lang; onBack: () => void }) {
    const t = T[lang];
    const [qs, setQs] = useState<{ country: string; options: string[]; answer: number }[]>([]);
    const [idx, setIdx] = useState(0);
    const [picked, setPicked] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [phase, setPhase] = useState<'play' | 'done'>('play');

    const start = () => {
        const pairs = GEO.map((g) => ({ country: (lang === 'ar' ? g.ar : g.en)[0], capital: (lang === 'ar' ? g.ar : g.en)[1] }));
        const capitals = pairs.map((p) => p.capital);
        const list = shuffle(pairs).slice(0, 8).map((p) => {
            const others = shuffle(capitals.filter((c) => c !== p.capital)).slice(0, 3);
            const options = shuffle([p.capital, ...others]);
            return { country: p.country, options, answer: options.indexOf(p.capital) };
        });
        setQs(list);
        setIdx(0);
        setPicked(null);
        setScore(0);
        setPhase('play');
    };

    useEffect(() => {
        start();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (!qs.length) return null;
    const q = qs[idx];

    const pick = (i: number) => {
        if (picked !== null) return;
        setPicked(i);
        if (i === q.answer) setScore((v) => v + 1);
    };

    const next = () => {
        if (idx + 1 >= qs.length) {
            const stars = starsFor(Math.round((score / qs.length) * 100));
            const all = loadGameStars();
            if ((all.geo || 0) < stars) {
                all.geo = stars;
                saveGameStars(all);
            }
            setPhase('done');
            return;
        }
        setIdx(idx + 1);
        setPicked(null);
    };

    return (
        <div className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <button type="button" className="p2-back" onClick={onBack}><Ico back /> {t.gamesTitle}</button>
            <h1 className="p2-h1">{t.gameGeo}</h1>
            {phase === 'done' ? (
                <section className="p2-done-card">
                    <span className="p2-done-badge" aria-hidden="true">✓</span>
                    <h2 dir="ltr" className="p2-done-title">{score} / {qs.length}</h2>
                    <StarRow n={starsFor(Math.round((score / qs.length) * 100))} />
                    <div className="p2-done-actions">
                        <button type="button" className="p2-btn" onClick={start}>{t.geoAgain}</button>
                    </div>
                </section>
            ) : (
                <>
                    <p className="p2-prose" style={{ fontSize: '1.15rem', fontWeight: 700 }}>{t.geoCapitalOf(q.country)}</p>
                    <div style={{ display: 'grid', gap: 8, marginTop: 12 }}>
                        {q.options.map((o, i) => {
                            const isAnswer = i === q.answer;
                            const show = picked !== null;
                            return (
                                <button
                                    key={i}
                                    type="button"
                                    className="p2-btn-ghost"
                                    onClick={() => pick(i)}
                                    style={{
                                        minHeight: 48,
                                        fontSize: 17,
                                        fontWeight: 600,
                                        borderColor: show && isAnswer ? 'var(--p2-good)' : undefined,
                                        color: show ? (isAnswer ? 'var(--p2-good)' : picked === i ? 'var(--p2-bad)' : undefined) : undefined,
                                    }}
                                >
                                    {o}
                                </button>
                            );
                        })}
                    </div>
                    {picked !== null && (
                        <button type="button" className="p2-btn" onClick={next} style={{ marginTop: 12 }}>
                            {idx + 1 >= qs.length ? t.geoAgain : t.spellNext}
                        </button>
                    )}
                </>
            )}
        </div>
    );
}

function GamesHub({ lang, onPlay }: { lang: Lang; onPlay: (id: 'memory' | 'vocab' | 'math' | 'spelling' | 'logic' | 'geo') => void }) {
    const t = T[lang];
    const stars = loadGameStars();
    const games: { id: 'memory' | 'vocab' | 'math' | 'spelling' | 'logic' | 'geo'; title: string; sub: string; ico: string }[] = [
        { id: 'memory', title: t.gameMemory, sub: t.gameMemorySub, ico: '◈' },
        { id: 'vocab', title: t.gameVocab, sub: t.gameVocabSub, ico: '✎' },
        { id: 'math', title: t.gameMath, sub: t.gameMathSub, ico: '±' },
        { id: 'spelling', title: t.gameSpell, sub: t.gameSpellSub, ico: 'A' },
        { id: 'logic', title: t.gameLogic, sub: t.gameLogicSub, ico: '⟳' },
        { id: 'geo', title: t.gameGeo, sub: t.gameGeoSub, ico: '◍' },
    ];
    return (
        <div className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <header className="p2-subj-head">
                <span className="p2-subj-glyph p2-subj-glyph-lg" aria-hidden="true">✦</span>
                <div>
                    <h1 className="p2-h1">{t.gamesTitle}</h1>
                    <p className="p2-subj-blurb">{t.gamesSub}</p>
                </div>
            </header>

            <ul className="p2-games">
                {games.map((g) => (
                    <li key={g.id}>
                        <button type="button" className="p2-game-card" onClick={() => onPlay(g.id)}>
                            <span className="p2-game-ico" aria-hidden="true">{g.ico}</span>
                            <span className="p2-game-main">
                                <span className="p2-game-t">{g.title}</span>
                                <span className="p2-game-s">{g.sub}</span>
                            </span>
                            <StarRow n={stars[g.id] || 0} />
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

function MemoryGame({ lang, onBack }: { lang: Lang; onBack: () => void }) {
    const t = T[lang];
    const [subject, setSubject] = useState('sci');
    const [round, setRound] = useState(0);
    const pairs = termsOf(subject, lang);
    const [cards, setCards] = useState<{ key: string; text: string; pair: number; kind: 't' | 'd' }[]>([]);
    const [flipped, setFlipped] = useState<number[]>([]);
    const [matched, setMatched] = useState<number[]>([]);
    const [moves, setMoves] = useState(0);

    const deal = (subj = subject) => {
        const list = termsOf(subj, lang);
        const pick = shuffle(list).slice(0, 4);
        const next = shuffle(
            pick.flatMap((p, i) => [
                { key: `t-${i}`, text: p.t, pair: i, kind: 't' as const },
                { key: `d-${i}`, text: p.d, pair: i, kind: 'd' as const },
            ]),
        );
        setCards(next);
        setFlipped([]);
        setMatched([]);
        setMoves(0);
        setRound((r) => r + 1);
    };

    useEffect(() => {
        deal(subject);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [subject, lang]);

    const flip = (i: number) => {
        if (matched.includes(i) || flipped.includes(i) || flipped.length === 2) return;
        const next = [...flipped, i];
        setFlipped(next);
        if (next.length === 2) {
            setMoves((m) => m + 1);
            const [a, b] = next;
            if (cards[a] && cards[b] && cards[a].pair === cards[b].pair) {
                setMatched((m) => [...m, a, b]);
                setFlipped([]);
            } else {
                window.setTimeout(() => setFlipped([]), 700);
            }
        }
    };

    const done = cards.length > 0 && matched.length === cards.length;
    useEffect(() => {
        if (!done) return;
        const stars = moves <= 6 ? 3 : moves <= 9 ? 2 : 1;
        const all = loadGameStars();
        if ((all.memory || 0) < stars) {
            all.memory = stars;
            saveGameStars(all);
        }
    }, [done, moves]);

    return (
        <div className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <button type="button" className="p2-back" onClick={onBack}>
                <Ico back /> {t.gamesTitle}
            </button>
            <header className="p2-dash-head">
                <div>
                    <p className="p2-kicker">{t.gameMemory}</p>
                    <h1 className="p2-h1">{t.gameMemorySub}</h1>
                </div>
                <span className="p2-streak is-on">{t.gameMoves(moves)}</span>
            </header>

            <div className="p2-grade-chips">
                {subjects.map((s) => (
                    <button
                        key={s.id}
                        type="button"
                        className={`p2-grade-chip${subject === s.id ? ' is-on' : ''}`}
                        onClick={() => setSubject(s.id)}
                    >
                        {lang === 'ar' ? s.nameAr : s.name}
                    </button>
                ))}
            </div>

            {pairs.length < 4 ? (
                <p className="p2-empty">{t.gameNoTerms}</p>
            ) : (
                <div className="p2-memory" key={round}>
                    {cards.map((c, i) => {
                        const open = flipped.includes(i) || matched.includes(i);
                        return (
                            <button
                                key={c.key}
                                type="button"
                                className={`p2-mcard${open ? ' is-open' : ''}${matched.includes(i) ? ' is-matched' : ''}`}
                                onClick={() => flip(i)}
                                aria-pressed={open}
                            >
                                <span className="p2-mcard-in">{open ? c.text : '؟'}</span>
                            </button>
                        );
                    })}
                </div>
            )}

            {done && (
                <section className="p2-card p2-xres">
                    <p className="p2-xres-kicker">{t.gameWon}</p>
                    <StarRow n={moves <= 6 ? 3 : moves <= 9 ? 2 : 1} />
                    <p className="p2-xres-meta">{t.gameMoves(moves)}</p>
                    <div className="p2-done-actions">
                        <button type="button" className="p2-btn" onClick={() => deal()}>
                            {t.gameAgain} <Ico />
                        </button>
                        <button type="button" className="p2-btn-ghost" onClick={onBack}>
                            {t.gamesTitle}
                        </button>
                    </div>
                </section>
            )}
        </div>
    );
}

function VocabGame({ lang, onBack }: { lang: Lang; onBack: () => void }) {
    const t = T[lang];
    const [subject, setSubject] = useState('sci');
    const [round, setRound] = useState(0);
    const [questions, setQuestions] = useState<{ term: string; options: string[]; answer: number }[]>([]);
    const [idx, setIdx] = useState(0);
    const [picked, setPicked] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [phase, setPhase] = useState<'play' | 'done'>('play');

    const start = (subj = subject) => {
        const terms = termsOf(subj, lang);
        if (terms.length < 4) {
            setQuestions([]);
            return;
        }
        const chosen = shuffle(terms).slice(0, 10);
        const qs = chosen.map((term) => {
            const others = shuffle(terms.filter((x) => x.t !== term.t)).slice(0, 3);
            const options = shuffle([term.t, ...others.map((o) => o.t)]);
            return { term: term.d, options, answer: options.indexOf(term.t) };
        });
        setQuestions(qs);
        setIdx(0);
        setPicked(null);
        setScore(0);
        setPhase('play');
        setRound((r) => r + 1);
    };

    useEffect(() => {
        start(subject);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [subject, lang]);

    const q = questions[idx];

    const choose = (i: number) => {
        if (picked !== null) return;
        setPicked(i);
        if (i === q.answer) setScore((s) => s + 1);
        window.setTimeout(() => {
            if (idx + 1 < questions.length) {
                setIdx(idx + 1);
                setPicked(null);
            } else {
                setPhase('done');
            }
        }, 800);
    };

    const pct = questions.length ? Math.round((score / questions.length) * 100) : 0;

    useEffect(() => {
        if (phase !== 'done' || !questions.length) return;
        const stars = starsFor(pct);
        const all = loadGameStars();
        if ((all.vocab || 0) < stars) {
            all.vocab = stars;
            saveGameStars(all);
        }
    }, [phase, pct, questions.length]);

    return (
        <div className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <button type="button" className="p2-back" onClick={onBack}>
                <Ico back /> {t.gamesTitle}
            </button>
            <header className="p2-dash-head">
                <div>
                    <p className="p2-kicker">{t.gameVocab}</p>
                    <h1 className="p2-h1">{t.gameVocabSub}</h1>
                </div>
                <span className="p2-streak is-on">{t.gameScore(score, questions.length || 10)}</span>
            </header>

            <div className="p2-grade-chips">
                {subjects.map((s) => (
                    <button
                        key={s.id}
                        type="button"
                        className={`p2-grade-chip${subject === s.id ? ' is-on' : ''}`}
                        onClick={() => setSubject(s.id)}
                    >
                        {lang === 'ar' ? s.nameAr : s.name}
                    </button>
                ))}
            </div>

            {questions.length === 0 ? (
                <p className="p2-empty">{t.gameNoTerms}</p>
            ) : phase === 'done' ? (
                <section className="p2-card p2-xres">
                    <p className="p2-xres-kicker">{t.gameWon}</p>
                    <p className="p2-xres-score">{t.examResultScore(score, questions.length)}</p>
                    <p className="p2-xres-pct">{t.examResultPercent(pct)}</p>
                    <StarRow n={starsFor(pct)} />
                    <div className="p2-done-actions">
                        <button type="button" className="p2-btn" onClick={() => start()}>
                            {t.gameAgain} <Ico />
                        </button>
                        <button type="button" className="p2-btn-ghost" onClick={onBack}>
                            {t.gamesTitle}
                        </button>
                    </div>
                </section>
            ) : (
                <div key={round}>
                    <Bar done={idx} total={questions.length} />
                    <section className="p2-card p2-xq">
                        <p className="p2-xq-sec">{t.gameWhichTerm}</p>
                        <p className="p2-q-text">{q.term}</p>
                        <div className="p2-opts">
                            {q.options.map((opt, i) => {
                                const state = picked === null ? '' : i === q.answer ? ' is-right' : i === picked ? ' is-wrong' : '';
                                return (
                                    <button
                                        key={i}
                                        type="button"
                                        className={`p2-opt${state}`}
                                        disabled={picked !== null}
                                        onClick={() => choose(i)}
                                    >
                                        <span className="p2-opt-text">{opt}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </section>
                </div>
            )}
        </div>
    );
}

function GamesView({ lang, level, onBack }: { lang: Lang; level: number; onBack: () => void }) {
    const [game, setGame] = useState<'hub' | 'memory' | 'vocab' | 'math' | 'spelling' | 'logic' | 'geo'>('hub');
    if (game === 'memory') return <MemoryGame lang={lang} onBack={() => setGame('hub')} />;
    if (game === 'vocab') return <VocabGame lang={lang} onBack={() => setGame('hub')} />;
    if (game === 'math') return <MathGame lang={lang} level={level} onBack={() => setGame('hub')} />;
    if (game === 'spelling') return <SpellingGame lang={lang} onBack={() => setGame('hub')} />;
    if (game === 'logic') return <LogicGame lang={lang} onBack={() => setGame('hub')} />;
    if (game === 'geo') return <GeoGame lang={lang} onBack={() => setGame('hub')} />;
    return (
        <>
            <GamesHub lang={lang} onPlay={(id) => setGame(id)} />
            <StickerGallery lang={lang} />
        </>
    );
}

/* ---------- study planner: real curriculum order, real progress ---------- */

const PLAN_KEY = 'p2-plan-pace:v1';

const PACE_MIN = 1;
const PACE_MAX = 30;

function readPace(): number {
    try {
        const n = Number(localStorage.getItem(PLAN_KEY));
        if (!Number.isFinite(n)) return 2;
        const whole = Math.round(n);
        return whole >= PACE_MIN && whole <= PACE_MAX ? whole : 2;
    } catch (e) {
        return 2;
    }
}

function clampPace(n: number): number {
    return Math.min(PACE_MAX, Math.max(PACE_MIN, Math.round(n) || PACE_MIN));
}

function savePace(n: number) {
    try {
        localStorage.setItem(PLAN_KEY, String(n));
    } catch (e) {}
}

function PlanView({ lang, onOpen, onBack }: { lang: Lang; onOpen: (sid: string, lid: string) => void; onBack: () => void }) {
    const { data } = useAnswers();
    const [pace, setPace] = useState<number>(() => readPace());
    const [paceDraft, setPaceDraft] = useState<string>(() => String(readPace()));
    const [customOpen, setCustomOpen] = useState<boolean>(() => readPace() > 3);

    const all = useMemo(() => {
        const rows: { sid: string; s: Subject; l: Lesson; title: string; done: number; total: number }[] = [];
        subjects.forEach((s) =>
            s.units.forEach((u) =>
                u.lessons.forEach((l) => {
                    const st = lessonStats(l, data);
                    rows.push({ sid: s.id, s, l, title: lessonText(l, s, lang).t.title, done: st.done, total: st.total });
                }),
            ),
        );
        return rows;
    }, [data, lang]);

    const left = all.filter((r) => r.total === 0 || r.done < r.total);
    const days = Math.ceil(left.length / pace);
    const locale = lang === 'ar' ? 'ar-EG' : 'en-GB';
    const dayLabel = (offset: number) => {
        const d = new Date();
        d.setDate(d.getDate() + offset);
        if (offset === 0) return lang === 'ar' ? 'النهاردة' : 'Today';
        if (offset === 1) return lang === 'ar' ? 'بكرة' : 'Tomorrow';
        return d.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'short' });
    };

    const shown = Array.from({ length: Math.min(days, 7) }, (_, d) => ({
        offset: d,
        rows: left.slice(d * pace, d * pace + pace),
    }));

    return (
        <div className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <button type="button" className="p2-back" onClick={onBack}>
                <Ico back /> {T[lang].allSubjects}
            </button>
            <header className="p2-dash-head">
                <div>
                    <p className="p2-kicker">{lang === 'ar' ? 'خطتك' : 'Your plan'}</p>
                    <h1 className="p2-h1">{lang === 'ar' ? 'المخطط' : 'Planner'}</h1>
                </div>
            </header>

            {left.length === 0 ? (
                <p className="p2-empty">
                    {lang === 'ar'
                        ? 'خلصت كل الدروس المتاحة في صفك — مفيش حاجة تتخطط دلوقتي.'
                        : 'You have finished every available lesson in your grade — nothing left to plan.'}
                </p>
            ) : (
                <>
                    <p className="p2-plan-sum">
                        {lang === 'ar'
                            ? `فاضل ${left.length} درس · بمعدل ${pace} في اليوم تخلص في ${days} يوم`
                            : `${left.length} lessons left · at ${pace} a day you finish in ${days} days`}
                    </p>
                    <div className="p2-plan-pace" role="group" aria-label={lang === 'ar' ? 'معدل يومي' : 'Daily pace'}>
                        {[1, 2, 3].map((n) => (
                            <button
                                key={n}
                                type="button"
                                className={`p2-style-pill${pace === n ? ' is-on' : ''}`}
                                aria-pressed={pace === n}
                                onClick={() => {
                                    setPace(n);
                                    savePace(n);
                                }}
                            >
                                {lang === 'ar' ? `${n} في اليوم` : `${n} a day`}
                            </button>
                        ))}
                        <button
                            type="button"
                            className={`p2-style-pill${pace > 3 ? ' is-on' : ''}`}
                            aria-pressed={pace > 3}
                            onClick={() => setCustomOpen((v) => !v)}
                        >
                            {lang === 'ar' ? 'مخصص' : 'Custom'}
                        </button>
                    </div>

                    {(customOpen || pace > 3) && (
                        <div className="p2-plan-custom">
                            <label className="p2-plan-custom-lbl" htmlFor="p2-pace-input">
                                {lang === 'ar' ? 'كام درس في اليوم؟' : 'How many lessons a day?'}
                            </label>
                            <input
                                id="p2-pace-input"
                                className="p2-plan-input"
                                type="number"
                                inputMode="numeric"
                                min={PACE_MIN}
                                max={PACE_MAX}
                                step={1}
                                dir="ltr"
                                value={paceDraft}
                                onChange={(ev) => setPaceDraft(ev.target.value)}
                                onBlur={() => {
                                    const n = clampPace(Number(paceDraft));
                                    setPace(n);
                                    savePace(n);
                                    setPaceDraft(String(n));
                                }}
                                onKeyDown={(ev) => {
                                    if (ev.key === 'Enter') {
                                        const n = clampPace(Number(paceDraft));
                                        setPace(n);
                                        savePace(n);
                                        setPaceDraft(String(n));
                                    }
                                }}
                            />
                            <button
                                type="button"
                                className="p2-btn p2-plan-apply"
                                onClick={() => {
                                    const n = clampPace(Number(paceDraft));
                                    setPace(n);
                                    savePace(n);
                                    setPaceDraft(String(n));
                                }}
                            >
                                {lang === 'ar' ? 'طبّق' : 'Apply'}
                            </button>
                            <p className="p2-plan-custom-hint">
                                {lang === 'ar'
                                    ? `من ${PACE_MIN} إلى ${PACE_MAX} درس في اليوم`
                                    : `From ${PACE_MIN} to ${PACE_MAX} lessons a day`}
                            </p>
                        </div>
                    )}

                    {shown.map((day) => (
                        <section className="p2-plan-day" key={day.offset}>
                            <h2 className="p2-plan-dayh">
                                {dayLabel(day.offset)}
                                <span className="p2-plan-dayn">{day.rows.length}</span>
                            </h2>
                            <div className="p2-saved-list">
                                {day.rows.map((r) => (
                                    <div className="p2-saved-item" key={`${r.sid}:${r.l.id}`}>
                                        <button type="button" className="p2-saved-main" onClick={() => onOpen(r.sid, r.l.id)}>
                                            <span className="p2-saved-title">{r.title}</span>
                                            <span className="p2-saved-meta">
                                                {lang === 'ar' ? r.s.nameAr : r.s.name} · {lessonNo(r.l.n, lang)}
                                                {r.done > 0 && (
                                                    <>
                                                        {' · '}
                                                        <span dir="ltr">{r.done}/{r.total}</span>
                                                    </>
                                                )}
                                            </span>
                                        </button>
                                        <span className={`p2-plan-dot${r.done > 0 ? ' is-on' : ''}`} aria-hidden="true" />
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))}
                    {days > 7 && (
                        <p className="p2-flash-hint">
                            {lang === 'ar' ? `و${days - 7} يوم كمان بعد كده` : `and ${days - 7} more days after that`}
                        </p>
                    )}
                </>
            )}
        </div>
    );
}

/* ---------- flashcards built from the real lesson content ---------- */

const CARDS_KEY = 'p2-cards-known:v1';

function loadKnownCards(): Record<string, 1> {
    try {
        const raw = localStorage.getItem(CARDS_KEY);
        const parsed = raw ? JSON.parse(raw) : {};
        return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
        return {};
    }
}

function saveKnownCards(v: Record<string, 1>) {
    try {
        localStorage.setItem(CARDS_KEY, JSON.stringify(v));
    } catch (e) {}
}

type FlashCard = { id: string; front: string; back: string; src: string; sub: string };

function buildCards(lang: Lang, subjectFilter: string): FlashCard[] {
    const out: FlashCard[] = [];
    subjects
        .filter((s) => subjectFilter === 'all' || s.id === subjectFilter)
        .forEach((s) => {
            const subName = lang === 'ar' ? s.nameAr : s.name;
            s.units.forEach((u) => {
                u.lessons.forEach((l) => {
                    const txt = lessonText(l, s, lang).t;
                    txt.terms.forEach((tm, i) => {
                        if (!tm.d) return;
                        out.push({
                            id: `${s.id}:${l.id}:t${i}`,
                            front: tm.t,
                            back: tm.d,
                            src: txt.title,
                            sub: subName,
                        });
                    });
                    txt.qs.forEach((q, i) => {
                        const ans =
                            q.k === 'mcq' ? `${LETTERS[q.a]}. ${q.o[q.a]}` : q.k === 'tf' ? (q.a ? 'صح' : 'غلط') : q.a;
                        out.push({ id: `${s.id}:${l.id}:q${i}`, front: q.q, back: ans, src: txt.title, sub: subName });
                    });
                });
            });
        });
    return out;
}

function FlashView({ lang, onBack }: { lang: Lang; onBack: () => void }) {
    const [scope, setScope] = useState<string>('all');
    const [idx, setIdx] = useState(0);
    const [flip, setFlip] = useState(false);
    const [known, setKnown] = useState<Record<string, 1>>(() => loadKnownCards());

    const cards = useMemo(() => buildCards(lang, scope), [lang, scope]);
    const card = cards[Math.min(idx, Math.max(0, cards.length - 1))];
    const knownCount = cards.filter((c) => known[c.id]).length;

    const step = (d: number) => {
        setFlip(false);
        setIdx((n) => Math.min(Math.max(0, n + d), Math.max(0, cards.length - 1)));
    };
    const markKnown = () => {
        if (!card) return;
        const next = { ...known, [card.id]: 1 as const };
        setKnown(next);
        saveKnownCards(next);
        step(1);
    };

    return (
        <div className={`p2-view${lang === 'ar' ? ' p-rtl' : ''} p2-rtl`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <button type="button" className="p2-back" onClick={onBack}>
                <Ico back /> {T[lang].allSubjects}
            </button>
            <header className="p2-dash-head">
                <div>
                    <p className="p2-kicker">{lang === 'ar' ? 'مراجعة سريعة' : 'Quick review'}</p>
                    <h1 className="p2-h1">{lang === 'ar' ? 'الفلاش كاردز' : 'Flashcards'}</h1>
                </div>
            </header>

            <div className="p2-flash-scope" role="tablist" aria-label={lang === 'ar' ? 'المادة' : 'Subject'}>
                <button
                    type="button"
                    role="tab"
                    aria-selected={scope === 'all'}
                    className={`p2-chip${scope === 'all' ? ' is-on' : ''}`}
                    onClick={() => {
                        setScope('all');
                        setIdx(0);
                        setFlip(false);
                    }}
                >
                    {lang === 'ar' ? 'كل المواد' : 'All subjects'}
                </button>
                {subjects.map((s) => (
                    <button
                        key={s.id}
                        type="button"
                        role="tab"
                        aria-selected={scope === s.id}
                        className={`p2-chip${scope === s.id ? ' is-on' : ''}`}
                        style={{ '--ac': s.accent, '--ac2': s.accent2 } as React.CSSProperties}
                        onClick={() => {
                            setScope(s.id);
                            setIdx(0);
                            setFlip(false);
                        }}
                    >
                        {lang === 'ar' ? s.nameAr : s.name}
                    </button>
                ))}
            </div>

            {!card ? (
                <p className="p2-empty">
                    {lang === 'ar' ? 'مفيش كروت في المادة دي لسه.' : 'No cards in this subject yet.'}
                </p>
            ) : (
                <>
                    <p className="p2-flash-count">
                        {lang === 'ar'
                            ? `كارت ${idx + 1} من ${cards.length} · عرفت ${knownCount}`
                            : `Card ${idx + 1} of ${cards.length} · ${knownCount} known`}
                    </p>
                    <button
                        type="button"
                        className={`p2-flash-card${flip ? ' is-flip' : ''}`}
                        aria-label={lang === 'ar' ? 'اقلب الكارت' : 'Flip the card'}
                        onClick={() => setFlip((f) => !f)}
                    >
                        <span className="p2-flash-inner">
                            <span className="p2-flash-side p2-flash-front">{card.front}</span>
                            <span className="p2-flash-side p2-flash-back">
                                <span className="p2-flash-answer">{card.back}</span>
                                <span className="p2-flash-src">
                                    {card.sub} · {card.src}
                                </span>
                            </span>
                        </span>
                    </button>
                    <p className="p2-flash-hint">
                        {flip
                            ? lang === 'ar'
                                ? 'دوس الكارت تاني ترجع للسؤال'
                                : 'Tap the card again to go back'
                            : lang === 'ar'
                              ? 'دوس الكارت تشوف الإجابة'
                              : 'Tap the card to see the answer'}
                    </p>
                    <div className="p2-flash-actions">
                        <button type="button" className="p2-btn-ghost" disabled={idx === 0} onClick={() => step(-1)}>
                            {lang === 'ar' ? 'السابق' : 'Previous'}
                        </button>
                        <button type="button" className="p2-btn-ghost" disabled={idx >= cards.length - 1} onClick={() => step(1)}>
                            {lang === 'ar' ? 'التالي' : 'Next'}
                        </button>
                    </div>
                    <button type="button" className="p2-btn p2-flash-known" onClick={markKnown}>
                        {lang === 'ar' ? 'عرفتها ✓' : 'I knew it ✓'}
                    </button>
                </>
            )}
        </div>
    );
}

/* ---------- bookmarks: starred lessons and starred questions ---------- */

function SavedView({
    lang,
    onOpen,
    onBack,
}: {
    lang: Lang;
    onOpen: (sid: string, lid: string) => void;
    onBack: () => void;
}) {
    const t = T[lang];
    const [, setTick] = useState(0);
    const { data: ans } = useAnswers();

    const lessonRows = loadMarks()
        .map((mid) => {
            const cut = mid.lastIndexOf(':');
            const sid = mid.slice(0, cut);
            const lid = mid.slice(cut + 1);
            const s = subjects.find((x) => x.id === sid);
            const l = s && s.units.flatMap((u) => u.lessons).find((x) => x.id === lid);
            if (!s || !l) return null;
            const st = lessonStats(l, ans);
            return { s, l, title: lessonText(l, s, lang).t.title, done: st.done, total: st.total };
        })
        .filter((v): v is { s: Subject; l: Lesson; title: string; done: number; total: number } => !!v);

    const questionRows = qMarks()
        .map((m) => {
            const s = subjects.find((x) => x.units.some((u) => u.lessons.some((l) => l.id === m.lesson)));
            const l = s && s.units.flatMap((u) => u.lessons).find((x) => x.id === m.lesson);
            if (!s || !l) return null;
            const txt = lessonText(l, s, lang).t;
            const q = txt.qs[m.index];
            if (!q) return null;
            return { s, l, q, n: m.index + 1, lessonTitle: txt.title };
        })
        .filter((v): v is { s: Subject; l: Lesson; q: Q; n: number; lessonTitle: string } => !!v);

    const empty = lessonRows.length === 0 && questionRows.length === 0;

    return (
        <div className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <button type="button" className="p2-back" onClick={onBack}>
                <Ico back /> {t.allSubjects}
            </button>
            <header className="p2-dash-head">
                <div>
                    <p className="p2-kicker">{lang === 'ar' ? 'محفوظاتك' : 'Your bookmarks'}</p>
                    <h1 className="p2-h1">{lang === 'ar' ? 'المحفوظات' : 'Bookmarks'}</h1>
                </div>
            </header>

            {empty ? (
                <p className="p2-empty">
                    {lang === 'ar'
                        ? 'لسه مفيش حاجة محفوظة. دوس النجمة على أي درس أو سؤال وهو هيظهر هنا.'
                        : 'Nothing saved yet. Tap the star on any lesson or question and it shows up here.'}
                </p>
            ) : (
                <>
                    {lessonRows.length > 0 && (
                        <section className="p2-saved-sec">
                            <h2 className="p2-h2">{lang === 'ar' ? 'دروس محفوظة' : 'Saved lessons'}</h2>
                            <div className="p2-saved-list">
                                {lessonRows.map((row) => (
                                    <div className="p2-saved-item" key={`${row.s.id}:${row.l.id}`}>
                                        <button type="button" className="p2-saved-main" onClick={() => onOpen(row.s.id, row.l.id)}>
                                            <span className="p2-saved-title">{row.title}</span>
                                            <span className="p2-saved-meta">
                                                {lang === 'ar' ? row.s.nameAr : row.s.name} · {lessonNo(row.l.n, lang)} ·{' '}
                                                <span dir="ltr">{row.done}/{row.total}</span>
                                            </span>
                                        </button>
                                        <button
                                            type="button"
                                            className="p2-saved-star is-on"
                                            aria-label={lang === 'ar' ? 'شيل من المحفوظات' : 'Remove bookmark'}
                                            onClick={() => {
                                                toggleMark(`${row.s.id}:${row.l.id}`);
                                                setTick((n) => n + 1);
                                            }}
                                        >
                                            <span aria-hidden="true">★</span>
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {questionRows.length > 0 && (
                        <section className="p2-saved-sec">
                            <h2 className="p2-h2">{lang === 'ar' ? 'أسئلة محفوظة' : 'Saved questions'}</h2>
                            <div className="p2-saved-list">
                                {questionRows.map((row) => (
                                    <div className="p2-saved-item" key={`${row.l.id}:${row.n}`}>
                                        <button type="button" className="p2-saved-main" onClick={() => onOpen(row.s.id, row.l.id)}>
                                            <span className="p2-saved-title">{row.q.q}</span>
                                            <span className="p2-saved-meta">
                                                {row.lessonTitle} · {lang === 'ar' ? `سؤال ${row.n}` : `Question ${row.n}`}
                                            </span>
                                        </button>
                                        <button
                                            type="button"
                                            className="p2-saved-star is-on"
                                            aria-label={lang === 'ar' ? 'شيل من المحفوظات' : 'Remove bookmark'}
                                            onClick={() => {
                                                toggleQMark(`${row.l.id}:${row.n - 1}`);
                                                setTick((n) => n + 1);
                                            }}
                                        >
                                            <span aria-hidden="true">★</span>
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </>
            )}
        </div>
    );
}

/* ---------- my mistakes ---------- */

type Mistake = { subject: Subject; lesson: Lesson; q: Q; index: number; mine: string };

function collectMistakes(data: Record<string, string>): Mistake[] {
    const grades = loadGrades();
    const out: Mistake[] = [];
    subjects.forEach((s) => {
        s.units.forEach((u) => {
            u.lessons.forEach((l) => {
                l.qs.forEach((q, i) => {
                    const k = key(l.id, i);
                    const v = data[k];
                    if (!v) return;
                    if (q.k === 'mcq') {
                        if (Number(v) !== q.a) out.push({ subject: s, lesson: l, q, index: i, mine: v });
                    } else if (q.k === 'tf') {
                        if (Number(v) !== (q.a ? 0 : 1)) out.push({ subject: s, lesson: l, q, index: i, mine: v });
                    } else {
                        const g = grades[k];
                        if (typeof g === 'number' && g < 0.6) out.push({ subject: s, lesson: l, q, index: i, mine: v });
                    }
                });
            });
        });
    });
    return out;
}

function answerText(q: Q, lang: Lang, raw: string): string {
    const t = T[lang];
    if (q.k === 'mcq') return `${itemLetters(q.q)[Number(raw)] || ''}. ${q.o[Number(raw)] || raw}`;
    if (q.k === 'tf') return Number(raw) === 0 ? t.trueLabel : t.falseLabel;
    return raw;
}

function correctText(q: Q, lang: Lang): string {
    const t = T[lang];
    if (q.k === 'mcq') return `${itemLetters(q.q)[q.a]}. ${q.o[q.a]}`;
    if (q.k === 'tf') return q.a ? t.trueLabel : t.falseLabel;
    return q.a;
}

function MistakesView({ lang, onLesson }: { lang: Lang; onLesson: (subject: string, lesson: string) => void }) {
    const { data } = useAnswers();
    const t = T[lang];
    const list = collectMistakes(data);
    const bySubject = subjects
        .map((s) => ({ s, items: list.filter((m) => m.subject.id === s.id) }))
        .filter((g) => g.items.length > 0);

    return (
        <div className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <header className="p2-subj-head">
                <span className="p2-subj-glyph p2-subj-glyph-lg" aria-hidden="true">✗</span>
                <div>
                    <h1 className="p2-h1">{t.mistakesTitle}</h1>
                    <p className="p2-subj-blurb">{t.mistakesSub}</p>
                    <p className="p2-subj-meta2">{list.length}</p>
                </div>
            </header>

            {list.length === 0 ? (
                <p className="p2-empty">{t.mistakesEmpty}</p>
            ) : (
                bySubject.map(({ s, items }) => (
                    <section key={s.id} className="p2-mist-sec" style={{ '--ac': s.accent, '--ac2': s.accent2 } as React.CSSProperties}>
                        <h2 className="p2-h2">
                            {lang === 'ar' ? s.nameAr : s.name}
                            <span className="p2-count">{items.length}</span>
                        </h2>
                        <ul className="p2-mists">
                            {items.map((m) => (
                                <li key={`${m.lesson.id}-${m.index}`} className="p2-mist">
                                    <p className="p2-mist-q">{m.q.q}</p>
                                    <p className="p2-xrev-line">
                                        <span>{t.examYourAnswer}</span>
                                        {answerText(m.q, lang, m.mine)}
                                    </p>
                                    <p className="p2-xrev-line is-good">
                                        <span>{t.examCorrectAnswer}</span>
                                        {correctText(m.q, lang)}
                                    </p>
                                    {m.q.e && <p className="p2-xrev-exp">{m.q.e}</p>}
                                    <button
                                        type="button"
                                        className="p2-mist-open"
                                        onClick={() => onLesson(m.subject.id, m.lesson.id)}
                                    >
                                        {t.mistakesOpen} · {m.lesson.n}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))
            )}
        </div>
    );
}

/* ---------- performance report ---------- */

type ReportRow = { key: string; label: string; subject: string; pct: number; right: number; total: number; at: number; mins: number };

function collectReport(data: Record<string, string>): ReportRow[] {
    const rows: ReportRow[] = [];
    Object.keys(data).forEach((k) => {
        if (!k.startsWith('x:')) return;
        const id = k.slice(2);
        try {
            const v = JSON.parse(data[k]);
            const total = Number(v.t) || 0;
            if (!total) return;
            const right = Number(v.r) || 0;
            const isQuick = id.startsWith('quick-');
            const subject = isQuick ? id.slice(6) : id.split('-')[0];
            rows.push({
                key: k,
                label: typeof v.l === 'string' && v.l ? v.l : id,
                subject,
                pct: Math.round((right / total) * 100),
                right,
                total,
                at: Number(v.at) || 0,
                mins: Number(v.m) || 0,
            });
        } catch (e) {
            /* ignore a malformed attempt */
        }
    });
    return rows.sort((a, b) => b.at - a.at);
}

function ReportView({ lang }: { lang: Lang }) {
    const { data } = useAnswers();
    const t = T[lang];
    const rows = collectReport(data);
    const avg = rows.length ? Math.round(rows.reduce((n, r) => n + r.pct, 0) / rows.length) : 0;
    const best = rows.length ? Math.max(...rows.map((r) => r.pct)) : 0;
    const questions = rows.reduce((n, r) => n + r.total, 0);
    const mins = rows.reduce((n, r) => n + r.mins, 0);
    const latest = rows.slice(0, 10).reverse();

    const bySubject = subjects
        .map((s) => {
            const mine = rows.filter((r) => r.subject === s.id);
            if (!mine.length) return null;
            const p = Math.round(mine.reduce((n, r) => n + r.pct, 0) / mine.length);
            return { s, count: mine.length, pct: p };
        })
        .filter((v): v is { s: Subject; count: number; pct: number } => !!v)
        .sort((a, b) => b.pct - a.pct);

    return (
        <div className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <header className="p2-subj-head">
                <span className="p2-subj-glyph p2-subj-glyph-lg" aria-hidden="true">▤</span>
                <div>
                    <h1 className="p2-h1">{t.reportTitle}</h1>
                    <p className="p2-subj-blurb">{t.reportSub}</p>
                </div>
            </header>

            {rows.length === 0 ? (
                <p className="p2-empty">{t.reportEmpty}</p>
            ) : (
                <>
                    <div className="p2-dash-tiles">
                        <div className="p2-tile">
                            <strong>{rows.length}</strong>
                            <span>{t.reportAttempts}</span>
                        </div>
                        <div className="p2-tile">
                            <strong>{avg}%</strong>
                            <span>{t.reportAvg}</span>
                        </div>
                        <div className="p2-tile">
                            <strong>{best}%</strong>
                            <span>{t.reportBest}</span>
                        </div>
                        <div className="p2-tile">
                            <strong>{questions}</strong>
                            <span>{t.reportQuestions}</span>
                        </div>
                    </div>

                    <h2 className="p2-h2">{t.reportTrend}</h2>
                    <div className="p2-chart" aria-hidden="true">
                        {latest.map((r) => (
                            <span key={r.key} className="p2-chart-bar" style={{ height: `${Math.max(6, r.pct)}%` }} title={`${r.pct}%`} />
                        ))}
                    </div>

                    {bySubject.length > 0 && (
                        <>
                            <h2 className="p2-h2">{t.reportBySubject}</h2>
                            <ul className="p2-dash-subs">
                                {bySubject.map(({ s, count, pct }) => (
                                    <li key={s.id}>
                                        <div className="p2-dash-sub" style={{ '--ac': s.accent, '--ac2': s.accent2 } as React.CSSProperties}>
                                            <span className="p2-dash-sub-glyph" aria-hidden="true">{subjectGlyph(s, lang)}</span>
                                            <span className="p2-dash-sub-main">
                                                <span className="p2-dash-sub-top">
                                                    <span className="p2-dash-sub-name">{lang === 'ar' ? s.nameAr : s.name}</span>
                                                    <span className="p2-dash-sub-pct">{pct}% · {count}</span>
                                                </span>
                                                <Bar done={pct} total={100} />
                                            </span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}

                    <h2 className="p2-h2">{t.reportList}</h2>
                    <ul className="p2-acts">
                        {rows.map((r) => (
                            <li key={r.key}>
                                <div className="p2-act">
                                    <span className={`p2-act-ico${r.pct >= 50 ? '' : ' is-weak'}`} aria-hidden="true">{r.pct}%</span>
                                    <span className="p2-act-main">
                                        <span className="p2-act-label">{r.label}</span>
                                        <span className="p2-act-kind">
                                            {t.examResultScore(r.right, r.total)}
                                            {r.mins ? ` · ${t.reportMin(r.mins)}` : ''}
                                            {r.at ? ` · ${new Date(r.at).toLocaleDateString()}` : ''}
                                        </span>
                                    </span>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <p className="p2-xq-marks">{t.reportTime}: {t.reportMin(mins)}</p>
                </>
            )}
        </div>
    );
}

/* ---------- daily challenge ---------- */

const DAILY_KEY = 'p2-daily:v1';

type DailyQ = { q: string; o: string[]; a: number; e?: string; subject: string; lesson: string };

function dayKey(d = new Date()) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function seededPick<T>(list: T[], n: number, seed: number): T[] {
    let state = seed % 2147483647;
    if (state <= 0) state += 2147483646;
    const rand = () => {
        state = (state * 16807) % 2147483647;
        return state / 2147483647;
    };
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(rand() * (i + 1));
        const t = copy[i];
        copy[i] = copy[j];
        copy[j] = t;
    }
    return copy.slice(0, Math.min(n, copy.length));
}

function dailyQuestions(lang: Lang): DailyQ[] {
    const pool: DailyQ[] = [];
    subjects.forEach((s) => {
        s.units.forEach((u) => {
            u.lessons.forEach((l) => {
                lessonText(l, s, lang).t.qs.forEach((q) => {
                    if (q.k === 'mcq') pool.push({ q: q.q, o: q.o, a: q.a, e: q.e, subject: s.id, lesson: l.id });
                });
            });
        });
    });
    const seed = Number(dayKey().replace(/-/g, ''));
    return seededPick(pool, 5, seed);
}

function readDaily(): { day: string; r: number; t: number } | null {
    try {
        const raw = localStorage.getItem(DAILY_KEY);
        if (!raw) return null;
        const v = JSON.parse(raw);
        return v && typeof v.day === 'string' ? v : null;
    } catch (e) {
        return null;
    }
}

function DailyChallengeCard({ lang, onStart }: { lang: Lang; onStart: () => void }) {
    const t = T[lang];
    const [done, setDone] = useState(() => {
        const d = readDaily();
        return d && d.day === dayKey() ? d : null;
    });
    useEffect(() => {
        const d = readDaily();
        setDone(d && d.day === dayKey() ? d : null);
    }, []);
    return (
        <section className={`p2-goal${done ? ' is-hit' : ''}`}>
            <div className="p2-goal-top">
                <span className="p2-goal-t">{t.dailyChallenge}</span>
                <span className="p2-goal-n">
                    {done ? t.dailyChallengeDone(done.r, done.t) : t.dailyChallengeSub}
                </span>
            </div>
            {done ? (
                <p className="p2-xq-marks">{t.dailyChallengeAgain}</p>
            ) : (
                <button type="button" className="p2-btn p2-xintro-cta" onClick={onStart}>
                    {t.dailyChallengeGo} <Ico />
                </button>
            )}
        </section>
    );
}

function DailyChallenge({ lang, onDone }: { lang: Lang; onDone: () => void }) {
    const t = T[lang];
    const items = useMemo(() => dailyQuestions(lang), [lang]);
    const [idx, setIdx] = useState(0);
    const [answers, setAnswers] = useState<Record<number, string>>({});
    const [phase, setPhase] = useState<'play' | 'done'>('play');
    const q = items[idx];

    const finish = () => {
        let r = 0;
        items.forEach((item, i) => {
            if (answers[i] !== undefined && Number(answers[i]) === item.a) r += 1;
        });
        try {
            localStorage.setItem(DAILY_KEY, JSON.stringify({ day: dayKey(), r, t: items.length }));
        } catch (e) {
            /* storage may be blocked */
        }
        const payload = JSON.stringify({ r, t: items.length, at: Date.now(), m: 0, l: t.dailyChallenge });
        setAnswer(`x:daily-${dayKey()}`, payload);
        queueWrite(`x:daily-${dayKey()}`, { answer: payload });
        setPhase('done');
    };

    const right = items.reduce((n, item, i) => n + (answers[i] !== undefined && Number(answers[i]) === item.a ? 1 : 0), 0);

    if (phase === 'done') {
        return (
            <div className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                <section className="p2-card p2-xres">
                    <p className="p2-xres-kicker">{t.dailyChallenge}</p>
                    <p className="p2-xres-score">{t.examResultScore(right, items.length)}</p>
                    <p className="p2-xres-pct">{t.examResultPercent(items.length ? Math.round((right / items.length) * 100) : 0)}</p>
                    <p className="p2-xres-note">{t.dailyChallengeAgain}</p>
                    <Reaction kind="challenge" />
                    <div className="p2-done-actions">
                        <button type="button" className="p2-btn" onClick={onDone}>
                            {t.backLabel} <Ico />
                        </button>
                    </div>
                </section>
            </div>
        );
    }

    return (
        <div className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <button type="button" className="p2-back" onClick={onDone}>
                <Ico back /> {t.backLabel}
            </button>
            <Bar done={idx} total={items.length} />
            <p className="p2-xr-count">{t.examProgress(idx + 1, items.length)}</p>
            <section className="p2-card p2-xq">
                <p className="p2-xq-sec">{t.dailyChallenge}</p>
                <div className="p2-xq-head">
                    <span className="p2-q-num">{idx + 1}</span>
                    <p className="p2-q-text">{q.q}</p>
                </div>
                <div className="p2-opts">
                    {q.o.map((opt, i) => {
                        const picked = answers[idx] !== undefined;
                        const state = !picked ? '' : i === q.a ? ' is-right' : Number(answers[idx]) === i ? ' is-wrong' : '';
                        return (
                            <button
                                key={i}
                                type="button"
                                className={`p2-opt${state}`}
                                disabled={picked}
                                onClick={() => setAnswers({ ...answers, [idx]: String(i) })}
                            >
                                <span className="p2-opt-letter">{itemLetters(q.q)[i] || i + 1}</span>
                                <span className="p2-opt-text">{opt}</span>
                            </button>
                        );
                    })}
                </div>
                {q.e && answers[idx] !== undefined && <p className="p2-xrev-exp">{q.e}</p>}
            </section>
            <div className="p2-xr-foot">
                {idx < items.length - 1 ? (
                    <button type="button" className="p2-btn" onClick={() => setIdx(idx + 1)}>
                        {t.examNext} <Ico />
                    </button>
                ) : (
                    <button type="button" className="p2-btn" onClick={finish}>
                        {t.examFinish} <Ico />
                    </button>
                )}
            </div>
        </div>
    );
}

/* ---------- grade picker and onboarding ---------- */

function GradeSheet({
    lang,
    profile,
    firstRun,
    onSave,
    onClose,
    onLang,
}: {
    lang: Lang;
    profile: Profile;
    firstRun: boolean;
    onSave: (p: Profile) => void;
    onClose: () => void;
    onLang: (l: Lang) => void;
}) {
    const t = T[lang];
    const [step, setStep] = useState(0);
    const [country, setCountry] = useState(profile.country);
    const [curriculum, setCurriculum] = useState(profile.curriculum);
    const [grade, setGrade] = useState(profile.grade);
    const [track, setTrack] = useState<string | null>(profile.track);

    const save = () => onSave({ country, curriculum, grade, track: needsTrack(grade) ? track : null });

    return (
        <div className="p2-modal p2-menu-wrap" role="dialog" aria-modal="true" onClick={firstRun ? undefined : onClose}>
            <div className="p2-menu p2-grade-sheet" dir={lang === 'ar' ? 'rtl' : 'ltr'} onClick={(ev) => ev.stopPropagation()}>
                <div className="p2-menu-top">
                    <strong>{firstRun ? t.onboardTitle : t.gradeLabel}</strong>
                    {!firstRun && (
                        <button type="button" className="p2-icon-btn" onClick={onClose} aria-label={t.closeLabel}>
                            ✕
                        </button>
                    )}
                </div>
                <p className="p2-grade-note">{t.onboardNote}</p>

                {step === 0 ? (
                    <>
                        <p className="p2-grade-step">{t.stepCountry}</p>
                        <div className="p2-grade-chips">
                            {COUNTRIES.map((c) => (
                                <button
                                    key={c.id}
                                    type="button"
                                    className={`p2-grade-chip${country === c.id ? ' is-on' : ''}`}
                                    onClick={() => setCountry(c.id)}
                                >
                                    {lang === 'ar' ? c.ar : c.en}
                                </button>
                            ))}
                        </div>
                        <div className="p2-grade-chips">
                            {CURRICULA.filter((c) => c.country === country).map((c) => (
                                <button
                                    key={c.id}
                                    type="button"
                                    className={`p2-grade-chip${curriculum === c.id ? ' is-on' : ''}`}
                                    onClick={() => setCurriculum(c.id)}
                                >
                                    {lang === 'ar' ? c.ar : c.en}
                                </button>
                            ))}
                        </div>
                        <div className="p2-menu-row">
                            <span>{t.langSwitch}</span>
                            <button type="button" className="p2-menu-pill" onClick={() => onLang(lang === 'ar' ? 'en' : 'ar')}>
                                {lang === 'ar' ? 'EN' : 'ع'}
                            </button>
                        </div>
                        <button type="button" className="p2-btn" onClick={() => setStep(1)}>
                            {t.nextLabel}
                        </button>
                    </>
                ) : (
                    <>
                        <p className="p2-grade-step">{t.stepGrade}</p>
                        {STAGES.map((st) => (
                            <div key={st.id} className="p2-grade-group">
                                <span className="p2-grade-stage">{lang === 'ar' ? st.ar : st.en}</span>
                                <div className="p2-grade-chips">
                                    {GRADES.filter((g) => g.stage === st.id).map((g) => (
                                        <button
                                            key={g.id}
                                            type="button"
                                            className={`p2-grade-chip${grade === g.id ? ' is-on' : ''}`}
                                            onClick={() => setGrade(g.id)}
                                        >
                                            {lang === 'ar' ? g.ar : g.en}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                        {needsTrack(grade) && (
                            <>
                                <p className="p2-grade-step">{t.trackLabel}</p>
                                <div className="p2-grade-chips">
                                    {TRACKS.map((tr) => (
                                        <button
                                            key={tr.id}
                                            type="button"
                                            className={`p2-grade-chip${track === tr.id ? ' is-on' : ''}`}
                                            onClick={() => setTrack(tr.id)}
                                        >
                                            {lang === 'ar' ? tr.ar : tr.en}
                                        </button>
                                    ))}
                                </div>
                            </>
                        )}
                        <div className="p2-grade-actions">
                            <button type="button" className="p2-btn-ghost" onClick={() => setStep(0)}>
                                {t.backLabel}
                            </button>
                            <button type="button" className="p2-btn" onClick={save}>
                                {t.saveLabel}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

function ComingSoon({
    lang,
    profile,
    avatar,
    stage,
    onOpenPrep2,
    onChange,
}: {
    lang: Lang;
    profile: Profile;
    avatar: AvatarId | null;
    stage: string;
    onOpenPrep2: () => void;
    onChange: () => void;
}) {
    const t = T[lang];
    const g = gradeById(profile.grade);
    return (
        <div className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <section className="p2-card p2-soon">
                {avatar ? (
                    <img
                        className="p2-soon-avatar"
                        src={avatarArt(avatar, stage)}
                        alt=""
                        width={96}
                        height={96}
                    />
                ) : (
                    <span className="p2-soon-badge" aria-hidden="true">✦</span>
                )}
                <h1 className="p2-h1">{t.soonTitle}</h1>
                <p className="p2-soon-grade">{t.soonGrade(lang === 'ar' ? g.ar : g.en)}</p>
                <p className="p2-soon-note">{t.soonNote}</p>
                <div className="p2-done-actions">
                    <button type="button" className="p2-btn" onClick={onOpenPrep2}>
                        {t.soonCta} <Ico />
                    </button>
                    <button type="button" className="p2-btn-ghost" onClick={onChange}>
                        {t.changeLabel}
                    </button>
                </div>
            </section>
        </div>
    );
}

/* ---------- subject sidebar ---------- */

function SidebarTree({
    lang,
    data,
    activeSubject,
    activeLesson,
    onSubject,
    onLesson,
    focusWhen,
}: {
    lang: Lang;
    data: Record<string, string>;
    activeSubject: string | null;
    activeLesson: string | null;
    onSubject: (id: string) => void;
    onLesson: (subject: string, lesson: string) => void;
    focusWhen?: boolean;
}) {
    const t = T[lang];
    const searchRef = useRef<HTMLInputElement | null>(null);
    /* the top-bar search control opens the rail: put the caret in the field */
    useEffect(() => {
        if (!focusWhen) return;
        /* The rail exists twice: a fixed copy for desktop and a drawer copy for
           phones. Only the drawer's copy is on screen when it opens, so target
           that one first and fall back to this instance's own field. */
        let n = 0;
        const tick = () => {
            const el = (document.querySelector('.p2-drawer .p2-rail-search input') as HTMLInputElement | null) || searchRef.current;
            if (el) {
                el.focus();
                if (document.activeElement === el) return;
            }
            if (n++ < 12) window.setTimeout(tick, 70);
        };
        const id = window.setTimeout(tick, 120);
        return () => window.clearTimeout(id);
    }, [focusWhen]);
    const [q, setQ] = useState('');
    const [openSub, setOpenSub] = useState<string | null>(activeSubject);
    const [openUnit, setOpenUnit] = useState<number | null>(null);
    const query = q.trim().toLowerCase();

    const hits =
        query.length >= 2
            ? searchRows(lang)
                  .filter((r) => r.hay.includes(query))
                  .slice(0, 12)
                  .map((r) => r.hit)
            : [];

    const recent = recentActivity()
        .filter((a) => a.kind === 'lesson')
        .slice(0, 3)
        .map((a) => {
            const [sid, lid] = a.id.split(':');
            const s = subjects.find((x) => x.id === sid);
            const l = s && s.units.flatMap((u) => u.lessons).find((x) => x.id === lid);
            return s && l ? { s, l } : null;
        })
        .filter((v): v is { s: Subject; l: Lesson } => !!v);

    const saved = loadMarks()
        .slice(0, 3)
        .map((mid) => {
            const [sid, lid] = mid.split(':');
            const s = subjects.find((x) => x.id === sid);
            const l = s && s.units.flatMap((u) => u.lessons).find((x) => x.id === lid);
            return s && l ? { s, l } : null;
        })
        .filter((v): v is { s: Subject; l: Lesson } => !!v);

    return (
        <div className="p2-rail-in" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <div className="p2-rail-head">
                <strong>{t.allSubjects}</strong>
                <span className="p2-rail-count">{subjects.length}</span>
            </div>

            <div className="p2-rail-search">
                <span aria-hidden="true">⌕</span>
                <input
                    ref={searchRef}
                    autoFocus={!!focusWhen}
                    value={q}
                    onChange={(ev) => setQ(ev.target.value)}
                    placeholder={t.searchPlaceholder}
                    aria-label={t.searchPlaceholder}
                    type="search"
                />
            </div>

            {query.length >= 2 ? (
                hits.length === 0 ? (
                    <p className="p2-empty">{t.searchEmpty}</p>
                ) : (
                    <ul className="p2-rail-list">
                        {hits.map((h) => (
                            <li key={h.key}>
                                <button type="button" className="p2-rail-lesson" onClick={() => onLesson(h.subject, h.lesson)}>
                                    <span className="p2-rail-dot is-idle" aria-hidden="true" />
                                    <span className="p2-rail-lesson-main">
                                        <span className="p2-rail-lesson-t">{h.title}</span>
                                        <span className="p2-rail-lesson-s">{h.subjectName}</span>
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ul>
                )
            ) : (
                <>
                    {recent.length > 0 && (
                        <section className="p2-rail-sec">
                            <p className="p2-rail-label">{t.railRecent}</p>
                            <ul className="p2-rail-list">
                                {recent.map(({ s, l }) => (
                                    <li key={`r-${s.id}-${l.id}`}>
                                        <button type="button" className="p2-rail-lesson" onClick={() => onLesson(s.id, l.id)}>
                                            <span className="p2-rail-dot is-idle" aria-hidden="true" />
                                            <span className="p2-rail-lesson-main">
                                                <span className="p2-rail-lesson-t">{lessonText(l, s, lang).t.title}</span>
                                                <span className="p2-rail-lesson-s">{lang === 'ar' ? s.nameAr : s.name}</span>
                                            </span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {saved.length > 0 && (
                        <section className="p2-rail-sec">
                            <p className="p2-rail-label">{t.marksTitle}</p>
                            <ul className="p2-rail-list">
                                {saved.map(({ s, l }) => (
                                    <li key={`m-${s.id}-${l.id}`}>
                                        <button type="button" className="p2-rail-lesson" onClick={() => onLesson(s.id, l.id)}>
                                            <span className="p2-rail-dot is-mark" aria-hidden="true">★</span>
                                            <span className="p2-rail-lesson-main">
                                                <span className="p2-rail-lesson-t">{lessonText(l, s, lang).t.title}</span>
                                                <span className="p2-rail-lesson-s">{lang === 'ar' ? s.nameAr : s.name}</span>
                                            </span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    <ul className="p2-rail-list">
                        {subjects.map((s) => {
                            const st = subjectStats(s, data);
                            const pct = st.total ? Math.round((st.done / st.total) * 100) : 0;
                            const open = openSub === s.id;
                            return (
                                <li key={s.id} className="p2-rail-sub-wrap">
                                    <button
                                        type="button"
                                        className={`p2-rail-sub${activeSubject === s.id ? ' is-active' : ''}`}
                                        style={{ '--ac': s.accent, '--ac2': s.accent2 } as React.CSSProperties}
                                        aria-expanded={open}
                                        onClick={() => setOpenSub(open ? null : s.id)}
                                    >
                                        <span className="p2-rail-glyph" aria-hidden="true">{subjectGlyph(s, lang)}</span>
                                        <span className="p2-rail-sub-main">
                                            <span className="p2-rail-sub-name">{lang === 'ar' ? s.nameAr : s.name}</span>
                                            <span className="p2-rail-sub-en">{lang === 'ar' ? s.name : s.nameAr}</span>
                                        </span>
                                        <span className="p2-rail-pct">{pct}%</span>
                                        <span className={`p2-rail-chev${open ? ' is-open' : ''}`} aria-hidden="true">▾</span>
                                    </button>

                                    {open && (
                                        <div className="p2-rail-units">
                                            <button type="button" className="p2-rail-open" onClick={() => onSubject(s.id)}>
                                                {t.openSubject}
                                            </button>
                                            {s.units.map((u) => {
                                                const uOpen = openUnit === u.n;
                                                const done = u.lessons.reduce((n, l) => n + (lessonStats(l, data).done > 0 ? 1 : 0), 0);
                                                return (
                                                    <div key={u.n} className="p2-rail-unit">
                                                        <button
                                                            type="button"
                                                            className="p2-rail-unit-btn"
                                                            aria-expanded={uOpen}
                                                            onClick={() => setOpenUnit(uOpen ? null : u.n)}
                                                        >
                                                            <span className="p2-rail-unit-n">{u.n}</span>
                                                            <span className="p2-rail-unit-t">{unitText(u, lang).title}</span>
                                                            <span className="p2-rail-unit-c">{done}/{u.lessons.length}</span>
                                                        </button>
                                                        {uOpen && (
                                                            <ul className="p2-rail-lessons">
                                                                {u.lessons.map((l) => {
                                                                    const ls = lessonStats(l, data);
                                                                    const state = ls.done === 0 ? 'is-idle' : ls.done >= ls.total ? 'is-done' : 'is-part';
                                                                    return (
                                                                        <li key={l.id}>
                                                                            <button
                                                                                type="button"
                                                                                className={`p2-rail-lesson${activeLesson === l.id ? ' is-active' : ''}`}
                                                                                onClick={() => onLesson(s.id, l.id)}
                                                                            >
                                                                                <span className={`p2-rail-dot ${state}`} aria-hidden="true" />
                                                                                <span className="p2-rail-lesson-t">{lessonText(l, s, lang).t.title}</span>
                                                                            </button>
                                                                        </li>
                                                                    );
                                                                })}
                                                            </ul>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </>
            )}
        </div>
    );
}

function SubjectRail({
    lang,
    data,
    activeSubject,
    activeLesson,
    open,
    onClose,
    onSubject,
    onLesson,
}: {
    lang: Lang;
    data: Record<string, string>;
    activeSubject: string | null;
    activeLesson: string | null;
    open: boolean;
    onClose: () => void;
    onSubject: (id: string) => void;
    onLesson: (subject: string, lesson: string) => void;
}) {
    const t = T[lang];
    return (
        <>
            <aside className="p2-rail">
                <SidebarTree
                    lang={lang}
                    data={data}
                    activeSubject={activeSubject}
                    activeLesson={activeLesson}
                    onSubject={onSubject}
                    onLesson={onLesson}
                />
            </aside>

            {open && (
                <div className="p2-drawer" role="dialog" aria-modal="true" onClick={onClose}>
                    <div className="p2-drawer-in" onClick={(ev) => ev.stopPropagation()}>
                        <div className="p2-drawer-top">
                            <strong>{t.allSubjects}</strong>
                            <button type="button" className="p2-icon-btn" onClick={onClose} aria-label={t.closeLabel}>
                                ✕
                            </button>
                        </div>
                        <SidebarTree
                            lang={lang}
                            data={data}
                            activeSubject={activeSubject}
                            activeLesson={activeLesson}
                            focusWhen={open}
                            onSubject={(id) => {
                                onSubject(id);
                                onClose();
                            }}
                            onLesson={(sid, lid) => {
                                onLesson(sid, lid);
                                onClose();
                            }}
                        />
                    </div>
                </div>
            )}
        </>
    );
}

/* ---------- dashboard ---------- */

type Attempt = { id: string; r: number; t: number; at: number; m: number; l?: string };

function Dashboard({
    lang,
    onSubject,
    onLesson,
    onExam,
    onBack,
    onGames,
    onMistakes,
    onReport,
}: {
    lang: Lang;
    onSubject: (id: string) => void;
    onLesson: (subject: string, lesson: string) => void;
    onExam: (id: string) => void;
    onBack: () => void;
    onGames: () => void;
    onMistakes: () => void;
    onReport: () => void;
}) {
    const { data } = useAnswers();
    const t = T[lang];
    const rows = useMemo(() => subjects.map((s) => ({ s, st: subjectStats(s, data) })), [data]);
    const done = rows.reduce((n, r) => n + r.st.done, 0);
    const total = rows.reduce((n, r) => n + r.st.total, 0);
    const points = rows.reduce((n, r) => n + r.st.points, 0);
    const pct = total ? Math.round((points / total) * 100) : 0;
    const correctPct = done ? Math.round((points / done) * 100) : 0;
    const lessonsStarted = subjects.reduce(
        (n, s) => n + s.units.reduce((m, u) => m + u.lessons.filter((l) => lessonStats(l, data).done > 0).length, 0),
        0,
    );

    const attempts: Attempt[] = Object.keys(data)
        .filter((k) => k.startsWith('x:'))
        .map((k): Attempt | null => {
            try {
                const v = JSON.parse(data[k]);
                return { id: k.slice(2), r: Number(v.r) || 0, t: Number(v.t) || 0, at: Number(v.at) || 0, m: Number(v.m) || 0, l: typeof v.l === 'string' ? v.l : undefined };
            } catch (e) {
                return null;
            }
        })
        .filter((v): v is Attempt => !!v);

    const streakN = streak();
    const perfect = subjects.some((s) =>
        s.units.some((u) =>
            u.lessons.some((l) => {
                const st = lessonStats(l, data);
                return st.total > 0 && st.done === st.total && st.right === st.total;
            }),
        ),
    );
    const fullSubject = rows.some((r) => r.st.total > 0 && r.st.done === r.st.total);

    const badges: { label: string; on: boolean; ico: string }[] = [
        { label: t.badgeFirstLesson, on: done > 0, ico: '◐' },
        { label: t.badgeTen, on: done >= 10, ico: '✎' },
        { label: t.badgeFifty, on: done >= 50, ico: '✦' },
        { label: t.badgeFullLesson, on: perfect, ico: '✓' },
        { label: t.badgeFirstExam, on: attempts.length > 0, ico: '؟' },
        { label: t.badgeFiveExams, on: attempts.length >= 5, ico: '≡' },
        { label: t.badgeStreak, on: streakN >= 3, ico: '☀' },
        { label: t.badgeSubject, on: fullSubject, ico: '★' },
    ];

    const weak: { s: Subject; l: Lesson; pct: number; done: number }[] = [];
    subjects.forEach((s) => {
        s.units.forEach((u) => {
            u.lessons.forEach((l) => {
                const st = lessonStats(l, data);
                if (st.done >= 3) {
                    const p = Math.round((st.right / st.done) * 100);
                    if (p < 60) weak.push({ s, l, pct: p, done: st.done });
                }
            });
        });
    });
    weak.sort((a, b) => a.pct - b.pct);
    const weakTop = weak.slice(0, 4);

    const marks = loadMarks();
    const feed = [
        ...recentActivity(),
        ...attempts.map((a) => ({ kind: 'exam' as const, id: a.id, label: a.l || a.id, at: a.at })),
    ]
        .sort((x, y) => y.at - x.at)
        .slice(0, 6);

    return (
        <div className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <button type="button" className="p2-back" onClick={onBack}>
                <Ico back /> {t.allSubjects}
            </button>

            <header className="p2-dash-head">
                <div>
                    <p className="p2-kicker">{t.dashKicker}</p>
                    <h1 className="p2-h1">{t.dashTitle}</h1>
                </div>
                {streakN >= 3 && <Cheer moment="streak" lang={lang} />}
                <span className={`p2-streak${streakN > 0 ? ' is-on' : ''}`}>
                    <span aria-hidden="true">☀</span>
                    {streakN > 0 ? t.dashStreak(streakN) : t.dashNoStreak}
                </span>
            </header>

            <section className="p2-card p2-dash-hero">
                <div className="p2-ring p2-ring-lg" aria-hidden="true">
                    <svg viewBox="0 0 44 44">
                        <circle cx="22" cy="22" r="18" className="p2-ring-bg" />
                        <circle
                            cx="22"
                            cy="22"
                            r="18"
                            className="p2-ring-fg"
                            style={{ strokeDasharray: `${(pct / 100) * 113} 113` }}
                        />
                    </svg>
                    <span>{pct}%</span>
                </div>
                <div className="p2-dash-hero-txt">
                    <p className="p2-dash-achieve">{t.dashAchieve}</p>
                    <p className="p2-dash-achieve-note">
                        {t.dashCorrect}: {correctPct}%
                    </p>
                </div>
            </section>

            <div className="p2-dash-tiles">
                <div className="p2-tile">
                    <strong>{lessonsStarted}</strong>
                    <span>{t.dashLessonsDone}</span>
                </div>
                <div className="p2-tile">
                    <strong>{done}</strong>
                    <span>{t.dashAnswered}</span>
                </div>
                <div className="p2-tile">
                    <strong>{Math.round(points * 10) / 10}</strong>
                    <span>{t.dashCorrect}</span>
                </div>
                <div className="p2-tile">
                    <strong>{attempts.length}</strong>
                    <span>{t.dashExams}</span>
                </div>
            </div>

            <h2 className="p2-h2">{t.dashSubjects}</h2>
            <ul className="p2-dash-subs">
                {rows.map(({ s, st }) => {
                    const p = st.total ? Math.round((st.done / st.total) * 100) : 0;
                    return (
                        <li key={s.id}>
                            <button
                                type="button"
                                className="p2-dash-sub"
                                style={{ '--ac': s.accent, '--ac2': s.accent2 } as React.CSSProperties}
                                onClick={() => onSubject(s.id)}
                            >
                                <span className="p2-dash-sub-glyph" aria-hidden="true">{subjectGlyph(s, lang)}</span>
                                <span className="p2-dash-sub-main">
                                    <span className="p2-dash-sub-top">
                                        <span className="p2-dash-sub-name">{lang === 'ar' ? s.nameAr : s.name}</span>
                                        <span className="p2-dash-sub-pct">{p}%</span>
                                    </span>
                                    <Bar done={st.done} total={st.total} />
                                </span>
                            </button>
                        </li>
                    );
                })}
            </ul>

            <h2 className="p2-h2">{t.weakTitle}</h2>
            {weakTop.length === 0 ? (
                <p className="p2-empty">{t.weakEmpty}</p>
            ) : (
                <>
                    <p className="p2-weak-note">{t.weakNote}</p>
                    <ul className="p2-acts">
                        {weakTop.map(({ s, l, pct: wp }) => (
                            <li key={`w-${s.id}-${l.id}`}>
                                <button type="button" className="p2-act" onClick={() => onLesson(s.id, l.id)}>
                                    <span className="p2-act-ico is-weak" aria-hidden="true">{wp}%</span>
                                    <span className="p2-act-main">
                                        <span className="p2-act-label">{lessonText(l, s, lang).t.title}</span>
                                        <span className="p2-act-kind">{lang === 'ar' ? s.nameAr : s.name}</span>
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </>
            )}

            <h2 className="p2-h2">{t.dashBadges}</h2>
            <ul className="p2-badges">
                {badges.map((b) => (
                    <li key={b.label} className={`p2-badge${b.on ? ' is-on' : ''}`}>
                        <span className="p2-badge-ico" aria-hidden="true">{b.ico}</span>
                        <span className="p2-badge-label">{b.label}</span>
                        {!b.on && <span className="p2-badge-lock">{t.dashLocked}</span>}
                    </li>
                ))}
            </ul>

            <h2 className="p2-h2">{t.reportTitle}</h2>
            <ul className="p2-acts">
                <li>
                    <button type="button" className="p2-act" onClick={() => onReport()}>
                        <span className="p2-act-ico" aria-hidden="true">▤</span>
                        <span className="p2-act-main">
                            <span className="p2-act-label">{t.reportTitle}</span>
                            <span className="p2-act-kind">{t.reportSub}</span>
                        </span>
                    </button>
                </li>
            </ul>

            <h2 className="p2-h2">{t.mistakesTitle}</h2>
            <ul className="p2-acts">
                <li>
                    <button type="button" className="p2-act" onClick={() => onMistakes()}>
                        <span className="p2-act-ico is-weak" aria-hidden="true">✗</span>
                        <span className="p2-act-main">
                            <span className="p2-act-label">{t.mistakesTitle}</span>
                            <span className="p2-act-kind">{t.mistakesSub}</span>
                        </span>
                    </button>
                </li>
            </ul>

            <h2 className="p2-h2">{t.gamesTitle}</h2>
            <ul className="p2-acts">
                <li>
                    <button type="button" className="p2-act" onClick={() => onGames()}>
                        <span className="p2-act-ico" aria-hidden="true">✦</span>
                        <span className="p2-act-main">
                            <span className="p2-act-label">{t.gameMemory} · {t.gameVocab}</span>
                            <span className="p2-act-kind">{t.gamesSub}</span>
                        </span>
                    </button>
                </li>
            </ul>

            <h2 className="p2-h2">{t.marksTitle}</h2>
            {marks.length === 0 ? (
                <p className="p2-empty">{t.marksEmpty}</p>
            ) : (
                <ul className="p2-acts">
                    {marks.map((mid) => {
                        const [sid, lid] = mid.split(':');
                        const s = subjects.find((x) => x.id === sid);
                        const l = s && s.units.flatMap((u) => u.lessons).find((x) => x.id === lid);
                        if (!s || !l) return null;
                        return (
                            <li key={mid}>
                                <button type="button" className="p2-act" onClick={() => onLesson(sid, lid)}>
                                    <span className="p2-act-ico is-mark" aria-hidden="true">★</span>
                                    <span className="p2-act-main">
                                        <span className="p2-act-label">{l.title}</span>
                                        <span className="p2-act-kind">{lang === 'ar' ? s.nameAr : s.name}</span>
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            )}

            <h2 className="p2-h2">{t.dashRecent}</h2>
            {feed.length === 0 ? (
                <p className="p2-empty">{t.dashEmpty}</p>
            ) : (
                <ul className="p2-acts">
                    {feed.map((a, i) => (
                        <li key={`${a.kind}-${a.id}-${i}`}>
                            <button
                                type="button"
                                className="p2-act"
                                onClick={() => {
                                    if (a.kind === 'exam') {
                                        onExam(a.id);
                                        return;
                                    }
                                    const [sid, lid] = a.id.split(':');
                                    onLesson(sid, lid);
                                }}
                            >
                                <span className="p2-act-ico" aria-hidden="true">{a.kind === 'exam' ? '؟' : '▸'}</span>
                                <span className="p2-act-main">
                                    <span className="p2-act-label">{a.label}</span>
                                    <span className="p2-act-kind">{a.kind === 'exam' ? t.dashExamKind : t.dashLessonKind}</span>
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

/* ---------- my notes ---------- */

function MyNotes({ lang, onLesson }: { lang: Lang; onLesson: (s: string, l: string) => void }) {
    const t = T[lang];
    const notes = listNotes().slice(0, 3);
    if (!notes.length) return null;
    const find = (key: string) => {
        const [sid, lid] = key.split(':');
        const s = subjects.find((x) => x.id === sid);
        if (!s) return null;
        for (const u of s.units) {
            const l = u.lessons.find((x) => x.id === lid);
            if (l) return { s, l };
        }
        return null;
    };
    return (
        <section className="p2-mynotes">
            <div className="p2-rec-head">
                <h2 className="p2-h2">{t.notesMine}</h2>
                <p className="p2-rec-sub">{t.notesMineSub}</p>
            </div>
            <ul className="p2-mynotes-list">
                {notes.map((n) => {
                    const hit = find(n.k);
                    if (!hit) return null;
                    return (
                        <li key={n.k}>
                            <button
                                type="button"
                                className="p2-mynotes-card"
                                style={{ '--ac': hit.s.accent, '--ac2': hit.s.accent2 } as React.CSSProperties}
                                onClick={() => onLesson(hit.s.id, hit.l.id)}
                            >
                                <span className="p2-mynotes-t">{lessonText(hit.l, hit.s, lang).t.title}</span>
                                <span className="p2-mynotes-x">{n.text.length > 90 ? `${n.text.slice(0, 90)}…` : n.text}</span>
                            </button>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}

/* ---------- recommended lessons ---------- */

function Recommended({ lang, data, onLesson }: { lang: Lang; data: Record<string, string>; onLesson: (s: string, l: string) => void }) {
    const t = T[lang];
    const picks: { s: Subject; l: Lesson; done: number; total: number }[] = [];
    const scored = subjects
        .map((s) => ({ s, st: subjectStats(s, data) }))
        .sort((a, b) => {
            const pa = a.st.total ? a.st.done / a.st.total : 0;
            const pb = b.st.total ? b.st.done / b.st.total : 0;
            return pa - pb;
        });
    scored.forEach(({ s }) => {
        s.units.forEach((u) => {
            u.lessons.forEach((l) => {
                const st = lessonStats(l, data);
                if (picks.length < 3 && st.done < st.total) picks.push({ s, l, done: st.done, total: st.total });
            });
        });
    });
    if (!picks.length) return null;
    return (
        <section className="p2-rec">
            <div className="p2-rec-head">
                <h2 className="p2-h2">{t.recTitle}</h2>
                <p className="p2-rec-sub">{t.recSub}</p>
            </div>
            <ul className="p2-recs">
                {picks.map(({ s, l, done, total }) => (
                    <li key={`${s.id}-${l.id}`}>
                        <button
                            type="button"
                            className="p2-rec-card"
                            style={{ '--ac': s.accent, '--ac2': s.accent2 } as React.CSSProperties}
                            onClick={() => onLesson(s.id, l.id)}
                        >
                            <span className="p2-rec-glyph" aria-hidden="true">{subjectGlyph(s, lang)}</span>
                            <span className="p2-rec-main">
                                <span className="p2-rec-t">{lessonText(l, s, lang).t.title}</span>
                                <span className="p2-rec-s">
                                    {lang === 'ar' ? s.nameAr : s.name} · {done}/{total}
                                </span>
                            </span>
                            <span className="p2-rec-go">{t.recStart}</span>
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    );
}

/* ---------- daily goal ---------- */

function DailyGoal({ lang }: { lang: Lang }) {
    const t = T[lang];
    const [goal, setGoal] = useState<number>(() => goalTarget());
    const [done, setDone] = useState<number>(() => todayAnswers());
    useEffect(() => {
        setDone(todayAnswers());
    }, []);
    const pct = goal ? Math.min(100, Math.round((done / goal) * 100)) : 0;
    return (
        <section className={`p2-goal${done >= goal ? ' is-hit' : ''}`}>
            <div className="p2-goal-top">
                <span className="p2-goal-t">{t.dailyGoal}</span>
                <span className="p2-goal-n">{done >= goal ? t.dailyGoalHit : t.dailyGoalDone(done, goal)}</span>
            </div>
            <Bar done={Math.min(done, goal)} total={goal} />
            {done >= goal && <Cheer moment="goal" lang={lang} />}
            <div className="p2-goal-chips">
                {[10, 20, 30].map((n) => (
                    <button
                        key={n}
                        type="button"
                        className={`p2-goal-chip${goal === n ? ' is-on' : ''}`}
                        onClick={() => {
                            setGoal(n);
                            saveGoal(n);
                        }}
                        aria-pressed={goal === n}
                    >
                        {n}
                    </button>
                ))}
            </div>
        </section>
    );
}

/* ---------- search ---------- */

type Hit = {
    key: string;
    subject: string;
    lesson: string;
    title: string;
    subjectName: string;
    unitTitle: string;
    glyph: string;
    accent: string;
    rank: number;
};

const SEARCH_CACHE = new Map<Lang, { hay: string; hit: Omit<Hit, 'rank'> }[]>();

function searchRows(lang: Lang) {
    const cached = SEARCH_CACHE.get(lang);
    if (cached) return cached;
    const rows: { hay: string; hit: Omit<Hit, 'rank'> }[] = [];
    subjects.forEach((s) => {
        const subjectName = lang === 'ar' ? s.nameAr : s.name;
        s.units.forEach((u) => {
            const unitTitle = unitText(u, lang).title;
            u.lessons.forEach((l) => {
                const text = lessonText(l, s, lang).t;
                // Index both languages so a term typed in Arabic finds the English lesson too.
                const other = lessonText(l, s, lang === 'ar' ? 'en' : 'ar').t;
                const parts = [
                    text.title,
                    other.title,
                    unitTitle,
                    subjectName,
                    ...[...text.terms, ...other.terms].map((t) => `${t.t} ${t.d || ''}`),
                    ...[...text.secs, ...other.secs].map((x) => `${x.h} ${x.p.join(' ')}`),
                    ...[...text.qs, ...other.qs].map((q) => q.q),
                ];
                rows.push({
                    hay: parts.join(' \n ').toLowerCase(),
                    hit: {
                        key: `${s.id}:${l.id}`,
                        subject: s.id,
                        lesson: l.id,
                        title: text.title,
                        subjectName,
                        unitTitle,
                        glyph: subjectGlyph(s, lang),
                        accent: s.accent,
                    },
                });
            });
        });
    });
    SEARCH_CACHE.set(lang, rows);
    return rows;
}

/* ---------- bottom nav (mobile) ---------- */

function BottomNav({
    lang,
    active,
    onHome,
    onSubjects,
    onProgress,
    onExams,
    onPlan,
}: {
    lang: Lang;
    active: 'home' | 'subjects' | 'progress' | 'exams' | 'plan';
    onHome: () => void;
    onSubjects: () => void;
    onProgress: () => void;
    onExams: () => void;
}) {
    const t = T[lang];
    const items: { id: 'home' | 'subjects' | 'progress' | 'exams' | 'plan'; label: string; glyph: string; on: () => void }[] = [
        { id: 'home', label: t.navHome, glyph: '⌂', on: onHome },
        { id: 'plan', label: t.navPlan, glyph: '▦', on: onPlan },
        { id: 'progress', label: t.navProgress, glyph: '◧', on: onProgress },
        { id: 'exams', label: t.navExams, glyph: '◈', on: onExams },
        /* المواد opens a menu, not a page, so it sits last: the swipe ring
           walks the four page tabs in this same order. */
        { id: 'subjects', label: t.navSubjects, glyph: '▤', on: onSubjects },
    ];
    return (
        <nav className="p2-nav" dir={lang === 'ar' ? 'rtl' : 'ltr'} aria-label={t.navHome}>
            {items.map((it) => (
                <button
                    key={it.id}
                    type="button"
                    className={`p2-nav-btn${active === it.id ? ' is-on' : ''}`}
                    aria-current={active === it.id ? 'page' : undefined}
                    onClick={it.on}
                >
                    <span className="p2-nav-ico" aria-hidden="true">{it.glyph}</span>
                    <span className="p2-nav-lbl">{it.label}</span>
                </button>
            ))}
        </nav>
    );
}

/* ---------- app ---------- */

export function App() {
    const [route, setRoute] = useState<Route>(() => parseRoute());
    const [intro, setIntro] = useState(() => !introSeen());
    const [lang, setLang] = useState<Lang>(() => readLang());
    const t = T[lang];
    const [splash, setSplash] = useState(true);
    const { data, backend } = useAnswers();
    const [sound, setSound] = useState<boolean>(() => readSound());
    const [mode, setMode] = useState<ColorMode>(() => readMode());
    const [theme, setTheme] = useState<'dark' | 'light'>(() => resolveMode(readMode()));
    /* "Follow system" keeps following: the phone switching to dark moves the
       site with it, without touching the stored choice. */
    useEffect(() => {
        if (mode !== 'system') return;
        let mq: MediaQueryList | null = null;
        try {
            mq = window.matchMedia('(prefers-color-scheme: dark)');
        } catch (e) {
            return;
        }
        const apply = () => setTheme(mq && mq.matches ? 'dark' : 'light');
        apply();
        try {
            mq.addEventListener('change', apply);
            return () => mq && mq.removeEventListener('change', apply);
        } catch (e) {
            return;
        }
    }, [mode]);
    const [themeId, setThemeId] = useState<ThemeId>(() => readThemeId());
    /* The hero character and the app's accent follow the signed-in student. */
    const [me, setMe] = useState<string | null>(() => rememberedUsername());
    const [avatarPick, setAvatarPick] = useState<AvatarId | null>(() => readAvatar());
    const avatarId = avatarPick ?? avatarFor(me);
    const profile = parseProfile(data[PROFILE_KEY]);
    /* Grade-scoped content: swap the subject and exam lists before any screen reads them. */
    applyGrade(profile.grade);
    /* Age-adaptive visual mode: the stage of the chosen grade drives type size,
       tap size and density through a single attribute on the document root. */
    const stageId = gradeById(profile.grade).stage;
    useEffect(() => {
        document.documentElement.setAttribute('data-p2-stage', stageId);
    }, [stageId]);
    /* Visual personality: the stage picks it, Settings can preview another
       without touching the student's real grade. */
    const [stylePick, setStylePick] = useState<StyleMode | null>(() => readStyleMode());
    const styleMode: StyleMode = stylePick ?? styleForStage(stageId);
    useEffect(() => {
        document.documentElement.setAttribute('data-p2-style', styleMode);
    }, [styleMode]);
    const [guideMode, setGuideMode] = useState<GuideMode>(() => readGuideMode());
    const [guideOff, setGuideOff] = useState<boolean>(() => {
        try {
            return localStorage.getItem('p2-guide-off:v1') === '1';
        } catch (e) {
            return false;
        }
    });
    const [gradeSheet, setGradeSheet] = useState(false);
    const [adminSheet, setAdminSheet] = useState(false);
    const wantsAdmin = () => {
        try {
            return new URLSearchParams(window.location.search).get('v') === 'admin';
        } catch (e) {
            return false;
        }
    };
    const [booted, setBooted] = useState(false);
    const [rail, setRail] = useState(false);

    // The File viewer blocks browser storage, so answers and the last language are
    // kept in the viewer's device-local store instead.

    // The File viewer blocks browser storage: answers persist only in a real host.

    useEffect(() => {
        init();
        touchDay();
        setBooted(true);
        if (wantsAdmin()) {
            amAdmin()
                .then((ok) => {
                    if (ok) setAdminSheet(true);
                })
                .catch(() => undefined);
        }
    }, []);

    // First visit: ask for the country, curriculum and grade once.
    useEffect(() => {
        if (booted && !data[PROFILE_KEY]) setGradeSheet(true);
    }, [booted, data]);

    useEffect(() => {
        try {
            document.documentElement.dataset.theme = theme;
            document.documentElement.dataset.p2Mode = mode;
            document.documentElement.dataset.p2Theme = themeId;
            document.documentElement.dataset.p2ThemePicked = hasPickedTheme() ? '1' : '0';
        } catch (e) {
            /* older browsers */
        }
        saveTheme(theme);
    }, [theme, themeId, mode]);

    /* Character + accent on the document root, so every screen picks them up. */
    useEffect(() => {
        try {
            const el = document.documentElement;
            el.dataset.p2Av = avatarId || 'base';
            el.dataset.p2AvPicked = avatarPick ? '1' : '0';
        } catch (e) {
            /* the viewer may lock the document element */
        }
    }, [avatarId, avatarPick]);

    /* Signing in or out changes the character without a reload. */
    useEffect(() => {
        const onUser = () => setMe(rememberedUsername());
        window.addEventListener('p2-user', onUser);
        return () => window.removeEventListener('p2-user', onUser);
    }, []);

    useEffect(() => {
        try {
            document.title = T[lang].docTitle;
        } catch (e) {
            /* title is unavailable in some viewers */
        }
    }, [lang]);

    useEffect(() => {
        const onPop = () => setRoute(parseRoute());
        window.addEventListener('popstate', onPop);
        return () => window.removeEventListener('popstate', onPop);
    }, []);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [route.subject, route.lesson, route.mode]);

    /* Motion system: cards below the fold reveal once as they enter the
       viewport, with a short stagger. One IntersectionObserver per screen,
       disconnected on the next navigation, and skipped entirely when the
       student asked for reduced motion. */
    useEffect(() => {
        try {
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        } catch (e) {
            return;
        }
        const selector =
            '.p2-view .p2-card, .p2-view .p2-subj, .p2-view .p2-saved-item, .p2-view .p2-xcard, .p2-view .p2-plan-day, .p2-view .p2-game-card, .p2-view .p2-flash-card, .p2-view .p2-badge, .p2-view .p2-xq, .p2-view .p2-xrev-i, .p2-view .p2-mist';
        const below = Array.from(document.querySelectorAll<HTMLElement>(selector)).filter(
            (el) => el.getBoundingClientRect().top > window.innerHeight * 0.85,
        );
        if (!below.length) return;
        below.forEach((el, i) => el.style.setProperty('--p2-stagger', `${Math.min(i, 8) * 45}ms`));
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('p2-inv');
                        io.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.06, rootMargin: '0px 0px -6% 0px' },
        );
        below.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, [
        route.subject,
        route.lesson,
        route.mode,
        route.dash,
        route.saved,
        route.cards,
        route.plan,
        route.games,
        route.mistakes,
        route.report,
        route.books,
        route.quick,
        route.daily,
        lang,
    ]);

    useEffect(() => {
        setSoundEnabled(sound);
    }, [sound]);

    // The whole shell follows the site language, so the top bar reads in the same
    // direction as the page (English starts on the left, Arabic on the right).
    useEffect(() => {
        try {
            document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
            document.documentElement.setAttribute('lang', lang);
        } catch (e) {
            /* the viewer may lock the document element */
        }
    }, [lang]);

    useEffect(() => {
        const onDown = (e: Event) => {
            const target = e.target as HTMLElement | null;
            if (!target) return;
            const el = target.closest('button, [role="tab"]') as HTMLElement | null;
            if (!el) return;
            if (el.closest('a')) return;
            if (el.classList.contains('p2-sound')) return;
            const kind = el.classList.contains('p2-opt') || el.classList.contains('p2-subj') ? 'select' : 'tap';
            pop(kind);
        };
        document.addEventListener('pointerdown', onDown, true);
        return () => document.removeEventListener('pointerdown', onDown, true);
    }, []);

    /* Swipe between the bottom-bar pages, in bar order. Horizontal intent only:
       the gesture is ignored when the finger is mostly vertical, when it starts
       inside a horizontally scrolling strip or a field, and while a sheet is open. */
    useEffect(() => {
        let x0 = 0;
        let y0 = 0;
        let live = false;
        const order = ['home', 'plan', 'progress', 'exams'] as const;
        const current = (): (typeof order)[number] =>
            route.plan
                ? 'plan'
                : route.dash
                  ? 'progress'
                  : route.mode === 'exam' || route.exam
                    ? 'exams'
                    : route.subject
                      ? 'home'
                      : 'home';
        const goto = (id: (typeof order)[number]) => {
            if (id === 'home') go({ dash: false, plan: false, saved: false, cards: false, games: false, mistakes: false, report: false, books: false, quick: false, daily: false, subject: null, lesson: null, exam: null, mode: 'explain' });
            else if (id === 'plan') go({ plan: true, dash: false, subject: null, lesson: null, exam: null, mode: 'explain' });
            else if (id === 'progress') go({ dash: true, plan: false, subject: null, lesson: null, exam: null, mode: 'explain' });
            else go({ dash: false, plan: false, subject: null, lesson: null, exam: null, mode: 'exam' });
        };
        const onStart = (ev: TouchEvent) => {
            if (ev.touches.length !== 1) return;
            const t = ev.target as HTMLElement | null;
            if (!t) return;
            if (document.querySelector('.p2-modal, .p2-sheet, .p2-intro')) return;
            if (t.closest('input, textarea, select, .p2-flash-scope, .p2-xseg, .p2-chips, .p2-plan-pace, .p2-zoom, .p2-xnav, [data-noswipe]')) return;
            /* leave the screen edges to the browser's own back gesture */
            if (ev.touches[0].clientX < 24 || ev.touches[0].clientX > window.innerWidth - 24) return;
            x0 = ev.touches[0].clientX;
            y0 = ev.touches[0].clientY;
            live = true;
        };
        const onMove = (ev: TouchEvent) => {
            if (!live) return;
            const t = ev.touches[0];
            if (!t) return;
            const dx = t.clientX - x0;
            const dy = t.clientY - y0;
            /* only claim the gesture once it is clearly horizontal, so vertical
               scrolling and the browser's own back swipe never fight us */
            if (Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy) * 1.6 && ev.cancelable) ev.preventDefault();
        };
        const onEnd = (ev: TouchEvent) => {
            if (!live) return;
            live = false;
            const t = ev.changedTouches[0];
            if (!t) return;
            const dx = t.clientX - x0;
            const dy = t.clientY - y0;
            if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
            if (window.scrollY > 8 && Math.abs(dy) > 40) return;
            const at = order.indexOf(current());
            if (at < 0) return;
            /* Reading direction decides which way the next page lies: in English
               the next page comes from the right, so you swipe left; in Arabic
               it comes from the left, so you swipe right. */
            const forward = lang === 'ar' ? dx > 0 : dx < 0;
            const next = at + (forward ? 1 : -1);
            if (next < 0 || next >= order.length) return;
            if (rail) setRail(false);
            goto(order[next]);
        };
        document.addEventListener('touchstart', onStart, { passive: true });
        document.addEventListener('touchmove', onMove, { passive: false });
        document.addEventListener('touchend', onEnd, { passive: true });
        return () => {
            document.removeEventListener('touchstart', onStart);
            document.removeEventListener('touchmove', onMove);
            document.removeEventListener('touchend', onEnd);
        };
    }, [route, lang, rail]);

    const go = (patch: Partial<Route>) => {
        const next: Route = { ...route, ...patch };
        setRoute(next);
        writeRoute(next);
    };

    const changeLang = (l: Lang) => {
        setLang(l);
        saveLang(l);
    };

    const subject = findSubject(route.subject);
    const found = findLesson(subject, route.lesson);

    return (
        <div className={`p2-shell${lang === 'ar' ? ' p2-shell-ar' : ''}`}>
            {splash && <Splash lang={lang} onDone={() => setSplash(false)} />}
            {adminSheet && <AdminSheet lang={lang} onClose={() => setAdminSheet(false)} />}
            {backend === 'memory' && (
                <div className="p2-save-banner" role="status">
                    <span aria-hidden="true">!</span> {T[lang].saveOff}
                </div>
            )}
            <TopBar
                route={route}
                lang={lang}
                onMode={(m) => go({ dash: false, mode: m })}
                onLang={changeLang}
                onHome={() => go({ dash: false, subject: null, lesson: null, exam: null })}
                theme={theme}
                mode={mode}
                onMode2={(m) => {
                    setMode(m);
                    saveMode(m);
                    setTheme(resolveMode(m));
                }}
                onTheme={() => {
                    const next = theme === 'light' ? 'dark' : 'light';
                    setMode(next);
                    saveMode(next);
                    setTheme(next);
                }}
                themeId={themeId}
                onThemeId={(id) => {
                    setThemeId(id);
                    saveThemeId(id);
                }}
                avatarId={avatarId}
                stage={stageId}
                styleMode={styleMode}
                stylePicked={stylePick !== null}
                onSaved={() => go({ saved: true })}
                onCards={() => go({ cards: true })}
                onPlan={() => go({ plan: true })}
                onStyle={(m) => {
                    setStylePick(m);
                    saveStyleMode(m);
                }}
                onGuide={() => {
                    setGuideOff(false);
                    setGuideMode('guided');
                    markGuideMode('guided');
                    try {
                        localStorage.removeItem('p2-guide-off:v1');
                    } catch (e) {}
                }}
                onAvatar={(id) => {
                    setAvatarPick(id);
                    saveAvatar(id);
                }}
                onRail={() => setRail(true)}
                onLesson={(sid, lid) => go({ dash: false, subject: sid, lesson: lid, mode: route.mode })}
                onGames={() => go({ games: true })}
                onMistakes={() => go({ mistakes: true })}
                onReport={() => go({ report: true })}
                sound={sound}
                onSound={(v) => {
                    setSound(v);
                    saveSound(v);
                    setSoundEnabled(v);
                    if (v) pop('tap');
                }}
            />
            {hasContent(profile.grade) && (
                <SubjectRail
                    lang={lang}
                    data={data}
                    activeSubject={route.subject}
                    activeLesson={route.lesson}
                    open={rail}
                    onClose={() => setRail(false)}
                    onSubject={(id) => go({ dash: false, subject: id, lesson: null, mode: route.mode })}
                    onLesson={(sid, lid) => go({ dash: false, subject: sid, lesson: lid, mode: route.mode })}
                />
            )}
            {intro && (
                <Intro
                    lang={lang}
                    onDone={() => {
                        setIntro(false);
                        setGuideMode(readGuideMode());
                    }}
                />
            )}
            <div
                className="p2-wrap"
                key={`${route.mode}-${route.subject || 'home'}-${route.lesson || ''}-${route.stage || ''}-${route.exam || ''}-${lang}`}
            >
                {route.daily ? (
                    <DailyChallenge lang={lang} onDone={() => go({ daily: false })} />
                ) : route.report ? (
                    <ReportView lang={lang} />
                ) : route.plan ? (
                    <PlanView
                        lang={lang}
                        onBack={() => go({ plan: false })}
                        onOpen={(sid, lid) => go({ plan: false, subject: sid, lesson: lid, mode: 'explain' })}
                    />
                ) : route.cards ? (
                    <FlashView lang={lang} onBack={() => go({ cards: false })} />
                ) : route.saved ? (
                    <SavedView
                        lang={lang}
                        onBack={() => go({ saved: false })}
                        onOpen={(sid, lid) => go({ saved: false, subject: sid, lesson: lid, mode: 'explain' })}
                    />
                ) : route.mistakes ? (
                    <MistakesView
                        lang={lang}
                        onLesson={(sid, lid) => go({ mistakes: false, subject: sid, lesson: lid, mode: 'explain' })}
                    />
                ) : route.games ? (
                    <GamesView lang={lang} level={stageRank(profile.grade)} onBack={() => go({ games: false })} />
                ) : route.quick ? (
                    <QuickQuiz lang={lang} onClose={() => go({ quick: false })} />
                ) : route.books ? (
                    <BooksView
                        lang={lang}
                        onSubject={(id) => go({ books: false, dash: false, subject: id, lesson: null, mode: 'explain' })}
                    />
                ) : route.dash ? (
                    <Dashboard
                        lang={lang}
                        onSubject={(id) => go({ dash: false, subject: id, lesson: null, mode: 'explain' })}
                        onLesson={(sid, lid) => go({ dash: false, subject: sid, lesson: lid, mode: 'explain' })}
                        onExam={(id) => go({ dash: false, mode: 'exam', exam: id })}
                        onBack={() => go({ dash: false, subject: null, lesson: null })}
                        onGames={() => go({ games: true })}
                        onMistakes={() => go({ mistakes: true })}
                        onReport={() => go({ report: true })}
                    />
                ) : route.mode === 'exam' ? (
                    <React.Suspense fallback={<p className="p2-empty">{T[lang].loading}</p>}>
                        <ExamScreen
                            examId={route.exam}
                            stage={route.stage}
                            lang={lang}
                            onStage={(s) => go({ stage: s, exam: null })}
                            onOpen={(id) => go({ exam: id })}
                            onBack={() => go({ exam: null })}
                            onQuick={() => go({ quick: true })}
                        />
                    </React.Suspense>
                ) : subject && found ? (
                    <LessonView
                        subject={subject}
                        unit={found.unit}
                        lesson={found.lesson}
                        route={route}
                        lang={lang}
                        avatar={avatarId}
                        stage={stageId}
                        onMode={(m) => go({ mode: m })}
                        onBack={() => go({ lesson: null })}
                        onGo={(id) => go({ lesson: id })}
                    />
                ) : subject ? (
                    <SubjectView
                        subject={subject}
                        route={route}
                        lang={lang}
                        onOpen={(id) => go({ lesson: id })}
                        onBack={() => go({ subject: null, lesson: null })}
                    />
                ) : hasContent(profile.grade) ? (
                    <Home
                        route={route}
                        lang={lang}
                        avatar={avatarId}
                        stage={stageId}
                        guide={guideMode === 'guided' && !guideOff}
                        onGuideOff={() => {
                            setGuideOff(true);
                            try {
                                localStorage.setItem('p2-guide-off:v1', '1');
                            } catch (e) {}
                        }}
                        profile={profile}
                        onGrade={() => setGradeSheet(true)}
                        onRail={() => setRail(true)}
                        onBooks={() => go({ books: true })}
                        onDaily={() => go({ daily: true })}
                        onOpen={(id) => go({ subject: id, lesson: null })}
                        onDash={() => go({ dash: true })}
                        onLesson={(sid, lid) => go({ dash: false, subject: sid, lesson: lid })}
                    />
                ) : (
                    <ComingSoon
                        lang={lang}
                        profile={profile}
                        avatar={avatarId}
                        stage={stageId}
                        onOpenPrep2={() => {
                            setAnswer(PROFILE_KEY, JSON.stringify({ ...profile, grade: 'prep2' }));
                            go({ dash: false, subject: null, lesson: null, mode: 'explain' });
                        }}
                        onChange={() => setGradeSheet(true)}
                    />
                )}
            </div>

            {hasContent(profile.grade) && (
                <BottomNav
                    lang={lang}
                    active={
                        route.plan
                            ? 'plan'
                            : route.dash
                              ? 'progress'
                              : route.mode === 'exam' || route.exam
                                ? 'exams'
                                : route.subject
                                  ? 'subjects'
                                  : 'home'
                    }
                    onHome={() => go({ dash: false, subject: null, lesson: null, exam: null, mode: 'explain' })}
                    onSubjects={() => setRail(true)}
                    onProgress={() => go({ dash: true, subject: null, lesson: null, exam: null })}
                    onExams={() => go({ dash: false, subject: null, lesson: null, exam: null, mode: 'exam' })}
                    onPlan={() => go({ plan: true, dash: false, subject: null, lesson: null, exam: null })}
                />
            )}

            {gradeSheet && (
                <GradeSheet
                    lang={lang}
                    profile={profile}
                    firstRun={!data[PROFILE_KEY]}
                    onSave={(p) => {
                        setAnswer(PROFILE_KEY, JSON.stringify(p));
                        setGradeSheet(false);
                        go({ dash: false, subject: null, lesson: null, mode: 'explain' });
                    }}
                    onClose={() => setGradeSheet(false)}
                    onLang={changeLang}
                />
            )}
        </div>
    );
}
