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
    {
        n: 2,
        title: 'Helping My Community',
        blurb: 'Helping hands, community problems and solutions, the present simple in the negative and the question, /f/ and /v/, prefixes, traditions of the Delta and Upper Egypt, a diary entry and a poster',
        lessons: [
            {
                id: 'u2l1',
                n: 'Lesson 1',
                title: 'Helping Hands',
                titleAr: 'أيادي تساعد',
                terms: [
                    { t: 'community', d: 'the people who live in the same area as you' },
                    { t: 'volunteer', d: 'to do helpful work without being paid' },
                    { t: 'neighbours', d: 'the people who live near you' },
                ],
                secs: [
                    { h: 'Amira and Adam', p: [
                        'Amira asks Adam what he does to help their community. Adam says he cleans trash from the streets with his friends every Saturday and plants trees in the park.',
                        'Sometimes he feeds the dogs and cats. He feels happy when he gives them food. His sister helps their neighbours and volunteers at the community park.',
                        'Amira collects clothes and gives them to people who need them. Adam says: When we all help, we make our community great.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'What does Adam do on Saturdays?', o: ['He cleans trash from the streets', 'He goes to the club', 'He visits his grandmother', 'He studies English'], a: 0, e: 'He cleans trash with his friends every Saturday.' },
                    { k: 'mcq', q: 'What does Adam plant?', o: ['Trees in the park', 'Flowers at school', 'Vegetables at home', 'Rice in the field'], a: 0, e: 'He plants trees in the park.' },
                    { k: 'mcq', q: 'What does Amira do with clothes?', o: ['She collects them and gives them to people who need them', 'She sells them', 'She washes them for her family', 'She throws them away'], a: 0, e: 'That is how Amira helps.' },
                    { k: 'mcq', q: 'What happens when we all help?', o: ['We make our community great', 'Nothing changes', 'The streets get dirty', 'People stop helping'], a: 0, e: 'Adam says this at the end of the dialog.' },
                    { k: 'tf', q: 'Adam feeds the dogs and cats sometimes.', a: true, e: 'He feeds them and feels happy.' },
                    { k: 'fill', q: 'Adam\'s sister ... at the community park.', a: 'volunteers', e: 'She volunteers at the park and helps their neighbours.' },
                    { k: 'why', q: 'Why do Adam and Amira help their community?', a: 'Because when everyone helps, the community becomes great: the streets are clean, the park is nice and people who need clothes get them.' },
                ],
            },
            {
                id: 'u2l2',
                n: 'Lesson 2',
                title: 'Problems and Solutions',
                titleAr: 'مشاكل وحلول',
                terms: [
                    { t: 'traffic', d: 'too many cars on the road, so they cannot move quickly' },
                    { t: 'solution', d: 'a way to fix a problem' },
                    { t: 'bins', d: 'containers where we put trash' },
                ],
                secs: [
                    { h: 'Ali and Mona', p: [
                        'Ali and Mona talk about the problems in their community and their solutions.',
                        'The first problem is traffic. Cars do not move quickly in the morning, especially near schools. The solution: we do not need to use cars every day, we can take the school bus instead, and there will be fewer cars on the road.',
                        'The second problem is trash. Some people do not put trash in bins, so the streets look dirty. Ali says his street does not have this problem anymore: the neighbours put new bins everywhere and everyone uses them.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'What is the first problem Ali and Mona discuss?', o: ['Traffic', 'Trash', 'Noise', 'Water'], a: 0, e: 'Cars do not move quickly in the morning.' },
                    { k: 'mcq', q: 'What is the solution for traffic near schools?', o: ['Take the school bus instead of cars', 'Buy more cars', 'Leave the car engines running', 'Walk on the road'], a: 0, e: 'Fewer cars means less traffic.' },
                    { k: 'mcq', q: 'What is the best way to reduce traffic?', o: ['Walk or cycle for short distances', 'Buy a car for each member of the family', 'Leave the car engines running', 'Drive faster'], a: 0, e: 'The book gives walking and cycling as the best answer.' },
                    { k: 'tf', q: 'Throwing trash on the ground makes the streets clean.', a: false, e: 'It makes them dirty.' },
                    { k: 'tf', q: 'Ali\'s street has new bins and everyone uses them.', a: true, e: 'Now his street is very clean.' },
                    { k: 'fill', q: 'Some people don\'t put ... in bins, so the streets look dirty.', a: 'trash', e: 'Trash on the ground makes the street dirty.' },
                    { k: 'why', q: 'How can a community solve the trash problem?', a: 'By putting bins everywhere, using them and not throwing trash on the ground, like Ali\'s neighbours did.' },
                ],
            },
            {
                id: 'u2l3',
                n: 'Lesson 3',
                title: 'Language in use: Negatives and Questions',
                titleAr: 'النفي والاستفهام في المضارع البسيط',
                terms: [
                    { t: 'don\'t / doesn\'t', d: 'the words we use to make the present simple negative' },
                    { t: 'do / does', d: 'the words we put at the start of a present simple question' },
                ],
                secs: [
                    { h: 'Negative', p: [
                        'We use don\'t (do not) with I, you, we, they or a plural noun: Cars don\'t move quickly in the morning.',
                        'We use doesn\'t (does not) with he, she, it or a singular noun: She doesn\'t need to use cars every day.',
                    ] },
                    { h: 'Questions', p: [
                        'We use do with I, you, we, they: Do you know how to solve this problem?',
                        'We use does with he, she, it: Does your street have this problem?',
                    ] },
                ],
                qs: [
                    { k: 'fill', q: 'She ... like pollution. (negative)', a: 'doesn\'t', e: 'With she we use doesn\'t + infinitive.' },
                    { k: 'fill', q: 'They ... use trash bins. (negative)', a: 'don\'t', e: 'With they we use don\'t.' },
                    { k: 'fill', q: '... he take the bus to school?', a: 'Does', e: 'With he the question starts with Does.' },
                    { k: 'fill', q: '... cars move quickly in the morning?', a: 'Do', e: 'Cars is plural, so we use Do.' },
                    { k: 'mcq', q: 'Choose the correct negative sentence.', o: ['She doesn\'t like pollution.', 'She don\'t like pollution.', 'She doesn\'t likes pollution.', 'She not like pollution.'], a: 0, e: 'Doesn\'t + infinitive.' },
                    { k: 'mcq', q: 'Choose the correct question.', o: ['Does your street have this problem?', 'Do your street has this problem?', 'Does your street has this problem?', 'Your street does have this problem?'], a: 0, e: 'Does + subject + infinitive.' },
                    { k: 'tf', q: 'We use don\'t with he, she and it.', a: false, e: 'We use doesn\'t with he, she and it.' },
                ],
            },
            {
                id: 'u2l4',
                n: 'Lesson 4',
                title: 'Phonics and Prefixes: /f/ and /v/',
                titleAr: 'أصوات f و v والسوابق',
                terms: [
                    { t: 'prefix', d: 'a small group of letters added to the beginning of a word to change its meaning' },
                    { t: 'dis-, il-, ir-', d: 'prefixes that mean not or the opposite' },
                ],
                secs: [
                    { h: 'The two sounds', p: [
                        'The /f/ sound: frog, forest, factory, flag. The /v/ sound: van, violin, view, vest.',
                    ] },
                    { h: 'Prefixes', p: [
                        'dis- means not or the opposite: like becomes dislike. il- means not: legal becomes illegal. ir- means not: regular becomes irregular.',
                        'So appear becomes disappear, logical becomes illogical, responsible becomes irresponsible, honest becomes dishonest, legal becomes illegal and relevant becomes irrelevant.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'Which word has the /v/ sound?', o: ['van', 'frog', 'flag', 'factory'], a: 0, e: 'Van starts with /v/.' },
                    { k: 'mcq', q: 'Which word has the /f/ sound?', o: ['forest', 'violin', 'vest', 'view'], a: 0, e: 'Forest starts with /f/.' },
                    { k: 'mcq', q: 'What Omar says is ... . It doesn\'t make sense.', o: ['illogical', 'appear', 'dishonest', 'dislike'], a: 0, e: 'Illogical means it does not make sense.' },
                    { k: 'mcq', q: 'The teacher says my question is ... to the lesson.', o: ['irrelevant', 'legal', 'appear', 'irresponsible'], a: 0, e: 'Irrelevant means not related to the lesson.' },
                    { k: 'fill', q: 'It is ... to drive here. (legal)', a: 'illegal', e: 'The opposite of legal is illegal.' },
                    { k: 'fill', q: 'He ... loud noise. (like)', a: 'dislikes', e: 'The opposite of like is dislike.' },
                    { k: 'fill', q: 'The verb see has an ... past form. (regular)', a: 'irregular', e: 'Irregular means not regular.' },
                    { k: 'mcq', q: 'The students are ... . Their classroom is very dirty.', o: ['irresponsible', 'dishonest', 'illogical', 'irrelevant'], a: 0, e: 'Not taking care of the classroom is irresponsible.' },
                ],
            },
            {
                id: 'u2l5',
                n: 'Lesson 5',
                title: 'The Delta and Upper Egypt',
                titleAr: 'الدلتا والصعيد',
                terms: [
                    { t: 'the Delta', d: 'the region in the north of Egypt' },
                    { t: 'Upper Egypt', d: 'the region in the south of Egypt' },
                    { t: 'galabeya', d: 'a long traditional Egyptian robe' },
                ],
                secs: [
                    { h: 'The Delta', p: [
                        'Egypt has two special regions: the Delta in the north and Upper Egypt in the south. Each region has its traditions and culture.',
                        'In the Delta people celebrate the Spring Festival with colourful decorations and special foods. Farmers grow rice and cotton, many people work in factories and make beautiful crafts, and women are known for making clothes.',
                    ] },
                    { h: 'Upper Egypt', p: [
                        'In Upper Egypt people celebrate the sugar cane harvest with big festivals. They make pottery and weave colourful carpets by hand, and families sing traditional songs and tell old stories.',
                        'In places like Nubia the houses are painted in bright colours and have special designs. Men in both regions wear galabeyas, and in Upper Egypt they sometimes wear turbans.',
                        'Even with these differences, the two places share many traditions, and Egyptians are proud of their culture and love to celebrate it together.',
                    ] },
                ],
                qs: [
                    { k: 'tf', q: 'Upper Egypt is in the south.', a: true, e: 'The Delta is in the north and Upper Egypt in the south.' },
                    { k: 'tf', q: 'People grow sugar cane in the Delta.', a: false, e: 'Upper Egypt celebrates the sugar cane harvest.' },
                    { k: 'tf', q: 'Houses are painted in bright colours in Nubia.', a: true, e: 'They also have special designs.' },
                    { k: 'mcq', q: 'The two regions of Egypt are ...', o: ['Upper Egypt and the Delta', 'Cairo and Alexandria', 'the desert and the Nile', 'the Red Sea and the Mediterranean Sea'], a: 0, e: 'North is the Delta, south is Upper Egypt.' },
                    { k: 'mcq', q: 'People in Upper Egypt celebrate ...', o: ['the sugar cane harvest', 'the Spring Festival', 'the cotton harvest', 'the rice festival'], a: 0, e: 'The sugar cane harvest is celebrated with big festivals.' },
                    { k: 'mcq', q: 'Farmers in the Delta grow ...', o: ['rice and cotton', 'sugar cane and pottery', 'carpets and clothes', 'bananas and tea'], a: 0, e: 'The Delta grows rice and cotton.' },
                    { k: 'mcq', q: 'Egyptians are proud of their ... and they love to celebrate together.', o: ['culture', 'songs', 'carpets', 'factories'], a: 0, e: 'The text closes with pride in Egyptian culture.' },
                    { k: 'why', q: 'What do the two regions share?', a: 'They share many of the same traditions, like wearing galabeyas, and both are proud of their Egyptian culture.' },
                ],
            },
            {
                id: 'u2l6',
                n: 'Lesson 6',
                title: 'Writing: A Diary Entry',
                titleAr: 'كتابة: يوميات',
                terms: [
                    { t: 'diary entry', d: 'a short text you write about your day, with the date and a greeting' },
                    { t: 'closing', d: 'how you finish your diary: Yours truly, and your name' },
                ],
                secs: [
                    { h: 'How to write a diary entry', p: [
                        'Start with the date at the top of your page. Then write a greeting: Dear diary, or Hello diary.',
                        'Add details: who you talked to, what you heard and how you felt. Finish with a closing: Yours truly, and your name.',
                    ] },
                    { h: 'The diary in the book', p: [
                        'On March 15, 2025 a boy writes that his grandpa told him amazing stories about their community\'s history. Fifty years ago the neighbourhood was very different: where the big supermarket stands now there was a beautiful old market with wooden stalls, and instead of tall buildings there were small houses with beautiful gardens.',
                        'There was even a small train station where the park is now. Grandpa showed him old photos, and he saw the old school that still stands today, which people built together many years ago. It makes him proud to know his community has such a rich history.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'What did the neighbourhood look like 50 years ago?', o: ['Small houses with beautiful gardens', 'Tall buildings and busy streets', 'Big shopping malls and lots of cars', 'Quiet farms and lots of animals'], a: 0, e: 'The diary describes small houses with gardens.' },
                    { k: 'mcq', q: 'What did the community do together many years ago?', o: ['They built the school', 'They built the supermarket', 'They built the park', 'They built the library'], a: 0, e: 'People helped to build the old school together.' },
                    { k: 'mcq', q: 'What is in the place of the old market now?', o: ['A big supermarket', 'A train station', 'A park', 'A school'], a: 0, e: 'The big supermarket stands where the old market was.' },
                    { k: 'mcq', q: 'How does a diary entry start?', o: ['With the date', 'With the closing', 'With a picture', 'With a list'], a: 0, e: 'The date goes at the top of the page.' },
                    { k: 'mcq', q: 'How does a diary entry end?', o: ['Yours truly, and your name', 'The date', 'A question', 'A title'], a: 0, e: 'That is the closing.' },
                    { k: 'tf', q: 'There was a small train station where the park is now.', a: true, e: 'The diary says so.' },
                    { k: 'fill', q: 'A diary usually starts with a greeting such as "Dear ...".', a: 'diary', e: 'Dear diary, or Hello diary.' },
                ],
            },
            {
                id: 'u2l7',
                n: 'Lesson 7',
                title: 'Making a Poster',
                titleAr: 'عمل بوستر',
                terms: [
                    { t: 'poster', d: 'a large page with a title, pictures and short text about one idea' },
                    { t: 'air pollution', d: 'dirty air caused by smoke and cars' },
                ],
                secs: [
                    { h: 'Stop air pollution', p: [
                        'The poster in the book is called Let\'s Stop Air Pollution. Its solutions are: walk or cycle to school, and plant trees in your community.',
                        'To make your own poster: choose a problem in your community, find information for your poster, then design it. Your poster should have a clear title, pictures or drawings and 2-3 solutions.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'Which solution stops air pollution?', o: ['Walk or cycle to school', 'Leave car engines running', 'Burn trash', 'Use more cars'], a: 0, e: 'Walking and cycling mean fewer cars and cleaner air.' },
                    { k: 'mcq', q: 'How many solutions should your poster have?', o: ['2-3 solutions', 'One solution', 'Ten solutions', 'No solutions'], a: 0, e: 'The book asks for 2-3 solutions.' },
                    { k: 'tf', q: 'A poster needs a clear title and pictures or drawings.', a: true, e: 'Both are part of a good poster.' },
                    { k: 'tf', q: 'Planting trees makes air pollution worse.', a: false, e: 'Trees help clean the air.' },
                    { k: 'fill', q: 'The poster in the book is called "Let\'s Stop Air ...".', a: 'Pollution', e: 'Let\'s Stop Air Pollution.' },
                    { k: 'mcq', q: 'What is the first step in making a poster?', o: ['Choose a problem in your community', 'Draw the pictures', 'Write your name', 'Print it'], a: 0, e: 'Choose the problem first.' },
                ],
            },
        ],
    },
    {
        n: 3,
        title: 'Animals In Our World',
        blurb: 'Animal words and habits, a day at the forest park, taking care of animals, comparative adjectives, The Old Lion and The Fox, consonant blends and a research report',
        lessons: [
            {
                id: 'u3l1',
                n: 'Lesson 1',
                title: "Let's Meet the Animals",
                titleAr: 'نتعرف على الحيوانات',
                terms: [
                    { t: 'trunk', d: 'the long nose of an elephant' },
                    { t: 'striped', d: 'having lines of different colours, like a zebra' },
                    { t: 'hunt', d: 'to look for and catch animals for food' },
                ],
                secs: [
                    { h: 'Animal words', p: [
                        'The giraffe is tall and has a long neck. It eats leaves from tall trees.',
                        'The bear has thick fur and sharp claws. It catches fish.',
                        'The monkey is small and has a long tail. It climbs trees.',
                        'The zebra has a striped coat. It runs in groups.',
                        'The lion has yellow fur. It hunts animals at night.',
                        'The elephant is big and gray. It uses its trunk to spray water on its body.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'Which animal uses its trunk to spray water on its body?', o: ['The elephant', 'The bear', 'The monkey', 'The zebra'], a: 0, e: 'The elephant is big and gray with a trunk.' },
                    { k: 'mcq', q: 'Which animal has a striped coat and runs in groups?', o: ['The zebra', 'The lion', 'The bear', 'The giraffe'], a: 0, e: 'Striped coat and groups are the zebra.' },
                    { k: 'mcq', q: 'Which animal catches fish with sharp claws?', o: ['The bear', 'The giraffe', 'The elephant', 'The monkey'], a: 0, e: 'The bear has thick fur and sharp claws.' },
                    { k: 'mcq', q: 'Which animal hunts at night and has yellow fur?', o: ['The lion', 'The zebra', 'The monkey', 'The elephant'], a: 0, e: 'The lion hunts at night.' },
                    { k: 'tf', q: 'The giraffe eats leaves from tall trees.', a: true, e: 'Its long neck helps it reach high leaves.' },
                    { k: 'fill', q: 'The monkey has a long ... and climbs trees.', a: 'tail', e: 'A long tail helps it climb.' },
                    { k: 'mcq', q: 'The elephant has a ... trunk.', o: ['long', 'striped', 'heavy', 'short'], a: 0, e: 'The trunk is long.' },
                ],
            },
            {
                id: 'u3l2',
                n: 'Lesson 2',
                title: 'A Day at the Forest Park',
                titleAr: 'يوم في حديقة الغابة',
                terms: [
                    { t: 'forest guide', d: 'a person who shows visitors the animals in a forest park' },
                    { t: 'visitors', d: 'the people who come to see a place' },
                ],
                secs: [
                    { h: 'Omar and Nadia', p: [
                        'Omar asks Nadia what her dad does at the forest park. He works as a forest guide and shows visitors the animals.',
                        'Nadia sometimes goes with him. Visitors see elephants drinking water and monkeys climbing. They also see lions and giraffes.',
                        'Lions often hunt at night and sleep during the day, and giraffes eat leaves from tall trees. Nadia knows all of this because she watches a TV programme about animals.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'What does Nadia\'s dad do at the forest park?', o: ['He is a forest guide', 'He is a vet', 'He drives a bus', 'He sells tickets'], a: 0, e: 'He shows visitors the animals.' },
                    { k: 'mcq', q: 'Does Nadia always go with her dad?', o: ['No, sometimes', 'Yes, every day', 'Never', 'Only in summer'], a: 0, e: 'She says: Sometimes.' },
                    { k: 'mcq', q: 'When do lions often hunt?', o: ['At night', 'In the morning', 'At noon', 'In the afternoon'], a: 0, e: 'Lions hunt at night and sleep during the day.' },
                    { k: 'mcq', q: 'What do giraffes eat?', o: ['Leaves from tall trees', 'Fish', 'Grass only', 'Fruit'], a: 0, e: 'Their long necks reach tall trees.' },
                    { k: 'mcq', q: 'The elephant ... lots of water.', o: ['drinks', 'climbs', 'catches', 'runs'], a: 0, e: 'Visitors see elephants drinking water.' },
                    { k: 'tf', q: 'Monkeys climb trees.', a: true, e: 'Visitors see monkeys climbing.' },
                    { k: 'fill', q: 'The bear ... fish.', a: 'catches', e: 'The bear catches fish with its claws.' },
                ],
            },
            {
                id: 'u3l3',
                n: 'Lesson 3',
                title: 'Taking Care of Animals',
                titleAr: 'العناية بالحيوانات',
                terms: [
                    { t: 'vet', d: 'a doctor for animals' },
                    { t: 'forest officers', d: 'people who protect wild animals and their homes' },
                    { t: 'owners', d: 'the people who have a pet at home' },
                ],
                secs: [
                    { h: 'Helping animals', p: [
                        'Animals need our help to stay healthy and safe. Some animals live in the wild, while others live in zoos or homes. Each animal needs special care to live well.',
                        'Zoo animals need special attention. Elephants need bigger spaces than monkeys to move around, lions eat a lot of food to stay stronger than other animals, and giraffes need taller trees to reach their food. Vets often check their health.',
                        'Wild animals face different challenges. Their homes are getting smaller because of new cities, and they need clean water and safe places to live. Forest officers now work harder than before to protect these animals and their homes.',
                        'Pets need daily care from their owners: dogs need exercise, rabbits eat fresh vegetables and are healthier than other animals, and birds need cleaner cages. Everyone can help protect animals in simple ways, and small acts of kindness make our world better.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'Elephants need ... than monkeys.', o: ['bigger spaces', 'smaller spaces', 'cleaner water', 'taller trees'], a: 0, e: 'They need bigger spaces to move around.' },
                    { k: 'mcq', q: 'Wild animals need ... and safe homes to live well.', o: ['clean water', 'bigger cities', 'hotter food', 'smaller cages'], a: 0, e: 'Clean water and safe places are their needs.' },
                    { k: 'mcq', q: 'Pets need ... care from their owners.', o: ['daily', 'weekly', 'monthly', 'yearly'], a: 0, e: 'Pets need daily care.' },
                    { k: 'mcq', q: 'Everyone can help protect animals by ...', o: ['showing kindness and caring for them', 'keeping them in zoos', 'avoiding them', 'feeding them once a week'], a: 0, e: 'Small acts of kindness help animals.' },
                    { k: 'mcq', q: 'Who often checks zoo animals\' health?', o: ['Vets', 'Owners', 'Forest officers', 'Visitors'], a: 0, e: 'Vets check their health.' },
                    { k: 'tf', q: 'Wild animals\' homes are getting smaller because of new cities.', a: true, e: 'New cities take their space.' },
                    { k: 'why', q: 'Why is being kind to animals important?', a: 'Because it makes their lives happier and healthier, and it teaches us to be better people.' },
                ],
            },
            {
                id: 'u3l4',
                n: 'Lesson 4',
                title: 'Language in use: Comparative Adjectives',
                titleAr: 'صفة المقارنة',
                terms: [
                    { t: 'comparative', d: 'the form of an adjective we use to compare two things, usually with -er and than' },
                    { t: 'doubling', d: 'big becomes bigger: we double the last consonant' },
                ],
                secs: [
                    { h: 'How to compare', p: [
                        'We use comparative adjectives to compare two people, things or animals.',
                        'Add -er to short adjectives: short becomes shorter, clean becomes cleaner. A zebra is shorter than a giraffe.',
                        'If the adjective ends in a vowel and a consonant, double the consonant: big becomes bigger. Bears are bigger than dogs.',
                        'If it ends in -e, add -r: safe becomes safer. If it ends in a consonant and -y, change y to i: healthy becomes healthier.',
                    ] },
                ],
                qs: [
                    { k: 'fill', q: 'Elephants are ... (big) than monkeys.', a: 'bigger', e: 'Big doubles the consonant: bigger.' },
                    { k: 'fill', q: 'The weather today is ... (cold) than yesterday.', a: 'colder', e: 'Cold takes -er.' },
                    { k: 'fill', q: 'He is ... (tall) than his brother.', a: 'taller', e: 'Tall takes -er.' },
                    { k: 'fill', q: 'Marwa is ... (lazy) than her sister.', a: 'lazier', e: 'Consonant + y changes to i: lazier.' },
                    { k: 'mcq', q: 'Cats are ... than lions.', o: ['safer', 'safeer', 'more safe', 'safest'], a: 0, e: 'Adjectives ending in -e add only -r.' },
                    { k: 'mcq', q: 'Rabbits are ... than other animals.', o: ['healthier', 'healthyer', 'more healthy', 'healthy'], a: 0, e: 'Healthy changes to healthier.' },
                    { k: 'mcq', q: 'Which sentence compares two animals?', o: ['A zebra is shorter than a giraffe.', 'A zebra is short.', 'The zebra is the shortest.', 'Zebras are animals.'], a: 0, e: 'Than shows a comparison between two.' },
                ],
            },
            {
                id: 'u3l5',
                n: 'Lesson 5',
                title: 'The Old Lion and The Fox',
                titleAr: 'الأسد العجوز والثعلب',
                terms: [
                    { t: 'pretended', d: 'acted like something was true when it was not' },
                    { t: 'footprints', d: 'marks left by feet' },
                    { t: 'moral', d: 'the lesson a story teaches us' },
                ],
                secs: [
                    { h: 'The story', p: [
                        'Once there was an old lion who could not hunt anymore. He was too weak to catch animals for food, so he thought of a clever trick.',
                        'The lion went into his cave and pretended to be very sick. He lay down and called out that he was sick and asked the animals to visit him before he died. Many animals went into the cave, but none of them came out, because the lion was catching and eating each visitor.',
                        'A wise fox came near the cave. He saw many footprints going in, but none coming out. He stood at the entrance and asked the lion how he was feeling. The lion invited him in, but the fox said: Thank you, but I can see that many animals went into your cave and none came out. I learn from the mistakes of others!',
                        'And the wise fox ran away safely, laughing at the lion\'s trick.',
                    ] },
                    { h: 'The moral', p: [
                        'Many stories have a moral: the lesson a story teaches us. It helps us understand what is right and what is wrong. This story teaches us to learn from the mistakes of others.',
                    ] },
                ],
                qs: [
                    { k: 'tf', q: 'The lion was young and strong.', a: false, e: 'He was old and too weak to hunt.' },
                    { k: 'tf', q: 'The lion pretended to be sick.', a: true, e: 'That was his clever trick.' },
                    { k: 'tf', q: 'The fox went into the cave.', a: false, e: 'He saw the footprints and stayed outside.' },
                    { k: 'tf', q: 'Many animals came out of the cave after visiting the lion.', a: false, e: 'None of them came out.' },
                    { k: 'mcq', q: 'Why did the lion trick the animals?', o: ['He was too weak to hunt and needed food', 'He wanted friends', 'He was bored', 'He wanted to help them'], a: 0, e: 'He could not hunt anymore.' },
                    { k: 'mcq', q: 'What made the fox wiser than the other animals?', o: ['He noticed the footprints went in but not out', 'He was stronger', 'He was faster', 'He knew the lion'], a: 0, e: 'The one-way footprints warned him.' },
                    { k: 'mcq', q: 'The marks left by feet are called ...', o: ['footprints', 'caves', 'morals', 'tricks'], a: 0, e: 'Footprints are marks left by feet.' },
                    { k: 'why', q: 'What is the moral of the story?', a: 'We should learn from the mistakes of others: the fox saw what happened to the other animals and did not go into the cave.' },
                ],
            },
            {
                id: 'u3l6',
                n: 'Lesson 6',
                title: 'Phonics: Consonant Blends',
                titleAr: 'أصوات الحروف المتصلة',
                terms: [
                    { t: 'blend', d: 'when you join two or more sounds together, like /fr/ in frog' },
                ],
                secs: [
                    { h: 'Blends in the book', p: [
                        'When you blend, you join two or more sounds together. The book practises the blends /fr/, /dr/, /pl/ and /ft/.',
                        'Examples: frog, forest, flag, drum, draw, plant, plan, craft, gift.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'Which word begins with the blend /fr/?', o: ['frog', 'drum', 'plant', 'gift'], a: 0, e: 'Frog starts with /fr/.' },
                    { k: 'mcq', q: 'Which word begins with the blend /pl/?', o: ['plant', 'frog', 'draw', 'craft'], a: 0, e: 'Plant starts with /pl/.' },
                    { k: 'mcq', q: 'Which word ends with the blend /ft/?', o: ['gift', 'frog', 'drum', 'plan'], a: 0, e: 'Gift ends with /ft/.' },
                    { k: 'mcq', q: 'A blend is ...', o: ['two or more sounds joined together', 'a vowel', 'a prefix', 'a full sentence'], a: 0, e: 'That is the definition in the book.' },
                    { k: 'tf', q: 'The word drum begins with the blend /dr/.', a: true, e: 'Drum starts with /dr/.' },
                    { k: 'fill', q: 'The word ... begins with the blend /fr/ and means a small jumping animal.', a: 'frog', e: 'A frog is a small jumping animal.' },
                ],
            },
            {
                id: 'u3l7',
                n: 'Lesson 7',
                title: 'A Research Report: Endangered Animals',
                titleAr: 'تقرير بحثي عن الحيوانات المهددة',
                terms: [
                    { t: 'endangered', d: 'in danger of disappearing' },
                    { t: 'introduction', d: 'the first part of a report, where you describe your animal' },
                    { t: 'conclusion', d: 'the last part of a report, where you say what happens if we do not help' },
                ],
                secs: [
                    { h: 'A good report has', p: [
                        'A good report has a clear title and an introduction. In the introduction you write and describe the animal you chose.',
                        'Then paragraph 1 says why the animal is endangered, paragraph 2 says how we help it, and the conclusion says what will happen if we do not save it.',
                        'Ask yourself: why should we protect animals? Then plan a research project about a forest animal.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'What does a good report start with?', o: ['A clear title', 'A conclusion', 'A picture', 'A question'], a: 0, e: 'A clear title comes first.' },
                    { k: 'mcq', q: 'What do you write in the introduction?', o: ['A description of the animal you chose', 'The conclusion', 'Your name only', 'A list of questions'], a: 0, e: 'The introduction describes the animal.' },
                    { k: 'mcq', q: 'What does the conclusion say?', o: ['What will happen if we do not save the animal', 'Why the animal is big', 'Where you live', 'How to draw the animal'], a: 0, e: 'The conclusion looks at the future.' },
                    { k: 'mcq', q: 'Endangered means ...', o: ['in danger of disappearing', 'very big', 'very fast', 'living in a zoo'], a: 0, e: 'Endangered animals may disappear.' },
                    { k: 'tf', q: 'Paragraph 2 of the report says how we help the animal.', a: true, e: 'Paragraph 1 says why it is endangered.' },
                    { k: 'why', q: 'Why should we protect animals?', a: 'Because animals need clean water, safe homes and care, and if we do not protect them they may disappear.' },
                ],
            },
        ],
    },
    {
        n: 4,
        title: 'Egypt, My Homeland',
        blurb: 'Famous places in Egypt, a tour with Ali, places in our city, prepositions of place, numbers up to a billion, /p/ and /b/, a blog post and a travel leaflet',
        lessons: [
            {
                id: 'u4l1',
                n: 'Lesson 1',
                title: 'Famous Places in Egypt',
                titleAr: 'أماكن مشهورة في مصر',
                terms: [
                    { t: 'Pyramids', d: 'the giant stone buildings near Cairo that people built long ago' },
                    { t: 'oasis', d: 'a place in the desert where there is water and trees' },
                    { t: 'bazaar', d: 'a busy market where people buy gifts and things' },
                ],
                secs: [
                    { h: 'Places to know', p: [
                        'In which country can you find the Pyramids of Giza? In Egypt.',
                        'The Siwa Oasis has lots of trees and water. The Nile River is a very long river in Egypt. The Cairo Tower is very tall and we can see Cairo from the top.',
                        'We go to Khan Al-Khalili Bazaar to buy gifts, and the Egyptian Museum is full of history and treasures. People used giant stones to build the Pyramids.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'The Siwa ... has lots of trees and water.', o: ['Oasis', 'Tower', 'Museum', 'Bazaar'], a: 0, e: 'An oasis has water and trees in the desert.' },
                    { k: 'mcq', q: 'The ... River is a very long river in Egypt.', o: ['Nile', 'Cairo', 'Siwa', 'Sinai'], a: 0, e: 'The Nile is the long river of Egypt.' },
                    { k: 'mcq', q: 'The Cairo ... is very tall. We can see Cairo from the top.', o: ['Tower', 'Museum', 'Oasis', 'Bazaar'], a: 0, e: 'The Cairo Tower is tall.' },
                    { k: 'mcq', q: 'We go to Khan Al-Khalili to ...', o: ['buy gifts', 'ride camels', 'see the sea', 'climb mountains'], a: 0, e: 'It is a busy bazaar.' },
                    { k: 'mcq', q: 'Which place is a busy market?', o: ['Khan Al-Khalili Bazaar', 'The Pyramids', 'The Nile River', 'The Egyptian Museum'], a: 0, e: 'A bazaar is a market.' },
                    { k: 'mcq', q: 'We get water from ...', o: ['the Nile River', 'the Egyptian Museum', 'the Cairo Tower', 'the bazaar'], a: 0, e: 'The Nile gives Egypt its water.' },
                    { k: 'tf', q: 'The Egyptian Museum is full of history and treasures.', a: true, e: 'It has many treasures to see.' },
                ],
            },
            {
                id: 'u4l2',
                n: 'Lesson 2',
                title: 'Exploring Egypt with Ali',
                titleAr: 'نستكشف مصر مع علي',
                terms: [
                    { t: 'tour guide', d: 'a person who shows visitors the famous places' },
                    { t: 'tourists', d: 'people who travel to visit a place' },
                    { t: 'treasures', d: 'valuable and beautiful old things' },
                ],
                secs: [
                    { h: 'At the Pyramids', p: [
                        'Ali works as a tour guide in Egypt and welcomes John, who is visiting Egypt for the first time.',
                        'The Pyramids are very nice and tourists take many pictures there. John asks if he can ride a camel, and Ali says yes: many people ride camels near the Pyramids.',
                        'After the Pyramids they can visit the Egyptian Museum, which has many treasures and history. Then they can go to Khan Al-Khalili to buy gifts.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'Who is Ali?', o: ['A tour guide in Egypt', 'A tourist from England', 'A teacher', 'A doctor'], a: 0, e: 'He says: I work as a tour guide in Egypt.' },
                    { k: 'mcq', q: 'What do tourists do at the Pyramids?', o: ['They take many pictures', 'They swim', 'They buy clothes', 'They sleep'], a: 0, e: 'Tourists take many pictures there.' },
                    { k: 'mcq', q: 'What will Ali and John visit after the Pyramids?', o: ['The Egyptian Museum', 'The Cairo Tower', 'The Nile', 'Siwa Oasis'], a: 0, e: 'It has many treasures and history.' },
                    { k: 'mcq', q: 'Where will they go to buy gifts?', o: ['Khan Al-Khalili', 'The museum', 'The Pyramids', 'The airport'], a: 0, e: 'Khan Al-Khalili is a bazaar for gifts.' },
                    { k: 'mcq', q: 'Can John ride a camel near the Pyramids?', o: ['Yes, many people ride camels there', 'No, camels are not allowed', 'Only at night', 'Only in the museum'], a: 0, e: 'Ali says it is fun and many people do it.' },
                    { k: 'tf', q: 'It is John\'s first time in Egypt.', a: true, e: 'He says so when they meet.' },
                    { k: 'fill', q: 'The Egyptian Museum has many ... to see.', a: 'treasures', e: 'It has treasures and history.' },
                ],
            },
            {
                id: 'u4l3',
                n: 'Lesson 3',
                title: 'The Places We Go in Our City',
                titleAr: 'أماكن في مدينتنا',
                terms: [
                    { t: 'borrow', d: 'to take a book from the library and return it later' },
                    { t: 'post office', d: 'the place where people send letters and packages' },
                    { t: 'museum', d: 'a place with treasures that teach us about history' },
                ],
                secs: [
                    { h: 'Important places', p: [
                        'Our city has many important places that help people every day. One important place is the school: students go there to learn and meet friends, and the library has many books to read or borrow.',
                        'Another important place is the hospital, where doctors and nurses help sick people feel better. Next to the hospital is the post office, where people send letters and packages to stay connected.',
                        'The shopping mall has many stores and restaurants, and people buy things and eat there. Behind it is a museum with treasures that teach us about our history. These places make our city a great place to live.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'Why is the school important?', o: ['Students learn and meet friends there', 'People send letters there', 'Doctors work there', 'People buy food there'], a: 0, e: 'It is where students learn.' },
                    { k: 'mcq', q: 'Where can we borrow a book?', o: ['The library', 'The museum', 'The post office', 'The mall'], a: 0, e: 'The library has books to read or borrow.' },
                    { k: 'mcq', q: 'How do hospitals make people feel better?', o: ['Doctors and nurses help sick people', 'They sell medicine only', 'They send letters', 'They sell books'], a: 0, e: 'Doctors and nurses work there.' },
                    { k: 'mcq', q: 'Where do people send letters and packages?', o: ['The post office', 'The library', 'The mall', 'The museum'], a: 0, e: 'The post office keeps people connected.' },
                    { k: 'mcq', q: 'What is behind the shopping mall?', o: ['A museum', 'A school', 'A hospital', 'A post office'], a: 0, e: 'The museum is behind the mall.' },
                    { k: 'tf', q: 'The shopping mall has stores and restaurants.', a: true, e: 'People buy things and eat there.' },
                    { k: 'fill', q: 'Students can ... books from the library.', a: 'borrow', e: 'Borrow means take and return later.' },
                ],
            },
            {
                id: 'u4l4',
                n: 'Lesson 4',
                title: 'Language in use: Prepositions of Place',
                titleAr: 'حروف الجر للمكان',
                terms: [
                    { t: 'in / on', d: 'the cat is in the box, the cat is on the box' },
                    { t: 'behind / in front of', d: 'at the back of something or at its front' },
                    { t: 'between / next to', d: 'in the middle of two things, or beside one thing' },
                ],
                secs: [
                    { h: 'Where is it?', p: [
                        'Prepositions of place show where things are: in, on, in front of, behind, next to, between.',
                        'Examples from the book: the cat is in the box, the cat is on the box, the cat is in front of the box, the cat is behind the box, the cat is next to the box, the cat is between the boxes.',
                        'We use them to describe rooms too: the picture is on the wall, the cat is next to the blue chair, the toy car is under the table, the lamp is in front of the TV.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'The cat is ... the box (inside it).', o: ['in', 'on', 'behind', 'between'], a: 0, e: 'In means inside.' },
                    { k: 'mcq', q: 'The picture is ... the wall.', o: ['on', 'in', 'between', 'under'], a: 0, e: 'We say on the wall.' },
                    { k: 'mcq', q: 'I couldn\'t see the cat because it was ... the boxes.', o: ['behind', 'on', 'next to', 'in front of'], a: 0, e: 'Behind hides it from you.' },
                    { k: 'mcq', q: 'The cat is ... the two boxes.', o: ['between', 'in', 'on', 'under'], a: 0, e: 'Between is in the middle of two things.' },
                    { k: 'mcq', q: 'The lamp is ... the TV.', o: ['in front of', 'between', 'on', 'in'], a: 0, e: 'In front of means before it.' },
                    { k: 'fill', q: 'The cat is ... the box. (on top of it)', a: 'on', e: 'On means on top.' },
                    { k: 'tf', q: 'Next to means beside something.', a: true, e: 'Next to and beside mean the same.' },
                ],
            },
            {
                id: 'u4l5',
                n: 'Lesson 5',
                title: 'Numbers up to a Billion',
                titleAr: 'الأعداد حتى المليار',
                terms: [
                    { t: 'a billion', d: 'a thousand million: 1,000,000,000' },
                    { t: 'a million', d: 'a thousand thousand: 1,000,000' },
                ],
                secs: [
                    { h: 'Reading big numbers', p: [
                        'A billion is a thousand million. In 1980 the population of China reached about 1,000,000,000, which means 1 billion people.',
                        'If we need to say the number 8,199,590,341, we say: Eight billion, one hundred ninety-nine million, five hundred ninety thousand, three hundred and forty-one.',
                        '4,000 is four thousand. 73,000,000 is seventy-three million. 7,000,000,000 is seven billion.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'A billion is ...', o: ['a thousand million', 'a hundred thousand', 'a thousand', 'ten million'], a: 0, e: 'A billion = 1,000 million.' },
                    { k: 'mcq', q: '1,000,000 is ...', o: ['one million', 'one billion', 'one thousand', 'ten thousand'], a: 0, e: 'Six zeros make a million.' },
                    { k: 'tf', q: '4,000 is four thousand.', a: true, e: 'That is how we read it.' },
                    { k: 'tf', q: '7,000,000,000 is seven hundred billion.', a: false, e: 'It is seven billion.' },
                    { k: 'mcq', q: 'How do we read 73,000,000?', o: ['Seventy-three million', 'Seventy-three billion', 'Seventy-three thousand', 'Seven million'], a: 0, e: 'Million comes after thousands.' },
                    { k: 'fill', q: '8,199,590,341 starts with "Eight ...".', a: 'billion', e: 'The first group is billions.' },
                    { k: 'mcq', q: 'The population of China in 1980 reached about ...', o: ['1 billion', '1 million', '1 thousand', '10 billion'], a: 0, e: 'About 1,000,000,000 people.' },
                ],
            },
            {
                id: 'u4l6',
                n: 'Lesson 6',
                title: 'Phonics: /p/ and /b/',
                titleAr: 'صوتا p و b',
                terms: [
                    { t: '/p/', d: 'voiceless: press your lips together and blow out air, like pear' },
                    { t: '/b/', d: 'voiced: press your lips together and use your voice, like bear' },
                ],
                secs: [
                    { h: 'Voiceless and voiced', p: [
                        'The letter p is voiceless. To say it, press your lips together and blow out air.',
                        'The letter b is voiced. To say it, press your lips together and use your voice.',
                        'Pairs in the book: bear and pear, pin and bin, pond and bond, beak and peak, ban and pan, bat and pat.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'Which word starts with /b/?', o: ['bear', 'pear', 'pan', 'pond'], a: 0, e: 'Bear is voiced: /b/.' },
                    { k: 'mcq', q: 'Which word starts with /p/?', o: ['pear', 'bear', 'bin', 'bat'], a: 0, e: 'Pear is voiceless: /p/.' },
                    { k: 'mcq', q: 'The ducks swim in the ...', o: ['pond', 'bond', 'bin', 'peak'], a: 0, e: 'Pond starts with /p/.' },
                    { k: 'mcq', q: 'We throw our trash in the ...', o: ['bin', 'pin', 'pan', 'pat'], a: 0, e: 'Bin starts with /b/.' },
                    { k: 'tf', q: 'The letter b is voiced.', a: true, e: 'We use our voice for /b/.' },
                    { k: 'tf', q: 'The letter p is voiced.', a: false, e: 'The letter p is voiceless.' },
                    { k: 'fill', q: 'Mom cooks eggs in the ... .', a: 'pan', e: 'Pan starts with /p/.' },
                ],
            },
            {
                id: 'u4l7',
                n: 'Lesson 7',
                title: 'Writing: A Blog Post and a Leaflet',
                titleAr: 'كتابة: تدوينة وبروشور',
                terms: [
                    { t: 'blog post', d: 'a short text on the internet about a place or an experience' },
                    { t: 'leaflet', d: 'a small page that gives information and invites people to visit a place' },
                    { t: 'call to action', d: 'an invitation at the end of a leaflet, like Book now' },
                ],
                secs: [
                    { h: 'A good blog has', p: [
                        'A good blog post has a clear title, the writer\'s name, a date, pictures or drawings, interesting details and descriptive words.',
                        'Tarek\'s blog post is called A Visit to St. Catherine Mountain, dated March 15, 2024. Many tourists visit St. Catherine Mountain in South Sinai, Egypt. They wake up early to climb and wear warm clothes because it is cold.',
                        'Along the way they see colourful rocks and small plants, and some take pictures. At the top they visit the old monastery and learn about its history. St. Catherine is a popular place for nature, adventure and fun with friends and family.',
                    ] },
                    { h: 'A leaflet', p: [
                        'A leaflet has a main heading (the big title at the top), sub-headings (the smaller titles), images, a detailed description with reasons to visit and advice on what to expect, and a call to action such as Book now.',
                        'The leaflet in the book is Welcome to the Siwa Oasis! Its sub-headings are Places to see (Salt Lake, Desert sunset), Local food (sweet dates, good olive oil) and What to wear (summer clothes in the day, a jacket at night).',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'Where is St. Catherine Mountain?', o: ['South Sinai, Egypt', 'North Egypt', 'Cairo, Egypt', 'Siwa'], a: 0, e: 'The blog says South Sinai.' },
                    { k: 'mcq', q: 'What do tourists do at the old monastery?', o: ['They learn about its history', 'They sleep', 'They play football', 'They swim'], a: 0, e: 'They learn about history there.' },
                    { k: 'mcq', q: 'How is the weather in the morning?', o: ['Cold', 'Hot', 'Rainy', 'Windy and warm'], a: 0, e: 'Tourists wear warm clothes because it is cold.' },
                    { k: 'mcq', q: 'What tells readers what the blog post is about?', o: ['The title', 'The date', 'The pictures', 'The name'], a: 0, e: 'The title names the topic.' },
                    { k: 'mcq', q: 'What is a call to action in a leaflet?', o: ['An invitation like Book now', 'A sub-heading', 'A picture', 'A phone number only'], a: 0, e: 'It invites the reader to act.' },
                    { k: 'mcq', q: 'In the Siwa leaflet, what should you wear at night?', o: ['A jacket', 'Summer clothes', 'A coat and boots', 'Nothing special'], a: 0, e: 'Summer clothes in the day, a jacket at night.' },
                    { k: 'tf', q: 'A good blog post has a title, a writer\'s name and a date.', a: true, e: 'They are the first three points in the book.' },
                    { k: 'why', q: 'Why do people visit places like St. Catherine Mountain?', a: 'Because they are popular places for nature, adventure and fun with friends and family, and people learn about history and enjoy the natural world.' },
                ],
            },
        ],
    },
    {
        n: 5,
        title: 'A Day at Work',
        blurb: 'Jobs and uniforms, four amazing jobs, superlative adjectives, the story of the carpenter Sami, the silent e, and writing a non-fiction text about a real job',
        lessons: [
            {
                id: 'u5l1',
                n: 'Lesson 1',
                title: 'Jobs and Uniforms',
                titleAr: 'المهن والزي الرسمي',
                terms: [
                    { t: 'uniform', d: 'the special clothes people wear for their job' },
                    { t: 'helmet', d: 'a hard hat that protects the head' },
                    { t: 'vest', d: 'a short piece of clothing without sleeves, worn over other clothes' },
                ],
                secs: [
                    { h: 'Who wears what?', p: [
                        'A doctor wears a white coat. A nurse wears a white uniform and a cap.',
                        'An engineer wears a yellow helmet and a vest. A firefighter wears a blue uniform and a red helmet.',
                        'A police officer wears a blue uniform and a cap.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'A doctor wears a ...', o: ['white coat', 'red helmet', 'yellow vest', 'blue cap'], a: 0, e: 'The white coat is the doctor\'s uniform.' },
                    { k: 'mcq', q: 'A nurse wears a white uniform and a ...', o: ['cap', 'helmet', 'vest', 'jacket'], a: 0, e: 'The nurse wears a white uniform and a cap.' },
                    { k: 'mcq', q: 'Who wears a yellow helmet and a vest?', o: ['An engineer', 'A nurse', 'A doctor', 'A police officer'], a: 0, e: 'Engineers wear a yellow helmet and a vest.' },
                    { k: 'mcq', q: 'Who wears a blue uniform and a red helmet?', o: ['A firefighter', 'A doctor', 'A teacher', 'A nurse'], a: 0, e: 'The firefighter wears a red helmet.' },
                    { k: 'mcq', q: 'A police officer wears a blue uniform and a ...', o: ['cap', 'red helmet', 'white coat', 'vest'], a: 0, e: 'The police officer wears a blue cap.' },
                    { k: 'tf', q: 'A helmet protects the head.', a: true, e: 'That is why firefighters wear one.' },
                    { k: 'fill', q: 'People wear a special ... for their job.', a: 'uniform', e: 'The uniform shows the job.' },
                ],
            },
            {
                id: 'u5l2',
                n: 'Lesson 2',
                title: 'When I Grow Up...',
                titleAr: 'لما أكبر…',
                terms: [
                    { t: 'engineer', d: 'a person who designs new buildings and machines' },
                    { t: 'patients', d: 'the sick people a nurse or doctor cares for' },
                ],
                secs: [
                    { h: 'Ms. Hala and her students', p: [
                        'Ms. Hala talks to her students about what they want to be when they grow up.',
                        'Sara is a doctor: she wears a white coat, helps sick people and checks their health. Ali is an engineer: he wears a yellow helmet and designs new buildings.',
                        'Talia is a nurse: she wears a blue uniform, helps the doctors and cares for the patients. Omar is a firefighter: he wears a blue uniform, stops fires and saves people.',
                        'Ms. Hala says all their jobs are really important.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'What are Ms. Hala and the students talking about?', o: ['The jobs they want to do when they grow up', 'Their homework', 'The weather', 'A school trip'], a: 0, e: 'The lesson is about future jobs.' },
                    { k: 'mcq', q: 'What does a nurse do?', o: ['Helps the doctors and cares for the patients', 'Designs buildings', 'Stops fires', 'Drives a bus'], a: 0, e: 'That is Talia\'s answer.' },
                    { k: 'mcq', q: 'What does an engineer wear?', o: ['A yellow helmet', 'A white coat', 'A red helmet', 'A cap'], a: 0, e: 'Ali wears a yellow helmet.' },
                    { k: 'mcq', q: 'Why is the job of a firefighter important?', o: ['Because he stops fires and saves people', 'Because he wears a uniform', 'Because he is strong', 'Because he drives a truck'], a: 0, e: 'Saving people is the reason.' },
                    { k: 'mcq', q: 'Who designs new buildings?', o: ['An engineer', 'A nurse', 'A doctor', 'A firefighter'], a: 0, e: 'Ali designs new buildings.' },
                    { k: 'tf', q: 'Sara checks the health of sick people.', a: true, e: 'She is a doctor.' },
                    { k: 'fill', q: 'A nurse cares for the ... .', a: 'patients', e: 'Patients are the sick people in hospital.' },
                ],
            },
            {
                id: 'u5l3',
                n: 'Lesson 3',
                title: 'Four Amazing Jobs',
                titleAr: 'أربع مهن مدهشة',
                terms: [
                    { t: 'mentor', d: 'a person who helps other people learn and grow' },
                    { t: 'wildlife photographer', d: 'a person who takes pictures of wild animals' },
                    { t: 'voice-over actor', d: 'a person who makes the voices for cartoons' },
                ],
                secs: [
                    { h: 'Noha, Amr, Salma and Adel', p: [
                        'Noha is a mentor. She helps young students learn and grow, and she helps shy students become brave. When they get good marks, it makes her happy.',
                        'Amr is a wildlife photographer. He takes pictures of wild animals: he finds the biggest lions and the smallest birds, and he takes great photos in faraway places. Sometimes he waits a long time to get the best picture.',
                        'Salma works with puppets. She uses puppets to tell stories and does many shows for children. She loves seeing their big smiles and hearing their loud laughs.',
                        'Adel is a voice-over actor. He makes voices for cartoons: high voices and low voices, fast and slow, little voices for small characters and loud voices for large ones.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'What does Noha do?', o: ['She helps young students learn and grow', 'She takes photos of animals', 'She makes puppets', 'She makes voices'], a: 0, e: 'She is a mentor.' },
                    { k: 'mcq', q: 'Who takes pictures of wild animals?', o: ['Amr', 'Noha', 'Salma', 'Adel'], a: 0, e: 'Amr is a wildlife photographer.' },
                    { k: 'mcq', q: 'What is Salma\'s job?', o: ['She works with puppets and tells stories', 'She is a doctor', 'She is a photographer', 'She is a teacher'], a: 0, e: 'She does puppet shows for children.' },
                    { k: 'mcq', q: 'What does Adel do?', o: ['He makes voices for cartoons', 'He designs buildings', 'He stops fires', 'He takes photos'], a: 0, e: 'He is a voice-over actor.' },
                    { k: 'tf', q: 'Noha helps shy students become brave.', a: true, e: 'She says so in the text.' },
                    { k: 'tf', q: 'Amr needs a camera to do his job.', a: true, e: 'He takes pictures.' },
                    { k: 'fill', q: 'Salma uses ... to tell stories.', a: 'puppets', e: 'Puppets are her tool.' },
                    { k: 'why', q: 'Why do these people enjoy their jobs?', a: 'Because their work helps people and makes them happy: Noha sees students grow, Amr photographs animals, Salma sees children smile and Adel makes funny voices.' },
                ],
            },
            {
                id: 'u5l4',
                n: 'Lesson 4',
                title: 'Language in use: Superlative Adjectives',
                titleAr: 'صفة التفضيل',
                terms: [
                    { t: 'superlative', d: 'the form that shows the greatest degree, usually the + -est' },
                    { t: 'the biggest', d: 'big doubles its consonant before -est' },
                ],
                secs: [
                    { h: 'How to make the superlative', p: [
                        'Use superlative adjectives to show the greatest degree of something. We usually add -est and put the before it: tall becomes the tallest. This tree is the tallest tree in the park.',
                        'If the adjective ends in a vowel and a consonant, double the consonant: big becomes the biggest. I find the biggest lions.',
                        'If it ends in -e, add -st: nice becomes the nicest. If it ends in a consonant and -y, change y to i and add -est: happy becomes the happiest.',
                    ] },
                ],
                qs: [
                    { k: 'fill', q: 'She is the ... (kind) mentor.', a: 'kindest', e: 'Kind takes -est with the.' },
                    { k: 'fill', q: 'Omar takes the ... (great) photos.', a: 'greatest', e: 'Great takes -est.' },
                    { k: 'fill', q: 'My bag is the ... (heavy) bag.', a: 'heaviest', e: 'Heavy changes to heaviest.' },
                    { k: 'mcq', q: 'August is the ... month of the year.', o: ['hottest', 'hot', 'hotter', 'hotter than'], a: 0, e: 'Superlative of hot is hottest.' },
                    { k: 'mcq', q: 'Ahmed told us the ... story at the party.', o: ['funniest', 'funny', 'funnier', 'fun'], a: 0, e: 'Superlative of funny is funniest.' },
                    { k: 'mcq', q: 'My grandpa is the ... person I know.', o: ['wisest', 'wiser', 'wise', 'more wise'], a: 0, e: 'Superlative of wise is wisest.' },
                    { k: 'fill', q: 'This is the ... (big) box in the room.', a: 'biggest', e: 'Big doubles the consonant: biggest.' },
                ],
            },
            {
                id: 'u5l5',
                n: 'Lesson 5',
                title: 'The Carpenter Sami',
                titleAr: 'النجار سامي',
                terms: [
                    { t: 'carpenter', d: 'a person who builds things from wood' },
                    { t: 'skilled', d: 'very good at doing something' },
                    { t: 'regret', d: 'the sad feeling you have about something you did badly' },
                ],
                secs: [
                    { h: 'The story', p: [
                        'Sami was a skilled carpenter who lived in a quiet village. For many years he built strong houses and beautiful furniture, and people admired his work.',
                        'After a lifetime of hard work Sami grew tired and decided to rest. But before he could retire, the village king asked him to build one last house as a final gift to the village.',
                        'Sami agreed, but his heart was not in it. He used weak wood and did not check the windows or the doors. The windows did not fit and the doors were crooked. The house looked nothing like his usual careful work.',
                        'When the house was finished Sami gave the keys to the king. The king smiled kindly and said: This house is for you, Sami. It is a gift for all your wonderful work over the years. Sami stood in shock: his own poor work was now his home. He promised to always give his best, and he slowly repaired the house until it was strong and beautiful again.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'Sami was a ... carpenter.', o: ['skilled', 'poor', 'lazy', 'young'], a: 0, e: 'People admired his work.' },
                    { k: 'mcq', q: 'The king asked Sami to build ...', o: ['his own house', 'a gift for the village', 'a school', 'a boat'], a: 0, e: 'The house turned out to be Sami\'s own.' },
                    { k: 'mcq', q: 'Sami used ... wood to build the house.', o: ['weak', 'strong', 'new', 'heavy'], a: 0, e: 'His heart was not in the work.' },
                    { k: 'mcq', q: 'How did Sami feel when he knew the house was for him?', o: ['Shocked', 'Happy', 'Proud', 'Bored'], a: 0, e: 'He stood in shock and felt regret.' },
                    { k: 'mcq', q: 'The story teaches us to ...', o: ['do our best even when no one is watching', 'stop working when tired', 'build small houses', 'work only for the king'], a: 0, e: 'That is the moral of the story.' },
                    { k: 'tf', q: 'The windows and doors of the last house were perfect.', a: false, e: 'They did not fit and the doors were crooked.' },
                    { k: 'why', q: 'Why did Sami promise to always give his best?', a: 'Because he built his own house carelessly and had to live in it, so he learned that we should do our best even when no one is watching.' },
                ],
            },
            {
                id: 'u5l6',
                n: 'Lesson 6',
                title: 'Phonics: The Silent e',
                titleAr: 'حرف e الصامت',
                terms: [
                    { t: 'silent e', d: 'an e at the end of a word that is not pronounced but makes the vowel before it long' },
                ],
                secs: [
                    { h: 'Long vowels with silent e', p: [
                        'When a silent -e comes at the end of a word after one consonant, it makes the vowel before it a long vowel. This is like rope and slide.',
                        'Words in the book: cube, slide, stone, gate, face, rope, flute, nine.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'Which word has a silent e?', o: ['rope', 'rat', 'run', 'red'], a: 0, e: 'The e in rope is silent and makes the o long.' },
                    { k: 'mcq', q: 'The silent e makes the vowel before it ...', o: ['long', 'short', 'silent', 'double'], a: 0, e: 'That is the rule in the book.' },
                    { k: 'mcq', q: 'Which word rhymes with stone?', o: ['bone', 'sun', 'stun', 'sting'], a: 0, e: 'Bone and stone both have a long o and a silent e.' },
                    { k: 'mcq', q: 'Which word has a long vowel sound?', o: ['flute', 'flute is short', 'flub', 'fluff'], a: 0, e: 'The silent e makes the u long.' },
                    { k: 'tf', q: 'The e at the end of gate is pronounced.', a: false, e: 'It is silent and makes the a long.' },
                    { k: 'fill', q: 'I play on the ... in the park. (a long vowel word)', a: 'slide', e: 'Slide has a silent e and a long i.' },
                ],
            },
            {
                id: 'u5l7',
                n: 'Lesson 7',
                title: 'Writing: A Non-Fiction Text',
                titleAr: 'كتابة: نص واقعي',
                terms: [
                    { t: 'non-fiction', d: 'writing about real things, not made up' },
                    { t: 'introductory sentence', d: 'the first sentence, which introduces the person and the job' },
                    { t: 'closing sentence', d: 'the last sentence, which says why the job matters' },
                ],
                secs: [
                    { h: 'Heroes Who Fight Fires', p: [
                        'When you write a non-fiction text, ask yourself: is the information true? Did I make anything up?',
                        'A non-fiction text includes an introductory sentence (My neighbour, Omar, is a firefighter at our local fire station), details that are all true, adjectives (thick protective uniform, special tools, big red fire truck) and a closing sentence (The work is dangerous, but he is proud to be a firefighter).',
                        'The text in the book describes Omar: he checks his equipment, keeps the fire truck ready, puts on his equipment when the alarm rings, and uses water hoses, ladders and oxygen tanks to fight fires and save people. What he likes most is saving lives and protecting the community.',
                    ] },
                    { h: 'Origami', p: [
                        'Origami is the Japanese art of folding paper to make shapes, animals or objects. To make origami art you need coloured paper squares, a ruler and markers, and you follow the folding instructions.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'What does a non-fiction text start with?', o: ['An introductory sentence', 'A made-up story', 'A poem', 'A list of names'], a: 0, e: 'The introduction names the person and the job.' },
                    { k: 'mcq', q: 'Which question should you ask when writing non-fiction?', o: ['Is the information true?', 'Is the story funny?', 'Are there dragons?', 'Is it long?'], a: 0, e: 'Non-fiction must be true.' },
                    { k: 'mcq', q: 'What does Omar use to fight fires?', o: ['Water hoses, ladders and oxygen tanks', 'A camera and a ruler', 'Puppets', 'A white coat'], a: 0, e: 'These are his special tools.' },
                    { k: 'mcq', q: 'What does Omar like most about his job?', o: ['Saving lives and protecting the community', 'Driving the truck', 'Wearing the helmet', 'The uniform'], a: 0, e: 'He says so in the text.' },
                    { k: 'mcq', q: 'What is origami?', o: ['The Japanese art of folding paper', 'A kind of uniform', 'A type of fire truck', 'A story'], a: 0, e: 'Paper is folded into shapes.' },
                    { k: 'tf', q: 'Adjectives like thick and big make a non-fiction text better.', a: true, e: 'The book asks for adjectives.' },
                    { k: 'fill', q: 'A non-fiction text ends with a ... sentence.', a: 'closing', e: 'The closing sentence says why the job matters.' },
                ],
            },
        ],
    },
    {
        n: 6,
        title: 'The Hundred Dresses',
        blurb: 'The story by Eleanor Estes: Wanda and her hundred dresses, the drawing competition, the apology, story elements and the moral',
        lessons: [
            {
                id: 'u6l1',
                n: 'Lesson 1',
                title: 'Wanda and Her Hundred Dresses',
                titleAr: 'واندا وفساتينها المئة',
                terms: [
                    { t: 'faded', d: 'light in colour because it is old or used' },
                    { t: 'closet', d: 'a cupboard where you keep clothes' },
                    { t: 'popular', d: 'known and liked by many people' },
                ],
                secs: [
                    { h: 'A girl at the back', p: [
                        'In a small school there was a girl named Wanda. She was a quiet girl who sat in the back of the classroom.',
                        'Wanda always wore the same faded blue dress every day. Despite this, Wanda told everyone she had a hundred beautiful dresses at home, all lined up in her closet.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'Where did Wanda sit in the classroom?', o: ['At the back', 'At the front', 'Next to the teacher', 'In another class'], a: 0, e: 'She was a quiet girl at the back.' },
                    { k: 'mcq', q: 'What did Wanda wear every day?', o: ['The same faded blue dress', 'A new dress', 'A school uniform', 'A red coat'], a: 0, e: 'It was the same faded blue dress.' },
                    { k: 'mcq', q: 'What does faded mean?', o: ['Light in colour because it is old', 'Very expensive', 'Very new', 'Very long'], a: 0, e: 'Faded means old and used.' },
                    { k: 'mcq', q: 'How many dresses did Wanda say she had at home?', o: ['A hundred', 'Ten', 'Two', 'None'], a: 0, e: 'She said one hundred beautiful dresses.' },
                    { k: 'mcq', q: 'A closet is a place where you keep ...', o: ['clothes', 'food', 'books', 'toys'], a: 0, e: 'The dresses were lined up in her closet.' },
                    { k: 'tf', q: 'Wanda was a loud, talkative girl.', a: false, e: 'She was quiet.' },
                    { k: 'tf', q: 'Wanda told everyone about her hundred dresses.', a: true, e: 'That is what the story says.' },
                ],
            },
            {
                id: 'u6l2',
                n: 'Lesson 2',
                title: 'Peggy, Maddie and the Playground',
                titleAr: 'بيجي ومادي في الفناء',
                terms: [
                    { t: 'annoying', d: 'making you feel unhappy or a little angry' },
                    { t: 'bullying', d: 'hurting or scaring other people' },
                ],
                secs: [
                    { h: 'Every morning', p: [
                        'The popular girls at school, especially Peggy and Maddie, annoyed Wanda every morning.',
                        'One day in the playground Peggy said: Hey, Wanda, tell us about your hundred dresses! The other girls laughed.',
                        'Maddie did not like how they were annoying Wanda, but she stayed quiet because she was afraid of losing Peggy\'s friendship. Soon most of the girls were annoying Wanda and laughing about her hundred dresses.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'Who annoyed Wanda every morning?', o: ['Peggy and Maddie and other girls', 'The teacher', 'Her family', 'The boys in her class'], a: 0, e: 'The popular girls teased her.' },
                    { k: 'mcq', q: 'What did Peggy say to Wanda in the playground?', o: ['Tell us about your hundred dresses!', 'Come and play with us', 'Where is your homework?', 'Do you like my dress?'], a: 0, e: 'She asked about the hundred dresses to make fun of her.' },
                    { k: 'mcq', q: 'Why did Maddie stay quiet?', o: ['She was afraid of losing Peggy\'s friendship', 'She liked the teasing', 'She was not there', 'She was the teacher'], a: 0, e: 'Maddie did not like it but said nothing.' },
                    { k: 'mcq', q: 'Bullying means ...', o: ['hurting or scaring other people', 'helping other people', 'playing with friends', 'studying hard'], a: 0, e: 'Teasing Wanda was bullying.' },
                    { k: 'tf', q: 'Maddie liked how the girls annoyed Wanda.', a: false, e: 'She did not like it but stayed quiet.' },
                    { k: 'fill', q: 'Peggy and Maddie were the ... girls at school.', a: 'popular', e: 'Popular means known by many people.' },
                    { k: 'why', q: 'Why was staying quiet a problem for Maddie?', a: 'Because when she said nothing she let the bullying continue, and later she felt terrible about it.' },
                ],
            },
            {
                id: 'u6l3',
                n: 'Lesson 3',
                title: 'The Drawing Competition',
                titleAr: 'مسابقة الرسم',
                terms: [
                    { t: 'competition', d: 'a contest where people try to win' },
                    { t: 'annual', d: 'happening once every year' },
                    { t: 'signed', d: 'wrote your name on your work' },
                ],
                secs: [
                    { h: 'A hundred drawings', p: [
                        'One day Miss Mason, the teacher, announced that it was time for the annual drawing competition. She said: I will choose one boy and one girl as winners.',
                        'When it was time to announce the winners, to everyone\'s surprise the walls were covered with a hundred beautiful drawings of dresses of all colours and designs. Wanda drew and signed all the drawings.',
                        'Wanda won the competition, but she was not there to receive her medal.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'Who announced the drawing competition?', o: ['Miss Mason', 'Wanda', 'Peggy', 'Maddie'], a: 0, e: 'Miss Mason was the teacher.' },
                    { k: 'mcq', q: 'How many winners did Miss Mason say she would choose?', o: ['One boy and one girl', 'Three girls', 'Two boys', 'One girl only'], a: 0, e: 'One boy and one girl.' },
                    { k: 'mcq', q: 'What covered the walls?', o: ['A hundred drawings of dresses', 'Photos of the class', 'Maps of the city', 'Wanda\'s homework'], a: 0, e: 'Wanda drew a hundred dresses.' },
                    { k: 'mcq', q: 'Who won the competition?', o: ['Wanda', 'Peggy', 'Maddie', 'Nobody'], a: 0, e: 'She won but was not there.' },
                    { k: 'tf', q: 'Wanda was at school to receive her medal.', a: false, e: 'She was not there to receive it.' },
                    { k: 'fill', q: 'Wanda drew and ... all the drawings.', a: 'signed', e: 'She wrote her name on them.' },
                    { k: 'mcq', q: 'Annual means ...', o: ['once every year', 'every day', 'once a month', 'never'], a: 0, e: 'The competition happens every year.' },
                ],
            },
            {
                id: 'u6l4',
                n: 'Lesson 4',
                title: 'The Apology',
                titleAr: 'الاعتذار',
                terms: [
                    { t: 'absent', d: 'not in a place' },
                    { t: 'apologize', d: 'to say I am sorry when you do something wrong' },
                    { t: 'notice', d: 'to see or hear something' },
                ],
                secs: [
                    { h: 'Wanda moves away', p: [
                        'Wanda was absent for several days, but no one noticed. Miss Mason read a letter from Wanda\'s dad saying that Wanda\'s family moved to the big city, where they would not face unkindness.',
                        'Peggy and Maddie felt terrible. They realized that when Wanda talked about her hundred dresses she meant those drawings, her dreams on paper. Maddie said: We need to write to Wanda and apologize.',
                        'They wrote: Wanda, your drawings are beautiful and amazing. It is very sad that you are not here to receive your medal. We are sorry for our behaviour and hope that you are happy at your new school.',
                        'Wanda wrote back: Thank you for your letter. I am happy at my new school, and I want you to keep my drawings. This experience changed Peggy and Maddie forever. They learned that kindness matters more than expensive clothes, and they promised to always speak up if there was bullying.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'Why did Wanda\'s family move to the big city?', o: ['They would not face unkindness there', 'Her father found a better job', 'They wanted a bigger house', 'Wanda wanted a new school'], a: 0, e: 'The letter says so.' },
                    { k: 'mcq', q: 'What did Wanda mean by her hundred dresses?', o: ['Her drawings, her dreams on paper', 'Real dresses in her closet', 'Dresses she wanted to buy', 'Her mother\'s clothes'], a: 0, e: 'They were drawings.' },
                    { k: 'mcq', q: 'What did Peggy and Maddie write to Wanda?', o: ['A letter to say sorry', 'An email about school', 'A poem', 'A drawing'], a: 0, e: 'They apologized for their behaviour.' },
                    { k: 'mcq', q: 'What did Wanda ask them to do with her drawings?', o: ['Keep them', 'Throw them away', 'Send them back', 'Sell them'], a: 0, e: 'She wrote: I want you to keep my drawings.' },
                    { k: 'mcq', q: 'What did Peggy and Maddie learn?', o: ['Kindness matters more than expensive clothes', 'Drawing is easy', 'School is boring', 'Never move house'], a: 0, e: 'That is the lesson they learned.' },
                    { k: 'tf', q: 'Miss Mason read a letter from Wanda\'s dad.', a: true, e: 'It said the family moved away.' },
                    { k: 'fill', q: 'Wanda was ... for several days, but no one noticed.', a: 'absent', e: 'Absent means not in school.' },
                ],
            },
            {
                id: 'u6l5',
                n: 'Lesson 5',
                title: 'Story Elements and Events',
                titleAr: 'عناصر القصة وأحداثها',
                terms: [
                    { t: 'setting', d: 'the time and place of a story' },
                    { t: 'characters', d: 'the people in a story' },
                    { t: 'moral', d: 'the lesson a story teaches' },
                ],
                secs: [
                    { h: 'The parts of the story', p: [
                        'The characters are Wanda, Peggy, Maddie and Miss Mason. The setting is a small school and its playground.',
                        'The order of events: Wanda told everyone about her one hundred dresses, Peggy and Maddie annoyed Wanda in the playground, Wanda won the drawing competition, Miss Mason read a letter from Wanda\'s dad, Peggy and Maddie wrote a letter to Wanda, and finally they promised to always speak up if there was bullying.',
                        'The moral of the story is that we should not judge others by their appearance, and kindness matters more than expensive clothes.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'What is the setting of the story?', o: ['A small school and its playground', 'A big city hospital', 'A village in the desert', 'A farm'], a: 0, e: 'Most events happen at school.' },
                    { k: 'mcq', q: 'Who are the characters?', o: ['Wanda, Peggy, Maddie and Miss Mason', 'Omar and Ali', 'Goha and the owner', 'Sami and the king'], a: 0, e: 'They are the people in this story.' },
                    { k: 'mcq', q: 'What is the moral of the story?', o: ['We should not judge others by their appearance', 'Always win competitions', 'Never write letters', 'Move to a big city'], a: 0, e: 'The book gives this moral.' },
                    { k: 'mcq', q: 'What happened first?', o: ['Wanda told everyone about her hundred dresses', 'Wanda won the competition', 'They wrote a letter', 'The family moved away'], a: 0, e: 'The claim comes at the start.' },
                    { k: 'mcq', q: 'What happened after Miss Mason read the letter from Wanda\'s dad?', o: ['Peggy and Maddie wrote a letter to Wanda', 'Wanda came back to school', 'The competition started', 'They moved to the big city'], a: 0, e: 'They wrote to apologize.' },
                    { k: 'tf', q: 'Peggy and Maddie promised to speak up if there was bullying.', a: true, e: 'That is the end of the story.' },
                    { k: 'why', q: 'Why did Maddie feel terrible?', a: 'Because she had stayed quiet while Wanda was bullied, and she realized Wanda\'s hundred dresses were her drawings and dreams.' },
                ],
            },
            {
                id: 'u6l6',
                n: 'Lesson 6',
                title: 'Vocabulary from the Story',
                titleAr: 'مفردات من القصة',
                terms: [
                    { t: 'expensive', d: 'costs a lot of money' },
                    { t: 'behaviour', d: 'the way someone acts' },
                    { t: 'notice', d: 'to see or hear something' },
                ],
                secs: [
                    { h: 'Words to know', p: [
                        'faded: light in colour because it is old or used. popular: known by many people. annoying: making you feel unhappy or a little angry.',
                        'absent: not in a place. notice: to see or hear something. behaviour: the way someone acts. expensive: costs a lot of money.',
                        'apologize: to say I am sorry when you do something wrong.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'Something that costs a lot of money is ...', o: ['expensive', 'faded', 'absent', 'popular'], a: 0, e: 'Expensive means a high price.' },
                    { k: 'mcq', q: 'The way someone acts is their ...', o: ['behaviour', 'closet', 'competition', 'medal'], a: 0, e: 'Behaviour is how you act.' },
                    { k: 'mcq', q: 'To say I am sorry when you do something wrong is to ...', o: ['apologize', 'announce', 'notice', 'sign'], a: 0, e: 'That is the meaning of apologize.' },
                    { k: 'mcq', q: 'If nobody ... Wanda was away, they did not see it.', o: ['noticed', 'apologized', 'announced', 'signed'], a: 0, e: 'Notice means to see something.' },
                    { k: 'fill', q: 'Wanda wore a ... blue dress: it was old and its colour was light.', a: 'faded', e: 'Faded means old and light in colour.' },
                    { k: 'fill', q: 'Peggy and Maddie were the ... girls at school, known by everyone.', a: 'popular', e: 'Popular means known by many people.' },
                    { k: 'mcq', q: 'Something that makes you a little angry is ...', o: ['annoying', 'annual', 'absent', 'amazing'], a: 0, e: 'Annoying means it bothers you.' },
                ],
            },
            {
                id: 'u6l7',
                n: 'Lesson 7',
                title: 'Writing: A Reply and a New Ending',
                titleAr: 'كتابة: رد ونهاية جديدة',
                terms: [
                    { t: 'reply', d: 'an answer to a letter or a message' },
                    { t: 'ending', d: 'the last part of a story' },
                ],
                secs: [
                    { h: 'Write as Wanda', p: [
                        'The book asks you to write back to Peggy and Maddie as Wanda. In the story Wanda answered: Thank you for your letter. I am happy at my new school, and I want you to keep my drawings.',
                        'It also asks you to write a new ending for the story. One idea in the book: Wanda\'s family did not move to the big city, so she stayed at the school and received her medal.',
                        'When you answer a situation, choose the kind action: if you see a friend laughing at a classmate who wears old clothes, tell the teacher about the situation instead of laughing or walking away.',
                    ] },
                ],
                qs: [
                    { k: 'mcq', q: 'What did Wanda say in her reply?', o: ['She is happy at her new school and wants them to keep her drawings', 'She is angry and wants her drawings back', 'She wants to come back', 'She does not answer'], a: 0, e: 'That is her reply in the story.' },
                    { k: 'mcq', q: 'A reply is ...', o: ['an answer to a letter or message', 'a new story', 'a question', 'a drawing'], a: 0, e: 'A reply answers someone.' },
                    { k: 'mcq', q: 'What should you do if you see someone laughing at a classmate\'s old clothes?', o: ['Tell the teacher about the situation', 'Laugh with your friend', 'Ignore it and walk away', 'Take a photo'], a: 0, e: 'The book marks telling the teacher as the right action.' },
                    { k: 'mcq', q: 'Which is a possible new ending?', o: ['Wanda stays at the school and receives her medal', 'Wanda never draws again', 'Miss Mason cancels the competition', 'Peggy moves away'], a: 0, e: 'The book suggests Wanda\'s family did not move.' },
                    { k: 'tf', q: 'When you write a reply you should think about how the other person feels.', a: true, e: 'That is why Peggy and Maddie apologized.' },
                    { k: 'fill', q: 'The last part of a story is its ... .', a: 'ending', e: 'The ending closes the story.' },
                ],
            },
        ],
    },
];
