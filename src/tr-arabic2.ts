import type { LessonText } from './types';

/** English versions of Arabic unit 3. */
export const arabicUnitsEn3: Record<number, { title: string; blurb: string }> = {
    3: {
        title: 'Knowledge and values',
        blurb: 'Knowledge as a message, conditional particles that do not take the jussive, taa marbuta, open taa and haa',
    },
};

export const arabicEn3: Record<string, LessonText> = {
    u3l1: {
        title: 'Listening text: a human being or a child of a human being?',
        terms: [
            { t: 'الكرامة', d: 'Dignity — a person respecting himself and others.' },
            { t: 'حقوق الطفل', d: "Children's rights — rights the law guarantees: education, care and protection." },
            { t: 'الاستنتاج', d: 'Inference — drawing the meaning out of the clues rather than from what is stated openly.' },
            { t: 'الحياد', d: 'Impartiality — not siding with one side before hearing the evidence.' },
        ],
        secs: [
            {
                h: 'What the text is about',
                p: [
                    'The text puts a question in its title: do we deal with a child as a human being with full rights, or as an incomplete creature?',
                    'The idea: a child is a human being with rights, and with duties that suit his age, and treating him with respect builds a sound person.',
                ],
            },
            {
                h: 'The skill of comparing',
                p: [
                    'Notice how the text sets out two views and then favours one with evidence. That is critical thinking: present, weigh, then judge.',
                    'Ask yourself what evidence made the writer prefer one view over the other.',
                ],
            },
            {
                h: 'Linking it to real life',
                p: [
                    'Examples from school: respecting a student\'s opinion, including him in decisions and listening to him are all ways of dealing with him as a human being.',
                ],
            },
        ],
        qs: [
            {
                k: 'mcq',
                q: 'The question in the title aims to',
                o: ['Stir thinking about an issue', 'Memorise a fact', 'Tell a story', 'Describe a place'],
                a: 0,
            },
            {
                k: 'mcq',
                q: 'Critical thinking in the text means',
                o: ['Accepting every view', 'Setting out the views and weighing them with evidence', 'Rejecting the whole text', 'Memorising the title'],
                a: 1,
            },
            {
                k: 'tf',
                q: 'A child is a human being with rights that suit his age.',
                a: true,
            },
            {
                k: 'tf',
                q: 'Inference means copying a sentence word for word from the text.',
                a: false,
            },
            {
                k: 'fill',
                q: 'A person respecting himself and others is called ________ (answer in Arabic).',
                a: 'الكرامة',
            },
            {
                k: 'fill',
                q: 'The rights the law guarantees to a child are called the rights of the ________ (answer in Arabic).',
                a: 'الطفل',
            },
            {
                k: 'why',
                q: 'Explain why listening to a child\'s opinion is not a weakness in upbringing.',
                a: 'Because listening protects his dignity and teaches him that an opinion is respected as long as it rests on evidence, so he grows able to speak and to take responsibility. Silencing him only teaches him fear or stubbornness.',
            },
            {
                k: 'calc',
                q: 'Give two situations from school life where a student is treated as a human being, and one that goes against it.',
                a: 'Model: a student is treated as a human being when he is consulted about organising the class, and when his opinion on a group problem is heard. It goes against that when he is punished before being heard, or mocked for his opinion in front of his classmates.',
            },
        ],
    },
    u3l2: {
        title: 'Reading: when knowledge becomes a message — and conditional particles that do not take the jussive',
        terms: [
            { t: 'أدوات الشرط غير الجازمة', d: 'Non-jussive conditional particles: لو، لولا، لوما، إذا، كلما، لما.' },
            { t: 'الخوارزمي', d: 'Al-Khwarizmi — a Muslim scholar who founded algebra and shaped mathematics and programming.' },
            { t: 'الرسالة', d: 'A message — a high aim a person works for, not for quick gain.' },
            { t: 'التاء المربوطة', d: 'Taa marbuta — written «ة» and pronounced as haa when you stop on it: مدرسة.' },
            { t: 'التاء المفتوحة', d: 'Open taa — written «ت» and always pronounced as taa: بيت.' },
            { t: 'الهاء', d: 'Haa — written «ه» and pronounced as haa: وجه.' },
        ],
        secs: [
            {
                h: 'Reading text: when knowledge becomes a message',
                p: [
                    'The text presents Al-Khwarizmi as a scholar whose knowledge did not stop at knowing, but became a message that served people.',
                    'The idea: the value of knowledge is in its effect, not in how much its owner collected, which is why Al-Khwarizmi\'s name survives today in the word "algorithm".',
                ],
            },
            {
                h: 'Conditional particles that do not take the jussive',
                p: [
                    'These particles link the condition to its answer without putting it in the jussive: لو، لولا، لوما، إذا، كلما، لما.',
                    '«لو» shows that the condition did not happen because the answer did not happen: لو درستَ لنجحتَ. «إذا» shows that it does happen: إذا جاء الشتاءُ كثر المطرُ.',
                    '«كلما» shows repetition: كلما قرأتَ زاد فهمُك. Notice that both verbs here stay in the nominative, not the jussive.',
                ],
            },
            {
                h: 'Spelling: taa marbuta, open taa and haa',
                p: [
                    'Taa marbuta «ة» is pronounced haa when you stop on it and taa when you join it: مدرسة، حديقة، طالبَة.',
                    'Open taa «ت» is pronounced taa whether you stop or join: بيت، بنت، مكتبات.',
                    'Haa «ه» is always pronounced haa: وجه، كتابه، منبه. The practical test: stop on the word; if you hear haa, write «ة» or «ه» depending on the meaning.',
                ],
            },
        ],
        qs: [
            {
                k: 'mcq',
                q: 'Which of these is a conditional particle that does not take the jussive?',
                o: ['إن', 'من', 'لو', 'مهما'],
                a: 2,
            },
            {
                k: 'mcq',
                q: 'In «لو درستَ لنجحتَ» the particle is',
                o: ['Jussive over two verbs', 'Not jussive', 'A preposition', 'A relative noun'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'The word written with an open taa is',
                o: ['مدرسة', 'بيت', 'حديقة', 'وجه'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'The idea the Al-Khwarizmi text presents is that the value of knowledge lies',
                o: ['In the quantity of information', 'In its effect and its use to people', 'In fame', 'In memorising names'],
                a: 1,
            },
            {
                k: 'tf',
                q: '«كلما» shows repetition and does not take the jussive.',
                a: true,
            },
            {
                k: 'tf',
                q: 'Taa marbuta is pronounced as taa when you stop on it.',
                a: false,
            },
            {
                k: 'fill',
                q: 'The particle that shows the answer did not happen because the condition did not happen is ________ (answer in Arabic).',
                a: 'لو',
            },
            {
                k: 'fill',
                q: 'The word «منبه» ends with a ________ (answer in Arabic), not a taa marbuta.',
                a: 'الهاء',
            },
            {
                k: 'why',
                q: 'Explain why verbs after «إذا» and «كلما» are not put in the jussive.',
                a: 'Because they are conditional particles that do not take the jussive: they show the condition and the link without working the jussive on the two verbs, so the verb stays in the nominative unless another particle before it takes the jussive or the accusative.',
            },
            {
                k: 'calc',
                q: 'Correct the following and explain why: «كلما يدرسْ ينجحْ» — «ذهبة إلى المدرسة».',
                a: 'Correct: «كلما يدرسُ ينجحُ», because «كلما» does not take the jussive, so the two verbs stay in the nominative. And «ذهبتُ إلى المدرسة», because the verb needs an open taa, while the noun «المدرسة» takes a taa marbuta.',
            },
        ],
    },
    u3l3: {
        title: 'Reading: reading is life — and grammar review',
        terms: [
            { t: 'القراءة', d: 'Reading — understanding what is written and interacting with it, not just turning letters into sounds.' },
            { t: 'القراءة الناقدة', d: 'Critical reading — reading that judges the text and separates opinion from evidence.' },
            { t: 'المعجم', d: 'Lexicon — the whole vocabulary of a language and its meanings.' },
            { t: 'الجملة الاسمية', d: 'Nominal sentence — a sentence that starts with a noun, made of a subject and a predicate.' },
            { t: 'الجملة الفعلية', d: 'Verbal sentence — a sentence that starts with a verb, made of a verb, a subject and an object.' },
        ],
        secs: [
            {
                h: 'Reading text: reading is life',
                p: [
                    'The text settles that reading is not a hobby to fill spare time but a way of life: through it a person understands himself and the world, and his language widens so his thinking widens.',
                    'The idea: whoever reads owns the tools of thought, and whoever does not stays a prisoner of what he is told.',
                ],
            },
            {
                h: 'Grammar review',
                p: [
                    'A nominal sentence starts with a noun: العلمُ نورٌ. The subject is nominative and so is the predicate.',
                    'A verbal sentence starts with a verb: يقرأ الطالبُ الكتابَ. The verb, then the subject in the nominative, then the object in the accusative.',
                    'Remember the two units: diptote and indeclinable in nouns, verbs and particles; visible and hidden pronouns; and the conditional with and without the jussive.',
                ],
            },
            {
                h: 'Spelling: practice',
                p: [
                    'Revise taa marbuta, open taa and haa on new words: مكتبة، بنت، وجه، طالبَة، أخته.',
                ],
            },
        ],
        qs: [
            {
                k: 'mcq',
                q: 'The main idea of "reading is life" is that reading is',
                o: ['A hobby for spare time', 'A way of life and a tool of thought', 'A school duty only', 'For writers only'],
                a: 1,
            },
            {
                k: 'mcq',
                q: '«العلمُ نورٌ» is a sentence that is',
                o: ['Verbal', 'Nominal', 'Conditional', 'Interrogative'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'In «يقرأ الطالبُ الكتابَ» the object is',
                o: ['الطالبُ', 'يقرأ', 'الكتابَ', 'There is no object'],
                a: 2,
            },
            {
                k: 'mcq',
                q: 'The word «بنت» is written with',
                o: ['A taa marbuta', 'An open taa', 'A haa', 'A soft alif'],
                a: 1,
            },
            {
                k: 'tf',
                q: 'The subject is always nominative in a nominal sentence.',
                a: true,
            },
            {
                k: 'tf',
                q: 'Critical reading accepts everything in the text.',
                a: false,
            },
            {
                k: 'fill',
                q: 'A sentence that starts with a verb is called a ________ sentence (answer in Arabic).',
                a: 'فعلية',
            },
            {
                k: 'fill',
                q: 'The word «مكتبة» ends with a ________ taa (answer in Arabic).',
                a: 'مربوطة',
            },
            {
                k: 'why',
                q: 'Explain why reading widens language and so widens thought.',
                a: 'Because language is the tool of thought. A reader gains new words and structures that let him tell fine meanings apart, so he thinks more clearly and can express his ideas precisely.',
            },
            {
                k: 'calc',
                q: 'Give the full grammatical analysis of «يقرأ الطالبُ الدرسَ».',
                a: 'يقرأ: a present verb in the nominative, marked by damma. الطالبُ: subject in the nominative, marked by damma. الدرسَ: object in the accusative, marked by fatha.',
            },
        ],
    },
    u3l4: {
        title: 'Poetry: knowledge is the road to high ranks',
        terms: [
            { t: 'المعالي', d: 'High ranks — the highest positions and the noblest values.' },
            { t: 'الحكمة', d: 'Wisdom — a short, true saying that is useful in life.' },
            { t: 'الشعر التعليمي', d: 'Didactic poetry — poetry that aims to teach a value or a piece of wisdom.' },
            { t: 'الإيجاز', d: 'Conciseness — saying the meaning in the fewest words.' },
            { t: 'الإمام الشافعي', d: 'Imam Al-Shafi\'i — an Arab jurist and poet known for the wisdom in his verse.' },
        ],
        secs: [
            {
                h: 'What the poem is about',
                p: [
                    '"Knowledge is the road to high ranks" by Imam Al-Shafi\'i is wisdom verse settling that knowledge and effort are the road to high ranks, not money and not luck.',
                    'General idea: whoever wants high ranks should seek them through knowledge and patience, because the real treasure is knowledge, not money.',
                ],
            },
            {
                h: 'Wisdom in poetry',
                p: [
                    'Wisdom is said concisely, so each line carries a complete meaning that could stand alone as a proverb.',
                    'Read the line and ask what value it settles, then look for the evidence in your own life.',
                ],
            },
            {
                h: 'What the poem is worth',
                p: [
                    'The poem works as a practical guide for a student: time, patience and knowledge are the capital that never gets lost.',
                ],
            },
        ],
        qs: [
            {
                k: 'mcq',
                q: 'The general idea of "knowledge is the road to high ranks" is that the road to high ranks is',
                o: ['Money', 'Knowledge and effort', 'Luck', 'Fame'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'Poetry that aims to teach a value is called',
                o: ['Lyric poetry', 'Didactic poetry', 'Epic poetry', 'Emotional poetry'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'Wisdom is marked by',
                o: ['Conciseness and a true meaning', 'Length', 'Obscurity', 'Mockery'],
                a: 0,
            },
            {
                k: 'tf',
                q: '«المعالي» means high ranks and noble values.',
                a: true,
            },
            {
                k: 'tf',
                q: 'Didactic poetry carries no idea.',
                a: false,
            },
            {
                k: 'fill',
                q: 'Saying the meaning in the fewest words is called ________ (answer in Arabic).',
                a: 'الإيجاز',
            },
            {
                k: 'fill',
                q: 'The author of "knowledge is the road to high ranks" is Imam ________ (answer in Arabic).',
                a: 'الشافعي',
            },
            {
                k: 'why',
                q: 'Explain why knowledge is a treasure that does not run out.',
                a: 'Because it grows when you spend it and teach it, and it does not spoil with time, unlike money, which shrinks when spent and can be lost. Knowledge stays with its owner wherever he goes.',
            },
            {
                k: 'calc',
                q: 'Write a line of your own wisdom about the value of time, then say what value it settles.',
                a: 'Model: "Whoever wastes an hour has sold a day of his life for nothing." The value it settles: time is capital that cannot be replaced, so guarding it is guarding life.',
            },
        ],
    },
};
