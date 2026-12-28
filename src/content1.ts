import type { Lesson } from './types';

export const unit1: Lesson[] = [
  {
    id: 'u1l1',
    unit: 1,
    n: 'Lesson 1',
    title: 'States of Matter',
    video: { id: '1IWmaduD1clXWt0LByKPDuEQIapsG3IbU', title: 'States of Matter', meta: 'شرح عربي · 3:05' },
    titleAr: '',
    terms: [
      { en: 'Matter', ar: 'anything that has mass and occupies space' },
      { en: 'Mass', ar: 'a constant quantity that does not change from one place to another' },
      { en: 'Fluids', ar: 'liquids and gases, grouped together because they flow' },
      { en: 'Diffusion', ar: 'particles moving from a region of high concentration to one of low concentration' },
      { en: 'Compressibility', ar: 'the ability to reduce volume by increasing pressure' },
      { en: 'Particle theory', ar: 'the theory that explains the behaviour of matter through its particles' },
      { en: 'Interparticle spaces', ar: 'the spaces between the particles of a substance' },
      { en: 'Brownian motion', ar: 'random motion of larger particles inside a fluid, caused by molecular collisions' },
      { en: 'Viscosity', ar: 'a liquid resistance to flow' },
      { en: 'Plasma', ar: 'the fourth state of matter, formed when a gas is ionized' },
    ],
    secs: [
      {
        h: 'Matter and its three states',
        p: [
          'Matter is anything that has mass and occupies space. Mass is a constant quantity: it does not change when the substance is moved from one place to another.',
          'Matter is classified by its physical state into three common states: solid, liquid and gas.',
        ],
      },
      {
        h: 'Shape, volume and flow',
        p: [
          'Solids such as wood and iron have a fixed shape and a fixed volume. Liquids such as water and oil take the shape of the container that holds them, but their volume stays the same. Gases take both the shape and the volume of the container.',
          'Liquids and gases can flow, so they are grouped together as fluids. The flow of a liquid depends on its viscosity.',
        ],
      },
      {
        h: 'Compressibility and diffusion',
        p: [
          'Compressibility is the possibility of changing a volume by increasing the pressure on it. Gases are easily compressed because the spaces between their particles are very large, so the volume drops without the particles themselves getting smaller. Solids and liquids are very hard to compress.',
          'Diffusion is the movement of particles from a region of high concentration to a region of low concentration. It is very fast in gases, medium in liquids and very slow in solids. The rate rises with temperature, and lighter molecules diffuse faster than heavier ones.',
        ],
      },
      {
        h: 'The particle theory of matter',
        p: [
          'The assumptions: all matter is made of particles too small to see; the particles of one substance are identical and differ from those of another; attraction forces act between particles and store potential energy; interparticle spaces vary with the state; and particles have kinetic energy and move in straight lines, differently in each state.',
        ],
      },
      {
        h: 'Explaining the properties',
        p: [
          'In solids the attraction forces are very strong and the spaces are very small, so particles only vibrate in a fixed position. That gives a fixed shape and volume. In liquids the forces are weaker and the spaces larger, which allows flow and taking the shape of the container. In gases the forces are very weak, so particles move randomly and completely freely.',
          'When relatively large particles are present in a fluid, such as dust in air or pollen in water, collisions with the fluid molecules make them move randomly in all directions. This is Brownian motion, and it helps explain how a gas diffuses and fills a container.',
        ],
      },
      {
        h: 'The plasma state',
        p: [
          'When gases are ionized they become positively charged ions and negatively charged free electrons. This is plasma, the fourth state of matter, characterized by high electrical conductivity.',
          'Most matter in outer space is plasma: the Sun, the stars and cosmic nebulae. Plasma also occurs in lightning and the aurora. It is used in plasma air conditioners, where gases pass through a strong electric field so the charged ions break down pollutants, germs and viruses.',
        ],
      },
    ],
    qs: [
      { k: 'mcq', q: 'Air and water are similar in that they both:', o: ['have mass', 'can be seen', 'have a fixed shape', 'have a fixed volume'], a: 0, e: 'Both are matter, and all matter has mass. A fixed shape belongs to solids, and being visible is not a property of matter.' },
      { k: 'mcq', q: 'Air, water and fine sand are sealed in three syringes and the pistons are pressed. Which one clearly changes volume?', o: ['The air', 'The water', 'The fine sand', 'All three by the same amount'], a: 0, e: 'Gases are the most compressible because the spaces between their particles are very large.' },
      { k: 'mcq', q: 'Potassium permanganate spreads faster in hot water than in cold water because:', o: ['the kinetic energy of the particles rises with temperature', 'the mass increases', 'the viscosity increases', 'the interparticle spaces shrink'], a: 0 },
      { k: 'tf', q: 'Diffusion in solids is faster than in gases.', a: false, e: 'The opposite: diffusion is fastest in gases and very slow in solids.' },
      { k: 'tf', q: 'When water changes state, the number and size of its molecules stay the same.', a: true, e: 'A change of state is physical: H₂O stays H₂O.' },
      { k: 'fill', q: 'The movement of particles from a region of high concentration to a region of low concentration is called ..............', a: 'diffusion' },
      { k: 'fill', q: 'The fourth state of matter, produced when gases are ionized, is ..............', a: 'plasma' },
      { k: 'why', q: 'Explain why air can be compressed in a syringe but the same volume of water cannot.', a: 'The spaces between gas particles are very large, so pressing brings the particles closer and reduces the volume without changing the particles themselves. In a liquid the particles are already close together, so there is almost no space to remove.' },
      { k: 'why', q: 'Explain why gas particles move randomly and completely freely.', a: 'Because the attraction forces between gas particles are very weak and the spaces between them are very large, so nothing holds them in fixed positions.' },
      { k: 'calc', q: 'Two molecules of the same gas at the same temperature: one is lighter, one is heavier. Which diffuses faster, and why?', a: 'The lighter one. Diffusion speeds up with temperature and slows down as mass increases, so lighter molecules travel faster.' },
    ],
  },
  {
    id: 'u1l2',
    unit: 1,
    n: 'Lesson 2',
    title: 'Changes in the States of Matter',
    video: { id: '1uwKMEUOV2D9EUjTXUTYlg1OTGbnNmwaH', title: 'Changes in the States of Matter', meta: 'شرح عربي · 2:51' },
    titleAr: '',
    terms: [
      { en: 'Melting', ar: 'solid to liquid' },
      { en: 'Freezing', ar: 'liquid to solid' },
      { en: 'Boiling', ar: 'vaporization at the boiling point, with bubbles inside the liquid' },
      { en: 'Evaporation', ar: 'vaporization from the surface at any temperature' },
      { en: 'Condensation', ar: 'vapour to liquid' },
      { en: 'Sublimation', ar: 'solid straight to gas' },
      { en: 'Deposition', ar: 'gas straight to solid, the reverse of sublimation' },
      { en: 'Melting point', ar: 'the temperature at which a solid melts' },
      { en: 'Boiling point', ar: 'the temperature at which a liquid boils' },
    ],
    secs: [
      {
        h: 'Heat changes the state',
        p: [
          'In daily life matter changes from one state to another when it gains or loses a quantity of thermal energy. Ice melts when it gains heat; water vapour condenses on a cold glass when it loses heat.',
        ],
      },
      {
        h: 'The heating curve: why the temperature stops rising',
        p: [
          'As ice is heated its temperature rises to the melting point, 0°C at normal atmospheric pressure, then stays constant until all the ice has melted. The water then warms to its boiling point, 100°C, and the temperature stays constant again until all of it has evaporated.',
          'The reason: during melting and boiling the thermal energy gained is used to weaken the attraction forces between particles and change the state, not to raise kinetic energy, so the temperature does not rise. Before and after the change, the energy raises the kinetic energy of the particles and the temperature climbs.',
        ],
      },
      {
        h: 'What changes the melting and boiling points',
        p: [
          'Every pure substance has fixed melting and boiling points at normal atmospheric pressure. Two factors change them: atmospheric pressure and purity.',
          'Pressure: above normal pressure, water boils above 100°C and ice freezes below 0°C, which is how a pressure cooker saves time and fuel. Below normal pressure, as on mountain peaks, water boils below 100°C: the boiling point drops 1°C for every 300 m of altitude.',
          'Purity: impurities change the attraction forces between particles, so both points shift by an amount that depends on concentration. Purity is checked by comparing a substance melting or boiling point with its fixed pure value.',
        ],
      },
      {
        h: 'The changes are reversible',
        p: [
          'Melting and freezing are reversible, and so are evaporation and condensation. A change of state is a physical change: the molecules keep their composition, so water (H₂O) does not break into hydrogen and oxygen when it changes state.',
          'Sublimation is the change from solid straight to gas without passing through the liquid state, as with dry ice (solid carbon dioxide) and iodine. Deposition is the reverse: gas straight to solid, as in the formation of frost.',
        ],
      },
      {
        h: 'Boiling and evaporation',
        p: [
          'Boiling turns a liquid into vapour at its boiling point, with bubbles forming inside the liquid. Evaporation happens at the surface at temperatures below the boiling point, without bubbles, which is how wet clothes dry in the air.',
          'The rate of evaporation rises when the temperature rises (more particles have enough energy to escape), when the exposed surface area increases, when humidity falls, and when air currents increase.',
        ],
      },
    ],
    qs: [
      { k: 'mcq', q: 'The same change of state happens in:', o: ['boiling and condensation', 'boiling and evaporation', 'freezing and condensation', 'freezing and evaporation'], a: 1, e: 'Both turn a liquid into a gas; boiling does it at the boiling point with bubbles.' },
      { k: 'mcq', q: 'Water in a pressure cooker boils at:', o: ['less than 100°C', 'exactly 100°C', 'more than 100°C', 'a constant 90°C'], a: 2, e: 'The cooker traps steam, the pressure inside rises, and the boiling point goes up, so cooking is faster.' },
      { k: 'mcq', q: 'A substance changing from gas straight to solid is called:', o: ['sublimation', 'deposition', 'condensation', 'freezing'], a: 1 },
      { k: 'tf', q: 'During melting the temperature stays constant even though heating continues.', a: true, e: 'The energy goes into weakening the attraction forces and changing the state.' },
      { k: 'tf', q: 'Turning water into vapour changes the composition of its molecules and produces a new substance.', a: false, e: 'It is a physical change: H₂O stays H₂O.' },
      { k: 'fill', q: 'The change from solid straight to gas is called .............., for example ..............', a: 'sublimation — the sublimation of dry ice or iodine' },
      { k: 'fill', q: 'During evaporation the attraction forces between molecules weaken and the spaces between them ..............', a: 'increase' },
      { k: 'why', q: 'Explain why wet clothes dry faster on a sunny, breezy day than on a still, humid one.', a: 'Higher temperature gives more molecules enough energy to escape the surface, air currents carry the vapour away, and high humidity slows evaporation.' },
      { k: 'why', q: 'Explain why water boils below 100°C on a mountain peak.', a: 'Atmospheric pressure is lower there, and the boiling point falls by 1°C for every 300 m above sea level.' },
      { k: 'calc', q: 'You climb to 1800 m above sea level. Estimate the boiling point of water (it drops 1°C per 300 m).', a: '1800 ÷ 300 = 6, so the boiling point drops 6°C: 100 − 6 = 94°C.' },
    ],
  },
  {
    id: 'u1l3',
    unit: 1,
    n: 'Lesson 3',
    title: 'Internal Energy and Temperature',
    video: { id: '173McLrXEUakGh7JKi2lP-3LW0_EAzLx5', title: 'Internal Energy and Temperature', meta: 'شرح عربي · 2:46' },
    titleAr: '',
    terms: [
      { en: 'System', ar: 'any part of the universe under study' },
      { en: 'Open system', ar: 'exchanges both energy and matter with the surroundings' },
      { en: 'Closed system', ar: 'exchanges energy only' },
      { en: 'Isolated system', ar: 'exchanges neither energy nor matter' },
      { en: 'Internal energy', ar: 'the sum of the kinetic and potential energy of all the particles' },
      { en: 'Temperature', ar: 'a measure of the average kinetic energy of the particles' },
      { en: 'Heat', ar: 'energy transferred because of a temperature difference' },
      { en: 'Specific heat', ar: 'the heat needed to raise 1 kg of a substance by 1°C' },
    ],
    secs: [
      {
        h: 'Systems and their types',
        p: [
          'A system is any part of the universe under study, where changes in energy and matter are observed. It has a boundary that separates it from the surroundings.',
          'An open system exchanges both energy and matter, such as an open container of boiling water. A closed system exchanges energy only, such as a soft drink can in ice. An isolated system exchanges neither, such as a thermos flask.',
        ],
      },
      {
        h: 'Internal energy and temperature',
        p: [
          'The particles of a system have kinetic energy and potential energy. Their sum over all the particles is the internal energy of the system.',
          'The potential energy of solid particles is the highest, while the potential energy of gas particles is almost zero.',
          'Temperature measures the average kinetic energy of the particles: average kinetic energy = total kinetic energy ÷ number of particles. Hot water particles have a higher average kinetic energy than cold water particles.',
        ],
      },
      {
        h: 'What decides the size of a temperature change',
        p: [
          'An object that gains heat warms up, and one that loses heat cools down. The size of the change depends on three things: the mass, the type of substance, and its state.',
          'Mass: with the same quantity of heat on two different masses of the same substance, the smaller mass warms more, because the energy is spread over fewer particles so the average kinetic energy rises further.',
          'Type and state: equal masses of water and oil given the same heat warm by different amounts, oil warming more because water has a higher specific heat. Equal masses of water and ice also warm by different amounts, ice warming more.',
        ],
      },
      {
        h: 'Specific heat',
        p: [
          'Specific heat is the quantity of heat needed to raise the temperature of 1 kg of a substance by 1°C. Approximate values in J/kg·°C: mercury 140, copper 385, iron 450, aluminium 900, corn oil 2000, ice 2090, water 4180.',
          'Water has a very high specific heat, so it absorbs a large amount of heat without a large temperature rise. That is why it is used as the coolant in a car radiator.',
        ],
      },
    ],
    qs: [
      { k: 'mcq', q: 'The internal energy of water increases when:', o: ['its temperature changes from 70°C to 60°C', 'water vapour condenses on a leaf', 'a quantity of water is heated from 20°C to 30°C', 'it is placed in a refrigerator'], a: 2, e: 'More heat means more kinetic energy of the particles, so more internal energy.' },
      { k: 'mcq', q: 'A system that exchanges neither energy nor matter with the surroundings is:', o: ['an open container', 'a drink can in ice', 'an insulated thermos flask', 'a cup of hot tea'], a: 2 },
      { k: 'mcq', q: 'Which substance needs the most heat to raise 1 kg of it by 1°C?', o: ['Mercury', 'Copper', 'Iron', 'Water'], a: 3, e: 'Water has the highest specific heat in the table, 4180 J/kg·°C.' },
      { k: 'tf', q: 'Two bodies at the same temperature must have the same internal energy.', a: false, e: 'Internal energy also depends on mass, type and state. A small cup and a large container at the same temperature hold different internal energy.' },
      { k: 'tf', q: 'The internal energy of a system is the sum of the kinetic and potential energy of all its particles.', a: true },
      { k: 'fill', q: 'The temperature of a system is a measure of the .............. of its particles.', a: 'average kinetic energy' },
      { k: 'fill', q: 'The heat needed to raise 1 kg of a substance by 1°C is called its ..............', a: 'specific heat' },
      { k: 'why', q: 'Explain why the same amount of heat raises the temperature of a small mass of water more than a large mass.', a: 'The heat is distributed over fewer particles, so their average kinetic energy rises by a larger amount and the temperature climbs more.' },
      { k: 'why', q: 'Explain why water is used as a coolant in a car engine.', a: 'Its specific heat is high (4180 J/kg·°C), so it absorbs a lot of heat with only a small temperature rise, which protects the engine from damage.' },
      { k: 'calc', q: 'How much heat is needed to raise 2 kg of water by 10°C? (specific heat of water 4180 J/kg·°C)', a: 'Heat = mass × specific heat × temperature change = 2 × 4180 × 10 = 83 600 J (83.6 kJ).' },
    ],
  },
  {
    id: 'u1l4',
    unit: 1,
    n: 'Lesson 4',
    title: 'Methods of Heat Transfer',
    video: { id: '1sWsbKEg_CuaO8VzEZlxee1uhVi5uxfSu', title: 'Methods of Heat Transfer', meta: 'شرح عربي · 2:21' },
    titleAr: '',
    terms: [
      { en: 'Heat', ar: 'energy transferred because of a temperature difference' },
      { en: 'Thermal equilibrium', ar: 'the state in which two systems reach the same temperature' },
      { en: 'Conduction', ar: 'heat transfer through solids, from particle to particle' },
      { en: 'Thermal conductivity', ar: 'a measure of how well a substance conducts heat' },
      { en: 'Conductors', ar: 'materials that conduct heat well, such as metals' },
      { en: 'Insulators', ar: 'materials that conduct heat poorly, such as wood and plastic' },
      { en: 'Convection', ar: 'heat transfer in liquids and gases by convection currents' },
      { en: 'Radiation', ar: 'heat transfer by electromagnetic waves, with no medium needed' },
      { en: 'Infrared rays', ar: 'the radiation given off by warm objects' },
      { en: 'Thermography', ar: 'imaging with a camera that detects thermal radiation' },
    ],
    secs: [
      {
        h: 'Heat and thermal equilibrium',
        p: [
          'When two non-isolated systems at different temperatures touch, energy moves from the hotter one to the cooler one. That transferred energy is heat, and it keeps flowing until both reach the same temperature: thermal equilibrium.',
        ],
      },
      {
        h: 'Conduction',
        p: [
          'In solids, heat travels along the object from one point to another, from the hotter part to the cooler part. This is conduction.',
          'Explained by the particle theory: when one end of a metal rod is heated, the average kinetic energy of its particles rises and they vibrate more. Some of that energy passes to neighbouring particles when they collide, raising their kinetic energy, and so on along the rod. The particles themselves do not move from their positions.',
        ],
      },
      {
        h: 'Conductors and insulators',
        p: [
          'Metals are good thermal conductors; wood and plastic are thermal insulators. Diamond is the best natural thermal conductor, followed by silver and then copper.',
          'That is why cooking pans are metal and their handles are plastic or wood. Polystyrene panels between hollow clay bricks insulate walls, preventing rapid temperature change inside a building and cutting air-conditioning costs. Electronic devices use good conductors such as silver to carry heat away from their components.',
        ],
      },
      {
        h: 'Convection',
        p: [
          'Convection happens in liquids and gases through the movement of their particles. Water at the bottom of a heated container gains heat, its particles move faster and further apart, its density falls, and it rises. Cooler, denser water sinks to take its place, forming convection currents.',
          'Examples: a space heater placed on the floor warms the air, which rises while cooler air sinks and spreads the heat around the room. An eagle can soar without flapping its wings on warm rising air currents.',
        ],
      },
      {
        h: 'Radiation',
        p: [
          'Radiation carries thermal energy as electromagnetic waves and needs no medium, which is how the Sun heat reaches Earth across space.',
          'Warm objects give off infrared rays. A thermographic camera detects that radiation and turns it into coloured images whose colours follow the temperature, which is useful for imaging in the dark and for measuring the temperature of objects. Snakes hunt at night by sensing the infrared rays given off by their prey.',
        ],
      },
    ],
    qs: [
      { k: 'mcq', q: 'Heat transfer in liquids and gases by the movement of the particles themselves is:', o: ['conduction', 'convection', 'radiation', 'compression'], a: 1 },
      { k: 'mcq', q: 'Heat from the Sun reaches Earth by:', o: ['conduction', 'convection', 'radiation', 'all three'], a: 2, e: 'Space is a vacuum with no medium, so conduction and convection cannot work; radiation does.' },
      { k: 'mcq', q: 'Cooking pan handles are made of plastic or wood because those materials are:', o: ['good conductors', 'thermal insulators', 'easy to melt', 'electrical conductors'], a: 1 },
      { k: 'tf', q: 'In conduction the particles themselves travel from the hot end to the cold end.', a: false, e: 'Only energy travels, through vibration and collisions; the particles stay in place.' },
      { k: 'tf', q: 'Heat flows from the hotter body to the cooler one until thermal equilibrium.', a: true },
      { k: 'fill', q: 'Heat transfer through solids from one point to another is called ..............', a: 'conduction' },
      { k: 'fill', q: 'Cameras that detect thermal radiation and turn it into coloured images are called ..............', a: 'thermographic cameras' },
      { k: 'why', q: 'Explain why a room heater is placed near the floor rather than near the ceiling.', a: 'Warm air around it rises while cooler air sinks to replace it, so convection currents spread the heat through the whole room.' },
      { k: 'why', q: 'Explain why polystyrene panels are used between hollow clay bricks in walls.', a: 'They are thermal insulators with low conductivity, so they stop rapid temperature change inside the building and reduce air-conditioning costs.' },
      { k: 'calc', q: 'A cup of tea at 70°C stands in a room at 25°C and is not insulated. Which way does heat flow, and when does it stop?', a: 'Heat flows from the tea (70°C) to the surrounding air (25°C) and stops when the tea reaches room temperature: thermal equilibrium.' },
    ],
  },
];
