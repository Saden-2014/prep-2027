import type { LessonText } from './types';

/** English versions of Social Studies units 3 and 4. */
export const socialUnitsEn34: Record<number, { title: string; blurb: string }> = {
    3: {
        title: 'Ecosystems in Asia and Europe',
        blurb: 'Forests, grasslands and deserts, water ecosystems',
    },
    4: {
        title: 'Greek and Roman civilisation',
        blurb: 'Greece and its link with Egypt, and Rome and its rule over Egypt',
    },
};

export const socialEn34: Record<string, LessonText> = {
    u3l1: {
        title: 'Forest ecosystems in Asia and Europe',
        terms: [
            { t: 'النظام البيئي', d: 'Ecosystem — how living things relate to their surroundings of water, air and soil.' },
            { t: 'الغابات المدارية المطيرة', d: 'Tropical rainforest — hot forest with heavy rain, evergreen all year.' },
            { t: 'الغابات الموسمية', d: 'Monsoon forest — hot forest whose rain falls in one season.' },
            { t: 'الغابات النفضية', d: 'Deciduous forest — temperate forest that loses its leaves in autumn.' },
            { t: 'الغابات الصنوبرية', d: 'Coniferous forest — cold forest with needle leaves, evergreen.' },
            { t: 'غابات البحر المتوسط', d: 'Mediterranean forest — warm temperate forest with small leaves that resist drought.' },
        ],
        secs: [
            {
                h: 'Hot forests',
                p: [
                    'Tropical rainforest: in south and south-east Asia, with high heat and rain all year, huge dense trees in several layers, and an enormous wealth of animals.',
                    'Monsoon forest: in India and south-east Asia, with rain in the monsoon season, so it loses its leaves in the dry season; teak is one of its trees.',
                ],
            },
            {
                h: 'Temperate and cold forests',
                p: [
                    'Deciduous: in Europe and east Asia, it loses its leaves in autumn to protect itself from the cold, such as oak and beech.',
                    'Coniferous: in northern Europe and Siberia, with needle leaves that hold on to water and straight trunks that bear the snow.',
                    'Mediterranean forest: in southern Europe, with a dry hot summer, so its trees have small leaves with a waxy layer that cuts water loss, such as the olive.',
                ],
            },
            {
                h: 'What they are worth and what threatens them',
                p: [
                    'Forests clean the air, hold the soil, keep water, and supply wood and food.',
                    'The dangers: felling without limit, fires and spreading building. The answers: replanting, guarding and using them sustainably.',
                ],
            },
        ],
        qs: [
            {
                k: 'mcq',
                q: 'The forests that lose their leaves in autumn are',
                o: ['Tropical rainforest', 'Deciduous', 'Coniferous', 'Monsoon'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'Coniferous forests are found mainly in',
                o: ['South-east Asia', 'Northern Europe and Siberia', 'North Africa', 'Southern Europe'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'Mediterranean trees cut water loss with',
                o: ['Large wide leaves', 'Small leaves with a waxy layer', 'Short roots', 'Long needle leaves'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'Monsoon forests get their rain in',
                o: ['All year', 'The monsoon season', 'Winter only', 'They get no rain'],
                a: 1,
            },
            {
                k: 'tf',
                q: 'Tropical rainforests are evergreen.',
                a: true,
            },
            {
                k: 'tf',
                q: 'Felling without limit preserves forests.',
                a: false,
            },
            {
                k: 'fill',
                q: 'Forests with needle leaves are called ________ (answer in Arabic).',
                a: 'الصنوبرية',
            },
            {
                k: 'fill',
                q: 'One of the best known Mediterranean forest trees is the ________ (answer in Arabic).',
                a: 'الزيتون',
            },
            {
                k: 'why',
                q: 'Explain why deciduous forest trees lose their leaves in autumn.',
                a: 'Because their wide leaves lose a lot of water by transpiration, and in winter the water available falls and the cold grows harsh, so dropping the leaves cuts the loss and protects the tree until spring returns.',
            },
            {
                k: 'calc',
                q: 'Compare coniferous forest and Mediterranean forest in how they adapt to climate.',
                a: 'The coniferous tree adapted to severe cold with needle leaves that cut water loss and a cone shape that stops snow building up. The Mediterranean tree adapted to a hot dry summer with small thick leaves with a waxy layer and deep roots that keep water.',
            },
        ],
    },
    u3l2: {
        title: 'Grassland and desert ecosystems in Asia and Europe',
        terms: [
            { t: 'السافانا', d: 'Savanna — hot tall grass with scattered trees.' },
            { t: 'الإستبس', d: 'Steppe — temperate grassland on the inland plains.' },
            { t: 'التندرا', d: 'Tundra — polar grass that grows in the short summer.' },
            { t: 'الصحراء الحارة', d: 'Hot desert — a region of little rain and great heat, such as the Empty Quarter.' },
            { t: 'الصحراء المعتدلة', d: 'Temperate desert — a desert with a cold winter, such as the Gobi.' },
            { t: 'الترشيد', d: 'Using resources economically, without waste.' },
        ],
        secs: [
            {
                h: 'Grasslands',
                p: [
                    'Savanna: hot, with summer rain, tall grass and scattered trees, and animals such as giraffes and elephants.',
                    'Steppe: temperate inland plains in Asia and Europe, with fertile soil that makes it a food basket (wheat and livestock).',
                    'Tundra: northern Siberia and northern Europe, with a short summer and frozen soil, and short creeping plants.',
                ],
            },
            {
                h: 'Deserts',
                p: [
                    'Hot deserts: the Empty Quarter and the Thar in Asia, with severe heat and little rain, and thorny plants with deep roots.',
                    'Temperate and cold deserts: the Gobi in central Asia, with a very cold winter and a hot summer, and strong winds.',
                    'Animals adapted: the camel stores water and fat, and foxes with small ears cut heat loss.',
                ],
            },
            {
                h: 'People and the environment',
                p: [
                    'Grazing without limit and cutting trees lead to desertification, and desertification shrinks the land fit for farming.',
                    'The answers: using water wisely, planting shelter belts, organising grazing, and land reclamation projects.',
                ],
            },
        ],
        qs: [
            {
                k: 'mcq',
                q: 'Savanna grass is marked by',
                o: ['A very short summer', 'Tall grass and scattered trees', 'Frozen soil', 'No rain at all'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'Tundra is found in',
                o: ['Northern Siberia', 'Southern India', 'The Arabian Peninsula', 'Southern Europe'],
                a: 0,
            },
            {
                k: 'mcq',
                q: 'The Gobi is an example of a ________ desert.',
                o: ['hot', 'temperate / cold', 'coastal', 'water'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'One cause of desertification is',
                o: ['Organising grazing', 'Grazing without limit and cutting trees', 'Planting shelter belts', 'Using water wisely'],
                a: 1,
            },
            {
                k: 'tf',
                q: 'The steppe is fertile plain that suits farming and livestock.',
                a: true,
            },
            {
                k: 'tf',
                q: 'Hot deserts have heavy rain.',
                a: false,
            },
            {
                k: 'fill',
                q: 'Temperate grass on the inland plains is called ________ (answer in Arabic).',
                a: 'الإستبس',
            },
            {
                k: 'fill',
                q: 'The decline of land fit for farming, through drought and heavy grazing, is called ________ (answer in Arabic).',
                a: 'التصحر',
            },
            {
                k: 'why',
                q: 'Explain why tundra soil does not suit farming.',
                a: 'Because it stays frozen most of the year (permafrost) and only the surface thaws in a very short summer, so it holds little organic matter and gives roots no depth to grow in.',
            },
            {
                k: 'calc',
                q: 'Suggest three steps to reduce desertification in Asia.',
                a: 'Use water wisely in farming, with drip irrigation; plant belts of trees as windbreaks; and organise grazing, stop unlimited felling and reclaim the land that has declined.',
            },
        ],
    },
    u3l3: {
        title: 'Water ecosystems in Asia and Europe',
        terms: [
            { t: 'النظم المائية العذبة', d: 'Freshwater systems — rivers, lakes and wetlands.' },
            { t: 'الأراضي الرطبة', d: 'Wetlands — land soaked in water most of the year, such as marshes.' },
            { t: 'النظم البحرية', d: 'Marine systems — seas and oceans and the creatures in them.' },
            { t: 'الشعاب المرجانية', d: 'Coral reefs — coral growths in warm shallow water, rich in life.' },
            { t: 'المانجروف', d: 'Mangroves — coastal trees that grow in salt water and protect the coast.' },
            { t: 'الصيد الجائر', d: 'Overfishing — catching at a rate that stops the stock renewing itself.' },
        ],
        secs: [
            {
                h: 'Fresh water',
                p: [
                    'Rivers: such as the Yangtze and the Ganges in Asia and the Volga and the Danube in Europe, which supply drinking water, irrigation and electricity.',
                    'Lakes: the Caspian is the largest lake in the world, and Lake Baikal is the deepest.',
                    'Wetlands: they clean water, store it and protect against floods, and they are home to migrating birds.',
                ],
            },
            {
                h: 'Salt water',
                p: [
                    'Seas: the Mediterranean, the Black Sea and the Red Sea, whose waters are a source of food and trade.',
                    'Coral reefs: in warm shallow water, the most varied systems in life, and they protect the coast from waves.',
                    'Mangroves: on the coasts of south Asia, they act as a barrier against storms and a home for young fish.',
                ],
            },
            {
                h: 'The dangers and the efforts',
                p: [
                    'Plastic and factory waste, overfishing, and climate change, which bleaches the coral reefs.',
                    'The efforts: marine reserves, organising fishing, treating waste water, and international agreements to protect the seas.',
                ],
            },
        ],
        qs: [
            {
                k: 'mcq',
                q: 'The largest lake in the world is',
                o: ['Baikal', 'The Caspian Sea', 'Victoria', 'Lake Tiberias'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'Coral reefs grow in water that is',
                o: ['Cold and deep', 'Warm and shallow', 'Fresh and running', 'Salty and frozen'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'Mangrove trees grow in',
                o: ['Fresh water only', 'Salt water on the coast', 'Deserts', 'Mountains'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'One cause of the decline of coral reefs is',
                o: ['Organising fishing', 'Climate change and water pollution', 'Marine reserves', 'Treating waste water'],
                a: 1,
            },
            {
                k: 'tf',
                q: 'Wetlands clean water and protect against floods.',
                a: true,
            },
            {
                k: 'tf',
                q: 'Overfishing preserves the fish stock.',
                a: false,
            },
            {
                k: 'fill',
                q: 'The deepest lake in the world is Lake ________ (answer in Arabic).',
                a: 'بايكال',
            },
            {
                k: 'fill',
                q: 'The coastal trees that protect the coast from storms are ________ (answer in Arabic).',
                a: 'المانجروف',
            },
            {
                k: 'why',
                q: 'Explain why coral reefs are among the most important ecosystems.',
                a: 'Because they are the most varied systems in sea life, giving food and shelter to thousands of creatures, they protect the coast from waves, and they support tourism and fishing, so harming them harms the economy and the environment together.',
            },
            {
                k: 'calc',
                q: 'Suggest three steps to protect the water ecosystems of Asia.',
                a: 'Set up marine reserves and organise fishing seasons, treat factory waste water before it reaches rivers and seas, and use fresh water wisely and protect wetlands from being drained.',
            },
        ],
    },
    u4l1: {
        title: 'Greek civilisation',
        terms: [
            { t: 'المدن-الدول', d: 'City-states — independent Greek cities, each with its own rule and laws.' },
            { t: 'الديمقراطية', d: 'Democracy — a system of rule in which the people take part in decisions.' },
            { t: 'الأرستقراطيون', d: 'Aristocrats — the class of nobles and landowners in Greece.' },
            { t: 'الألعاب الأولمبية', d: 'The Olympic Games — old Greek athletic games held in honour of the gods.' },
            { t: 'البطالمة', d: 'The Ptolemies — a Greek family that ruled Egypt after Alexander.' },
            { t: 'مكتبة الإسكندرية', d: 'The Library of Alexandria — the greatest centre of knowledge in the ancient world, founded in the Ptolemaic age.' },
        ],
        secs: [
            {
                h: 'How Greek civilisation began',
                p: [
                    'It rose on the islands, the coasts and the sea, so it depended on trade and sailing, and city-states such as Athens and Sparta grew up.',
                    'Athens knew democracy in its first form, while Sparta built a strict military system.',
                ],
            },
            {
                h: 'Civilisational features',
                p: [
                    'Philosophy: Socrates, Plato and Aristotle, and the basis of logical thinking.',
                    'Architecture: temples with columns such as the Parthenon, the theatre, and the Olympic Games.',
                    'Sciences: mathematics, astronomy and medicine, which later passed to the Muslims and then to Europe.',
                ],
            },
            {
                h: 'Greece and Egypt',
                p: [
                    'Alexander the Great entered Egypt in 332 BC and founded Alexandria.',
                    'The Ptolemies ruled Egypt for about three centuries and founded the Library of Alexandria and the lighthouse, so Egypt became a centre of knowledge where Greek and Egyptian scholars met.',
                    'The exchange shows in art, architecture and science, and in shared worship such as the Serapeum of Alexandria.',
                ],
            },
        ],
        qs: [
            {
                k: 'mcq',
                q: 'City-states in Greece means',
                o: ['Cities under one king', 'Independent cities, each with its own rule', 'Farming villages', 'Roman colonies'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'The Greek family that ruled Egypt after Alexander was',
                o: ['The Romans', 'The Ptolemies', 'The Persians', 'The Umayyads'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'Which are philosophers of Greece?',
                o: ['Al-Khwarizmi and Ibn Sina', 'Socrates, Plato and Aristotle', 'Hammurabi', 'Imam al-Shafi’i'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'The Library of Alexandria was founded in the ________ age.',
                o: ['pharaonic', 'Ptolemaic', 'Roman', 'Islamic'],
                a: 1,
            },
            {
                k: 'tf',
                q: 'Alexandria was founded by Alexander the Great.',
                a: true,
            },
            {
                k: 'tf',
                q: 'Athens was a strict military system like Sparta.',
                a: false,
            },
            {
                k: 'fill',
                q: 'The class that owned land and held influence in Greece was called the ________ (answer in Arabic).',
                a: 'الأرستقراطيين',
            },
            {
                k: 'fill',
                q: 'The old Greek athletic games are called the ________ Games (answer in Arabic).',
                a: 'الأولمبية',
            },
            {
                k: 'why',
                q: 'Explain why Alexandria became a centre of knowledge in the Ptolemaic age.',
                a: 'Because the Ptolemies built its library and lighthouse and gathered scholars there from Greece, Egypt and elsewhere and looked after them, so the two civilisations met and the sciences flourished.',
            },
            {
                k: 'calc',
                q: 'Give two signs of exchange between Egyptian and Greek civilisation.',
                a: 'Art and architecture: Egyptian and Greek styles blended in statues and temples. And science: scholars gathered in the Library of Alexandria and knowledge was translated between the two languages, and shared worship appeared, such as the Serapeum.',
            },
        ],
    },
    u4l2: {
        title: 'Roman civilisation',
        terms: [
            { t: 'الجمهورية', d: 'Republic — a system where rulers are chosen and do not inherit rule.' },
            { t: 'الإمبراطورية', d: 'Empire — a system ruled by an emperor in which the state keeps expanding.' },
            { t: 'القانون الروماني', d: 'Roman law — the first ordered legal system, which shaped the laws of the world.' },
            { t: 'كليوباترا', d: 'Cleopatra — the last of the Ptolemies in Egypt, whose rule ended with Egypt joining Rome.' },
            { t: 'الإمبراطورية البيزنطية', d: 'The Byzantine Empire — the eastern part of the Roman Empire, with Constantinople as its capital.' },
            { t: 'القبطية', d: 'Coptic — the last stage of the ancient Egyptian language.' },
        ],
        secs: [
            {
                h: 'How Rome began',
                p: [
                    'It started as a small city in Italy, then a republic ruled by a senate and consuls, then a wide empire that controlled the Mediterranean basin.',
                    'Roman law: written rules that organised ownership and contracts, and became the basis of law in many countries of the world.',
                ],
            },
            {
                h: 'Civilisational features',
                p: [
                    'Architecture and engineering: roads, bridges, aqueducts and amphitheatres such as the Colosseum.',
                    'The Latin language: the origin of the Romance languages such as Italian, French and Spanish.',
                    'Administration and the army: what let the empire last for centuries.',
                ],
            },
            {
                h: 'Rome and Egypt',
                p: [
                    'Egypt came under Roman influence after Cleopatra was defeated in 30 BC, and became a Roman province that supplied Rome with wheat.',
                    'Egypt was shaped by Roman architecture and administration, and Coptic art appeared, blending Egyptian and Roman elements.',
                    'After the empire split, Egypt stayed in the eastern (Byzantine) part until the Islamic conquest.',
                ],
            },
        ],
        qs: [
            {
                k: 'mcq',
                q: 'The first ordered legal system that shaped the laws of the world is',
                o: ['The Code of Hammurabi only', 'Roman law', 'Greek law', 'The law of the tablets'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'The last of the Ptolemies in Egypt was',
                o: ['Alexander', 'Cleopatra', 'Ptolemy I', 'Augustus'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'Egypt joined Rome in the year',
                o: ['332 BC', '30 BC', '641 AD', '1250 AD'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'Latin is the origin of the ________ languages.',
                o: ['Germanic', 'Romance', 'Semitic', 'Slavic'],
                a: 1,
            },
            {
                k: 'tf',
                q: 'Egypt supplied Rome with wheat.',
                a: true,
            },
            {
                k: 'tf',
                q: 'The Byzantine Empire is the western part of the Roman Empire.',
                a: false,
                e: 'It is the eastern part, with Constantinople as its capital.',
            },
            {
                k: 'fill',
                q: 'The system ruled by an emperor in which the state keeps expanding is called an ________ (answer in Arabic).',
                a: 'الإمبراطورية',
            },
            {
                k: 'fill',
                q: 'Egyptian art in the Roman age became known as ________ art (answer in Arabic).',
                a: 'القبطي',
            },
            {
                k: 'why',
                q: 'Explain why Egypt mattered to Rome.',
                a: 'Because it was the main source of wheat for the people of Rome, and its position controlled the trade routes of the eastern Mediterranean, so taking it secured food and trade for the empire.',
            },
            {
                k: 'calc',
                q: 'Compare Greek and Roman civilisation in two points.',
                a: 'Greece rested on city-states and sea trade and did great work in philosophy, art and the Olympic Games. Rome rested on a wide empire, strong administration and an organised army, and did great work in law, engineering, roads and aqueducts.',
            },
        ],
    },
};
