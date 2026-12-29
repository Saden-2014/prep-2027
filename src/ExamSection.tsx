import React, { useEffect, useState } from 'react';
import { T, type Lang } from './i18n';
import { subjects, subjectGlyph } from './subjects';
import { setAnswer } from './store';
import { activeStudent, queueWrite } from './auth';
import { logActivity } from './activity';
import { exams, GOVS, type Exam, type ExamStage } from './exams';
import { Cheer } from './cheer';
import { EXAM_KEYS } from './exam-keys';
import { Bar, Ico, itemLetters } from './ui';

type ExamRoute = { stage: ExamStage | null; exam: string | null };

/* ---------- exams ---------- */

const STAGE_ORDER: ExamStage[] = ['oct', 'nov', 'final'];

function stageLabel(stage: ExamStage, t: (typeof T)['ar']) {
    return stage === 'oct' ? t.stageOct : stage === 'nov' ? t.stageNov : t.stageFinal;
}

function subjectOf(id: string) {
    return subjects.find((s) => s.id === id) || null;
}

/** The paper's own time limit, in minutes. */
function examMinutes(d: string) {
    if (d.includes('نصف')) return 90;
    if (d.includes('ساعتان') || d.includes('ساعتين')) return 120;
    return 60;
}

function clockText(sec: number) {
    const s = Math.max(0, sec);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function examItems(exam: Exam) {
    return exam.sections.flatMap((sec) => sec.items.map((item) => ({ item, sec: sec.h })));
}

function ExamHome({
    route,
    lang,
    onStage,
    onOpen,
    onQuick,
}: {
    route: ExamRoute;
    lang: Lang;
    onStage: (s: ExamStage) => void;
    onOpen: (id: string) => void;
    onQuick: () => void;
}) {
    const t = T[lang];
    const stage: ExamStage = route.stage || 'oct';
    const [pick, setPick] = useState<string>('all');
    const papers = exams.filter((e) => e.stage === stage);
    const subjIds = subjects.filter((s) => papers.some((e) => e.subject === s.id)).map((s) => s.id);
    const shown = pick === 'all' ? papers : papers.filter((e) => e.subject === pick);
    const govs = GOVS.filter((g) => shown.some((e) => e.gov === g.id));

    return (
        <div className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <header className="p2-subj-head">
                <span className="p2-subj-glyph p2-subj-glyph-lg" aria-hidden="true">؟</span>
                <div>
                    <h1 className="p2-h1">{t.exams}</h1>
                    <p className="p2-subj-blurb">{t.examsSub}</p>
                    <p className="p2-subj-meta2">{t.examSample}</p>
                </div>
            </header>

            <button type="button" className="p2-quick-card" onClick={onQuick}>
                <span className="p2-quick-ico" aria-hidden="true">⚡</span>
                <span className="p2-quick-main">
                    <span className="p2-quick-t">{t.quickTitle}</span>
                    <span className="p2-quick-s">{t.quickSub}</span>
                </span>
                <Ico />
            </button>

            <div className="p2-stages" role="tablist" aria-label={t.exams}>
                {STAGE_ORDER.map((s) => (
                    <button
                        key={s}
                        type="button"
                        role="tab"
                        aria-selected={s === stage}
                        className={`p2-stage${s === stage ? ' is-on' : ''}`}
                        onClick={() => onStage(s)}
                    >
                        {stageLabel(s, t)}
                    </button>
                ))}
            </div>

            <div className="p2-chips" role="tablist" aria-label={t.allSubjects}>
                <button
                    type="button"
                    role="tab"
                    aria-selected={pick === 'all'}
                    className={`p2-chip${pick === 'all' ? ' is-on' : ''}`}
                    onClick={() => setPick('all')}
                >
                    {t.allSubjects}
                </button>
                {subjIds.map((id) => {
                    const s = subjectOf(id);
                    if (!s) return null;
                    return (
                        <button
                            key={id}
                            type="button"
                            role="tab"
                            aria-selected={pick === id}
                            className={`p2-chip${pick === id ? ' is-on' : ''}`}
                            style={{ '--ac': s.accent, '--ac2': s.accent2 } as React.CSSProperties}
                            onClick={() => setPick(id)}
                        >
                            {lang === 'ar' ? s.nameAr : s.name}
                        </button>
                    );
                })}
            </div>

            {govs.length === 0 && <p className="p2-empty">{t.answersEmpty}</p>}

            {govs.map((g) => (
                <section className="p2-gov" key={g.id}>
                    <div className="p2-gov-head">
                        <span className="p2-gov-pin" aria-hidden="true">◈</span>
                        <h2 className="p2-h2">{lang === 'ar' ? `محافظة ${g.ar}` : g.en}</h2>
                    </div>
                    <ul className="p2-xcards">
                        {shown
                            .filter((e) => e.gov === g.id)
                            .map((e) => {
                                const subj = subjectOf(e.subject);
                                const name = subj ? (lang === 'ar' ? subj.nameAr : subj.name) : e.subject;
                                const qn = e.sections.reduce((n, sec) => n + sec.items.length, 0);
                                return (
                                    <li key={e.id}>
                                        <button
                                            type="button"
                                            className="p2-xcard"
                                            onClick={() => onOpen(e.id)}
                                            style={
                                                {
                                                    '--ac': subj?.accent || '#2fd6c4',
                                                    '--ac2': subj?.accent2 || '#3b9cff',
                                                } as React.CSSProperties
                                            }
                                        >
                                            <span className="p2-xcard-glyph" aria-hidden="true">
                                                {subj ? subjectGlyph(subj, lang) : '؟'}
                                            </span>
                                            <span className="p2-xcard-main">
                                                <span className="p2-xcard-name">{name}</span>
                                                <span className="p2-xcard-meta">
                                                    <span>{t.examQuestions(qn)}</span>
                                                    <span>{t.examMarks(e.total)}</span>
                                                    <span>{e.duration}</span>
                                                </span>
                                            </span>
                                            <span className="p2-xcard-go" aria-hidden="true"><Ico /></span>
                                        </button>
                                    </li>
                                );
                            })}
                    </ul>
                </section>
            ))}
        </div>
    );
}

function ExamView({ exam, lang, onBack }: { exam: Exam; lang: Lang; onBack: () => void }) {
    const t = T[lang];
    const subj = subjectOf(exam.subject);
    const gov = GOVS.find((g) => g.id === exam.gov);
    const govName = gov ? (lang === 'ar' ? gov.ar : gov.en) : exam.gov;
    const subjName = subj ? (lang === 'ar' ? subj.nameAr : subj.name) : exam.subject;
    const stage = stageLabel(exam.stage, t);
    const limit = examMinutes(exam.duration) * 60;
    const key = EXAM_KEYS[exam.id];
    const items = examItems(exam);
    const mcqTotal = key ? key.a.filter((v) => v !== null && v !== undefined).length : 0;

    const [tab, setTab] = useState<'run' | 'paper'>('run');
    const [zoom, setZoom] = useState<string | null>(null);
    const [phase, setPhase] = useState<'intro' | 'run' | 'result'>('intro');
    const [answers, setAnswers] = useState<Record<number, string>>({});
    const [idx, setIdx] = useState(0);
    const [secs, setSecs] = useState(limit);
    const [used, setUsed] = useState(0);
    const [ask, setAsk] = useState<'none' | 'submit' | 'leave'>('none');
    const [navOpen, setNavOpen] = useState(false);
    const [right, setRight] = useState(0);
    const [saved, setSaved] = useState(false);

    const answered = items.reduce((n, _x, i) => n + (answers[i] ? 1 : 0), 0);

    const finish = () => {
        let r = 0;
        items.forEach((_x, i) => {
            const a = key?.a[i];
            if (a !== null && a !== undefined && answers[i] && Number(answers[i]) === a) r += 1;
        });
        setRight(r);
        setPhase('result');
        setAsk('none');
        setNavOpen(false);
        const payload = JSON.stringify({ r, t: mcqTotal, at: Date.now(), m: Math.round(used / 60), l: `${subjName} · ${stage}` });
        setAnswer(`x:${exam.id}`, payload);
        queueWrite(`x:${exam.id}`, { answer: payload });
        logActivity('exam', exam.id, `${subjName} · ${stage}`);
        setSaved(!!activeStudent());
    };

    const start = () => {
        setAnswers({});
        setIdx(0);
        setRight(0);
        setSaved(false);
        setSecs(limit);
        setUsed(0);
        setAsk('none');
        setPhase('run');
    };

    useEffect(() => {
        if (phase !== 'run') return;
        const id = window.setInterval(() => {
            setUsed((u) => u + 1);
            setSecs((s) => (s > 0 ? s - 1 : 0));
        }, 1000);
        return () => window.clearInterval(id);
    }, [phase]);

    useEffect(() => {
        if (phase === 'run' && secs === 0) finish();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [phase, secs]);

    const q = items[idx];

    return (
        <div
            className={`p2-view${lang === 'ar' ? ' p2-rtl' : ''}`}
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            style={{ '--ac': subj?.accent || '#2fd6c4', '--ac2': subj?.accent2 || '#3b9cff' } as React.CSSProperties}
        >
            {phase !== 'run' && (
                <>
                    <button type="button" className="p2-back" onClick={onBack}>
                        <Ico back /> {t.backToExams}
                    </button>

                    <header className="p2-exam-head">
                        <p className="p2-exam-kicker">
                            {lang === 'ar' ? `محافظة ${govName}` : govName} · {stage}
                        </p>
                        <h1 className="p2-h1">{subjName}</h1>
                        <p className="p2-subj-meta2">
                            {t.examDuration}: {exam.duration} · {t.examTotal}: {t.examMarks(exam.total)}
                        </p>
                    </header>

                    <div className="p2-xseg" role="tablist" aria-label={t.exams}>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={tab === 'run'}
                            className={`p2-xseg-b${tab === 'run' ? ' is-on' : ''}`}
                            onClick={() => setTab('run')}
                        >
                            {t.examTabRun}
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={tab === 'paper'}
                            className={`p2-xseg-b${tab === 'paper' ? ' is-on' : ''}`}
                            onClick={() => setTab('paper')}
                        >
                            {t.examTabPaper}
                        </button>
                    </div>
                </>
            )}

            {tab === 'paper' ? (
                <>
                    <section className="p2-card p2-answer">
                        <div className="p2-exam-sec-head">
                            <h2 className="p2-h2">{t.examPaper}</h2>
                        </div>
                        <p className="p2-answer-note">{t.answerNote}</p>
                        {exam.paper.map((src, i) => (
                            <img
                                key={i}
                                className="p2-answer-img"
                                src={src}
                                alt={t.paperSheetLabel(govName, stage)}
                                loading="lazy"
                                onClick={() => setZoom(src)}
                            />
                        ))}
                    </section>

                    <section className="p2-card p2-answer">
                        <div className="p2-exam-sec-head">
                            <h2 className="p2-h2">{t.answerModel}</h2>
                        </div>
                        <p className="p2-answer-note">{t.answerNote}</p>
                        {exam.answers.map((src, i) => (
                            <img
                                key={i}
                                className="p2-answer-img"
                                src={src}
                                alt={t.answerSheetLabel(govName, stage)}
                                loading="lazy"
                                onClick={() => setZoom(src)}
                            />
                        ))}
                    </section>

                    {zoom && (
                        <div className="p2-zoom" role="dialog" aria-modal="true" onClick={() => setZoom(null)}>
                            <img src={zoom} alt={t.answerModel} />
                        </div>
                    )}
                </>
            ) : phase === 'intro' ? (
                <section className="p2-card p2-xintro">
                    <span className="p2-xintro-badge" aria-hidden="true">⏱</span>
                    <h2 className="p2-h2">{t.examStart}</h2>
                    <p className="p2-xintro-note">{t.examStartNote}</p>
                    <ul className="p2-xintro-facts">
                        <li><strong>{exam.duration}</strong></li>
                        <li><strong>{items.length}</strong> {t.questions}</li>
                        <li><strong>{mcqTotal}</strong> {t.examAutoMarked}</li>
                    </ul>
                    <button type="button" className="p2-btn p2-xintro-cta" onClick={start}>
                        {t.examStartCta} <Ico />
                    </button>
                </section>
            ) : phase === 'run' ? (
                <>
                    <div className="p2-xr-top">
                        <button
                            type="button"
                            className="p2-xr-icon"
                            onClick={() => setAsk('leave')}
                            aria-label={t.examLeaveTitle}
                        >
                            ✕
                        </button>
                        <span className={`p2-xr-timer${secs <= 60 ? ' is-low' : ''}`}>{clockText(secs)}</span>
                        <button
                            type="button"
                            className="p2-xr-icon"
                            onClick={() => setNavOpen(true)}
                            aria-label={t.examNavTitle}
                        >
                            ▦
                        </button>
                    </div>

                    <Bar done={answered} total={items.length} />
                    <p className="p2-xr-count">{t.examProgress(answered, items.length)}</p>

                    <section className="p2-card p2-xq" key={idx}>
                        <p className="p2-xq-sec">{q.sec}</p>
                        <div className="p2-xq-head">
                            <span className="p2-q-num">{idx + 1}</span>
                            <p className="p2-q-text">{q.item.q}</p>
                        </div>

                        {q.item.o ? (
                            <div className="p2-opts">
                                {q.item.o.map((opt, i) => (
                                    <button
                                        key={i}
                                        type="button"
                                        className={`p2-opt${answers[idx] === String(i) ? ' is-picked' : ''}`}
                                        aria-pressed={answers[idx] === String(i)}
                                        onClick={() => setAnswers({ ...answers, [idx]: String(i) })}
                                    >
                                        <span className="p2-opt-letter">{itemLetters(q.item.q)[i] || i + 1}</span>
                                        <span className="p2-opt-text">{opt}</span>
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <textarea
                                className="p2-input"
                                rows={4}
                                value={answers[idx] || ''}
                                placeholder={t.examWrittenPlaceholder}
                                aria-label={t.examWrittenPlaceholder}
                                onChange={(ev) => setAnswers({ ...answers, [idx]: ev.target.value })}
                            />
                        )}

                        <p className="p2-xq-marks">{t.examMarks(q.item.marks)}</p>
                    </section>

                    <div className="p2-xr-foot">
                        <button
                            type="button"
                            className="p2-btn-ghost"
                            disabled={idx === 0}
                            onClick={() => setIdx(Math.max(0, idx - 1))}
                        >
                            {t.examPrev}
                        </button>
                        {idx < items.length - 1 ? (
                            <button type="button" className="p2-btn" onClick={() => setIdx(idx + 1)}>
                                {t.examNext} <Ico />
                            </button>
                        ) : (
                            <button type="button" className="p2-btn" onClick={() => setAsk('submit')}>
                                {t.examFinish} <Ico />
                            </button>
                        )}
                    </div>

                    {idx < items.length - 1 && (
                        <button type="button" className="p2-xr-submit" onClick={() => setAsk('submit')}>
                            {t.examFinish}
                        </button>
                    )}
                </>
            ) : (
                <>
                    <section className="p2-card p2-xres">
                        <p className="p2-xres-kicker">{t.examResultTitle}</p>
                        <Cheer moment="examDone" lang={lang} />
                        <p className="p2-xres-score">{t.examResultScore(right, mcqTotal)}</p>
                        <p className="p2-xres-pct">
                            {t.examResultPercent(mcqTotal ? Math.round((right / mcqTotal) * 100) : 0)}
                        </p>
                        <p className="p2-xres-meta">
                            {t.examUsed(Math.max(1, Math.round(used / 60)))}
                            {saved ? ` · ${t.examSaved}` : ''}
                        </p>
                        <p className="p2-xres-note">{t.examResultNote}</p>
                        <div className="p2-done-actions">
                            <button type="button" className="p2-btn" onClick={start}>
                                {t.examRetake} <Ico />
                            </button>
                            <button type="button" className="p2-btn-ghost" onClick={() => setTab('paper')}>
                                {t.examOpenPaper}
                            </button>
                        </div>
                    </section>

                    <h2 className="p2-h2">{t.examReviewTitle}</h2>
                    <ol className="p2-xrev">
                        {items.map((x, i) => {
                            const a = key?.a[i];
                            const mine = answers[i] || '';
                            const isMcq = !!x.item.o;
                            const ok = isMcq && a !== null && a !== undefined && mine !== '' && Number(mine) === a;
                            return (
                                <li key={i} className={`p2-xrev-i${isMcq ? (ok ? ' is-right' : ' is-wrong') : ''}`}>
                                    <div className="p2-q-head">
                                        <span className="p2-q-num">{i + 1}</span>
                                        <p className="p2-q-text">{x.item.q}</p>
                                    </div>
                                    <p className="p2-xrev-line">
                                        <span>{t.examYourAnswer}</span>
                                        {isMcq
                                            ? mine !== ''
                                                ? `${itemLetters(x.item.q)[Number(mine)]}. ${x.item.o![Number(mine)]}`
                                                : t.examSkipped
                                            : mine || t.examSkipped}
                                    </p>
                                    <p className="p2-xrev-line is-good">
                                        <span>{isMcq ? t.examCorrectAnswer : t.examModelAnswer}</span>
                                        {isMcq && a !== null && a !== undefined
                                            ? `${itemLetters(x.item.q)[a]}. ${x.item.o![a]}`
                                            : key?.e[i] || ''}
                                    </p>
                                    {isMcq && key?.e[i] && <p className="p2-xrev-exp">{key.e[i]}</p>}
                                </li>
                            );
                        })}
                    </ol>
                </>
            )}

            {navOpen && (
                <div className="p2-modal" role="dialog" aria-modal="true">
                    <div className="p2-modal-in">
                        <div className="p2-modal-top">
                            <strong>{t.examNavTitle}</strong>
                            <button
                                type="button"
                                className="p2-xr-icon"
                                onClick={() => setNavOpen(false)}
                                aria-label={t.examCancel}
                            >
                                ✕
                            </button>
                        </div>
                        <div className="p2-xnav">
                            {items.map((_x, i) => (
                                <button
                                    key={i}
                                    type="button"
                                    className={`p2-xnav-b${i === idx ? ' is-cur' : ''}${answers[i] ? ' is-done' : ''}`}
                                    onClick={() => {
                                        setIdx(i);
                                        setNavOpen(false);
                                    }}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>
                        <button
                            type="button"
                            className="p2-btn"
                            onClick={() => {
                                setNavOpen(false);
                                setAsk('submit');
                            }}
                        >
                            {t.examFinish}
                        </button>
                    </div>
                </div>
            )}

            {ask !== 'none' && (
                <div className="p2-modal" role="dialog" aria-modal="true">
                    <div className="p2-modal-in">
                        <h2 className="p2-h2">{ask === 'submit' ? t.examSubmitTitle : t.examLeaveTitle}</h2>
                        <p className="p2-modal-note">
                            {ask === 'submit' ? t.examSubmitNote(answered, items.length) : t.examLeaveNote}
                        </p>
                        <div className="p2-modal-actions">
                            <button type="button" className="p2-btn-ghost" onClick={() => setAsk('none')}>
                                {ask === 'submit' ? t.examCancel : t.examStay}
                            </button>
                            {ask === 'submit' ? (
                                <button type="button" className="p2-btn" onClick={finish}>
                                    {t.examSubmitYes}
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    className="p2-btn p2-btn-warn"
                                    onClick={() => {
                                        setAsk('none');
                                        setPhase('intro');
                                        setAnswers({});
                                        setIdx(0);
                                        setSecs(limit);
                                        setUsed(0);
                                    }}
                                >
                                    {t.examLeaveYes}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default function ExamScreen({
    examId,
    stage,
    lang,
    onStage,
    onOpen,
    onBack,
    onQuick,
}: {
    examId: string | null;
    stage: ExamStage | null;
    lang: Lang;
    onStage: (s: ExamStage) => void;
    onOpen: (id: string) => void;
    onBack: () => void;
    onQuick: () => void;
}) {
    const exam = examId ? exams.find((e) => e.id === examId) : null;
    if (exam) return <ExamView exam={exam} lang={lang} onBack={onBack} />;
    return <ExamHome route={{ stage, exam: examId }} lang={lang} onStage={onStage} onOpen={onOpen} onQuick={onQuick} />;
}
