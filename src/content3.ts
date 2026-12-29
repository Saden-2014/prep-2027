import type { Lesson } from './types';

export const unit3: Lesson[] = [
  {
    id: 'u3l1',
    unit: 3,
    n: 'Lesson 1',
    title: 'Photosynthesis',
    video: { id: '1agLjrsj3L69JVPQdpOYEa5S_JuZILecm', title: 'Photosynthesis', meta: 'شرح عربي · 2:21' },
    titleAr: '',
    terms: [
      { en: 'Photosynthesis', ar: 'making food from water and carbon dioxide in the presence of light' },
      { en: 'Green plastids (chloroplasts)', ar: 'the organelles in plant cells where photosynthesis happens' },
      { en: 'Stroma', ar: 'the fluid inside the plastid, holding the enzymes for the light independent reactions' },
      { en: 'Grana', ar: 'stacks of thylakoids, where the light dependent reactions happen' },
      { en: 'Thylakoids', ar: 'disc-like membranes stacked into grana' },
      { en: 'Chlorophyll', ar: 'the green pigment that absorbs light' },
      { en: 'Light dependent reactions', ar: 'the stage that needs light, in the grana' },
      { en: 'Light independent reactions', ar: 'the stage that needs no light, in the stroma' },
      { en: 'Vertical farming', ar: 'growing crops in multi-storey buildings with artificial light' },
    ],
    secs: [
      {
        h: "Van Helmont's experiment",
        p: [
          'Until the 17th century most scientists believed plants took their nutrients from the soil. The Belgian scientist Van Helmont planted a willow sapling of 2.2 kg in a pot holding 90 kg of dry soil and watered it for five years without adding anything else.',
          'After five years the tree weighed 75 kg while the soil had lost only 55 g. His conclusion: the growth of the tree does not depend mainly on nutrients absorbed from the soil, and the small loss of soil comes from the small amounts of soil elements the plant takes up.',
          'Later research showed that plants also use carbon dioxide and sunlight to make their food, and that water is the key element for growth.',
        ],
      },
      {
        h: 'The structure of a green plastid',
        p: [
          'Photosynthesis takes place in the green plastids of the cells in the green parts of plants, especially leaves and herbaceous stems such as the mallow plant, and in green algae.',
          'A green plastid has a double membrane that lets substances in and out; the stroma, the fluid-filled inner space holding most of the enzymes for the reactions that need no light; and the grana, stacks of thylakoid membranes, fifteen or more of them, where the light dependent reactions take place. In some thylakoids the edge extends to connect with a thylakoid in a neighbouring granum, which increases the membrane area exposed to light.',
          'The thylakoid membranes contain pigments including green chlorophyll. Plastids are classified by pigment into green plastids, coloured plastids found in fruits such as plums and in flower petals, and colourless plastids found in potatoes and sweet potatoes.',
        ],
      },
      {
        h: 'How chlorophyll absorbs light',
        p: [
          'Experiment: crush spinach leaves with ethyl alcohol, filter the green solution, then shine light through a red, then a blue, then a green transparent sheet onto it.',
          'The chlorophyll solution transmits green light only and absorbs red and blue light, whose energy drives the reactions in the grana that turn light energy into chemical energy stored in glucose. That is why leaves look green: an opaque object absorbs the other colours and reflects its own.',
        ],
      },
      {
        h: 'The two stages',
        p: [
          'Stage one, the light dependent reactions, on the thylakoid membranes: chlorophyll absorbs the energy of blue and red light and becomes excited. Part of that energy is used to split water into oxygen and hydrogen.',
          'Stage two, the light independent reactions, in the stroma: hydrogen, carried on a compound on the thylakoid membranes, moves into the stroma and combines with carbon dioxide from the air, using the energy from the first stage and the enzymes in the stroma, to form glucose.',
          'The equation: 6CO₂ + 6H₂O (light and chlorophyll) → C₆H₁₂O₆ + 6O₂. The plant rearranges atoms from simple molecules into its food, and oxygen is a by-product.',
          'The glucose forms starch granules that dissolve only slightly in cold water and are stored in leaves, roots and stems. Storage efficiency is high in taro corms, sweet potato roots and potato stems.',
        ],
      },
      {
        h: 'Starch, and what limits the rate',
        p: [
          'Variegated leaf experiment: boil the leaf in water for two minutes to break the cell walls, heat it in ethanol in a water bath until the green colour disappears so it will not hide the result, wash it in water, then add iodine solution.',
          'Only the green areas turn dark blue, because they contain starch; areas covered with opaque tape do not change because no light reached them. So both chlorophyll and light are needed to make starch.',
          'The rate of photosynthesis depends on light intensity, temperature and carbon dioxide concentration, as well as water, mineral salts and wind. Each factor has an optimum, after which the rate stops rising, and very high temperatures slow it down.',
          'A modern application is vertical farming: multi-storey buildings with artificial lighting and hydroponics, a way to grow food where arable land is scarce.',
        ],
      },
    ],
    qs: [
      { k: 'mcq', q: "Van Helmont's experiment showed the importance of which factor in plant growth?", o: ['Water', 'Soil', 'Sunlight', 'Carbon dioxide'], a: 0, e: 'The soil lost only 55 g while the tree gained a lot of mass, so water is the key element.' },
      { k: 'mcq', q: 'The light dependent reactions of photosynthesis take place in:', o: ['the stroma', 'the thylakoid membranes of the grana', 'the outer membrane', 'the cytoplasm'], a: 1 },
      { k: 'mcq', q: 'The enzymes for the reactions that need no light are found in:', o: ['the grana', 'the stroma', 'the thylakoids', 'the double membrane'], a: 1 },
      { k: 'tf', q: 'A chlorophyll solution absorbs green light and transmits red and blue.', a: false, e: 'The opposite: it transmits green and absorbs red and blue, which is why leaves look green.' },
      { k: 'tf', q: 'Coloured plastids are found in flower petals and in fruits such as plums.', a: true },
      { k: 'fill', q: 'The overall equation: 6CO₂ + 6H₂O → .............. + 6O₂', a: 'C₆H₁₂O₆ (glucose)' },
      { k: 'fill', q: 'The oxygen released in photosynthesis comes from splitting ..............', a: 'water (H₂O)' },
      { k: 'why', q: 'Explain why plant leaves look green.', a: 'Chlorophyll absorbs red and blue light and transmits or reflects green, and an opaque object reflects its own colour.' },
      { k: 'why', q: 'Explain why the areas of a variegated leaf covered with opaque tape do not turn blue with iodine.', a: 'No light reaches them, so the light dependent reactions cannot run, no glucose and no starch are made, and iodine does not change colour.' },
      { k: 'calc', q: 'Why is the leaf boiled in ethanol before iodine is added in the variegated leaf experiment?', a: 'To remove the green chlorophyll, so its colour does not hide the colour iodine produces, making the starch test clear.' },
      { k: 'calc', q: 'A plant stands in very dim light. What happens to the two stages and to growth?', a: 'The light dependent reactions slow or stop because they need light, so little hydrogen and energy reach the stroma, the light independent reactions slow, less glucose and starch are made, and growth weakens.' },
    ],
  },
  {
    id: 'u3l2',
    unit: 3,
    n: 'Lesson 2',
    title: 'Cellular Respiration',
    video: { id: '19sO4kA9g_QoK8l7nvq0FnFbOKq_5ZndR', title: 'Cellular Respiration', meta: 'شرح عربي · 2:30' },
    titleAr: '',
    terms: [
      { en: 'Gas exchange', ar: 'taking in oxygen and releasing carbon dioxide' },
      { en: 'Cellular respiration', ar: 'breaking down nutrients inside cells to release energy' },
      { en: 'Mitochondria', ar: 'the power stations of the cell' },
      { en: 'Cristae', ar: 'the folds of the inner mitochondrial membrane' },
      { en: 'Matrix', ar: 'the fluid inside the inner membrane' },
      { en: 'Pyruvic acid', ar: 'the product of the first stage of respiration' },
      { en: 'Metabolism', ar: 'all the building and breaking reactions in the body' },
      { en: 'Anabolism', ar: 'building reactions that consume energy' },
      { en: 'Catabolism', ar: 'breaking reactions that release energy' },
    ],
    secs: [
      {
        h: 'Gas exchange or cellular respiration?',
        p: [
          'Gas exchange is a biological process in which a plant exchanges carbon dioxide and oxygen with its surroundings, so that photosynthesis can run in the daytime and respiration day and night. Plants have no specialized respiratory system; they take oxygen from the air through natural openings in the leaves called stomata.',
          'Respiration happens day and night in all cells, while photosynthesis happens only in daylight in cells that contain green plastids, because it needs light.',
          'Evidence: oxygen use is shown by the blue colour of methylene blue solution disappearing, and carbon dioxide production by clear limewater turning milky.',
        ],
      },
      {
        h: 'Cellular respiration and the mitochondrion',
        p: [
          'Cellular respiration is the breakdown of large nutrient molecules such as glucose inside living cells in the presence of oxygen, where the atoms are rearranged into smaller molecules of water and carbon dioxide, releasing energy. Most of it takes place inside the mitochondria.',
          'A mitochondrion is a bean-shaped organelle found in most cells that works as a power station. It has an outer membrane that protects it and controls what enters and leaves, an inner membrane folded into cristae that increase the internal surface area, and a matrix, the fluid inside the inner membrane, holding the enzymes that catalyse the reactions.',
          'Cells that need a lot of energy, such as liver and muscle cells, contain more mitochondria.',
        ],
      },
      {
        h: 'The stages of cellular respiration',
        p: [
          'Stage one takes place in the cytoplasm without oxygen from the air: glucose molecules are broken down in the presence of water into two molecules of pyruvic acid, releasing a limited amount of energy. The acid then passes into the mitochondria.',
          'Stage two takes place inside the mitochondria in the presence of oxygen, where a set of reactions produces a large amount of energy, water and carbon dioxide.',
          'The overall equation: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy.',
        ],
      },
      {
        h: 'Metabolism: building and breaking',
        p: [
          'Living organisms need energy for growth, movement and all vital processes, which happens through a series of chemical reactions in the cells. These include anabolism and catabolism, together known as metabolism.',
          'Anabolism consumes energy to build a large complex molecule from many simple ones, such as forming proteins from amino acids in the cytoplasm.',
          'Catabolism releases energy by breaking a large molecule into simpler ones, such as breaking down glucose during cellular respiration or breaking down proteins.',
          'Note: breaking the bonds inside glucose absorbs energy, but breaking down glucose as a whole process, breaking bonds and forming new ones, releases energy and forms new products.',
        ],
      },
      {
        h: 'A quick comparison',
        p: [
          'The light dependent reactions of photosynthesis happen in the grana of green plastids and release oxygen to the air. Cellular respiration happens in the mitochondria and releases carbon dioxide to the air.',
          'Photosynthesis is anabolic and consumes energy; cellular respiration is catabolic and releases energy. Both run together in daylight in green cells.',
        ],
      },
    ],
    qs: [
      { k: 'mcq', q: 'Respiration happens:', o: ['day and night in all cells', 'day and night only in the cells of green parts', 'only at night in all cells', 'only at night in the cells of green parts'], a: 0 },
      { k: 'mcq', q: 'Mitochondria contain:', o: ['a folded outer membrane', 'a flat inner membrane', 'a fluid matrix called cristae', 'a matrix containing enzymes'], a: 3 },
      { k: 'mcq', q: 'Green plastids and mitochondria are similar in having:', o: ['enzymes in the stroma and the matrix', 'cristae', 'thylakoids', 'grana'], a: 0 },
      { k: 'tf', q: 'The first stage of cellular respiration takes place in the mitochondria.', a: false, e: 'The first stage is in the cytoplasm without oxygen; the second is in the mitochondria with oxygen.' },
      { k: 'tf', q: 'Photosynthesis is an anabolic process and cellular respiration is catabolic.', a: true },
      { k: 'fill', q: 'The product of the first stage of cellular respiration is ..............', a: 'pyruvic acid (two molecules per glucose molecule)' },
      { k: 'fill', q: 'The blue colour of methylene blue solution disappearing shows ..............', a: 'that oxygen is being used in respiration' },
      { k: 'why', q: 'Explain why liver and muscle cells contain more mitochondria.', a: 'They need a large amount of energy, and the mitochondria are where most of the energy of cellular respiration is produced.' },
      { k: 'why', q: 'Explain why the inner mitochondrial membrane is folded into cristae.', a: 'To increase the internal surface area, which raises the efficiency of energy production in cellular respiration.' },
      { k: 'calc', q: 'Write the balanced equation for aerobic cellular respiration.', a: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy. Check: C 6 = 6, H 12 = 12, O 18 = 18.' },
      { k: 'calc', q: 'Classify as anabolic (A) or catabolic (C): wound healing; converting amino acids into proteins; cellular respiration; converting fats into energy.', a: 'Wound healing: A. Amino acids into proteins: A. Cellular respiration: C. Fats into energy: C.' },
    ],
  },
];
