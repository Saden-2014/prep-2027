import { setActiveSubjects, resetSubjects } from './subjects';
import { setActiveExams, resetExams } from './exams';
import { subjectsP4, examsForP4 } from './subjects-p4';

/**
 * Swaps the subject + exam lists to the student's grade. Called once per render
 * of the app root, before any screen reads `subjects` or `exams`, so a grade
 * change never mixes two grades' lessons or answer keys.
 */
let current = '';

export function applyGrade(grade: string) {
    if (grade === current) return;
    current = grade;
    if (grade === 'p4') {
        setActiveSubjects(subjectsP4);
        setActiveExams(examsForP4());
    } else {
        resetSubjects();
        resetExams();
    }
}

/** The stored profile is read at module load, before the first route parse, so a
 *  deep link such as ?s=p4-ar resolves against the right grade's subjects. */
function storedGrade(): string {
    try {
        const raw = localStorage.getItem('p2-answers:v2');
        if (!raw) return 'prep2';
        const all = JSON.parse(raw);
        const prof = all && all['p:profile'] ? JSON.parse(all['p:profile']) : null;
        return (prof && typeof prof.grade === 'string' && prof.grade) || 'prep2';
    } catch (e) {
        return 'prep2';
    }
}

applyGrade(storedGrade());
