import { GOVS, type Exam, type ExamStage } from './exams';
import { EXAM_KEYS, type ExamKey } from './exam-keys';
import type { Q, Unit } from './types';

/**
 * امتحانات الصف الرابع الابتدائي.
 *
 * البنك يُبنى من أسئلة الدروس نفسها (نفس الأسئلة والتصحيح)، فلا يوجد سؤال أو
 * إجابة مخترعة: كل بند في الامتحان هو سؤال من درس من كتاب الوزارة، وإجابته
 * الصحيحة هي نفس إجابة الدرس.
 */

type Bank = { id: string; units: Unit[] };

const MOD_GOV = { id: 'mod', ar: 'نموذج تدريبي', en: 'Practice model' };
let govAdded = false;

function ensureGov() {
    if (govAdded) return;
    govAdded = true;
    if (!GOVS.some((g) => g.id === MOD_GOV.id)) GOVS.push(MOD_GOV);
}

const SEC_TITLE: Record<Q['k'], { h: string; hint: string }> = {
    mcq: { h: 'السؤال الأول: اختر الإجابة الصحيحة', hint: 'اختر إجابة واحدة فقط لكل بند.' },
    tf: { h: 'السؤال الثاني: ضع علامة صح أو خطأ', hint: 'صح أو خطأ أمام كل عبارة.' },
    fill: { h: 'السؤال الثالث: أكمل', hint: 'اكتب الكلمة المناسبة في الفراغ.' },
    why: { h: 'السؤال الرابع: أجب', hint: 'اكتب إجابتك في المساحة المخصصة.' },
    calc: { h: 'السؤال الخامس: حل المسائل', hint: 'اكتب خطوات الحل ثم الناتج.' },
};

const KIND_ORDER: Q['k'][] = ['mcq', 'tf', 'fill', 'why', 'calc'];

function unitsForStage(units: Unit[], stage: ExamStage): Unit[] {
    if (stage === 'oct') return units.slice(0, 1);
    if (stage === 'nov') return units.slice(0, 2);
    return units;
}

function paper(subjectId: string, units: Unit[], stage: ExamStage): { exam: Exam; key: ExamKey } {
    ensureGov();
    const scope = unitsForStage(units, stage);
    const qs: Q[] = scope.flatMap((u) => u.lessons.flatMap((l) => l.qs));

    const sections = KIND_ORDER.map((k) => {
        const items = qs.filter((q) => q.k === k);
        if (!items.length) return null;
        return {
            h: SEC_TITLE[k].h,
            hint: SEC_TITLE[k].hint,
            items: items.map((q) => ({
                q: q.q,
                o: q.k === 'mcq' ? q.o : q.k === 'tf' ? ['صح', 'خطأ'] : [],
                marks: q.k === 'why' || q.k === 'calc' ? 2 : 1,
            })),
        };
    }).filter((s): s is { h: string; hint: string; items: { q: string; o: string[]; marks: number }[] } => !!s);

    const flat = KIND_ORDER.flatMap((k) => qs.filter((q) => q.k === k));
    const key: ExamKey = {
        a: flat.map((q) => (q.k === 'mcq' ? q.a : q.k === 'tf' ? (q.a ? 0 : 1) : null)),
        e: flat.map((q) => q.e || (q.k === 'why' || q.k === 'fill' ? q.a : '')),
    };

    const total = sections.reduce((n, s) => n + s.items.reduce((m, i) => m + i.marks, 0), 0);
    const exam: Exam = {
        id: `p4-${subjectId}-${stage}`,
        subject: subjectId,
        stage,
        gov: MOD_GOV.id,
        duration: 'ساعة',
        total,
        sections,
        answers: [],
        paper: [],
    };
    return { exam, key };
}

export function buildExamsP4(banks: Bank[]): Exam[] {
    const out: Exam[] = [];
    banks.forEach((b) => {
        (['oct', 'nov', 'final'] as ExamStage[]).forEach((stage) => {
            const { exam, key } = paper(b.id, b.units, stage);
            if (!exam.sections.length) return;
            out.push(exam);
            EXAM_KEYS[exam.id] = key;
        });
    });
    return out;
}
