import type { LessonText } from './types';

/** English versions of Social Studies unit 1. The Arabic term stays as the headword; the definition is English. */
export const socialUnitsEn: Record<number, { title: string; blurb: string }> = {
    1: {
        title: 'The natural features of Asia and Europe',
        blurb: 'Location and landforms, minerals and sources of energy',
    },
    2: {
        title: 'The ancient civilisations of Asia and their link with Egypt',
        blurb: 'Mesopotamia, ancient Yemen, the Far East, Islamic civilisation',
    },
};

export const socialEn: Record<string, LessonText> = {
    u1l1: {
        title: 'Location and landforms of Asia and Europe',
        terms: [
            { t: 'أوراسيا', d: 'Eurasia — the single land mass that holds Asia and Europe joined together.' },
            { t: 'الموقع الفلكي', d: 'Astronomical location — where a place sits in relation to lines of longitude and latitude.' },
            { t: 'الموقع الجغرافي', d: 'Geographical location — where a place sits in relation to land, water and directions.' },
            { t: 'الأرخبيل', d: 'Archipelago — a group of islands close together, such as the Greek and Indonesian islands.' },
            { t: 'الهضبة', d: 'Plateau — a wide raised area of land with a fairly level surface.' },
            { t: 'السهل', d: 'Plain — low, level, fertile land.' },
            { t: 'قمة إفرست', d: 'Mount Everest — the highest peak in the world, in the Himalayas in Asia.' },
        ],
        secs: [
            {
                h: 'Location',
                p: [
                    'Asia is the largest continent in area and in population, and Europe is joined to it, so the mass together is called "Eurasia". The Ural mountains, the Ural river and the Black Sea separate them.',
                    'Astronomical location: Asia lies mainly in the northern hemisphere and spreads through the middle and low latitudes, while Europe sits in the middle and high latitudes, which is why their climates differ.',
                    'Why the location matters: Asia looks out on the Pacific, the Indian Ocean and the Mediterranean, which made it a meeting point of world trade routes in the past and now.',
                ],
            },
            {
                h: 'Landforms',
                p: [
                    'Mountains: the Himalayas are the highest in the world and hold Mount Everest; the Urals separate Asia from Europe; the Alps are in Europe, and the Caucasus lies between the Black Sea and the Caspian.',
                    'Plateaus: the Tibetan plateau in Asia is the highest in the world, with the Anatolian and Levantine plateaus as well. Plains: the Indus, Ganges and Yangtze plains in Asia, and the Great European Plain in Europe.',
                    'Deserts: the Empty Quarter and the Gobi in Asia. Deserts are few in Europe because its climate is moderate.',
                ],
            },
            {
                h: 'How landforms affect people',
                p: [
                    'River plains gather people and farming, mountains slow movement but bring tourism and minerals, and deserts hold few people.',
                    'Archipelagos and islands bring fish and tourism, but they make transport costlier.',
                ],
            },
        ],
        qs: [
            {
                k: 'mcq',
                q: 'Asia and Europe are joined, so the mass is called',
                o: ['Afro-Asia', 'Eurasia', 'The Middle East', 'An archipelago'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'The ________ mountains separate Asia from Europe.',
                o: ['Alps', 'Ural', 'Himalaya', 'Caucasus'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'The highest peak in the world is in',
                o: ['Europe', 'Asia', 'Africa', 'South America'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'An archipelago means',
                o: ['A wide raised area of land', 'A group of islands close together', 'A river plain', 'A hot desert'],
                a: 1,
            },
            {
                k: 'tf',
                q: 'Asia is the largest continent in area and in population.',
                a: true,
            },
            {
                k: 'tf',
                q: 'Deserts in Europe are wider than in Asia.',
                a: false,
            },
            {
                k: 'fill',
                q: 'Location in relation to lines of longitude and latitude is called the ________ location (answer in Arabic).',
                a: 'الفلكي',
            },
            {
                k: 'fill',
                q: 'The ________ plateau in Asia is one of the highest in the world (answer in Arabic).',
                a: 'التبت',
            },
            {
                k: 'why',
                q: 'Explain why people gather on the river plains of Asia.',
                a: 'Because a river plain is level, fertile land watered by rivers, so it suits farming, which supports a large population; transport is easy there and cities can be built.',
            },
            {
                k: 'calc',
                q: 'Compare the landforms of Asia and Europe in three points.',
                a: 'Asia is far larger and higher, holding the highest peak, the biggest plateau and wide deserts; Europe is smaller, lower, more moderate and has fewer deserts; both share plains and rivers on which civilisation rose.',
            },
        ],
    },
    u1l2: {
        title: 'Minerals and sources of energy in Asia and Europe',
        terms: [
            { t: 'المعادن', d: 'Minerals — solid materials taken from the ground for industry.' },
            { t: 'المنجم', d: 'Mine — the place a mineral is taken from.' },
            { t: 'الطاقة المتجددة', d: 'Renewable energy — energy that does not run out, such as the sun, wind and water.' },
            { t: 'الطاقة غير المتجددة', d: 'Non-renewable energy — energy that runs out, such as coal, oil and gas.' },
            { t: 'المناجم الخضراء', d: 'Green mines — mines that look after the environment and restore the land afterwards.' },
            { t: 'البترول', d: 'Petroleum — a liquid taken from the ground and refined into fuel and industrial materials.' },
        ],
        secs: [
            {
                h: 'Minerals',
                p: [
                    'Asia is rich in iron, coal, copper, tin and manganese, and Europe is rich in iron and coal in areas such as the Ruhr basin in Germany.',
                    'A mineral pays to extract when it lies near energy sources and transport, which is why heavy industry grew beside the coalfields.',
                ],
            },
            {
                h: 'Sources of energy',
                p: [
                    'Oil and natural gas: the Arabian Gulf is one of the richest regions, and Russia is among the biggest producers of gas.',
                    'Coal: one of the oldest sources of energy and the most polluting, and it matters less as the world turns to clean energy.',
                    'Renewable energy: solar power in the desert regions, wind power on the European coasts, and water power from the great rivers.',
                ],
            },
            {
                h: 'The problems of mining',
                p: [
                    'Using up non-renewable resources, polluting air and water, scarring the surface of the land, and the risks to workers.',
                    'The answers: using less, recycling, green mines that restore the land after extraction, and relying more and more on renewable energy.',
                ],
            },
        ],
        qs: [
            {
                k: 'mcq',
                q: 'Which of these is renewable energy?',
                o: ['Coal', 'Oil', 'Solar power', 'Natural gas'],
                a: 2,
            },
            {
                k: 'mcq',
                q: 'One of the world\'s richest oil regions is',
                o: ['The Ruhr basin', 'The Arabian Gulf', 'The Alps', 'Kamchatka'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'Green mines are mines that',
                o: ['Are built in the desert', 'Look after the environment and restore the land', 'Run on solar power only', 'Produce no minerals'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'Mining affects the environment by',
                o: ['Increasing farmland', 'Polluting air and water and scarring the land', 'Cleaning the air', 'Increasing rainfall'],
                a: 1,
            },
            {
                k: 'tf',
                q: 'Coal is a renewable source of energy.',
                a: false,
            },
            {
                k: 'tf',
                q: 'Water power is produced from the great rivers.',
                a: true,
            },
            {
                k: 'fill',
                q: 'Energy that does not run out, such as the sun and wind, is called ________ energy (answer in Arabic).',
                a: 'متجددة',
            },
            {
                k: 'fill',
                q: 'The ________ basin in Germany is one of the best known coalfields in Europe (answer in Arabic).',
                a: 'الرور',
            },
            {
                k: 'why',
                q: 'Explain why the countries of the world are turning to renewable energy.',
                a: 'Because non-renewable sources run out, pollute the environment and drive climate change, while renewables last and produce no harmful gases, so they bring sustainable development and energy security.',
            },
            {
                k: 'calc',
                q: 'Suggest three ways to reduce the harm of mining in Asia.',
                a: 'Make companies restore the land once extraction ends (green mines), use less and recycle metals so less new mining is needed, and run mines on renewable energy and treat the polluted water.',
            },
        ],
    },
    u2l1: {
        title: 'Examples of ancient civilisations of the Near East: Mesopotamia',
        terms: [
            { t: 'بلاد الرافدين', d: 'Mesopotamia — the land between the Tigris and the Euphrates, in today\'s Iraq.' },
            { t: 'الزقورات', d: 'Ziggurats — stepped temple towers in Mesopotamia.' },
            { t: 'الكتابة المسمارية', d: 'Cuneiform — writing in nail-shaped marks on clay tablets.' },
            { t: 'قانون حمورابي', d: 'The Code of Hammurabi — the most famous law of Babylon, carved on a stele.' },
            { t: 'السومريون', d: 'The Sumerians — the oldest people of Mesopotamia and the first to found cities.' },
            { t: 'التواصل الحضاري', d: 'Civilisational exchange — the sharing of sciences and arts between two civilisations.' },
        ],
        secs: [
            {
                h: 'What made the civilisation rise',
                p: [
                    'Water: the Tigris and the Euphrates made the land fertile and fit for farming, so people settled and built cities.',
                    'Location: it sat on the trade routes between east and west, so ideas and goods travelled through it.',
                    'People: the need to organise irrigation and trade drove them to writing, law and arithmetic.',
                ],
            },
            {
                h: 'Features of the civilisation',
                p: [
                    'Cuneiform writing on clay tablets, one of the oldest writings in history.',
                    'Ziggurats: stepped temples used for worship, for storing grain and for watching the stars.',
                    'The Code of Hammurabi: written rules covering contracts, the family and punishments, one of the oldest recorded laws.',
                    'Sciences: arithmetic and geometry to measure land and organise irrigation, and star watching to set the calendar.',
                ],
            },
            {
                h: 'The link with Egypt',
                p: [
                    'Trade through the Levant, the movement of building and decoration styles, and similarities in some beliefs and symbols.',
                    'The royal letters of Tell el-Amarna show diplomatic contact between Egypt and the states of the ancient Near East.',
                ],
            },
        ],
        qs: [
            {
                k: 'mcq',
                q: 'Mesopotamia lies between the rivers',
                o: ['Nile and Jordan', 'Tigris and Euphrates', 'Indus and Ganges', 'Ural and Volga'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'The stepped temple towers of Mesopotamia are called',
                o: ['Pyramids', 'Ziggurats', 'Obelisks', 'Funerary temples'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'The most famous recorded law of Babylon is the code of',
                o: ['Ur-Nammu', 'Hammurabi', 'Lipit-Ishtar', 'Amenemhat'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'One reason Mesopotamian civilisation rose was',
                o: ['Its position on the Atlantic', 'Water and a position on trade routes', 'Extreme cold', 'The absence of rivers'],
                a: 1,
            },
            {
                k: 'tf',
                q: 'Cuneiform was written on clay tablets.',
                a: true,
            },
            {
                k: 'tf',
                q: 'There was no contact at all between Egypt and the civilisations of the ancient Near East.',
                a: false,
            },
            {
                k: 'fill',
                q: 'The oldest people of Mesopotamia who founded cities were the ________ (answer in Arabic).',
                a: 'السومريون',
            },
            {
                k: 'fill',
                q: 'The sharing of sciences and arts between two civilisations is called ________ (answer in Arabic).',
                a: 'التواصل',
            },
            {
                k: 'why',
                q: 'Explain why the need to organise irrigation led to writing and arithmetic.',
                a: 'Because managing the water of the two rivers needed knowing when the flood would come and how to share the water among the fields, so people had to record amounts, boundaries and dates, and so developed arithmetic and writing.',
            },
            {
                k: 'calc',
                q: 'Give two civilisational features of Mesopotamia and explain their effect on the civilisations that came after.',
                a: 'Cuneiform writing let contracts, laws and literature be recorded, and became a basis for the development of writing in the region. The Code of Hammurabi organised relations between people and pointed to the idea of written law above all, which later civilisations took up.',
            },
        ],
    },
    u2l2: {
        title: 'Examples of the ancient civilisations of Yemen',
        terms: [
            { t: 'معين', d: 'Ma\'in — an old Yemeni state built on the incense trade.' },
            { t: 'سبأ', d: 'Sheba — the most famous state of ancient Yemen, home of the Marib dam.' },
            { t: 'حمير', d: 'Himyar — the last state of ancient Yemen, which fell to the Abyssinians.' },
            { t: 'الخط المسند', d: 'Musnad script — an ancient Yemeni writing carved in stone.' },
            { t: 'سد مأرب', d: 'The Marib dam — a great dam that stored rain water and made farming possible in Sheba.' },
            { t: 'طريق البخور', d: 'The incense road — the trade route that carried frankincense and incense from Yemen north.' },
        ],
        secs: [
            {
                h: 'What made them rise',
                p: [
                    'Location: Yemen sits in the south of the Arabian Peninsula on the Arabian Sea and the Red Sea, where the trade routes between India, Africa and the Levant meet.',
                    'Water: seasonal rain and valleys allowed the farming of incense and frankincense, which were costly goods in the ancient world.',
                ],
            },
            {
                h: 'The states and their features',
                p: [
                    'Ma\'in: a trading state that controlled the incense road. Sheba: a great farming civilisation thanks to the Marib dam. Himyar: it widened its reach and then fell to the Abyssinians.',
                    'The Musnad script: writing carved in stone, which left us inscriptions about temples, dams and wars.',
                    'Architecture: cities such as Marib and Sirwah, temples with columns, and an advanced irrigation system.',
                ],
            },
            {
                h: 'The link with Egypt and the fall',
                p: [
                    'Yemen was the source of the incense Egypt used in temples and in mummification, so an old trade ran between them across the Red Sea.',
                    'Himyar fell after a struggle over influence in the region, and Yemen entered a new stage with the spread of Islam.',
                ],
            },
        ],
        qs: [
            {
                k: 'mcq',
                q: 'The most famous state of ancient Yemen, with the Marib dam, is',
                o: ['Ma\'in', 'Sheba', 'Himyar', 'Awsan'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'The ancient Yemeni writing is called the ________ script.',
                o: ['hieroglyphic', 'cuneiform', 'Musnad', 'Nabataean'],
                a: 2,
            },
            {
                k: 'mcq',
                q: 'The most important trade goods of ancient Yemen were',
                o: ['Cotton', 'Incense and frankincense', 'Iron', 'Glass'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'The state of Himyar fell to',
                o: ['The Romans', 'The Abyssinians', 'The Persians only', 'The Greeks'],
                a: 1,
            },
            {
                k: 'tf',
                q: 'The Marib dam helped settled farming rise in Sheba.',
                a: true,
            },
            {
                k: 'tf',
                q: 'Yemen had no trade link at all with ancient Egypt.',
                a: false,
            },
            {
                k: 'fill',
                q: 'The trade route that carried incense from Yemen north is called the ________ road (answer in Arabic).',
                a: 'البخور',
            },
            {
                k: 'fill',
                q: 'One reason the Yemeni civilisations rose was its position on the ________ of trade between east and west (answer in Arabic).',
                a: 'طرق',
            },
            {
                k: 'why',
                q: 'Explain why control of the incense road was a source of wealth for the old Yemeni states.',
                a: 'Because incense and frankincense were costly goods in demand for temples and for mummification among the Egyptians and others, so whoever controlled the road collected tolls and controlled the trade, and from that came the wealth of Ma\'in and Sheba.',
            },
            {
                k: 'calc',
                q: 'Give three civilisational features of ancient Yemen.',
                a: 'The Musnad script and the inscriptions it left, the irrigation system and the Marib dam, architecture and temples, and the wide incense trade.',
            },
        ],
    },
    u2l3: {
        title: 'Examples of ancient civilisations of the Far East: India and China',
        terms: [
            { t: 'حضارة وادي السند', d: 'Indus Valley civilisation — one of the oldest in India, with the cities of Harappa and Mohenjo-daro.' },
            { t: 'النهر الأصفر', d: 'The Yellow River — the Chinese river on whose banks Chinese civilisation rose.' },
            { t: 'الكتابة التصويرية', d: 'Pictographic writing — Chinese writing built on pictures that point to the meaning.' },
            { t: 'طريق الحرير', d: 'The Silk Road — the trade route that linked China to the west and carried silk and paper.' },
            { t: 'سور الصين العظيم', d: 'The Great Wall of China — a wall built to defend China\'s northern borders.' },
            { t: 'البوذية', d: 'Buddhism — a religion that arose in India and holds to the cycle of life and to meditation.' },
        ],
        secs: [
            {
                h: 'Indian civilisation',
                p: [
                    'The Indus Valley civilisation rose in cities laid out with water and drainage networks, then the Aryans came and set up a new society and a system of classes.',
                    'India did great work in mathematics (numbers and the zero), medicine, astronomy and philosophy, and Buddhism and Hinduism arose there.',
                ],
            },
            {
                h: 'Chinese civilisation',
                p: [
                    'It rose on the Yellow River and the Yangtze, and became known for pictographic writing, paper, printing, gunpowder, the compass and silk.',
                    'The Great Wall was built to protect the northern borders, and the Silk Road carried silk, spices and ideas between China, Asia and Europe.',
                ],
            },
            {
                h: 'Their effect on the world',
                p: [
                    'Paper, printing, gunpowder and the compass changed Europe in the Middle Ages, and the Indian numerals are the basis of modern arithmetic.',
                    'Trade along the Silk Road carried not only goods but religions, sciences and arts.',
                ],
            },
        ],
        qs: [
            {
                k: 'mcq',
                q: 'One of the oldest cities of the Indus Valley civilisation is',
                o: ['Beijing', 'Mohenjo-daro', 'Baghdad', 'Athens'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'Chinese civilisation rose on the banks of',
                o: ['The Yellow River', 'The Indus', 'The Tigris', 'The Nile'],
                a: 0,
            },
            {
                k: 'mcq',
                q: 'The trade route that linked China to the west is called the ________ road.',
                o: ['Incense', 'Silk', 'Spice only', 'Swamp'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'Which Chinese inventions changed the world?',
                o: ['Paper, gunpowder and the compass', 'Ziggurats', 'Pyramids', 'Obelisks'],
                a: 0,
            },
            {
                k: 'tf',
                q: 'Ancient Chinese writing was pictographic.',
                a: true,
            },
            {
                k: 'tf',
                q: 'Buddhism arose in China.',
                a: false,
                e: 'It arose in India.',
            },
            {
                k: 'fill',
                q: 'The Great Wall of China was built to ________ China\'s northern borders (answer in Arabic).',
                a: 'الدفاع',
            },
            {
                k: 'fill',
                q: 'The Indus Valley civilisation arose in the continent of ________ (answer in Arabic).',
                a: 'آسيا',
            },
            {
                k: 'why',
                q: 'Explain why the Silk Road had a civilisational role, not only a commercial one.',
                a: 'Because it carried goods between east and west and carried religions, sciences, arts and techniques with them, so paper-making, printing and gunpowder reached Europe and history changed with them.',
            },
            {
                k: 'calc',
                q: 'Compare the ancient civilisations of India and China in two points.',
                a: 'Both rose on rivers (the Indus in India, the Yellow River in China), so farming and cities flourished. They differed in what they created: India became known for mathematics, medicine, philosophy and religions, and China for paper, printing, gunpowder, the compass and silk.',
            },
        ],
    },
    u2l4: {
        title: 'Islamic civilisation',
        terms: [
            { t: 'الخلافة', d: 'The caliphate — the system of rule in the Islamic state after the Prophet ﷺ.' },
            { t: 'الخلافة الراشدة', d: 'The rightly guided caliphate — the rule of Abu Bakr, Umar, Uthman and Ali.' },
            { t: 'بيت الحكمة', d: 'The House of Wisdom — a centre of translation and research in Baghdad in the Abbasid age.' },
            { t: 'الترجمة', d: 'Translation — carrying knowledge from one language to another, and the basis of exchange between civilisations.' },
            { t: 'الوقف', d: 'Waqf — setting aside property so that its benefit goes to good causes.' },
        ],
        secs: [
            {
                h: 'What made it rise and flourish',
                p: [
                    'A faith that urges knowledge and work, one Arabic language that brought peoples together, a state spread across the trade routes, and caliphs who encouraged scholars and translation.',
                ],
            },
            {
                h: 'Stages of the caliphate',
                p: [
                    'The rightly guided caliphate: the state widened and administration and the courts were organised.',
                    'The Umayyad age: expansion to al-Andalus, the building of the Umayyad Mosque, and wide construction work.',
                    'The Abbasid age: the age of science and translation, the House of Wisdom in Baghdad, and a flowering of medicine, mathematics, astronomy and chemistry.',
                ],
            },
            {
                h: 'Civilisational features',
                p: [
                    'Medicine: Ibn Sina and al-Razi, hospitals and pharmacy.',
                    'Mathematics: al-Khwarizmi and algebra, and the Arabic numerals that reached Europe.',
                    'Architecture: domes, minarets and arches, and plant and geometric ornament.',
                ],
            },
            {
                h: 'Exchange with other civilisations',
                p: [
                    'The translation of Greek, Persian and Indian sciences, the additions Muslims made to them, and their passage to Europe through al-Andalus and Sicily.',
                    'Religious tolerance and living together in cities such as Baghdad, Cordoba and Cairo made them magnets for scholars.',
                ],
            },
        ],
        qs: [
            {
                k: 'mcq',
                q: 'The centre of translation and research in Baghdad in the Abbasid age is called',
                o: ['Dar al-Hikma', 'Bayt al-Hikma', 'The Nizamiyya school', 'Al-Azhar'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'Which are physicians of Islamic civilisation?',
                o: ['Al-Khwarizmi', 'Ibn Sina and al-Razi', 'Ibn Battuta', 'Al-Shafi’i'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'Al-Khwarizmi became known in',
                o: ['Medicine', 'Algebra and mathematics', 'Astronomy only', 'Grammar'],
                a: 1,
            },
            {
                k: 'mcq',
                q: 'The sciences of the Muslims reached Europe mainly through',
                o: ['Baghdad and Damascus', 'Al-Andalus and Sicily', 'Cairo and Alexandria', 'Mecca and Medina'],
                a: 1,
            },
            {
                k: 'tf',
                q: 'The House of Wisdom was a centre of translation in Baghdad.',
                a: true,
            },
            {
                k: 'tf',
                q: 'Islamic civilisation only passed on knowledge without adding to it.',
                a: false,
            },
            {
                k: 'fill',
                q: 'The system of rule in the Islamic state after the Prophet ﷺ is called the ________ (answer in Arabic).',
                a: 'الخلافة',
            },
            {
                k: 'fill',
                q: 'Setting aside property so its benefit goes to good causes is called ________ (answer in Arabic).',
                a: 'الوقف',
            },
            {
                k: 'why',
                q: 'Explain why translation was a factor in the flourishing of Islamic civilisation.',
                a: 'Because it gave Muslims the sciences of the Greeks, Persians and Indians, so they added to them and did great work instead of starting from nothing, and progress came quickly in medicine, mathematics and astronomy.',
            },
            {
                k: 'calc',
                q: 'Give three civilisational features of the Muslims and their effect on human civilisation.',
                a: 'Algebra and the Arabic numerals: the basis of modern mathematics and computing. Medicine and hospitals: the advance of treatment and pharmacy. Architecture and ornament: they shaped the arts of the world, and Islamic architecture is still studied as a model.',
            },
        ],
    },
};
