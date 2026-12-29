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
];
