import type { LessonText } from './types';

/** English versions of Arabic unit 1. The Arabic term stays as the headword; the definition is English. */
export const arabicUnitsEn: Record<number, { title: string; blurb: string }> = {
    1: {
        title: 'Where I belong — my homeland',
        blurb: 'Listening, reading texts, diptote and indeclinable words, the soft alif, describing a place',
    },
    2: {
        title: 'My home is my responsibility',
        blurb: 'Responsibility, visible and hidden pronouns, the conditional, the persuasive speech',
    },
};

export const arabicEn: Record<string, LessonText> = {
    u1l1: {
        title: 'Listening text: The Lady of Egyptian Resistance',
        terms: [
            { t: 'الاستماع', d: 'Listening — the skill of understanding spoken text and picking out its main idea and supporting ideas.' },
            { t: 'الفكرة الرئيسة', d: 'Main idea — the overall meaning the whole text revolves around.' },
            { t: 'الفكرة الفرعية', d: 'Supporting idea — a smaller meaning that serves and backs up the main idea.' },
            { t: 'المقاومة الشعبية', d: 'Popular resistance — civilians resisting an occupation without a regular army.' },
            { t: 'الاستنتاج', d: 'Inference — working out a meaning that is not stated openly, from the clues given.' },
            { t: 'الترابط', d: 'Coherence — how the parts of the speech hold together so the meaning is complete.' },
        ],
        secs: [
            {
                h: 'Before listening',
                p: [
                    'Read the title and predict the topic. "The Lady of Egyptian Resistance" points to a woman known for resistance, so expect a heroic life story, not ordinary news.',
                    'Write down what you already know about popular resistance in Egypt, then listen to check your prediction and add to it.',
                ],
            },
            {
                h: 'While listening',
                p: [
                    'Do not stop at a word you did not catch. Follow the overall meaning; the word often becomes clear from the context two sentences later.',
                    'Note only the key words: names, places, dates, and the verbs that show positions and stands.',
                ],
            },
            {
                h: 'After listening',
                p: [
                    'State the main idea in one sentence, then give three supporting ideas that hold it up.',
                    'Separate what was said openly from what you inferred. A question starting with "infer" asks for a meaning understood from the text, not copied out of it.',
                    'In a text like this the character is built by her actions and stands, not only by direct description, so pay more attention to what she did than to what was said about her.',
                ],
            },
        ],
        qs: [
            {
                k: 'mcq',
                q: 'The main idea of the listening text is',
                o: ['A description of an Egyptian city', 'The life of a woman known for resistance and for her stands', 'An explanation of a history lesson', 'A trip to the countryside'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'The best thing a listener can do on hearing an unfamiliar word is',
                o: ['Stop until they look it up', 'Keep following the overall meaning and understand it from context', 'Ignore the whole text', 'Write the word down and nothing else'],
                a: 1,
            },
            {
                k: 'mcq',
                q: '"Infer from the text" means',
                o: ['Copy the sentence as it is', 'Draw out a meaning understood from the clues', 'Give your own personal opinion', 'Count the paragraphs'],
                a: 1,
            },
            {
                k: 'tf',
                q: 'A supporting idea serves the main idea and backs it up.',
                a: true,
            },
            {
                k: 'tf',
                q: 'Good listening means memorising the text word for word.',
                a: false,
            },
            {
                k: 'fill',
                q: 'The overall meaning the whole text revolves around is called the ________ idea.',
                a: 'main',
            },
            {
                k: 'fill',
                q: 'A character in a listening text becomes clear through their ________ and their stands.',
                a: 'actions',
            },
            {
                k: 'why',
                q: 'Explain why noting key words while listening beats writing the whole text out.',
                a: 'Because writing everything down takes the listener away from following the meaning and can make them miss the ideas that come next. Key words are enough to remind them of the meaning and leave the mind free to keep up.',
            },
            {
                k: 'calc',
                q: 'In three lines, write a summary of a listening text about a national figure: the main idea and three supporting ideas.',
                a: 'Model: the text is about an Egyptian woman who lived under occupation and helped the resistance. Main idea: the role of Egyptian women in the resistance. Supporting ideas: helping the fighters, bearing harm patiently, and passing her experience to later generations.',
            },
        ],
    },
    u1l2: {
        title: 'Reading: Crossing to the future — and diptote and indeclinable nouns and particles',
        terms: [
            { t: 'المعرب', d: 'Diptote (mu‘rab) — a word whose ending changes with its position in the sentence.' },
            { t: 'المبني', d: 'Indeclinable (mabni) — a word that keeps one fixed ending wherever it sits.' },
            { t: 'الأسماء المبنية', d: 'Indeclinable nouns — pronouns, demonstratives, relative nouns, interrogatives and conditionals.' },
            { t: 'الحروف', d: 'Particles — all indeclinable; the ending never changes.' },
            { t: 'الألف اللينة', d: 'Soft alif — an alif at the end of a word, written upright «ا» or as maqsura «ى».' },
            { t: 'الفعل الثلاثي', d: 'Triliteral verb — a verb of three root letters.' },
        ],
        secs: [
            {
                h: 'Reading text: Crossing to the future',
                p: [
                    'The text treats the October 1973 war as a crossing from defeat to confidence, not merely a crossing of a canal. The crossing here is a symbol: a nation that took back its will after losing belief in itself.',
                    'The idea the text builds: planning, work and insistence make the impossible happen, and the Egyptian soldier who believed in his cause achieved what the enemy never expected.',
                    'Read looking for the link between the title and the content: why "to the future" and not just "to the other bank"?',
                ],
            },
            {
                h: 'Diptote and indeclinable nouns',
                p: [
                    'A diptote noun changes its ending with position: جاء محمدٌ (nominative), رأيت محمدًا (accusative), سلّمت على محمدٍ (genitive).',
                    'Indeclinable nouns keep one ending: pronouns (هو، أنت، هم), demonstratives (هذا، هذه، هؤلاء), relative nouns (الذي، التي), interrogatives (من، ما، متى، أين), conditionals (من، ما، مهما), and some adverbs such as (أمسِ، الآنَ).',
                    'The fixed ending may be sukun, fatha, damma or kasra, but it does not change when the position changes.',
                ],
            },
            {
                h: 'All particles are indeclinable',
                p: [
                    'Particles have no grammatical case and are all indeclinable: من، إلى، على، في، إنّ، لعلّ، هل، لم، لن.',
                    'Notice the difference: «من» is a preposition when a noun follows it (من البيت), and an indeclinable interrogative when it opens a question (من جاء؟).',
                ],
            },
            {
                h: 'Spelling: the soft alif in nouns',
                p: [
                    'In a triliteral noun the alif is written upright «ا» when its root letter is waw (عصا، رضا، دعا), and maqsura «ى» when its root letter is yaa (فتى، هدى، رحى).',
                    'In nouns longer than three letters the alif is usually maqsura: مستشفى، مصطفى، منتهى. It is written upright when a yaa comes before it: دنيا، عليا، ثريا.',
                    'A practical method: put the noun in the dual or the plural, or go back to the verb it comes from, to find out what the alif really was.',
                ],
            },
        ],
        qs: [
            {
                k: 'mcq',
                q: 'Which of these words is an indeclinable noun?',
                o: ['محمد', 'هذا', 'البيت', 'كتاب'],
                a: 1,
            },
            {
                k: 'mcq',
                q: '«جاء الذي نجح» — the word «الذي» is',
                o: ['A diptote noun in the nominative', 'An indeclinable relative noun', 'An indeclinable particle', 'A past verb'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'Particles are all',
                o: ['Diptote', 'Indeclinable', 'Some diptote and some indeclinable', 'Neither case-bearing nor indeclinable'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'The alif is written upright in «دنيا» because the word',
                o: ['Has three letters with waw as the root', 'Is longer than three letters and a yaa comes before the alif', 'Is a past verb', 'Is a broken plural'],
                a: 1,
            },
            {
                k: 'tf',
                q: 'A diptote noun changes its ending when its position in the sentence changes.',
                a: true,
            },
            {
                k: 'tf',
                q: 'Demonstrative nouns are diptote.',
                a: false,
            },
            {
                k: 'fill',
                q: 'The alif in «فتى» is written maqsura because its root letter is ________ (answer in Arabic).',
                a: 'ياء',
            },
            {
                k: 'fill',
                q: 'The alif in «مستشفى» is maqsura because the noun is ________ (longer than three letters) — answer in Arabic.',
                a: 'زائد',
            },
            {
                k: 'why',
                q: 'Explain why we write «عصا» with an upright alif and «فتى» with a maqsura alif.',
                a: 'Because the alif in «عصا» comes from a waw, as the dual «عصوان» shows, while in «فتى» it comes from a yaa, as «فتيان» shows. The rule is that in a triliteral word the alif is written upright when it comes from a waw and maqsura when it comes from a yaa.',
            },
            {
                k: 'calc',
                q: 'State the type of each word — (هؤلاء — في — رضا — مدرسة) — in terms of being diptote or indeclinable.',
                a: 'هؤلاء: an indeclinable demonstrative noun. في: an indeclinable particle. رضا: a diptote noun, its alif written upright because it comes from a waw. مدرسة: a diptote noun, its taa marbuta pronounced as haa when you stop on it.',
            },
        ],
    },
    u1l3: {
        title: 'Reading: On the feeling of patriotism — and diptote and indeclinable verbs',
        terms: [
            { t: 'الفعل الماضي', d: 'Past verb — always indeclinable: built on fatha, damma or sukun.' },
            { t: 'فعل الأمر', d: 'Imperative verb — always indeclinable.' },
            { t: 'المضارع', d: 'Present verb — diptote, except when the nun of women or the nun of emphasis is attached.' },
            { t: 'نون النسوة', d: 'Nun of women — an attached pronoun that makes the verb indeclinable on sukun.' },
            { t: 'الوطنية', d: 'Patriotism — belonging to your country and working to raise it.' },
            { t: 'الألف اللينة في الأفعال', d: 'The soft alif in verbs — written upright or maqsura according to what the alif came from.' },
        ],
        secs: [
            {
                h: 'Reading text: On the feeling of patriotism',
                p: [
                    'The text presents patriotism as a feeling that shows in work, not in talk: protecting public money, respecting order, doing your work well and loving knowledge are all forms of patriotism.',
                    'The idea it settles: a homeland is not kept by slogans but by what a person does every day, where they are.',
                ],
            },
            {
                h: 'Diptote and indeclinable verbs',
                p: [
                    'The past verb is always indeclinable: built on fatha (كتبَ), on damma when the waw of the plural is attached (كتبوا), or on sukun when a moving subject pronoun is attached (كتبْتُ، كتبَتْ).',
                    'The imperative is always indeclinable: اكتبْ، اكتبا، اكتبوا.',
                    'The present verb is diptote in origin: يكتبُ، لن يكتبَ، لم يكتبْ. It becomes indeclinable when the nun of women (الفتيات يكتبْنَ) or the nun of emphasis (لتكتبَنّ) is attached.',
                ],
            },
            {
                h: 'Spelling: the soft alif in verbs',
                p: [
                    'Triliteral verb: upright when the alif comes from a waw (دعا، علا، سما), maqsura when it comes from a yaa (رمى، سعى، جرى).',
                    'In a verb longer than three letters the alif is usually maqsura: استدعى، أعطى، اهتدى. It is written upright when a yaa comes before it: أحيا، أعيا.',
                    'Find the origin by putting the verb in the present: دعا ← يدعو (waw), رمى ← يرمي (yaa).',
                ],
            },
            {
                h: 'Putting it to use in writing',
                p: [
                    'When you describe a place in an essay, use past verbs to narrate and present verbs for live description: وقفتُ أمام الباب، فأخذت أتأمل النقوش (I stood at the door and began to study the carvings).',
                ],
            },
        ],
        qs: [
            {
                k: 'mcq',
                q: 'The past verb is',
                o: ['Always diptote', 'Always indeclinable', 'Diptote except with the nun of women', 'Described as neither diptote nor indeclinable'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'The present verb becomes indeclinable when',
                o: ['It is preceded by «لم»', 'The nun of women is attached to it', 'It is preceded by «لن»', 'A moving subject pronoun is attached to it'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'The alif is written maqsura in «رمى» because it comes from',
                o: ['A waw', 'A yaa', 'An alif', 'A haa'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'The idea the text "On the feeling of patriotism" settles is that patriotism is',
                o: ['Slogans that are said', 'Work, mastery and protecting the country', 'History that is studied only', 'An inner feeling with no effect'],
                a: 1,
            },
            {
                k: 'tf',
                q: 'The imperative verb is always indeclinable.',
                a: true,
            },
            {
                k: 'tf',
                q: 'The alif in the verb «أحيا» is written maqsura.',
                a: false,
                e: 'It is written upright because a yaa comes before it.',
            },
            {
                k: 'fill',
                q: 'The alif in the verb «استدعى» is written ________ (answer in Arabic).',
                a: 'مقصورة',
            },
            {
                k: 'fill',
                q: 'The present verb in «الفتيات يكتبْنَ» is indeclinable on ________ (answer in Arabic).',
                a: 'السكون',
            },
            {
                k: 'why',
                q: 'Explain why the present verb becomes indeclinable with the nun of women but stays diptote with the taa of the subject.',
                a: 'Because the nun of women is a pronoun attached to the verb that puts it in the place of a subject, so the verb is built on sukun. With the taa of the subject the verb keeps its case, because the taa does not change its type: you say كتبَتْ (a past verb, indeclinable) and تكتبُ (a present verb in the nominative).',
            },
            {
                k: 'calc',
                q: 'State the ruling for each verb — (كتبوا — اكتبْ — يلعبون — يلعبْنَ).',
                a: 'كتبوا: past, indeclinable on damma because the waw of the plural is attached. اكتبْ: imperative, indeclinable on sukun. يلعبون: present, nominative by the fixed nun. يلعبْنَ: present, indeclinable on sukun because the nun of women is attached.',
            },
        ],
    },
    u1l4: {
        title: 'Poetry: Egypt is in my mind',
        terms: [
            { t: 'الشعر العمودي', d: 'Vertical (classical) poetry — keeps metre and rhyme in every line.' },
            { t: 'القافية', d: 'Rhyme — the matching final sound at the end of the lines.' },
            { t: 'الصورة الشعرية', d: 'Poetic image — a simile or metaphor that carries the meaning in something you can sense.' },
            { t: 'الانتماء', d: 'Belonging — an emotional tie to the homeland shown in love and in defending it.' },
            { t: 'الفكرة العامة', d: 'General idea — the meaning that gathers all the lines together.' },
            { t: 'العاطفة', d: 'Emotion — the feeling that dominates the poem: love, longing, pride.' },
        ],
        secs: [
            {
                h: 'About the poem',
                p: [
                    '"Egypt is in my mind" by Ahmed Rami is a patriotic poem that puts Egypt in the mind and the heart at once: in the mind as thought, in the heart as feeling.',
                    'Its dominant emotion is love and pride, and it is an honest emotion built through images, not through shouting.',
                ],
            },
            {
                h: 'How to read a poem',
                p: [
                    'Read it twice: once for metre and rhythm, once for meaning. The rhythm shows the emotion before any explanation does.',
                    'Pull out the images. Every image carries meaning: likening Egypt to a mother means shelter and sacrifice.',
                    'State the general idea in one line, then give two smaller ideas that support it.',
                ],
            },
            {
                h: 'What the poem is worth',
                p: [
                    'The poem ties belonging to responsibility: whoever loves Egypt works for it, and whoever works for it does not wait to be thanked.',
                    'When you write about a patriotic poem, link the poetic image to the feeling it stirs, and do not settle for retelling the lines.',
                ],
            },
        ],
        qs: [
            {
                k: 'mcq',
                q: 'The emotion that dominates a patriotic poem such as "Egypt is in my mind" is',
                o: ['Sadness and despair', 'Love and pride', 'Mockery', 'Fear'],
                a: 1,
            },
            {
                k: 'mcq',
                q: '"Egypt is in my mind" means that Egypt is',
                o: ['In my memory and my thinking', 'Only in my house', 'In the history book', 'Abroad'],
                a: 0,
            },
            {
                k: 'mcq',
                q: 'Likening the homeland to a mother suggests',
                o: ['Harshness', 'Shelter and sacrifice', 'Distance', 'Wealth'],
                a: 1,
            },
            {
                k: 'tf',
                q: 'A poetic image carries the meaning in something you can sense.',
                a: true,
            },
            {
                k: 'tf',
                q: 'The rhyme is the first word of the line.',
                a: false,
            },
            {
                k: 'fill',
                q: 'The meaning that gathers all the lines together is called the ________ idea.',
                a: 'general',
            },
            {
                k: 'fill',
                q: 'Poetry that keeps metre and rhyme is called ________ poetry.',
                a: 'vertical',
            },
            {
                k: 'why',
                q: 'Explain why an idea on its own is not enough to judge a poem as good.',
                a: 'Because poetry is a language and rhythm art before it is an idea. A good poem brings together a true idea, a fresh image, fitting rhythm and an emotion that moves you. If one of these is missing its effect weakens, even when the idea is right.',
            },
            {
                k: 'calc',
                q: 'Write a short paragraph (three lines) explaining the poem\'s idea and its emotion, quoting a general meaning rather than a particular line.',
                a: 'Model: the poem keeps Egypt present in the poet\'s mind and heart together, describing his tie to it and his gratitude towards it. Its emotion is love and pride, an emotion that drives work rather than tears, because whoever loves his country protects it.',
            },
        ],
    },
    u2l1: {
        title: 'Listening text: the oldest trust in the Egyptian\'s hand',
        terms: [
            { t: 'الأمانة', d: 'Trustworthiness — guarding what is placed in your care and returning it to its owner.' },
            { t: 'المسؤولية', d: 'Responsibility — what you owe to yourself, your family and your community.' },
            { t: 'الوديعة', d: 'A deposit — something left with a person to keep safe.' },
            { t: 'الترابط الأسري', d: 'Family cohesion — family members working together and standing by each other.' },
            { t: 'الاستنتاج', d: 'Inference — drawing the meaning out of the clues rather than from what is stated openly.' },
        ],
        secs: [
            {
                h: 'What the text is about',
                p: [
                    'The text treats trustworthiness as the oldest deposit the Egyptian carries: trust over family, land and work.',
                    'Main idea: responsibility is not a burden that weighs a person down, but a value that keeps his home and his community.',
                ],
            },
            {
                h: 'How to listen so you can judge',
                p: [
                    'Fix the writer\'s position: is he praising, warning or comparing? The tone of voice and the order of the ideas show it.',
                    'Collect the evidence. Every judgement in the text needs a proof from inside it, so ask yourself what made the writer say this.',
                ],
            },
            {
                h: 'Linking it to real life',
                p: [
                    'Examples from your own life prove you understood: how does trustworthiness show in the classroom? At home? In the street?',
                ],
            },
        ],
        qs: [
            {
                k: 'mcq',
                q: '"The oldest deposit in the Egyptian\'s hand" means',
                o: ['Money', 'Trust and responsibility', 'Farmland only', 'Books'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'The main idea of the text is that responsibility is',
                o: ['A burden to get rid of', 'A value that keeps home and community', 'For grown-ups only', 'An old matter that no longer works'],
                a: 1,
            },
            {
                k: 'tf',
                q: 'Trustworthiness shows in work, at home and in class, not in money alone.',
                a: true,
            },
            {
                k: 'tf',
                q: 'A judgement in a listening text needs no evidence.',
                a: false,
            },
            {
                k: 'fill',
                q: 'Something left with a person to keep safe is called a ________ (answer in Arabic).',
                a: 'وديعة',
            },
            {
                k: 'fill',
                q: 'What you owe to yourself, your family and your community is called ________ (answer in Arabic).',
                a: 'المسؤولية',
            },
            {
                k: 'why',
                q: 'Explain why trustworthiness is the basis of a stable society.',
                a: 'Because when people trust one another they cooperate and rely on each other, so rights are kept and work gets done. When trust is lost, suspicion spreads, rights are wasted and cooperation stops.',
            },
            {
                k: 'calc',
                q: 'Give three forms of trustworthiness in your daily life and the responsibility that comes with each.',
                a: 'Model: trust with time at school — arriving on time. Trust with words — passing on news only after checking it. Trust with public money — looking after classroom furniture and school books.',
            },
        ],
    },
    u2l2: {
        title: 'Reading: for the sake of tomorrow — and visible and hidden pronouns',
        terms: [
            { t: 'الضمير البارز', d: 'Visible pronoun — a pronoun with a form in the sentence, attached or separate.' },
            { t: 'الضمير المستتر', d: 'Hidden pronoun — a pronoun with no form in the sentence, understood inside the verb.' },
            { t: 'مستتر وجوبًا', d: 'Obligatory hidden pronoun — no visible noun may take its place, as in «أكتبُ».' },
            { t: 'مستتر جوازًا', d: 'Permissible hidden pronoun — a visible noun may take its place, as in «محمد كتبَ».' },
            { t: 'الضمير المتصل', d: 'Attached pronoun — not pronounced alone: التاء، الكاف، الهاء، نا، واو الجماعة.' },
            { t: 'الضمير المنفصل', d: 'Separate pronoun — pronounced alone: أنا، نحن، أنت، هو، هي.' },
        ],
        secs: [
            {
                h: 'Reading text: for the sake of tomorrow',
                p: [
                    'The text turns on planning for the future: whoever works for tomorrow builds, and whoever lives only for today loses.',
                    'Link the title to the content: "for the sake of tomorrow" means present sacrifice is justified because its fruit comes later.',
                ],
            },
            {
                h: 'Visible pronouns',
                p: [
                    'An attached pronoun joins a verb, a noun or a particle: كتبْتُ، كتابُه، عليْنا.',
                    'A separate pronoun stands on its own: أنا، أنت، هو، هي، نحن، هم.',
                ],
            },
            {
                h: 'Hidden pronouns',
                p: [
                    'A hidden pronoun has no form and is understood inside the verb. In «أكتبُ» the subject is a hidden pronoun meaning أنا, and it is obligatory because you cannot say أكتبَ محمدٌ.',
                    'In «محمد كتبَ» the subject is a visible noun, with no hidden pronoun. But «كتبَ» alone has a hidden pronoun meaning هو, and it is permissible because you can also say كتبَ محمدٌ.',
                ],
            },
            {
                h: 'Spelling: the soft alif in particles',
                p: [
                    'Particles are not written with a soft alif except in a few set cases: «إلى» and «على» take a maqsura alif, while «لا» takes an upright one.',
                    'The general rule: a particle\'s alif is not lengthened, and whatever comes with an alif is learnt by transmission, not used as a pattern.',
                ],
            },
        ],
        qs: [
            {
                k: 'mcq',
                q: 'The pronoun in «هو مجتهد» is',
                o: ['Hidden', 'Separate and visible', 'Attached and visible', 'There is no pronoun in the sentence'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'In «أكتبُ الدرسَ» the subject is a hidden pronoun',
                o: ['Permissibly hidden, meaning هو', 'Obligatorily hidden, meaning أنا', 'Visible and attached', 'The sentence has no subject'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'The pronoun in «كتابُه جديد» is',
                o: ['Attached, in the place of a genitive', 'Separate', 'Hidden', 'A demonstrative'],
                a: 0,
            },
            {
                k: 'mcq',
                q: 'The alif is written maqsura in «إلى» and «على» because these are',
                o: ['Diptote nouns', 'Particles written that way by transmission', 'Past verbs', 'Broken plurals'],
                a: 1,
            },
            {
                k: 'tf',
                q: 'A hidden pronoun has no form in the sentence.',
                a: true,
            },
            {
                k: 'tf',
                q: 'A permissibly hidden pronoun does not allow a visible noun in its place.',
                a: false,
                e: 'That describes the obligatory hidden pronoun; with the permissible one a visible noun is allowed.',
            },
            {
                k: 'fill',
                q: 'In «نحن نتعاون» the pronoun «نحن» is a separate ________ pronoun.',
                a: 'visible',
            },
            {
                k: 'fill',
                q: 'In «الطالبات يكتبْنَ» the subject is a visible ________ pronoun.',
                a: 'attached',
            },
            {
                k: 'why',
                q: 'Explain why the pronoun in «أكتبُ» is obligatorily hidden.',
                a: 'Because a present verb that opens with the hamza can only have the speaker as its subject, so one cannot say «أكتبَ محمدٌ». The pronoun must therefore stay hidden and no visible noun can take its place.',
            },
            {
                k: 'calc',
                q: 'State the type of pronoun in each sentence: (هي تدرس — درسْنا — يلعبُ الولدُ).',
                a: 'هي تدرس: «هي» is a separate visible pronoun. درسْنا: «نا» is an attached visible pronoun in the place of a nominative subject. يلعبُ الولدُ: the subject is a visible noun (الولد) and there is no pronoun.',
            },
        ],
    },
    u2l3: {
        title: 'Reading: the Kharga oasis — and the jussive conditional',
        terms: [
            { t: 'أسلوب الشرط', d: 'The conditional — two clauses, the condition and the answer, joined by a conditional particle.' },
            { t: 'أدوات الشرط الجازمة', d: 'Jussive conditional particles: إن، من، ما، مهما، متى، أيان، أين، حيثما، كيفما، أي.' },
            { t: 'فعل الشرط', d: 'The condition verb — the verb after the particle, put in the jussive by it.' },
            { t: 'فعل الجواب', d: 'The answer verb — the verb that answers the condition, also in the jussive.' },
            { t: 'التنمية المستدامة', d: 'Sustainable development — development that meets today\'s need without harming the right of coming generations.' },
            { t: 'الواحة', d: 'Oasis — fertile land in the middle of the desert, rich in water and palm trees.' },
        ],
        secs: [
            {
                h: 'Reading text: an Egyptian oasis that is kind to the environment',
                p: [
                    'The text presents Kharga as an oasis that looks after its environment: water used carefully, solar energy, and palm trees put to use without waste.',
                    'The idea: development is not achieved by using resources up, but by managing them well so they last for the generations to come.',
                ],
            },
            {
                h: 'The jussive conditional',
                p: [
                    'Jussive conditional particles put two verbs in the jussive: the condition verb and the answer verb. Example: «من يَجتهدْ يَنجحْ» — «يجتهدْ» is the condition verb in the jussive, and «ينجحْ» is the answer in the jussive.',
                    'The particles are: إن، من، ما، مهما، متى، أيان، أين، حيثما، كيفما، أي.',
                    'The mark of the jussive: sukun on a verb with a sound ending (من يجتهدْ ينجحْ), dropping the final weak letter (من يسعَ يجدْ), and dropping the nun in the five verbs (متى تذهبوا أذهبْ معكم).',
                    'Watch out: when the answer is a nominal sentence or a request, it is not put in the jussive, as in «إن تدرسْ فالنجاحُ حليفك».',
                ],
            },
            {
                h: 'Spelling: practice on the soft alif',
                p: [
                    'Revise the rule in nouns and verbs together: in a triliteral word look at what the alif came from, and in longer words the alif is maqsura unless a yaa comes before it.',
                    'A quick method: put the word in the present or the dual so the alif shows itself — سما ← يسمو, فتى ← فتيان.',
                ],
            },
        ],
        qs: [
            {
                k: 'mcq',
                q: 'Jussive conditional particles put in the jussive',
                o: ['One verb', 'Two verbs: the condition and the answer', 'Three verbs', 'Nothing at all'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'In «من يجتهدْ ينجحْ» the mark of the jussive in both verbs is',
                o: ['Dropping the nun', 'Sukun', 'Dropping the weak letter', 'Fatha'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'Which particle is not a jussive conditional particle?',
                o: ['من', 'مهما', 'لو', 'متى'],
                a: 2,
                e: '«لو» is a conditional particle that does not put the verb in the jussive.',
            },
            {
                k: 'mcq',
                q: 'The idea the Kharga text presents is that development',
                o: ['Means using up all the resources', 'Is achieved by managing resources well', 'Has nothing to do with the environment', 'Is for big cities only'],
                a: 1,
            },
            {
                k: 'tf',
                q: 'The answer clause is always in the jussive whatever its form.',
                a: false,
                e: 'If it is a nominal or a request sentence it is not in the jussive.',
            },
            {
                k: 'tf',
                q: '«أين» is one of the jussive conditional particles.',
                a: true,
            },
            {
                k: 'fill',
                q: 'In «من يسعَ يجدْ» the jussive in «يسعَ» is shown by dropping the ________ letter (answer in Arabic).',
                a: 'العلة',
            },
            {
                k: 'fill',
                q: 'The particle that links the condition verb to its answer is called the ________ particle (answer in Arabic).',
                a: 'شرط',
            },
            {
                k: 'why',
                q: 'Explain why the answer is not in the jussive in «إن تدرسْ فالنجاحُ حليفك».',
                a: 'Because the answer here is the nominal sentence «فالنجاحُ حليفك», and the jussive belongs to verbs, so it cannot enter a nominal sentence.',
            },
            {
                k: 'calc',
                q: 'Put both verbs in the jussive in «من (يفعل) الخير (يجد) ثوابه», then state the mark.',
                a: 'من يفعلْ الخيرَ يجدْ ثوابه. Both «يفعل» and «يجد» are in the jussive with sukun because both have sound endings, and the lam of «يفعل» takes a kasra when joined, to avoid meeting two silent letters.',
            },
        ],
    },
    u2l4: {
        title: 'Poetry: our Egyptian countryside',
        terms: [
            { t: 'الريف', d: 'The countryside — farmland and the villages and fields around it.' },
            { t: 'الحنين', d: 'Longing — a yearning for a place or a time that has passed.' },
            { t: 'الوصف الحسي', d: 'Sensory description — description built on what the eye sees and the ear hears.' },
            { t: 'التشخيص', d: 'Personification — giving a human quality to something that is not human.' },
            { t: 'الفخر', d: 'Pride — taking honour in belonging to a place or a value.' },
        ],
        secs: [
            {
                h: 'What the poem is about',
                p: [
                    '"Our Egyptian countryside" by Mahmoud Ghoneim describes the country: the fields, the palms, the water, the work of the morning, and the simplicity that carries dignity.',
                    'The emotion is pride and longing together: pride in the beauty of the countryside, and longing for a quieter life.',
                ],
            },
            {
                h: 'Image and description',
                p: [
                    'The poet builds the image on what can be sensed: the sound of birds, the stretch of the fields, the smell of the earth after rain.',
                    'Personification gives the image more life: lending the land or the river human feelings makes the reader see it, not just read about it.',
                ],
            },
            {
                h: 'What the poem is worth',
                p: [
                    'The poem corrects an old view of the countryside as backwardness, and shows it instead as a root, an origin and a dignity.',
                ],
            },
        ],
        qs: [
            {
                k: 'mcq',
                q: 'The emotion that dominates "Our Egyptian countryside" is',
                o: ['Pride and longing', 'Anger', 'Mockery', 'Fear'],
                a: 0,
            },
            {
                k: 'mcq',
                q: 'Giving a human quality to something not human is called',
                o: ['A simile', 'Personification', 'An allusion', 'A pun'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'Sensory description depends on',
                o: ['Numbers', 'What the eye sees and the ear hears', 'Personal opinions', 'History'],
                a: 1,
            },
            {
                k: 'tf',
                q: 'The poem pictures the countryside as an origin and a dignity, not as backwardness.',
                a: true,
            },
            {
                k: 'tf',
                q: 'Longing is a feeling of yearning for a place or a time.',
                a: true,
            },
            {
                k: 'fill',
                q: 'Poetry that describes nature and village life is called ________ poetry (answer in Arabic).',
                a: 'وصف',
            },
            {
                k: 'fill',
                q: 'Taking honour in belonging to a place or a value is called ________ (answer in Arabic).',
                a: 'الفخر',
            },
            {
                k: 'why',
                q: 'Explain why a sensory image leaves a stronger effect than direct description in a poem.',
                a: 'Because a sensory image makes the reader see and hear, so he takes part with his feelings, while direct description tells him the meaning without letting him live it.',
            },
            {
                k: 'calc',
                q: 'Write two lines describing a scene from the countryside using one sensory image.',
                a: 'Model: in the morning the field stretches green as if a carpet had just been spread out, and the sound of birds rises over the stillness of the water.',
            },
        ],
    },
};
