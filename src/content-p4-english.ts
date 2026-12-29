import type { Unit } from './types';

/**
 * English — Grade 4, Term 1.
 * Source: the official Ministry book English_language_prim4_t1.pdf (2025/2026).
 * Units 1-3 are written from the book's dialogs, texts, grammar boxes and exercises.
 */
export const englishUnitsP4: Unit[] = [
    {
        n: 1,
        title: 'Our Senses and Healthy Habits',
        blurb: 'The five senses, healthy habits, the present simple, the story of Goha and the soup, long and short vowels, and a daily routine',
        lessons: [
            {
                id: 'u1l1',
                n: 'Lesson 1',
                title: "Let's Talk About Our Senses",
                titleAr: 'نتكلم عن حواسنا',
                terms: [
                    { t: 'senses', d: 'the five ways our body learns about the world: sight, hearing, smell, taste and touch' },
                    { t: 'sight', d: 'the sense we use to see colours, shapes and butterflies' },
                    { t: 'safe', d: 'away from danger' },
                ],
                secs: [
                    { h: 'Five senses', p: [
                        'We have five senses: sight, hearing, smell, taste and touch. They help us understand the world around us.',
                        'Ms. Mona and the students are in the school garden. Sami can hear birds singing with his ears, Salma can smell the flowers and see the colourful butterflies with her nose and eyes.',
                        'Senses also help us stay safe. If we smell smoke, we know there is a fire.',
                    ] },
                    { h: 'Which sense do we use?', p: [
                        'We taste delicious food with our tongue and touch soft and hard things with our hands.',
                        'We see colours and shapes with our eyes, hear music and voices with our ears, and smell flowers in the garden with our nose.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'Where are Ms. Mona and the students?', o: ['In the school garden', 'In the classroom', 'In the library', 'At the zoo'], a: 0, e: 'The dialog takes place in the school garden.' },
                    { k: 'mcq', q: 'What can Sami hear?', o: ['Birds singing', 'A car', 'The bell', 'His teacher'], a: 0, e: 'He says: I can hear birds singing!' },
                    { k: 'mcq', q: 'Which sense do we use to see butterflies?', o: ['Sight', 'Hearing', 'Taste', 'Touch'], a: 0, e: 'We see with our eyes, so we use sight.' },
                    { k: 'mcq', q: 'How can our senses help us stay safe?', o: ['If we smell smoke, we know there is a fire', 'They help us sleep', 'They make us hungry', 'They make us run fast'], a: 0, e: 'Ms. Mona gives the smell of smoke as an example.' },
                    { k: 'mcq', q: 'I taste delicious food with my ...', o: ['tongue', 'ears', 'hands', 'nose'], a: 0, e: 'The tongue is the organ of taste.' },
                    { k: 'tf', q: 'We have four senses.', a: false, e: 'We have five senses: sight, hearing, smell, taste and touch.' },
                    { k: 'fill', q: 'We ... soft and hard things with our hands.', a: 'touch', e: 'Touch is the sense in our skin, especially our hands.' },
                    { k: 'why', q: 'Why are our senses important?', a: 'They help us understand the world around us and they help us stay safe, for example when we smell smoke we know there is a fire.' },
                ],
            },
            {
                id: 'u1l2',
                n: 'Lesson 2',
                title: 'My Healthy Day',
                titleAr: 'يومي الصحي',
                terms: [
                    { t: 'healthy habits', d: 'things we do every day to stay strong, like exercise, healthy food and enough sleep' },
                    { t: 'energy', d: 'the power our body needs to learn and play' },
                    { t: 'vitamins', d: 'things in vegetables and fruit that our body needs' },
                ],
                secs: [
                    { h: 'Sarah\'s day', p: [
                        'Sarah is a healthy 10-year-old girl. She follows good habits every day to stay strong and healthy.',
                        'In the morning she wakes up early at 6:00 a.m., brushes her teeth, washes her face and does some simple exercises in the garden.',
                        'For breakfast she drinks orange juice and eats eggs and brown bread. These foods give her energy for the day. At school she drinks plenty of water between classes and plays sports with her friends during break time.',
                    ] },
                    { h: 'Afternoon and evening', p: [
                        'In the afternoon Sarah does her homework first, then helps her mother in the garden. They grow fresh vegetables together.',
                        'For dinner she eats lots of vegetables and fruit because they give her important vitamins. She does not eat too many sweets.',
                        'In the evening she takes a shower and brushes her teeth again. She goes to bed early at 8:30 p.m. and sleeps for 9 hours. Enough sleep keeps her body healthy and her mind strong.',
                    ] },
                ],
                qs: [
                    { k: 'tf', q: 'Sarah wakes up late every day.', a: false, e: 'She wakes up early at 6:00 a.m.' },
                    { k: 'tf', q: 'She eats eggs and brown bread for breakfast.', a: true, e: 'That is her healthy breakfast.' },
                    { k: 'tf', q: 'She goes to bed at 10:00 p.m.', a: false, e: 'She goes to bed early at 8:30 p.m.' },
                    { k: 'mcq', q: 'Sarah does exercises in the ...', o: ['garden', 'room', 'school', 'library'], a: 0, e: 'She does simple exercises in the garden.' },
                    { k: 'mcq', q: 'For breakfast, Sarah drinks ...', o: ['orange juice', 'tea', 'milk', 'coffee'], a: 0, e: 'She drinks orange juice with eggs and brown bread.' },
                    { k: 'mcq', q: 'In the afternoon, Sarah ...', o: ['does her homework', 'watches TV', 'plays video games', 'goes to sleep'], a: 0, e: 'She does her homework first, then helps her mother.' },
                    { k: 'mcq', q: 'How many hours does Sarah sleep every night?', o: ['9 hours', '6 hours', '7 hours', '12 hours'], a: 0, e: 'She sleeps for 9 hours every night.' },
                    { k: 'why', q: 'Why does Sarah eat vegetables and fruit for dinner?', a: 'Because they give her important vitamins, and she does not eat too many sweets.' },
                ],
            },
            {
                id: 'u1l3',
                n: 'Lesson 3',
                title: 'Language in use: The Present Simple',
                titleAr: 'المضارع البسيط',
                terms: [
                    { t: 'present simple', d: 'the tense we use for daily habits and routines' },
                    { t: '-s / -es / -ies', d: 'the endings we add to the verb with he, she, it or a singular noun' },
                ],
                secs: [
                    { h: 'Affirmative', p: [
                        'We use the present simple to talk about daily habits and routines.',
                        'With I, you, we, they or a plural noun we use the infinitive: Some children play sports after school.',
                        'With he, she, it or a singular noun we add -s, -es or -ies to the verb: He plays football every day. He brushes his teeth every day. She carries her backpack every day.',
                    ] },
                ],
                qs: [
                    { k: 'fill', q: 'She ... (take) vitamins every morning.', a: 'takes', e: 'With she we add -s: takes.' },
                    { k: 'fill', q: 'My brother and I ... (watch) TV in the evening.', a: 'watch', e: 'With I and a plural subject we use the infinitive.' },
                    { k: 'fill', q: 'My sister ... (study) English every day.', a: 'studies', e: 'Consonant + y changes to -ies: studies.' },
                    { k: 'fill', q: 'The nurse ... (help) sick people.', a: 'helps', e: 'The nurse = she, so we add -s.' },
                    { k: 'mcq', q: 'Choose the correct sentence.', o: ['He brushes his teeth every day.', 'He brush his teeth every day.', 'He brushing his teeth every day.', 'He brushes his tooth every day.'], a: 0, e: 'With he we add -es to brush.' },
                    { k: 'mcq', q: 'Which sentence is correct?', o: ['Some children play sports after school.', 'Some children plays sports after school.', 'Some children playing sports after school.', 'Some children is play sports after school.'], a: 0, e: 'Children is plural, so the verb has no -s.' },
                    { k: 'fill', q: 'The girls ... (carry) their bags to school.', a: 'carry', e: 'The girls is plural, so we keep the infinitive.' },
                ],
            },
            {
                id: 'u1l4',
                n: 'Lesson 4',
                title: 'Goha and the Soup',
                titleAr: 'جحا والشوربة',
                terms: [
                    { t: 'greedy', d: 'always wanting more than what is needed' },
                    { t: 'jingling', d: 'a light, ringing sound, like coins in your hand' },
                    { t: 'moral', d: 'the lesson a story teaches us' },
                ],
                secs: [
                    { h: 'The story', p: [
                        'One morning Goha was walking through the market. He was very hungry but did not have enough money to buy food. He smelled something wonderful coming from a restaurant window and sat outside, enjoying the smell of the soup.',
                        'The owner was greedy. He said: You cannot smell the soup for free! You must pay for it!',
                        'Goha thought for a moment, took a few coins from his pocket and shook them in his hand. Here, he said, if you want money for the smell of your soup, you can take the sound of my coins.',
                        'The owner laughed at Goha\'s clever answer and invited him inside to share the soup, because good food tastes better when it is shared with others.',
                    ] },
                    { h: 'Story elements', p: [
                        'Every story has characters (the people and animals in it), a setting (the time and place), a beginning, a problem, a middle where the character tries to fix the problem, and an ending where the problem is solved.',
                    ] },
                ],
                qs: [
                    { k: 'tf', q: 'Goha felt less hungry after smelling the delicious soup.', a: true, e: 'He said the wonderful smell made him feel less hungry.' },
                    { k: 'tf', q: 'Goha paid the owner a few coins for the smell of the soup.', a: false, e: 'He only shook the coins so the owner heard their sound.' },
                    { k: 'tf', q: 'The owner invited Goha inside to share the soup.', a: true, e: 'He laughed at Goha\'s clever answer and invited him in.' },
                    { k: 'mcq', q: 'Why did Goha sit outside the restaurant?', o: ['He was hungry and had no money for food', 'He wanted to sleep', 'He was waiting for a friend', 'He worked there'], a: 0, e: 'He was hungry but did not have enough money.' },
                    { k: 'mcq', q: 'What does the word greedy mean?', o: ['Always wanting more than what is needed', 'Very kind', 'Very hungry', 'Very tired'], a: 0, e: 'The restaurant owner wanted money for a smell.' },
                    { k: 'mcq', q: 'The sound of the coins is called ...', o: ['jingling', 'sharing', 'hunting', 'whispering'], a: 0, e: 'Jingling is a light, ringing sound.' },
                    { k: 'mcq', q: 'The people and animals in a story are the ...', o: ['characters', 'setting', 'problem', 'moral'], a: 0, e: 'Characters are the people and animals in a story.' },
                    { k: 'why', q: 'What lesson do we learn from this story?', a: 'We learn that clever thinking can solve a problem, and that good food tastes better when it is shared with others.' },
                ],
            },
            {
                id: 'u1l5',
                n: 'Lesson 5',
                title: 'Phonics: Short and Long Vowels',
                titleAr: 'الحروف المتحركة القصيرة والطويلة',
                terms: [
                    { t: 'short vowel', d: 'a vowel said quickly, not with its letter name, like the a in hat' },
                    { t: 'long vowel', d: 'a vowel said the same way as its letter name, like the a in plate' },
                ],
                secs: [
                    { h: 'Short and long', p: [
                        'Short vowel sounds are pronounced quickly and are not pronounced as their letter name, like the a in hat.',
                        'Long vowel sounds are pronounced the same way as their letter name, like the a in plate.',
                        'We can hear the difference in pairs like hat and heat, pen and bean, rat and feed.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'The word hat has a ...', o: ['short a', 'long a', 'long e', 'short i'], a: 0, e: 'The a in hat is said quickly, not as its letter name.' },
                    { k: 'mcq', q: 'The word plate has a ...', o: ['long a', 'short a', 'short e', 'long o'], a: 0, e: 'The a in plate sounds like the letter name A.' },
                    { k: 'mcq', q: 'Which word has a long vowel sound?', o: ['feed', 'pen', 'hat', 'rat'], a: 0, e: 'Feed has the long e sound.' },
                    { k: 'mcq', q: 'Which word has a short vowel sound?', o: ['pen', 'bean', 'plate', 'home'], a: 0, e: 'The e in pen is short.' },
                    { k: 'tf', q: 'Long vowel sounds are pronounced the same way as their letter name.', a: true, e: 'That is the definition of a long vowel.' },
                    { k: 'fill', q: 'The opposite of a long vowel sound is a ... vowel sound.', a: 'short', e: 'Vowels are either short or long.' },
                ],
            },
            {
                id: 'u1l6',
                n: 'Lesson 6',
                title: 'Writing: My Healthy Life',
                titleAr: 'كتابة: حياتي الصحية',
                terms: [
                    { t: 'daily routine', d: 'the things you do every day in the same order' },
                    { t: 'sequence words', d: 'First, Next, Then, After that, Finally — they show the order of events' },
                ],
                secs: [
                    { h: 'A daily routine', p: [
                        'Having a daily routine is important. First, I wake up early at 6:00 a.m. and brush my teeth. Next, I have a healthy breakfast, including milk and fruit. Then, I go to school, where I study and play with my friends.',
                        'After school, I have lunch with my family. After that, I do my homework and then play sports for one hour. In the evening, I take a shower and have dinner. Finally, I go to bed at 9:00 p.m. because sleeping early keeps me healthy.',
                    ] },
                    { h: 'Why sequence matters', p: [
                        'Sequence words help us show the order of actions or events. They tell us what happens at the beginning, in the middle and at the end: First, Next, Then, After that, Finally.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'Which word shows the first event in a routine?', o: ['First', 'Finally', 'After that', 'Then'], a: 0, e: 'First begins the sequence.' },
                    { k: 'mcq', q: 'Which word shows the last event?', o: ['Finally', 'First', 'Next', 'Then'], a: 0, e: 'Finally closes the sequence.' },
                    { k: 'tf', q: 'Sequence words show the order of actions.', a: true, e: 'They tell what happens at the beginning, middle and end.' },
                    { k: 'mcq', q: 'In the routine, what does the writer do after school?', o: ['Has lunch with the family', 'Goes to bed', 'Wakes up', 'Brushes his teeth'], a: 0, e: 'After school he has lunch with his family.' },
                    { k: 'mcq', q: 'Why does the writer go to bed at 9:00 p.m.?', o: ['Because sleeping early keeps him healthy', 'Because he is bored', 'Because school starts early', 'Because his brother sleeps'], a: 0, e: 'Sleeping early keeps him healthy.' },
                    { k: 'fill', q: '... , I wake up early at 6:00 a.m. and brush my teeth.', a: 'First', e: 'The routine starts with First.' },
                    { k: 'why', q: 'Why is a daily routine important?', a: 'Because it organises our day, helps us do healthy habits every day and keeps us strong and healthy.' },
                ],
            },
            {
                id: 'u1l7',
                n: 'Lesson 7',
                title: 'Presentation: Healthy Eating Habits',
                titleAr: 'تقديم: عادات الأكل الصحية',
                terms: [
                    { t: 'presentation', d: 'a short talk in front of the class' },
                    { t: 'headings', d: 'the short titles you put above each part of your work' },
                ],
                secs: [
                    { h: 'How to present well', p: [
                        'Prepare a presentation about healthy eating habits and share it with the class.',
                        'Speak clearly and slowly so your friends can understand you. Use clear headings, add pictures and keep the text simple. Speak for 3 to 5 minutes.',
                        'Listen to your classmates too: Good job, Well done, Please speak louder, Work a little harder.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'How should you speak during a presentation?', o: ['Clearly and slowly', 'Very fast', 'Very quietly', 'Without looking at anyone'], a: 0, e: 'Clear, slow speech helps your friends understand.' },
                    { k: 'mcq', q: 'How long should the presentation be?', o: ['3 to 5 minutes', '1 minute', '20 minutes', '30 seconds'], a: 0, e: 'The book says 3-5 minutes.' },
                    { k: 'tf', q: 'You should add pictures and keep the text simple.', a: true, e: 'That is part of a good presentation.' },
                    { k: 'tf', q: 'Speaking very fast makes your presentation better.', a: false, e: 'You should speak clearly and slowly.' },
                    { k: 'mcq', q: 'Which sentence gives helpful feedback to a classmate?', o: ['Please speak louder', 'Your talk is boring', 'I did not listen', 'Say nothing'], a: 0, e: 'It is polite and useful feedback.' },
                    { k: 'fill', q: 'Use clear ... above each part of your presentation.', a: 'headings', e: 'Headings make the parts easy to follow.' },
                ],
            },
        ],
    },
];
