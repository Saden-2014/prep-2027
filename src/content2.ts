import type { Lesson } from './types';

export const unit2: Lesson[] = [
  {
    id: 'u2l1',
    unit: 2,
    n: 'Lesson 1',
    title: 'Chemical Reactions',
    video: { id: '1GjqyN_xnWLEvsZE0gUHBuXyd7RajmuP9', title: 'Chemical Reactions', meta: 'شرح عربي · 2:39' },
    titleAr: '',
    terms: [
      { en: 'Physical change', ar: 'a change in state or shape with no change in chemical composition' },
      { en: 'Chemical change', ar: 'a change that produces new substances with different properties' },
      { en: 'Chemical reaction', ar: 'breaking the bonds of the reactants and forming new bonds' },
      { en: 'Reactants', ar: 'the substances that enter a reaction' },
      { en: 'Products', ar: 'the substances produced by a reaction' },
      { en: 'Precipitate', ar: 'an insoluble solid formed during a reaction' },
      { en: 'Effervescence', ar: 'the rapid escape of gas, seen as bubbling or fizzing' },
    ],
    secs: [
      {
        h: 'Physical or chemical change?',
        p: [
          'A physical change alters the state or the shape of a substance without changing its chemical composition, such as the melting of ice.',
          'A chemical change produces new substances with different chemical properties from the originals, such as the combustion of wood.',
        ],
      },
      {
        h: 'What is a chemical reaction?',
        p: [
          'A chemical reaction is the process of breaking the bonds between the atoms of the reacting substances and forming new bonds between the atoms of the products, which have different properties from the originals.',
          'A reaction happens when reactants combine, decompose, or are replaced by other reactants. Try it: baking soda (sodium bicarbonate) plus vinegar (dilute acetic acid) fizzes and gives off carbon dioxide, which inflates a balloon fitted over the bottle.',
        ],
      },
      {
        h: 'How to tell a reaction happened',
        p: [
          'Formation of a precipitate: sodium chloride solution plus silver nitrate solution gives a white precipitate of silver chloride, which is insoluble in water and turns violet in sunlight.',
          'Colour change: a zinc plate in blue copper sulphate solution makes the blue colour disappear as colourless zinc sulphate forms, while reddish-brown copper is deposited on the plate.',
          'Evolution of a gas: a magnesium strip in dilute hydrochloric acid gives bubbles of hydrogen gas.',
          'Emission of light and heat: burning magnesium in air glows with a bright light and gives off heat, leaving a white powder of magnesium oxide, which dissolves in water.',
        ],
      },
      {
        h: 'Properties before and after a reaction',
        p: [
          'Burning sugar: gentle heating turns it into a brown melt, and burning it is a reaction indicated by a strong caramel smell, a colour change, smoke, and a new black substance: carbon.',
          'Oil plus caustic soda solution, heated from 40°C to 50°C, changes consistency and forms a new substance: soap.',
          'Everyday examples: frying an egg, a cut apple browning in air, iron rusting in moist air, and fireworks giving out light and heat.',
        ],
      },
    ],
    qs: [
      { k: 'mcq', q: 'Which of the following is a chemical change?', o: ['Sublimation of iodine', 'Charcoal turning into ash', 'Heating an iron rod', 'Melting ice'], a: 1, e: 'Ash is a new substance with different properties from charcoal, so the change is chemical.' },
      { k: 'mcq', q: 'Burning table sugar is indicated by the formation of:', o: ['a solid and smoke', 'a white precipitate and smoke', 'a green solution and a reddish-brown gas', 'a white powder and a bright light'], a: 0, e: 'The black solid is carbon, together with smoke and a caramel smell.' },
      { k: 'mcq', q: 'These reactions were carried out: (1) burning a magnesium strip, (2) adding hydrochloric acid to magnesium, (3) adding sulphuric acid to baking soda. Which give off a gas?', o: ['(1) only', '(2) only', '(1) and (2)', '(2) and (3)'], a: 3, e: '(2) gives hydrogen and (3) gives carbon dioxide; (1) gives light and heat.' },
      { k: 'tf', q: 'Every chemical reaction releases heat.', a: false, e: 'Not every reaction does: some absorb heat. What all reactions share is breaking the bonds of the reactants, forming bonds in the products, and making new substances.' },
      { k: 'tf', q: 'In a chemical reaction the atoms are broken and disappear.', a: false, e: 'Bonds break, not atoms; the atoms are rearranged, which is the law of conservation of matter.' },
      { k: 'fill', q: 'The substances entering a reaction are the .............. and the substances produced are the ..............', a: 'reactants — products' },
      { k: 'fill', q: 'The white precipitate formed when silver nitrate reacts with sodium chloride is ..............', a: 'silver chloride (AgCl)' },
      { k: 'why', q: 'Explain why frying an egg is a chemical change.', a: 'It produces new substances with different properties: the colour and texture of both the white and the yolk change, which means the chemical composition changed, not just the state or shape.' },
      { k: 'why', q: 'Explain why adding caustic soda solution to oil while heating shows a chemical reaction.', a: 'The consistency changes and a new substance forms, soap, which has different properties from the oil and the soda.' },
      { k: 'calc', q: 'You have AgCl, NaCl, AgNO₃ and NaNO₃. Identify the reactants and products of a reaction that forms a precipitate.', a: 'Reactants: AgNO₃ + NaCl. Products: AgCl (the white precipitate) + NaNO₃.' },
    ],
  },
  {
    id: 'u2l2',
    unit: 2,
    n: 'Lesson 2',
    title: 'Chemical Equations',
    video: { id: '1MCqPIRTuJowmSGoQcIUy2Q8Ew2egYuM9', title: 'Chemical Equations', meta: 'شرح عربي · 2:40' },
    titleAr: '',
    terms: [
      { en: 'Chemical equation', ar: 'a symbolic representation of a reaction' },
      { en: 'Balanced equation', ar: 'an equation with equal numbers of atoms of each element on both sides' },
      { en: 'Coefficient', ar: 'the number written before a formula; this is what balancing changes' },
      { en: 'Subscript', ar: 'the small number inside a formula, giving the atoms in one molecule; never changed when balancing' },
      { en: 'Law of conservation of mass', ar: 'the total mass of the reactants equals the total mass of the products' },
      { en: 'Aqueous solution', ar: 'a substance dissolved in water, written (aq)' },
    ],
    secs: [
      {
        h: 'The symbolic equation',
        p: [
          'A chemical equation shows the reactants and products using symbols and molecular formulas, in the simplest whole-number ratio.',
          'Reactants are written on the left and products on the right, with an arrow showing the direction of the reaction. Conditions are written on the arrow.',
          'State symbols: (s) solid or insoluble precipitate, (l) liquid, (g) gas, (v) vapour, (aq) aqueous solution. On the arrow: Heat for heating, cat. for a catalyst, dil. for a dilute acid, conc. for a concentrated acid.',
        ],
      },
      {
        h: 'The law of conservation of mass',
        p: [
          'Experiment: calcium chloride solution and sodium sulphate solution are weighed in a stoppered flask, mixed, and weighed again. The mass does not change, even though a precipitate of calcium sulphate forms.',
          'So the total mass of the reactants equals the total mass of the products. This is the law of conservation of mass, first stated by the French scientist Antoine Lavoisier, the father of chemistry.',
          'The meaning: reactants are not destroyed and nothing appears from nothing. The atoms of the reactants are rearranged into products with the same number of atoms of each element.',
        ],
      },
      {
        h: 'How to balance an equation',
        p: [
          '1) Write the correct molecular formulas of all reactants and products. 2) Count the atoms of each element on both sides. 3) If the numbers differ, change one coefficient in front of a formula and count again. 4) Repeat if the difference remains. 5) Check that every element balances and that the coefficients are in the simplest ratio.',
          'Important: a coefficient goes before a formula and is what balancing changes. The subscripts inside a formula must not change, because they give the number of atoms in one molecule. A coefficient of 1 is not written.',
        ],
      },
      {
        h: 'Worked example: making ammonia',
        p: [
          'N₂ + H₂ → NH₃ is unbalanced: nitrogen is 2 and 1, hydrogen is 2 and 3.',
          'Give ammonia the coefficient 2: N₂ + H₂ → 2NH₃, which leaves hydrogen at 2 and 6. Then give hydrogen the coefficient 3: N₂ + 3H₂ → 2NH₃.',
          'Check: N: 2 = 2 and H: 6 = 6. The balanced equation is N₂(g) + 3H₂(g) → 2NH₃(g).',
        ],
      },
    ],
    qs: [
      { k: 'mcq', q: 'The balanced equation for nitrogen reacting with hydrogen to form ammonia is:', o: ['N₂ + H₂ → NH₃', 'N₂ + 2H₂ → 2NH₃', 'N₂ + 3H₂ → 2NH₃', '2N₂ + 3H₂ → 2NH₃'], a: 2 },
      { k: 'mcq', q: 'In the balanced equation PCl₃ + 4H₂O → H₃PO₄ + 5HCl, the total of the reactant coefficients and the total of the product subscripts are, in order:', o: ['5 and 7', '5 and 10', '9 and 5', '6 and 5'], a: 0, e: 'Coefficients: 1 + 4 = 5. Subscripts in the products: H₃PO₄ (3 and 4) plus HCl (1) = 7.' },
      { k: 'mcq', q: 'The symbol (aq) in an equation means:', o: ['gas', 'liquid', 'aqueous solution', 'solid precipitate'], a: 2 },
      { k: 'tf', q: 'Balancing an equation may involve changing the subscripts in a formula.', a: false, e: 'Subscripts give the atoms in one molecule and stay fixed; balancing only changes coefficients.' },
      { k: 'tf', q: 'The law of conservation of mass means the mass of the reactants equals the mass of the products.', a: true },
      { k: 'fill', q: 'The number written before a formula and used in balancing is called a ..............', a: 'coefficient' },
      { k: 'fill', q: 'The French scientist who stated the law of conservation of mass was ..............', a: 'Antoine Lavoisier' },
      { k: 'why', q: 'Explain why the mass of a stoppered flask does not change after calcium chloride and sodium sulphate solutions react inside it.', a: 'The atoms of the reactants are only rearranged into products, so the number and mass of atoms of each element stay the same (the law of conservation of mass), and the flask is closed so no gas escapes.' },
      { k: 'why', q: 'Explain why H₂ + O₂ → H₂O is not balanced.', a: 'There are 2 oxygen atoms on the left and 1 on the right. The balanced equation is 2H₂ + O₂ → 2H₂O.' },
      { k: 'calc', q: 'Balance: __Al + __O₂ → __Al₂O₃', a: '4Al + 3O₂ → 2Al₂O₃. Check: Al 4 = 4 and O 6 = 6.' },
      { k: 'calc', q: 'Zinc reacts with oxygen to form zinc oxide. Write the balanced equation with state symbols, given that zinc and zinc oxide are solids.', a: '2Zn(s) + O₂(g) → 2ZnO(s). Check: Zn 2 = 2 and O 2 = 2.' },
    ],
  },
  {
    id: 'u2l3',
    unit: 2,
    n: 'Lesson 3',
    title: 'Nutritional Chemistry',
    video: { id: '1hd35Yxn667pxCd3989mmFzUdDeLBeJ1r', title: 'Nutritional Chemistry', meta: 'شرح عربي · 2:26' },
    titleAr: '',
    terms: [
      { en: 'Nutritional chemistry', ar: 'the branch of chemistry that studies the nutrients in food' },
      { en: 'Carbohydrates', ar: 'organic compounds of carbon, hydrogen and oxygen; the main energy source' },
      { en: 'Monosaccharides', ar: 'single-unit sugars such as glucose and fructose' },
      { en: 'Disaccharides', ar: 'two-unit sugars such as sucrose and maltose' },
      { en: 'Polysaccharides', ar: 'many-unit carbohydrates such as starch and cellulose' },
      { en: 'Benedict solution', ar: 'the test for glucose' },
      { en: 'Iodine solution', ar: 'the test for starch: turns dark blue' },
      { en: 'Sudan (IV) solution', ar: 'the test for fats: turns red' },
      { en: 'Biuret solution', ar: 'the test for protein: turns violet' },
      { en: 'Amino acids', ar: 'the building units of proteins' },
      { en: 'Enzymes', ar: 'proteins that act as catalysts' },
    ],
    secs: [
      {
        h: 'Carbohydrates',
        p: [
          'Nutritional chemistry studies the nutrients in food: carbohydrates, fats and proteins. Carbohydrates are organic compounds of carbon, hydrogen and oxygen. Their main sources are bread, potatoes, rice, grains, vegetables and some fruits, and they give food its sweet taste.',
          'Classification: monosaccharides such as glucose (grape sugar) and fructose (fruit sugar), the simplest form; disaccharides made of two units, such as sucrose (one glucose plus one fructose) and maltose (two glucose units); oligosaccharides of 3 to 9 units, such as raffinose in legumes; and polysaccharides of more than 9 units, such as starch and cellulose.',
        ],
      },
      {
        h: 'Detecting carbohydrates',
        p: [
          'Glucose: add blue Benedict solution and heat in a water bath for five minutes. The colour changes according to the glucose concentration, which is the basis of urine sugar tests for diabetes.',
          'Starch: put drops of yellowish-brown iodine solution on half a potato. It turns dark blue, because potatoes contain starch.',
        ],
      },
      {
        h: 'Why carbohydrates and fats matter',
        p: [
          'Carbohydrates are a source of energy, support brain function, form the cellulose of plant cell walls, and take part in making flower nectar. Industrially they give paper from cellulose, cosmetics from sugars and starch, and medicine capsules.',
          'Fats contain the same elements as carbohydrates but supply more energy. Sources are butter, eggs, milk, meat, nuts and vegetable oils. When the body takes in more carbohydrate than it needs, the excess is stored in the liver and muscles as glycogen or in cells as fat, and is burned when needed, such as during fasting or a diet.',
          'Cholesterol is a fatty substance that deposits on the inner walls of the arteries, blocking them and raising the risk of heart disease. To keep it normal: eat less fat and fried food, exercise regularly, and drink plenty of water.',
        ],
      },
      {
        h: 'Detecting fats and proteins',
        p: [
          'Fats: add Sudan (IV) solution to egg yolk mixed with water and shake; a red colour appears on the surfaces of the mixture.',
          'Proteins: organic compounds whose basic units are amino acids, which dissolve in water and contain nitrogen in addition to carbon, hydrogen and oxygen. Animal sources are red and white meat, fish, eggs, milk and its products; plant sources are legumes, nuts and soybeans.',
          'Test: add a few drops of Biuret solution to egg white and shake gently; the colour changes from blue to violet.',
        ],
      },
      {
        h: 'Why proteins matter',
        p: [
          'In the body they build muscles and repair and grow damaged cells, form enzymes that act as catalysts, and form antibodies that support the immune system against microbes.',
          'In industry they give gelatin from the proteins of animal bones and skin, insulin for treating diabetes through genetic engineering, and enzymes used in laundry detergents to remove stains.',
        ],
      },
    ],
    qs: [
      { k: 'mcq', q: 'Which food type gives a violet colour with Biuret solution?', o: ['Glucose', 'Protein', 'Starch', 'Fats'], a: 1 },
      { k: 'mcq', q: 'The balls in a model of a protein molecule represent:', o: ['amino acids', 'monosaccharides', 'starch molecules', 'fatty acids'], a: 0 },
      { k: 'mcq', q: 'Enzymes are:', o: ['energy-rich proteins', 'proteins that work as catalysts', 'energy-rich carbohydrates', 'carbohydrates that work as catalysts'], a: 1 },
      { k: 'tf', q: 'Proteins contain nitrogen in addition to carbon, hydrogen and oxygen.', a: true },
      { k: 'tf', q: 'Cellulose and maltose are both polysaccharides.', a: false, e: 'Cellulose is a polysaccharide, but maltose is a disaccharide made of two glucose units.' },
      { k: 'fill', q: 'Starch is detected with .............. solution, which turns ..............', a: 'iodine — dark blue' },
      { k: 'fill', q: 'The building units of proteins are called ..............', a: 'amino acids' },
      { k: 'why', q: 'Explain why fats supply more energy than carbohydrates.', a: 'Fats contain the same elements but store more energy per unit mass, so they release more energy when broken down.' },
      { k: 'why', q: 'Explain why Benedict solution is heated in a water bath when testing for glucose.', a: 'The reaction needs heating, and a water bath heats the tubes evenly; the resulting colour depends on the glucose concentration.' },
      { k: 'calc', q: 'A food sample turns dark blue with iodine, stays blue with Biuret, and turns red-orange with Sudan (IV). What does it contain?', a: 'Starch (from iodine) and fat (from Sudan), with no protein, because Biuret did not turn violet.' },
      { k: 'calc', q: 'A dough is made of 100 g flour, 250 mL milk, one egg and salt. Which organic compounds does it contain?', a: 'Flour is rich in starch (carbohydrate), and milk and egg are rich in proteins and fats, so it contains carbohydrates, proteins and fats.' },
    ],
  },
];
