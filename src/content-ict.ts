import type { Unit } from './types';

export const ictUnits: Unit[] = [
    {
        n: 1,
        title: 'Artificial Intelligence and Protecting Our Digital Data',
        blurb: 'Smart systems, cyber threats, big data and AI',
        lessons: [
            {
                id: 'u1l1',
                n: 'Lesson 1',
                title: 'Intelligent Systems and Their Impact on Climate Change',
                video: { id: '1N6vt1mBTB1EWUUpvmIp6w9sopFgJowCt', title: 'Intelligent Systems and Their Impact on Climate Change', meta: 'شرح عربي · 3:35' },
                terms: [
                    { t: 'Internet of Things (IoT)', d: 'Connecting devices to the internet so they exchange data with each other' },
                    { t: 'Artificial Intelligence (AI)', d: 'The ability of a machine to think and make decisions like a human' },
                    { t: 'Robotics', d: 'Devices that perform tasks similar to those a human performs' },
                    { t: 'Smart connected systems', d: 'IoT + AI + robotics working together to sense, think and act' },
                    { t: 'Sensor', d: 'A device that measures a physical value such as temperature or soil moisture' },
                    { t: 'GPS', d: 'Satellite positioning used to find an exact location' },
                    { t: 'Global warming', d: 'Rising temperatures caused by gases such as carbon dioxide from factories and cars' },
                    { t: 'Drought', d: 'A long period without enough water, so plants cannot grow' },
                ],
                secs: [
                    {
                        h: 'Three technologies that work as one',
                        p: [
                            'IoT connects devices to the internet so they exchange data. AI gives a machine the ability to think and decide like a human. Robotics is the part that moves and performs tasks.',
                            'Combine the three and you get smart connected systems: devices that communicate, think and act without constant human intervention. A robot vacuum that maps a room, avoids obstacles and recharges itself is the simple picture.',
                        ],
                    },
                    {
                        h: 'A breakdown on the road',
                        p: [
                            'The car has internet sensors. When the engine fails, it sends the fault and its GPS location to a maintenance centre: engine failure, Cairo-Suez road, kilometre 75.',
                            'AI analyses the fault data and suggests the likely cause and the action, such as stopping the car and sending help. A robot then drives to the car, opens the hood, inspects and repairs a minor fault, and either tells you to drive on safely or requests a tow truck.',
                            'The division of work is the lesson: IoT transmits information and locates, AI analyses and decides, robotics acts in the field.',
                        ],
                    },
                    {
                        h: 'Where you already meet them',
                        p: [
                            'Smart home: IoT links lighting and air conditioning to your phone, AI reads the situation and sets the right temperature, a robot can vacuum or move objects.',
                            'School robot: IoT reaches online educational resources, AI understands the student question, the robot speaks or writes the answer.',
                            'Smart farming: soil sensors report, AI decides whether the soil needs water, robots irrigate or spray only when needed.',
                            'Voice assistant: IoT fetches information online and AI understands your speech, but there is no robot because the device does not move.',
                            'Smart car: IoT connects to satellites and maps, AI watches the road and analyses hazards, robotics steers, stops and changes direction.',
                        ],
                    },
                    {
                        h: 'Climate change, problem by problem',
                        p: [
                            'Global warming: caused by carbon dioxide from factories and cars. IoT measures temperature and pollution, AI suggests how to cut emissions, robots can plant trees or purify air, and the system warns the authorities when the temperature climbs.',
                            'Air pollution: caused by exhaust, factories and burning rubbish. IoT measures harmful gases, AI locates the polluted areas and suggests fewer cars, robots grow plants or run purifiers, and residents are told to stay indoors.',
                            'Water shortage and drought: caused by overuse, little rain and irregular irrigation. IoT reports soil moisture, AI calculates the amount of water needed, robots irrigate only when the land asks for it.',
                            'Floods: sudden heavy rain. IoT measures rainfall and water speed, AI sends warnings and rescue routes, robots help drain water or rescue people, and the road is closed before the water rises.',
                            'Melting polar ice: IoT monitors the ice and its melting rate, AI predicts when it will melt, robots collect data for scientists.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'Which part of an interconnected smart system is responsible for analysing a problem and making a decision?',
                        o: ['The Internet of Things', 'Artificial intelligence', 'Robotics', 'The GPS receiver'],
                        a: 1,
                        e: 'IoT transmits and locates, AI analyses and decides, robotics acts.',
                    },
                    {
                        k: 'mcq',
                        q: 'A voice assistant answers your questions but does not move. Which component is missing?',
                        o: ['IoT', 'AI', 'Robotics', 'Sensors'],
                        a: 2,
                    },
                    {
                        k: 'mcq',
                        q: 'Soil moisture sensors reporting to a system that decides when to irrigate is an example of',
                        o: ['smart farming', 'a school robot', 'a smart car', 'a voice assistant'],
                        a: 0,
                    },
                    {
                        k: 'mcq',
                        q: 'Which climate problem is caused mainly by carbon dioxide from factories and cars?',
                        o: ['Floods', 'Global warming', 'Melting of the polar ice only', 'Drought'],
                        a: 1,
                    },
                    {
                        k: 'tf',
                        q: 'Robotics can perform tasks similar to those performed by humans.',
                        a: true,
                    },
                    {
                        k: 'tf',
                        q: 'In smart connected systems, the Internet of Things makes the decisions and AI only moves the device.',
                        a: false,
                        e: 'It is the other way round: IoT transmits data, AI decides, robotics moves and acts.',
                    },
                    {
                        k: 'fill',
                        q: 'A device that measures a physical quantity such as temperature or soil moisture is called a ________.',
                        a: 'sensor',
                    },
                    {
                        k: 'fill',
                        q: 'The technology that connects devices to the internet so they exchange data is the Internet of ________.',
                        a: 'Things',
                    },
                    {
                        k: 'why',
                        q: 'Explain why smart connected systems are described as more useful than each technology on its own.',
                        a: 'Because each technology covers a different job: IoT collects and transmits data, AI analyses it and decides, and robotics acts in the real world. Together they can sense a problem, understand it and respond without constant human intervention, which a single technology cannot do.',
                    },
                    {
                        k: 'calc',
                        q: 'A school wants to cut water use in its garden. Suggest a smart system for it, naming the job of IoT, AI and robotics in your plan.',
                        a: 'Put soil moisture sensors in the garden (IoT) to report when the soil is dry. A small controller with AI decides the amount of water each area needs and when, instead of a fixed schedule. An irrigation robot or automatic valve waters only the areas that need it, and reports back. The result is water used only when needed.',
                    },
                ],
            },
            {
                id: 'u1l2',
                n: 'Lesson 2',
                title: 'Advanced Cyber Threats',
                video: { id: '1_uAjbFVdckyQjBZwVXhc2NFJFNLPFYE1', title: 'Advanced Cyber Threats', meta: 'شرح عربي · 3:43' },
                terms: [
                    { t: 'Advanced cyber threats', d: 'Carefully planned attacks that exploit weaknesses in systems, devices or user behaviour' },
                    { t: 'Ransomware', d: 'Malware that encrypts your files or locks your device and demands money to release them' },
                    { t: 'Social engineering', d: 'Tricking people into revealing confidential information or doing something unsafe' },
                    { t: 'Spear phishing', d: 'Phishing aimed at one person or organisation, using personal details to look convincing' },
                    { t: 'Pretexting', d: 'Inventing a false story, such as pretending to be technical support or a bank official' },
                    { t: 'Baiting', d: 'Offering something attractive, such as a free USB drive, to make the victim act' },
                    { t: 'DDoS attack', d: 'Flooding a website with requests from many devices so real users cannot reach it' },
                    { t: 'Botnet', d: 'A network of compromised devices controlled remotely by an attacker' },
                ],
                secs: [
                    {
                        h: 'Not a simple virus',
                        p: [
                            'Advanced cyber threats are not simple viruses. They are planned attacks that exploit a specific weakness, in the system, the device, or the person using it.',
                            'A thief breaking into a house does not only kick the front door. He watches when you leave, tries the back window, or comes dressed as a repairman. Hackers work the same way.',
                        ],
                    },
                    {
                        h: 'Ransomware',
                        p: [
                            'Ransomware encrypts your files so they cannot be read, or locks the device, and then demands a ransom to give access back.',
                            'It usually arrives through suspicious email attachments, malicious links or websites, or software downloaded from an untrusted site. Once inside, it encrypts the files quickly and shows the ransom message.',
                            'Protection: do not open unexpected attachments or links, download software only from official sources, keep antivirus and security updates current, and keep a backup of important files.',
                        ],
                    },
                    {
                        h: 'Social engineering: hacking the mind',
                        p: [
                            'Social engineering is not a hack of hardware or software. It is the art of tricking people into giving up information or taking an unsafe action.',
                            'Spear phishing: a message written for one person, using details collected from social media and websites so that it looks real.',
                            'Pretexting: a made-up story, such as an employee from technical support or from the bank who needs your password to help you.',
                            'Baiting: something attractive left for you, such as a free USB drive that carries malware.',
                        ],
                    },
                    {
                        h: 'DDoS attacks',
                        p: [
                            'In a Distributed Denial of Service attack, the attacker uses many compromised devices, a botnet, to send huge numbers of requests to one website or online service.',
                            'The server is flooded and slows down or stops, so legitimate users cannot reach it. It is like blocking a street with so many cars that nobody can pass.',
                            'The damage reaches businesses and users: lost sales, stopped services, damaged reputation. You are the first line of defence in protecting your digital world.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'What is the main goal of a DDoS attack?',
                        o: ['Stealing user data', 'Disabling a website or online service', 'Spreading false news', 'Cracking passwords'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'A message that pretends to be from your bank and asks you to confirm your password is an example of',
                        o: ['a DDoS attack', 'social engineering', 'a security update', 'a botnet'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'Which of these is a form of ransomware?',
                        o: ['A program that shows annoying ads', 'A program that encrypts your files and asks for money', 'A program that cleans temporary files', 'A program that organises your folders'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'What are the botnets used in DDoS attacks?',
                        o: ['Advanced AI programs', 'A network of compromised devices controlled remotely', 'Very fast servers', 'A group of secure data centres'],
                        a: 1,
                    },
                    {
                        k: 'tf',
                        q: 'Social engineering depends mainly on breaking the technical protection of a system.',
                        a: false,
                        e: 'It depends on tricking the person, not on breaking the software.',
                    },
                    {
                        k: 'tf',
                        q: 'Security updates fix vulnerabilities in software and hardware.',
                        a: true,
                    },
                    {
                        k: 'fill',
                        q: 'A ________ is a network of compromised devices controlled remotely by an attacker.',
                        a: 'botnet',
                    },
                    {
                        k: 'fill',
                        q: '________ is an advanced type of phishing that targets a specific person or organisation.',
                        a: 'Spear phishing',
                    },
                    {
                        k: 'why',
                        q: 'Explain why ransomware is described as a serious threat.',
                        a: 'Because it encrypts or locks your files and devices so that you cannot work at all, and it demands money to give access back. Paying does not guarantee that the files return, and the loss of important documents can be permanent.',
                    },
                    {
                        k: 'calc',
                        q: 'Write a short plan to protect a school computer lab from a DDoS-style outage and from social engineering.',
                        a: 'For availability: use a service that can absorb or filter a flood of requests, keep servers updated, and monitor traffic so an unusual surge is noticed early. For social engineering: train staff and students never to give passwords by phone or email, verify the caller through a known number, block unknown USB drives, and require a second check before any account change.',
                    },
                ],
            },
            {
                id: 'u1l3',
                n: 'Lesson 3',
                title: 'Big Data',
                video: { id: '1a2AFW0IkBiCGLJfFAw0F2L3dCgO75OB4', title: 'Big Data', meta: 'شرح عربي · 3:37' },
                terms: [
                    { t: 'Big data', d: 'Very large, complex data that ordinary tools such as Excel cannot process usefully' },
                    { t: 'Volume', d: 'The huge amount of data collected and stored' },
                    { t: 'Velocity', d: 'The speed at which data is generated and processed' },
                    { t: 'Variety', d: 'The different types of data: structured, semi-structured and unstructured' },
                    { t: 'Veracity', d: 'How reliable and accurate the data is' },
                    { t: 'Value', d: 'The usefulness that can be extracted from the data' },
                    { t: 'Structured data', d: 'Data organised in tables of rows and columns' },
                    { t: 'Unstructured data', d: 'Data with no table shape, such as text, images and video' },
                ],
                secs: [
                    {
                        h: 'What big data is',
                        p: [
                            'Big data is a collection of large, complex data that cannot be processed efficiently with traditional technology such as Excel. Analysing it lets analysts, researchers and businesses decide better and faster.',
                        ],
                    },
                    {
                        h: 'Where it comes from',
                        p: [
                            'Connected devices: smart watches, smart refrigerators and connected cars send location, temperature, behaviour and energy use.',
                            'Social media: posts, comments, photos, videos and likes. These sources may be unreliable.',
                            'Financial data: electronic payments, banking and trading record amounts, users, places and times.',
                            'Smart devices: phones, cameras and smart home devices record usage, location and interaction.',
                            'Digital content: videos, images and audio produce views, interactions and comments.',
                            'Government data: population registers, censuses, tax records and surveys.',
                            'Geographic data: satellites and GPS record roads, traffic and the environment, as in mapping apps.',
                        ],
                    },
                    {
                        h: 'The five Vs',
                        p: [
                            'Volume: the amount. Velocity: the speed of generation and processing. Variety: the mix of structured and unstructured types. Veracity: how trustworthy the data is. Value: the usefulness you can actually extract.',
                            'Data can be plenty and fast but still worthless if it is wrong, which is why veracity and value sit beside volume and velocity.',
                        ],
                    },
                    {
                        h: 'Types of data',
                        p: [
                            'Structured data sits in tables with rows and columns, such as customer records, financial data and transactions. It is easy to search and analyse.',
                            'Unstructured data has no table form: text, images, audio and video. It is difficult to analyse with traditional tools, which is why AI tools are used on it.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'Big data is best described as',
                        o: ['any file saved on a computer', 'large, complex data that traditional tools cannot process usefully', 'a database with fewer than a thousand rows', 'data stored only on paper'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'Which V refers to the reliability and quality of the data?',
                        o: ['Volume', 'Velocity', 'Veracity', 'Variety'],
                        a: 2,
                    },
                    {
                        k: 'mcq',
                        q: 'A smart watch recording heart rate and activity is a source of big data through',
                        o: ['government data', 'internet-connected devices', 'financial data', 'digital content'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'Photos, videos and voice notes are examples of',
                        o: ['structured data', 'unstructured data', 'a census', 'a database table'],
                        a: 1,
                    },
                    {
                        k: 'tf',
                        q: 'Data from social media is always accurate and reliable.',
                        a: false,
                    },
                    {
                        k: 'tf',
                        q: 'Structured data is organised in tables of rows and columns.',
                        a: true,
                    },
                    {
                        k: 'fill',
                        q: 'The V that describes the speed at which data is created and processed is ________.',
                        a: 'velocity',
                    },
                    {
                        k: 'fill',
                        q: 'Traffic and road data collected by satellites and GPS belongs to ________ and spatial data.',
                        a: 'geographic',
                    },
                    {
                        k: 'why',
                        q: 'Explain why traditional software such as Excel cannot handle big data.',
                        a: 'Because the volume is too large and the types are mostly unstructured, such as video and text, while Excel is built for tables of structured rows and columns. It also cannot process data arriving at high speed.',
                    },
                    {
                        k: 'calc',
                        q: 'A shop wants to know which products to stock. Name three big data sources it could use and one risk in each.',
                        a: 'Its own sales and payment records (risk: wrong entries or missing branches), its social media pages and reviews (risk: unreliable, opinion rather than fact), and website or app clicks (risk: bot traffic and duplicated visits). Cleaning and checking the data first is what makes the result usable.',
                    },
                ],
            },
            {
                id: 'u1l4',
                n: 'Lesson 4',
                title: 'Big Data and Its Relationship to Artificial Intelligence',
                video: { id: '1NzfC5tQ6medyKVxsbGHaaOScSfXoJjT_', title: 'Big Data and Its Relationship to Artificial Intelligence', meta: 'شرح عربي · من الكتاب · 2:50' },
                terms: [
                    { t: 'Data collection', d: 'Gathering massive amounts of data from its sources' },
                    { t: 'Data cleaning', d: 'Removing errors, duplicates and wrong values before analysis' },
                    { t: 'Machine learning', d: 'Models that improve their performance as they are trained on more data' },
                    { t: 'Deep learning', d: 'Machine learning with many layers, used for images, speech and language' },
                    { t: 'NLP', d: 'Natural Language Processing: teaching machines to understand and produce human language' },
                    { t: 'Computer vision', d: 'Teaching machines to read images and video, as in face recognition' },
                    { t: 'Predictive analytics', d: 'Using past data to forecast future events' },
                    { t: 'Overfitting', d: 'A model that memorises its training data and fails on new cases' },
                ],
                secs: [
                    {
                        h: 'Why the two need each other',
                        p: [
                            'AI needs big data to operate and learn, and AI technologies are what process and analyse that mass of data to extract value from it. One without the other is limited.',
                        ],
                    },
                    {
                        h: 'The five stages of processing',
                        p: [
                            'Collection: gather the data from its sources. Storage: keep it in large databases on servers or in the cloud. Cleaning: remove errors, duplicates and wrong values. Analysis: use advanced tools such as AI and machine learning. Information extraction: pull out the useful information that improves work or supports a decision.',
                        ],
                    },
                    {
                        h: 'What big data is used for',
                        p: [
                            'AI itself: algorithms that imitate human abilities such as pattern recognition, speech, vision and logical reasoning.',
                            'Machine learning and deep learning: more and better data means better learning and more accurate prediction, for example forecasting weather.',
                            'Network monitoring and cybersecurity: watching traffic patterns to detect attacks.',
                            'E-commerce: understanding customer behaviour, improving recommendations, adjusting prices.',
                        ],
                    },
                    {
                        h: 'How big data raises AI performance',
                        p: [
                            'Accuracy: training on a wide range of cases reduces overfitting, so the model works on new situations.',
                            'Advanced applications: large language models need huge text sets; computer vision needs large sets of images and video; predictive analytics needs long history.',
                            'Hidden insights: patterns that traditional tools miss, such as medical records that reveal how to diagnose a disease or personalise treatment.',
                            'Continuous learning: live data streams let a model keep adapting.',
                            'User experience: understanding how people use a product to personalise recommendations and automate tasks.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'Which stage comes directly after data collection in big data processing?',
                        o: ['Analysis', 'Storage', 'Cleaning', 'Information extraction'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'Removing duplicates and errors from collected data is called',
                        o: ['data storage', 'data cleaning', 'data collection', 'data visualisation'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'Large language models such as GPT depend most directly on',
                        o: ['computer vision datasets', 'very large text datasets', 'financial records only', 'GPS data'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'A model that memorises its training data and fails on new cases suffers from',
                        o: ['overfitting', 'cleaning', 'storage limits', 'low velocity'],
                        a: 0,
                    },
                    {
                        k: 'tf',
                        q: 'AI can work at its best without big data.',
                        a: false,
                    },
                    {
                        k: 'tf',
                        q: 'Predictive analytics uses historical data to forecast future events.',
                        a: true,
                    },
                    {
                        k: 'fill',
                        q: '________ vision lets a computer recognise faces and detect objects in images.',
                        a: 'Computer',
                    },
                    {
                        k: 'fill',
                        q: 'The branch of AI that lets machines understand and produce human language is called natural language ________.',
                        a: 'processing',
                    },
                    {
                        k: 'why',
                        q: 'Explain why cleaning the data matters before analysis.',
                        a: 'Because collected data often holds errors, duplicates and wrong values. Analysis of dirty data produces wrong patterns and wrong predictions, so the model learns the mistakes. Cleaning first is what makes the extracted information trustworthy.',
                    },
                    {
                        k: 'calc',
                        q: 'A hospital wants AI to help diagnose a disease earlier. Describe the stages it should follow.',
                        a: 'Collect the records and images it already has, store them in one secure database, clean them so that missing or duplicated entries and wrong readings are removed, then analyse them with machine learning to find patterns, and finally extract the information as a model that flags early signs. Live new cases keep improving it over time, and patient privacy must be protected throughout.',
                    },
                ],
            },
        ],
    },
    {
        n: 2,
        title: 'Website Design and Creation',
        blurb: 'UI and UX, HTML and CSS, your own project, AI tools',
        lessons: [
            {
                id: 'u2l1',
                n: 'Lesson 1',
                title: 'Principles of Designing Professional and Attractive Website Interfaces',
                video: { id: '1cmMTMSyMNWS7padElyMBl1B3Kph5sp0l', title: 'Principles of Designing Professional and Attractive Website Interfaces', meta: 'شرح عربي · من الكتاب · 2:47' },
                terms: [
                    { t: 'User interface (UI)', d: 'What the user sees and touches: layout, colours, buttons, text' },
                    { t: 'User experience (UX)', d: 'How easy and pleasant the whole journey through the site feels' },
                    { t: 'Layout', d: 'The arrangement of elements on the page' },
                    { t: 'Navigation', d: 'The menus and links that move the visitor between pages' },
                    { t: 'Consistency', d: 'The same colours, fonts and button styles everywhere' },
                    { t: 'Accessibility', d: 'Design that works for people with different abilities and devices' },
                    { t: 'Responsive design', d: 'A layout that adapts to phone, tablet and desktop screens' },
                    { t: 'Wireframe', d: 'A simple sketch of the page structure before building it' },
                ],
                secs: [
                    {
                        h: 'UI and UX are not the same',
                        p: [
                            'The user interface is the surface: where the title sits, which colour the button has, how large the text is. The user experience is the journey: can the visitor find what they need quickly, without confusion or extra clicks.',
                            'A site can look attractive and still be a bad experience if the menu is hidden, the text is small, or the pages are slow.',
                        ],
                    },
                    {
                        h: 'Design principles that make a page work',
                        p: [
                            'Clear hierarchy: the most important element is the largest and the first thing the eye lands on. One main idea per screen.',
                            'White space: empty space is not waste, it separates groups and makes the page calm and readable.',
                            'Consistency: a small palette, two fonts at most, the same button shape everywhere.',
                            'Readable typography: enough size and line height for a phone screen, short lines, strong contrast.',
                            'Simple navigation: a visible menu, few choices, and the visitor always knows where they are.',
                            'Feedback: a button shows that it was pressed, a form says what went wrong.',
                            'Accessibility: text alternatives for images, labels on inputs, colour that is not the only way to carry meaning.',
                        ],
                    },
                    {
                        h: 'Plan before you design',
                        p: [
                            'Start from the goal and the audience: who visits, and what should they do? Then collect the content, group it into pages, and sketch a wireframe of each page before writing any code.',
                            'Mobile first: design the phone layout first, then let it grow on wider screens. Most visitors arrive on a phone.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'Which one describes the user experience rather than the user interface?',
                        o: ['The colour of the submit button', 'How quickly a visitor finds the page they need', 'The font size of the heading', 'The position of the logo'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'Designing the phone layout first and then widening it is called',
                        o: ['desktop first', 'mobile first', 'wireframing', 'prototyping'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'A simple sketch of a page structure before building it is a',
                        o: ['wireframe', 'database', 'browser', 'domain'],
                        a: 0,
                    },
                    {
                        k: 'mcq',
                        q: 'Which of these supports accessibility?',
                        o: ['Using colour alone to show an error', 'Adding text alternatives to images', 'Small grey text on a dark background', 'Hiding the navigation menu'],
                        a: 1,
                    },
                    {
                        k: 'tf',
                        q: 'A website can look attractive and still give a poor user experience.',
                        a: true,
                    },
                    {
                        k: 'tf',
                        q: 'Using as many different fonts and colours as possible makes a page professional.',
                        a: false,
                    },
                    {
                        k: 'fill',
                        q: 'A layout that adapts to phone, tablet and desktop screens is called ________ design.',
                        a: 'responsive',
                    },
                    {
                        k: 'fill',
                        q: 'Keeping the same colours and button styles on every page is called ________.',
                        a: 'consistency',
                    },
                    {
                        k: 'why',
                        q: 'Explain why white space improves a web page.',
                        a: 'Because empty space separates groups of elements, so the eye knows what belongs together. It reduces clutter, makes text easier to read and makes the important element stand out.',
                    },
                    {
                        k: 'calc',
                        q: 'Sketch, in words, the plan for a school website home page. Say what comes first and why.',
                        a: 'Top: the school name and a short sentence about the school, because the visitor must know immediately where they are. Below it: a visible menu with few items such as About, News, Subjects, Contact. Then the most important content, a short news block with dates. Footer: address and contact. One accent colour, one font family, generous spacing, phone layout first.',
                    },
                ],
            },
            {
                id: 'u2l2',
                n: 'Lesson 2',
                title: 'Web Page Format (HTML and CSS)',
                video: { id: '1kYVEZptP_Ufw4YfuuJzPO2RxC5ZGnCrM', title: 'Web Page Format (HTML and CSS)', meta: 'شرح عربي · من الكتاب · 3:36' },
                terms: [
                    { t: 'HTML', d: 'The language that gives a page its structure and content' },
                    { t: 'Tag', d: 'A marker such as <p> that tells the browser what an element is' },
                    { t: 'Element', d: 'An opening tag, its content and its closing tag' },
                    { t: 'Attribute', d: 'Extra information inside a tag, such as href in a link' },
                    { t: 'CSS', d: 'The language that controls how the page looks' },
                    { t: 'Selector', d: 'The part of a CSS rule that says which elements are styled' },
                    { t: 'Property and value', d: 'The pair inside a CSS rule, such as color: blue' },
                    { t: 'External stylesheet', d: 'A separate .css file linked to the page and reused by all pages' },
                ],
                secs: [
                    {
                        h: 'The structure of an HTML page',
                        p: [
                            'A page begins with a doctype declaration, then a head and a body. The head holds the title and links to stylesheets; the body holds everything the visitor sees.',
                            'Common tags: h1 to h6 for headings, p for a paragraph, a for a link, img for an image, ul and li for a list, div for a block container, table for tabular data.',
                        ],
                    },
                    {
                        h: 'Elements and attributes',
                        p: [
                            'An element is written with an opening tag, the content, and a closing tag: <p>Hello</p>. Some elements are empty, such as <img src="photo.jpg" alt="A school garden">.',
                            'Attributes add information: href says where a link goes, src names the image file, alt describes the image for someone who cannot see it.',
                        ],
                    },
                    {
                        h: 'CSS: the basic rule',
                        p: [
                            'A CSS rule has a selector and a block of declarations. For example: p { color: #333333; font-size: 18px; }. The selector picks the elements, each declaration sets a property to a value.',
                            'CSS can be inline in a style attribute, internal inside a style element in the head, or external in a .css file linked from every page. External is the cleanest for a site with several pages, because one change updates all of them.',
                        ],
                    },
                    {
                        h: 'Keep the structure clean',
                        p: [
                            'Use the tag that matches the meaning: headings for headings, lists for lists. Indent nested elements so the structure is readable. Name classes by what they do, such as card-title, not by colour.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'Which part of an HTML page holds the title and links to stylesheets?',
                        o: ['The body', 'The head', 'The footer', 'The nav'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'In the tag <img src="photo.jpg" alt="A school garden">, the part src="photo.jpg" is',
                        o: ['an element', 'an attribute', 'a selector', 'a property'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'In the rule h1 { color: teal; }, the selector is',
                        o: ['color', 'teal', 'h1', 'the braces'],
                        a: 2,
                    },
                    {
                        k: 'mcq',
                        q: 'Which CSS placement is best for a site with several pages?',
                        o: ['Inline in every tag', 'An external .css file linked from each page', 'Internal style in the body', 'No CSS at all'],
                        a: 1,
                    },
                    {
                        k: 'tf',
                        q: 'The body element holds what the visitor sees on the page.',
                        a: true,
                    },
                    {
                        k: 'tf',
                        q: 'Every HTML element must have a closing tag.',
                        a: false,
                        e: 'Some elements are empty, such as img and br, and have no closing tag.',
                    },
                    {
                        k: 'fill',
                        q: 'The attribute that describes an image for someone who cannot see it is ________.',
                        a: 'alt',
                    },
                    {
                        k: 'fill',
                        q: 'The CSS part that says which elements a rule applies to is the ________.',
                        a: 'selector',
                    },
                    {
                        k: 'why',
                        q: 'Explain why an external stylesheet saves work on a multi-page site.',
                        a: 'Because the styles live in one file that every page links to. Changing that one file updates the look of all pages, instead of editing the style of each page separately.',
                    },
                    {
                        k: 'calc',
                        q: 'Write the HTML skeleton of a page with a title, one heading, one paragraph and one link to the school site.',
                        a: '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>My School</title></head><body><h1>My School</h1><p>Welcome to our school website.</p><a href="https://example.com">School website</a></body></html>',
                    },
                ],
            },
            {
                id: 'u2l3',
                n: 'Lesson 3',
                title: 'My Digital Project for My School',
                video: { id: '1jafpJW2AQ3nZZLk8uEbDO0KVYLzx1Il1', title: 'My Digital Project for My School', meta: 'شرح عربي · من الكتاب · 2:15' },
                terms: [
                    { t: 'Digital project', d: 'A planned website built to solve a real need for a known audience' },
                    { t: 'Goal', d: 'The one thing the site must achieve' },
                    { t: 'Audience', d: 'The people the site is made for' },
                    { t: 'Sitemap', d: 'A diagram of the pages and how they connect' },
                    { t: 'Content inventory', d: 'The list of text, images and files the site needs' },
                    { t: 'Testing', d: 'Checking every page and link on phone and computer before publishing' },
                    { t: 'Iteration', d: 'Improving the site in small rounds after feedback' },
                ],
                secs: [
                    {
                        h: 'Start from a real need',
                        p: [
                            'A school project works when it answers a question students actually have: the timetable, exam dates, clubs, how to contact a teacher. Write the goal in one sentence and name the audience before opening any editor.',
                        ],
                    },
                    {
                        h: 'Plan the pages',
                        p: [
                            'Draw a sitemap: a home page and a few pages under it, each with one job. Keep the number small at the start, five pages is enough for a school project.',
                            'List the content each page needs, and note where each photo or fact comes from. Content collected first means no empty pages later.',
                        ],
                    },
                    {
                        h: 'Build, test, improve',
                        p: [
                            'Build the home page first with the shared header and menu, then repeat that structure on the other pages so the site stays consistent.',
                            'Test on a phone and on a computer: every link opens, every image shows, text is readable, forms work. Ask two classmates to find one thing each, then fix and republish.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'The first step of a digital project is',
                        o: ['choosing colours', 'defining the goal and the audience', 'buying a domain', 'writing the CSS'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'A sitemap shows',
                        o: ['the colours of the site', 'the pages and how they connect', 'the server settings', 'the font sizes'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'Testing a site on a phone and a computer before publishing is done to',
                        o: ['make it slower', 'catch broken links and unreadable layouts', 'add more pages', 'change the domain'],
                        a: 1,
                    },
                    {
                        k: 'tf',
                        q: 'A school project site should copy the header and menu on every page.',
                        a: true,
                    },
                    {
                        k: 'tf',
                        q: 'Collecting the content can wait until the site is published.',
                        a: false,
                    },
                    {
                        k: 'fill',
                        q: 'A diagram of the pages of a site and how they connect is called a ________.',
                        a: 'sitemap',
                    },
                    {
                        k: 'fill',
                        q: 'Improving the site in small rounds after feedback is called ________.',
                        a: 'iteration',
                    },
                    {
                        k: 'why',
                        q: 'Explain why the number of pages should stay small at the start.',
                        a: 'Because each page needs content, testing and maintenance. A few complete pages that work are more useful than many empty or broken ones, and a small site is easy to finish and improve.',
                    },
                    {
                        k: 'calc',
                        q: 'Plan a four-page site for your school. Name the pages and the job of each.',
                        a: 'Home: the school name, a short introduction and the latest news. About: the school, its stages and its rules. News and dates: exam and event dates, updated regularly. Contact: address, phone and a short form. Every page shares the same header and menu.',
                    },
                ],
            },
            {
                id: 'u2l4',
                n: 'Lesson 4',
                title: 'Creating Your Website with the Help of Artificial Intelligence',
                video: { id: '1wioXvj3GOQsK5VqApVkYC0p-rBQgnQ9w', title: 'Creating Your Website with the Help of Artificial Intelligence', meta: 'شرح عربي · من الكتاب · 2:17' },
                terms: [
                    { t: 'AI website builder', d: 'A tool that generates a site from a written description' },
                    { t: 'Prompt', d: 'The description you give the AI tool to generate the page' },
                    { t: 'Template', d: 'A ready-made layout the tool fills with your content' },
                    { t: 'Generated code', d: 'HTML and CSS the tool writes for you' },
                    { t: 'Review', d: 'Reading and correcting what the tool produced' },
                    { t: 'Publishing', d: 'Making the finished site reachable on the internet' },
                ],
                secs: [
                    {
                        h: 'What AI can do for a site',
                        p: [
                            'A free AI builder can produce a layout, a colour scheme and the first version of the code from a clear description. It can also rewrite text, suggest headings, and translate.',
                            'It is fastest for a small site with simple pages, and it is a good way to see a design idea before building it by hand.',
                        ],
                    },
                    {
                        h: 'Write a good prompt',
                        p: [
                            'Say who the site is for, what it contains, how many pages, the tone, and any colours you want. Name the sections of the home page in order. The more concrete the description, the less you have to fix afterwards.',
                            'Example: a four-page site for a prep school, in English, calm blue and white, a large school name at the top, a news block, a menu with About, News, Subjects, Contact, phone-first layout.',
                        ],
                    },
                    {
                        h: 'You still own the result',
                        p: [
                            'Read the generated code and check the structure: headings where headings belong, images with alt text, working links. Check on a phone.',
                            'Do not publish personal data, passwords or other people photos without permission. Credit any content the tool did not create, and make sure the text is true, because the tool can invent facts confidently.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'A prompt in an AI website builder is',
                        o: ['a password', 'the description you give the tool', 'the published address', 'the browser used'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'What should you do with the code an AI tool generates?',
                        o: ['Publish it immediately', 'Read it, check it and correct it', 'Delete it', 'Send it to classmates only'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'Which detail improves an AI prompt the most?',
                        o: ['Saying make it nice', 'Naming the audience, the pages and the sections in order', 'Adding your password', 'Asking for every colour in the world'],
                        a: 1,
                    },
                    {
                        k: 'tf',
                        q: 'An AI tool can invent facts, so the text it writes must be checked.',
                        a: true,
                    },
                    {
                        k: 'tf',
                        q: 'Once an AI tool generates a site, testing on a phone is unnecessary.',
                        a: false,
                    },
                    {
                        k: 'fill',
                        q: 'A ready-made layout that a builder fills with your content is called a ________.',
                        a: 'template',
                    },
                    {
                        k: 'fill',
                        q: 'Making the finished site reachable on the internet is called ________.',
                        a: 'publishing',
                    },
                    {
                        k: 'why',
                        q: 'Explain why a detailed prompt produces a better site.',
                        a: 'Because the tool builds exactly what is described. A vague request leaves the structure, the tone and the content to chance, so you end up rewriting most of it. Naming the audience, the pages and the sections gives the tool enough to produce something close to what you need.',
                    },
                    {
                        k: 'calc',
                        q: 'Write the prompt you would give an AI builder for a one-page site about your class.',
                        a: 'A one-page site for a prep 2 class in an Egyptian language school, in English, bright but calm, phone-first. Top: the class name and a photo of the classroom with alt text. Then a short paragraph about the class, a list of the subjects with the teacher of each, the weekly timetable as a simple table, and a contact line for the class representative. No personal phone numbers. One accent colour, one font family.',
                    },
                ],
            },
        ],
    },
];
