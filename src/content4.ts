import type { Lesson } from './types';

export const unit4: Lesson[] = [
  {
    id: 'u4l1',
    unit: 4,
    n: 'Lesson 1',
    title: "Changes in Earth's Surface",
    video: { id: '1hCf5CJekEhXDwFsD0pX2e_1FjZFVo3XU', title: "Changes in Earth's Surface", meta: 'شرح عربي · 2:43' },
    titleAr: '',
    terms: [
      { en: 'Continental drift', ar: "Wegener's theory that the continents were once one landmass" },
      { en: 'Pangaea', ar: 'the single large continent of 200 million years ago' },
      { en: 'Tectonic plates', ar: 'the solid plates that make up the lithosphere' },
      { en: 'Lithosphere', ar: 'the crust plus the solid part of the upper mantle' },
      { en: 'Asthenosphere', ar: 'the molten rock layer the plates move over' },
      { en: 'Divergent movement', ar: 'plates moving away from each other' },
      { en: 'Convergent movement', ar: 'plates moving towards each other' },
      { en: 'Transform movement', ar: 'plates sliding sideways past each other' },
      { en: 'Earthquake', ar: 'rapid successive tremors in the crust' },
      { en: 'Volcano', ar: 'a vent that lets molten rock and gases escape' },
      { en: 'Meteorite', ar: 'a rock mass that reaches the ground from space' },
    ],
    secs: [
      {
        h: 'The continental drift theory',
        p: [
          "Earth's surface has changed over millions of years through geological processes until it took its present shape. In 1912 the German scientist Alfred Wegener proposed the theory of continental drift: 200 million years ago the land was a single large continent called Pangaea, which began to drift apart.",
          'About 135 million years ago Africa and South America began to separate, and over time the continents took their present shape. Wegener could not explain how the continents moved, until the theory of tectonic plates emerged as the modern development of his idea.',
        ],
      },
      {
        h: 'The theory of tectonic plates',
        p: [
          'The lithosphere, which includes the crust and the solid part of the upper mantle, is divided into solid plates of different shapes, thicknesses and areas: the tectonic plates.',
          'Oceanic plates consist of thin, high-density oceanic crust and part of the upper mantle. Continental plates consist of thick, low-density continental crust and part of the upper mantle.',
          'The plates move slowly and continuously, barely noticeable, over a layer of molten rock called the asthenosphere, driven by convection currents in that layer.',
        ],
      },
      {
        h: 'Three kinds of plate movement',
        p: [
          'Divergent: plates move apart and magma rises through the gap, forming new crust. The Red Sea formed by the divergence of two continental plates and may become an ocean in the future.',
          'Convergent: plates move towards each other because of a downward convection current and one subducts under the other. Two oceanic plates give new chains of volcanic islands such as Japan; two continental plates give mountain ranges such as the Himalayas; an oceanic plate meeting a continental plate gives the Andes, because the denser oceanic plate subducts under the lighter continental one.',
          'Transform: plates slide horizontally past each other, producing long faults such as the San Andreas fault.',
        ],
      },
      {
        h: 'Earthquakes, volcanoes and meteorites',
        p: [
          'Earthquakes are rapid successive tremors in the crust. Plate movement stores enormous energy in rocks, and when the rocks break the energy is released at the plate boundaries as tectonic earthquakes, the most common kind.',
          'Strong earthquakes change the surface by raising or submerging islands and coasts, causing landslides, cracking the ground, and producing tsunamis that reshape coastlines. They can also cause casualties and destroy buildings, roads, bridges and utility lines.',
          'A volcano is a vent that lets molten rock and trapped gases escape. Divergent movement opens cracks that magma rushes into, and convergent movement melts rock that rises through cracks, so volcanoes form at plate boundaries. Damage includes casualties from toxic gases and ash, cities buried in ash, polluted air and water, and acid rain.',
          'Earthquakes and volcanoes are not random: they follow a clear pattern along plate boundaries. Meteorites are rock masses that enter the atmosphere and hit the ground, some leaving huge craters such as the Arizona crater and the Mount Kamel crater in the Western Desert of Egypt. NASA developed the DART system to change the orbit of a meteorite and protect Earth.',
        ],
      },
    ],
    qs: [
      { k: 'mcq', q: 'The single large continent that existed 200 million years ago is called:', o: ['Pangaea', 'the Andes', 'the Himalayas', 'San Andreas'], a: 0 },
      { k: 'mcq', q: 'The Himalayan mountain range formed from:', o: ['divergence of two oceanic plates', 'convergence of two continental plates', 'transform movement', 'upward magma flow'], a: 1 },
      { k: 'mcq', q: 'The lithosphere consists of:', o: ['the crust only', 'the crust plus the solid part of the upper mantle', 'the whole mantle', 'the outer core'], a: 1 },
      { k: 'tf', q: 'The Red Sea formed by the divergence of two continental plates.', a: true },
      { k: 'tf', q: 'Earthquakes and volcanoes occur randomly on the surface.', a: false, e: 'They follow a clear pattern along tectonic plate boundaries.' },
      { k: 'fill', q: 'The plates move over a layer of molten rock called the ..............', a: 'asthenosphere' },
      { k: 'fill', q: 'The long fault produced by transform movement in America is the ..............', a: 'San Andreas fault' },
      { k: 'why', q: 'Explain why an oceanic plate subducts under a continental plate where they converge.', a: 'The oceanic plate has a higher density, so the denser plate sinks under the less dense one, which built the Andes.' },
      { k: 'why', q: 'Explain why tectonic earthquakes are the most common kind on Earth.', a: 'Plate movement stores huge energy in rocks, and when the rocks break that energy is released at plate boundaries, which happens continually as the plates move.' },
      { k: 'calc', q: 'Two oceanic plates converge. What forms? And if two continental plates converge?', a: 'Two oceanic plates: new chains of volcanic islands such as Japan. Two continental plates: mountain ranges such as the Himalayas.' },
    ],
  },
  {
    id: 'u4l2',
    unit: 4,
    n: 'Lesson 2',
    title: 'Formation of Minerals and Soil',
    video: { id: '1g_zcEoVx2l051kYKgRKOH1yMQJN-1tq9', title: 'Formation of Minerals and Soil', meta: 'شرح عربي · 2:34' },
    titleAr: '',
    terms: [
      { en: 'Mineral', ar: 'a naturally occurring solid inorganic substance with a crystalline structure and a specific chemical composition' },
      { en: 'Ore', ar: 'a rock or mineral mined for a useful element' },
      { en: 'Luster', ar: 'the way a mineral surface reflects light' },
      { en: 'Transparency', ar: 'how much light a mineral lets through' },
      { en: 'Crystallization', ar: 'forming crystals from a solution or a melt' },
      { en: 'Hydrothermal vents', ar: 'openings where superheated mineral-rich water reaches the sea floor' },
      { en: 'Soil', ar: 'the surface layer of the crust formed by broken rock and decayed organic matter' },
      { en: 'Humus', ar: 'decomposed organic matter in soil' },
      { en: 'Transported soil', ar: 'soil carried away from where it formed' },
      { en: 'Sedentary soil', ar: 'soil that stayed where it formed' },
      { en: 'Non-renewable resources', ar: 'resources that cannot be replaced once used' },
    ],
    secs: [
      {
        h: 'What is a mineral?',
        p: [
          'Geological processes form minerals, minerals make up rocks, and weathering and erosion of rocks form soil.',
          'A mineral is a naturally occurring solid inorganic substance with a crystalline structure and a specific chemical composition. Minerals occur as elements such as sulphur, or as compounds such as hematite (red iron oxide), which is widespread in the Eastern Desert of Egypt.',
        ],
      },
      {
        h: 'Properties of minerals',
        p: [
          'The specific chemical composition gives a mineral a definite crystalline structure, which sets its properties: colour, luster and transparency.',
          'Colour: some minerals have a definite colour, such as yellow sulphur, while others change with the impurities they contain, such as violet and pink quartz.',
          'Luster: some minerals look metallic, such as galena, which the ancient Egyptians used for eye makeup.',
          'Transparency: talc is opaque in some forms, mica is translucent, and pure quartz is transparent. Halite (table salt crystals) counts as a mineral, while opal is a mineraloid: it has a definite composition and luster but is not crystalline.',
        ],
      },
      {
        h: 'Where minerals come from',
        p: [
          'Minerals form mainly in two ways: solidification of magma, and crystallization of solutions at hydrothermal vents.',
          'From magma: most minerals in the crust form as magma solidifies. Magma rich in silica, potassium and sodium gives minerals such as mica and quartz; magma rich in magnesium and iron gives minerals such as olivine and pyroxene.',
          'From hydrothermal vents: ocean water seeps into cracks below the surface, is heated by magma and dissolves minerals from the surrounding rock. Superheated water at about 400°C rises through porous rock, and when it meets cold ocean water at about 2°C many minerals crystallize.',
          'You can see crystallization in the lab: dissolve sodium acetate in water to saturation, heat it and add more salt to make a supersaturated solution, then pour it slowly over cold solid sodium acetate; the excess salt collects around the cold salt and a column of crystals forms.',
        ],
      },
      {
        h: 'How soil forms',
        p: [
          'Soil is the surface layer of the crust formed by the fragmentation of rocks and the decomposition of organic matter, or both. Mature soil contains water, air, humus, clay, silt, gravel and sand.',
          'Weathering breaks and fragments rocks, mechanically by wind, running water, temperature differences and plant roots in cracks, or chemically. Erosion carries the fragments away from where they formed.',
          'Transported soil formed elsewhere and was carried away, such as river soil: the soil of the Nile Delta was carried by the Nile from the Ethiopian plateau over millions of years, so its chemical composition differs from the rock beneath it today.',
          'Sedentary soil stayed in place, such as residual soil formed by slow weathering of the rock in the same place, which therefore resembles the rock above it in composition. Examples in Egypt are Mariout soil and the soil of the oases, both formed from fragmented sandy and limestone rocks.',
        ],
      },
      {
        h: 'Non-renewable resources',
        p: [
          'Non-renewable resources are limited, so there is an urgent need to reduce the rate at which they are consumed.',
          'Growing human activity in mining, the extraction of fossil fuels and minerals, and the control that major mining companies in developed countries hold over the non-renewable resources of developing countries through agreements, lead to an unfair distribution of natural wealth and possibly to its depletion.',
          'Sustainability means protecting these resources from depletion and finding alternatives: shifting to renewable sources such as solar, wind and hydroelectric energy, and recycling minerals instead of new mining.',
        ],
      },
    ],
    qs: [
      { k: 'mcq', q: 'A mineral is:', o: ['a solid organic natural substance', 'a solid inorganic substance with a crystalline structure and a definite composition', 'a crystalline liquid', 'an inorganic gas'], a: 1 },
      { k: 'mcq', q: 'Opal is classed as a mineraloid because:', o: ['it is organic', 'it is not crystalline although it has a definite composition and luster', 'it is liquid', 'it has no colour'], a: 1 },
      { k: 'mcq', q: 'The soil of the Nile Delta is an example of:', o: ['sedentary soil', 'soil transported by rivers', 'volcanic soil', 'residual desert soil'], a: 1 },
      { k: 'tf', q: 'Most minerals in the crust form by crystallization from hydrothermal solutions.', a: false, e: 'Most form by the solidification of magma; hydrothermal crystallization is important but not the main source.' },
      { k: 'tf', q: 'Weathering breaks rocks down and erosion carries the fragments away.', a: true },
      { k: 'fill', q: 'The surface layer of the crust formed by broken rock and decayed organic matter is ..............', a: 'soil' },
      { k: 'fill', q: 'Superheated water at hydrothermal vents reaches about ..............', a: '400°C (it meets ocean water at about 2°C, and minerals crystallize)' },
      { k: 'why', q: 'Explain why the chemical composition of Nile Delta soil differs from the rock beneath it.', a: 'It is transported soil: it was broken down elsewhere, on the Ethiopian plateau, and carried by the Nile, so it did not form by weathering the rock underneath it.' },
      { k: 'why', q: 'Explain why non-renewable resources need to be used sustainably.', a: 'They are limited and are being depleted by growing human activity, so consumption must fall, with a shift to renewable sources and recycling instead of new mining.' },
      { k: 'calc', q: 'Oil production was about 40 billion barrels in 1970 and about 75 billion barrels in 2010. Find the difference, and say what continuing at the 2010 rate means.', a: 'The difference is 75 − 40 = 35 billion barrels more. Continuing at that rate uses the resource faster and brings depletion closer, which pushes the world price up.' },
    ],
  },
];
