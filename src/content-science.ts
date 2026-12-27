import { unit1 } from './content1';
import { unit2 } from './content2';
import { unit3 } from './content3';
import { unit4 } from './content4';
import type { Lesson, Unit } from './types';

function convert(list: any[]): Lesson[] {
    return list.map((l) => ({
        id: l.id,
        n: l.n,
        title: l.title,
        titleAr: l.titleAr || undefined,
        terms: (l.terms || []).map((t: any) => ({ t: t.en, d: t.ar })),
        secs: l.secs,
        qs: l.qs,
    }));
}

export const scienceUnits: Unit[] = [
    {
        n: 1,
        title: 'Matter and Energy',
        blurb: 'States, changes of state, internal energy, heat transfer',
        lessons: convert(unit1),
    },
    {
        n: 2,
        title: 'Matter and Chemical Reactions',
        blurb: 'Reactions, equations, nutritional chemistry',
        lessons: convert(unit2).map((l) => ({
            ...l,
            video: {
                id: '1kFbw5dWrM4RRYsJpii28GU8q0Ru6pmMc',
                title: 'فيديو الوحدة ٢ — التفاعلات الكيميائية والمعادلات وكيمياء التغذية',
                meta: '11:20 · يغطي الدروس الثلاثة للوحدة',
            },
        })),
    },
    {
        n: 3,
        title: 'Energy Flow in Photosynthesis and Cellular Respiration',
        blurb: 'Photosynthesis, cellular respiration, metabolism',
        lessons: convert(unit3),
    },
    {
        n: 4,
        title: 'Geological Processes',
        blurb: "Earth's surface, minerals and soil",
        lessons: convert(unit4),
    },
];
