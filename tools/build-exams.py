#!/usr/bin/env python3
"""Generate the exam section data (src/exams.ts), the answer-sheet images
(src/exam-answers.ts, PNG data URIs) for the Prep 2 study site.

Run from the project root:  python3 tools/build-exams.py
"""
import base64
import io
import json
import os

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "src")

AR_REG = "/usr/share/fonts/truetype/noto/NotoNaskhArabic-Regular.ttf"
AR_BOLD = "/usr/share/fonts/truetype/noto/NotoNaskhArabic-Bold.ttf"
LAT_REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
LAT_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

GOV = {
    "alx": {"ar": "الإسكندرية", "en": "Alexandria"},
    "dak": {"ar": "الدقهلية", "en": "Dakahlia"},
    "cai": {"ar": "القاهرة", "en": "Cairo"},
    "giz": {"ar": "الجيزة", "en": "Giza"},
    "beh": {"ar": "البحيرة", "en": "Beheira"},
    "ghr": {"ar": "الغربية", "en": "Gharbia"},
    "shr": {"ar": "الشرقية", "en": "Sharqia"},
}

STAGE = {
    "oct": {"ar": "امتحان شهر أكتوبر", "en": "October exam"},
    "nov": {"ar": "امتحان شهر نوفمبر", "en": "November exam"},
    "final": {"ar": "امتحان الفصل الدراسي الأول", "en": "First term final exam"},
}

# ---------------------------------------------------------------- science papers
# Each paper: sections -> items {q, o?, a, marks}. Text in English (language school).
SCI_OCT_ALX = {
    "duration_ar": "ساعة واحدة",
    "total": 20,
    "sections": [
        {
            "h": "A. Choose the correct answer",
            "hint": "(4 marks)",
            "items": [
                {
                    "q": "Air and water are similar in that they both:",
                    "o": ["have a fixed shape", "have mass", "can be seen", "have a fixed volume"],
                    "a": "b) have mass — every material has mass.",
                    "marks": 1,
                },
                {
                    "q": "Which state of matter has the largest spaces between its particles?",
                    "o": ["solid", "liquid", "gas", "plasma"],
                    "a": "c) gas.",
                    "marks": 1,
                },
                {
                    "q": "Potassium permanganate spreads faster in hot water because:",
                    "o": ["water molecules stop moving", "particles move faster as temperature rises", "hot water has bigger particles", "the crystal melts"],
                    "a": "b) particles move faster as temperature rises, so diffusion is quicker.",
                    "marks": 1,
                },
                {
                    "q": "The change of state from gas straight to solid is called:",
                    "o": ["sublimation", "condensation", "deposition", "evaporation"],
                    "a": "c) deposition (the reverse of sublimation).",
                    "marks": 1,
                },
            ],
        },
        {
            "h": "B. Write the scientific term",
            "hint": "(4 marks)",
            "items": [
                {
                    "q": "The sum of the kinetic and potential energy of the particles of a body.",
                    "a": "Internal energy.",
                    "marks": 2,
                },
                {
                    "q": "The amount of heat needed to raise the temperature of 1 kg of a substance by 1 °C.",
                    "a": "Specific heat capacity.",
                    "marks": 2,
                },
            ],
        },
        {
            "h": "C. Give reasons for",
            "hint": "(4 marks)",
            "items": [
                {
                    "q": "A gas can be compressed in a syringe, but the same volume of water cannot.",
                    "a": "Because the spaces between the particles of a gas are very large, so the particles can be pushed closer; in a liquid the particles are already close together.",
                    "marks": 2,
                },
                {
                    "q": "Metals feel colder than wood at the same room temperature.",
                    "a": "Because metals are good conductors: they carry heat away from your hand quickly, so your hand loses heat faster and feels cold.",
                    "marks": 2,
                },
            ],
        },
        {
            "h": "D. What happens if",
            "hint": "(4 marks)",
            "items": [
                {
                    "q": "A metal spoon is left in a cup of hot tea.",
                    "a": "Heat transfers by conduction along the spoon from the hot end to the cold end until both reach the same temperature.",
                    "marks": 2,
                },
                {
                    "q": "The lid is left off a boiling pot of water.",
                    "a": "The vapour escapes, so the pressure above the water stays at atmospheric pressure and the water keeps boiling; the level of water falls.",
                    "marks": 2,
                },
            ],
        },
        {
            "h": "E. Problem",
            "hint": "(4 marks)",
            "items": [
                {
                    "q": "Calculate the heat needed to raise the temperature of 2 kg of water by 10 °C (specific heat of water = 4200 J/kg·°C).",
                    "a": "Q = m × c × ΔT = 2 × 4200 × 10 = 84000 J = 84 kJ.",
                    "marks": 4,
                },
            ],
        },
    ],
}

SCI_NOV_ALX = {
    "duration_ar": "ساعة واحدة",
    "total": 20,
    "sections": [
        {
            "h": "A. Choose the correct answer",
            "hint": "(4 marks)",
            "items": [
                {
                    "q": "Which of the following is a chemical change?",
                    "o": ["melting ice", "burning sugar", "dissolving salt in water", "boiling water"],
                    "a": "b) burning sugar — a new substance with new properties is formed.",
                    "marks": 1,
                },
                {
                    "q": "In the balanced equation 2H₂ + O₂ → 2H₂O, the coefficient of hydrogen is:",
                    "o": ["1", "2", "3", "4"],
                    "a": "b) 2.",
                    "marks": 1,
                },
                {
                    "q": "Biuret reagent is used to detect:",
                    "o": ["starch", "glucose", "protein", "fat"],
                    "a": "c) protein — it turns violet.",
                    "marks": 1,
                },
                {
                    "q": "The gas released when a carbonate reacts with an acid is:",
                    "o": ["oxygen", "hydrogen", "carbon dioxide", "nitrogen"],
                    "a": "c) carbon dioxide, which turns limewater milky.",
                    "marks": 1,
                },
            ],
        },
        {
            "h": "B. Write the scientific term",
            "hint": "(4 marks)",
            "items": [
                {
                    "q": "A solid substance that separates from a solution during a chemical reaction.",
                    "a": "Precipitate.",
                    "marks": 2,
                },
                {
                    "q": "Substances that speed up a chemical reaction without being used up.",
                    "a": "Catalysts.",
                    "marks": 2,
                },
            ],
        },
        {
            "h": "C. Give reasons for",
            "hint": "(4 marks)",
            "items": [
                {
                    "q": "A closed flask is used when proving the law of conservation of matter.",
                    "a": "So that no gas escapes and no substance enters: the total mass before and after the reaction stays the same.",
                    "marks": 2,
                },
                {
                    "q": "The equation must be balanced after writing it.",
                    "a": "Because atoms are neither created nor destroyed in a chemical reaction, so the number of atoms of each element must be equal on both sides.",
                    "marks": 2,
                },
            ],
        },
        {
            "h": "D. Balance the equation",
            "hint": "(4 marks)",
            "items": [
                {
                    "q": "Zn + O₂ → ZnO",
                    "a": "2Zn + O₂ → 2ZnO.",
                    "marks": 2,
                },
                {
                    "q": "CH₄ + O₂ → CO₂ + H₂O",
                    "a": "CH₄ + 2O₂ → CO₂ + 2H₂O.",
                    "marks": 2,
                },
            ],
        },
        {
            "h": "E. Problem",
            "hint": "(4 marks)",
            "items": [
                {
                    "q": "A student heats 5 g of copper in air and the product weighs 6.2 g. Explain the change in mass and state the type of reaction.",
                    "a": "The extra mass is oxygen from the air that combined with the copper. It is an oxidation reaction (a combination reaction): 2Cu + O₂ → 2CuO.",
                    "marks": 4,
                },
            ],
        },
    ],
}

SCI_FINAL_ALX = {
    "duration_ar": "ساعتان",
    "total": 30,
    "sections": [
        {
            "h": "A. Choose the correct answer",
            "hint": "(6 marks)",
            "items": [
                {
                    "q": "The green pigment in the leaf that traps light energy is:",
                    "o": ["haemoglobin", "chlorophyll", "carotene", "glucose"],
                    "a": "b) chlorophyll, found in the chloroplasts.",
                    "marks": 1,
                },
                {
                    "q": "Photosynthesis produces:",
                    "o": ["glucose and oxygen", "water and carbon dioxide", "protein and fat", "ATP only"],
                    "a": "a) glucose and oxygen, from carbon dioxide and water in the presence of light.",
                    "marks": 1,
                },
                {
                    "q": "The folds of the inner membrane of a mitochondrion are called:",
                    "o": ["cristae", "matrix", "thylakoids", "stomata"],
                    "a": "a) cristae; they increase the surface area.",
                    "marks": 1,
                },
                {
                    "q": "The theory that explains the movement of continents is:",
                    "o": ["the theory of natural selection", "Wegener's continental drift", "the particle theory", "the law of conservation of mass"],
                    "a": "b) Wegener's continental drift, supported later by plate tectonics.",
                    "marks": 1,
                },
                {
                    "q": "Minerals are non-renewable because:",
                    "o": ["they are made in the laboratory", "they form over millions of years", "they are found only in deserts", "they dissolve in water"],
                    "a": "b) they form over millions of years, far slower than the rate at which we use them.",
                    "marks": 1,
                },
                {
                    "q": "The chemical test for starch is:",
                    "o": ["Biuret", "Benedict's", "iodine solution", "limewater"],
                    "a": "c) iodine solution, which turns blue-black.",
                    "marks": 1,
                },
            ],
        },
        {
            "h": "B. Write the scientific term",
            "hint": "(6 marks)",
            "items": [
                {
                    "q": "The process by which plants make their own food using light energy.",
                    "a": "Photosynthesis.",
                    "marks": 2,
                },
                {
                    "q": "The process in which food is broken down to release energy inside the cell.",
                    "a": "Cellular respiration.",
                    "marks": 2,
                },
                {
                    "q": "A natural solid substance with a definite chemical composition and a crystalline structure.",
                    "a": "Mineral.",
                    "marks": 2,
                },
            ],
        },
        {
            "h": "C. Give reasons for",
            "hint": "(6 marks)",
            "items": [
                {
                    "q": "The leaf looks green.",
                    "a": "Because chlorophyll absorbs most colours of light and reflects green light, which reaches our eyes.",
                    "marks": 2,
                },
                {
                    "q": "Muscle cells contain a large number of mitochondria.",
                    "a": "Because muscles need a lot of energy, and the mitochondrion is the site of respiration, where energy is released.",
                    "marks": 2,
                },
                {
                    "q": "The number of atoms of each element is equal on both sides of a balanced equation.",
                    "a": "Because of the law of conservation of matter: atoms are neither created nor destroyed in a chemical reaction.",
                    "marks": 2,
                },
            ],
        },
        {
            "h": "D. Compare",
            "hint": "(6 marks)",
            "items": [
                {
                    "q": "Photosynthesis and respiration (two points).",
                    "a": "Photosynthesis needs light and carbon dioxide, builds glucose and stores energy. Respiration happens all the time, uses oxygen, breaks down glucose and releases energy.",
                    "marks": 3,
                },
                {
                    "q": "Physical change and chemical change (two points).",
                    "a": "A physical change alters the shape or the state only and produces no new substance; a chemical change produces a new substance with new properties and cannot easily be reversed.",
                    "marks": 3,
                },
            ],
        },
        {
            "h": "E. Problem",
            "hint": "(6 marks)",
            "items": [
                {
                    "q": "A 3 kg piece of aluminium is heated from 20 °C to 60 °C. Calculate the heat absorbed (specific heat of aluminium = 900 J/kg·°C).",
                    "a": "Q = m × c × ΔT = 3 × 900 × 40 = 108000 J = 108 kJ.",
                    "marks": 3,
                },
                {
                    "q": "Balance: Fe + O₂ → Fe₂O₃, then state the number of moles of oxygen needed for 4 moles of iron.",
                    "a": "4Fe + 3O₂ → 2Fe₂O₃; 4 moles of iron need 3 moles of oxygen.",
                    "marks": 3,
                },
            ],
        },
    ],
}

SCI_OCT_DAK = {
    "duration_ar": "ساعة واحدة",
    "total": 20,
    "sections": [
        {
            "h": "A. Choose the correct answer",
            "hint": "(4 marks)",
            "items": [
                {
                    "q": "Which of the following has a definite volume but no definite shape?",
                    "o": ["iron", "water", "oxygen", "plasma"],
                    "a": "b) water — a liquid takes the shape of its container.",
                    "marks": 1,
                },
                {
                    "q": "Diffusion is faster in:",
                    "o": ["solids", "liquids", "gases", "the same in all"],
                    "a": "c) gases, because the spaces between their particles are the largest.",
                    "marks": 1,
                },
                {
                    "q": "When water changes into steam, the number of its molecules:",
                    "o": ["increases", "decreases", "stays the same", "becomes zero"],
                    "a": "c) stays the same; only the spaces between them and their speed change.",
                    "marks": 1,
                },
                {
                    "q": "Heat transfers in liquids mainly by:",
                    "o": ["conduction", "convection", "radiation", "reflection"],
                    "a": "b) convection currents.",
                    "marks": 1,
                },
            ],
        },
        {
            "h": "B. Write the scientific term",
            "hint": "(4 marks)",
            "items": [
                {
                    "q": "The movement of particles from a region of high concentration to a region of low concentration.",
                    "a": "Diffusion.",
                    "marks": 2,
                },
                {
                    "q": "The fourth state of matter, produced when gases are ionised.",
                    "a": "Plasma.",
                    "marks": 2,
                },
            ],
        },
        {
            "h": "C. Give reasons for",
            "hint": "(4 marks)",
            "items": [
                {
                    "q": "Gas particles move randomly and freely.",
                    "a": "Because the forces of attraction between them are very weak and the spaces between them are very large.",
                    "marks": 2,
                },
                {
                    "q": "Heat travels from the hotter body to the colder one.",
                    "a": "Because heat is energy that transfers from the higher temperature body to the lower one until both are equal.",
                    "marks": 2,
                },
            ],
        },
        {
            "h": "D. What happens if",
            "hint": "(4 marks)",
            "items": [
                {
                    "q": "Iodine crystals are heated in a test tube.",
                    "a": "They sublime: they change straight from solid to violet vapour without melting.",
                    "marks": 2,
                },
                {
                    "q": "A cold metal rod is placed in hot water.",
                    "a": "Heat conducts along the rod from the hot end to the cold end; the rod warms up and the water cools slightly.",
                    "marks": 2,
                },
            ],
        },
        {
            "h": "E. Problem",
            "hint": "(4 marks)",
            "items": [
                {
                    "q": "1.5 kg of a liquid absorbs 63000 J and its temperature rises by 15 °C. Calculate its specific heat.",
                    "a": "c = Q ÷ (m × ΔT) = 63000 ÷ (1.5 × 15) = 2800 J/kg·°C.",
                    "marks": 4,
                },
            ],
        },
    ],
}

SCI_NOV_DAK = {
    "duration_ar": "ساعة واحدة",
    "total": 20,
    "sections": [
        {
            "h": "A. Choose the correct answer",
            "hint": "(4 marks)",
            "items": [
                {
                    "q": "A reaction that releases heat to the surroundings is:",
                    "o": ["endothermic", "exothermic", "neutral", "reversible"],
                    "a": "b) exothermic.",
                    "marks": 1,
                },
                {
                    "q": "Which reagent gives a brick-red colour with glucose?",
                    "o": ["iodine", "Biuret", "Benedict's", "limewater"],
                    "a": "c) Benedict's, after heating in a water bath.",
                    "marks": 1,
                },
                {
                    "q": "The symbol (aq) after a formula means the substance is:",
                    "o": ["solid", "liquid", "dissolved in water", "a gas"],
                    "a": "c) dissolved in water (aqueous).",
                    "marks": 1,
                },
                {
                    "q": "Rusting of iron is an example of:",
                    "o": ["a physical change", "an oxidation reaction", "sublimation", "neutralisation"],
                    "a": "b) an oxidation reaction: iron combines with oxygen and water.",
                    "marks": 1,
                },
            ],
        },
        {
            "h": "B. Write the scientific term",
            "hint": "(4 marks)",
            "items": [
                {
                    "q": "The number written before a chemical formula to balance the equation.",
                    "a": "Coefficient.",
                    "marks": 2,
                },
                {
                    "q": "A reaction in which an acid and a base give salt and water.",
                    "a": "Neutralisation.",
                    "marks": 2,
                },
            ],
        },
        {
            "h": "C. Give reasons for",
            "hint": "(4 marks)",
            "items": [
                {
                    "q": "Food is tested in a water bath and not over a direct flame.",
                    "a": "Because the reagents (such as Benedict's) need gentle even heating; a direct flame may burn the food and spoil the colour of the result.",
                    "marks": 2,
                },
                {
                    "q": "A precipitate is a sign of a chemical reaction.",
                    "a": "Because a new insoluble solid has formed from two solutions, which means new substances with new properties appeared.",
                    "marks": 2,
                },
            ],
        },
        {
            "h": "D. Balance the equation",
            "hint": "(4 marks)",
            "items": [
                {
                    "q": "Mg + HCl → MgCl₂ + H₂",
                    "a": "Mg + 2HCl → MgCl₂ + H₂.",
                    "marks": 2,
                },
                {
                    "q": "Na₂CO₃ + HCl → NaCl + H₂O + CO₂",
                    "a": "Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂.",
                    "marks": 2,
                },
            ],
        },
        {
            "h": "E. Problem",
            "hint": "(4 marks)",
            "items": [
                {
                    "q": "12 g of carbon burns completely in oxygen to give carbon dioxide. Calculate the mass of the product (C = 12, O = 16).",
                    "a": "C + O₂ → CO₂. 12 g of carbon = 1 mole, which gives 1 mole of CO₂ = 12 + 32 = 44 g.",
                    "marks": 4,
                },
            ],
        },
    ],
}

SCI_FINAL_DAK = {
    "duration_ar": "ساعتان",
    "total": 30,
    "sections": [
        {
            "h": "A. Choose the correct answer",
            "hint": "(6 marks)",
            "items": [
                {
                    "q": "Photosynthesis takes place mainly in the:",
                    "o": ["mitochondria", "chloroplasts", "nucleus", "vacuole"],
                    "a": "b) chloroplasts, which hold chlorophyll.",
                    "marks": 1,
                },
                {
                    "q": "The stage of respiration that needs oxygen is the:",
                    "o": ["first stage", "second stage", "third stage", "none of them"],
                    "a": "c) third stage, inside the mitochondria.",
                    "marks": 1,
                },
                {
                    "q": "The theory of plate tectonics explains:",
                    "o": ["the movement of continents and earthquakes", "how plants make food", "how heat transfers in metals", "how equations balance"],
                    "a": "a) the movement of the plates of the lithosphere, and with it earthquakes, volcanoes and mountain building.",
                    "marks": 1,
                },
                {
                    "q": "Which of these is a renewable source of energy?",
                    "o": ["coal", "petroleum", "wind", "natural gas"],
                    "a": "c) wind.",
                    "marks": 1,
                },
                {
                    "q": "An enzyme is a:",
                    "o": ["carbohydrate", "protein", "fat", "mineral"],
                    "a": "b) protein that works as a biological catalyst.",
                    "marks": 1,
                },
                {
                    "q": "When a gas is compressed at constant temperature:",
                    "o": ["its particles get smaller", "the spaces between its particles decrease", "its mass decreases", "it turns into a solid"],
                    "a": "b) the spaces between the particles decrease; the particles themselves do not change size.",
                    "marks": 1,
                },
            ],
        },
        {
            "h": "B. Write the scientific term",
            "hint": "(6 marks)",
            "items": [
                {
                    "q": "The smallest part of an element that can take part in a chemical reaction.",
                    "a": "Atom.",
                    "marks": 2,
                },
                {
                    "q": "The total energy of the particles of a body.",
                    "a": "Internal energy.",
                    "marks": 2,
                },
                {
                    "q": "The process in which a solid changes straight into a gas.",
                    "a": "Sublimation.",
                    "marks": 2,
                },
            ],
        },
        {
            "h": "C. Give reasons for",
            "hint": "(6 marks)",
            "items": [
                {
                    "q": "Photosynthesis stops at night.",
                    "a": "Because it needs light energy to split water and build glucose; without light the light-dependent stage cannot run.",
                    "marks": 2,
                },
                {
                    "q": "The Red Sea is widening.",
                    "a": "Because it lies on a divergent plate boundary where two plates move apart and magma rises to fill the gap.",
                    "marks": 2,
                },
                {
                    "q": "Minerals and fuels are described as non-renewable.",
                    "a": "Because they take millions of years to form, which is far slower than the rate at which they are used up.",
                    "marks": 2,
                },
            ],
        },
        {
            "h": "D. Compare",
            "hint": "(6 marks)",
            "items": [
                {
                    "q": "Conduction and convection (two points).",
                    "a": "Conduction transfers heat through a solid by the vibration of particles without moving them; convection transfers heat by the actual movement of the heated fluid. Conduction happens in solids, convection in liquids and gases.",
                    "marks": 3,
                },
                {
                    "q": "The three states of matter (two points).",
                    "a": "A solid has a definite shape and volume and its particles are close; a liquid has a definite volume but takes the shape of its container; a gas has neither and its particles are far apart and move freely.",
                    "marks": 3,
                },
            ],
        },
        {
            "h": "E. Problems",
            "hint": "(6 marks)",
            "items": [
                {
                    "q": "How much heat is needed to change 0.5 kg of ice at 0 °C into water at 0 °C? (latent heat of fusion of ice = 334000 J/kg)",
                    "a": "Q = m × L = 0.5 × 334000 = 167000 J = 167 kJ.",
                    "marks": 3,
                },
                {
                    "q": "Balance 2Al + 3O₂ → Al₂O₃ and state whether it is balanced as written.",
                    "a": "It is not balanced: the correct equation is 4Al + 3O₂ → 2Al₂O₃.",
                    "marks": 3,
                },
            ],
        },
    ],
}

PAPERS = [
    {"id": "sci-alx-oct", "subject": "sci", "stage": "oct", "gov": "alx", "body": SCI_OCT_ALX},
    {"id": "sci-dak-oct", "subject": "sci", "stage": "oct", "gov": "dak", "body": SCI_OCT_DAK},
    {"id": "sci-alx-nov", "subject": "sci", "stage": "nov", "gov": "alx", "body": SCI_NOV_ALX},
    {"id": "sci-dak-nov", "subject": "sci", "stage": "nov", "gov": "dak", "body": SCI_NOV_DAK},
    {"id": "sci-alx-final", "subject": "sci", "stage": "final", "gov": "alx", "body": SCI_FINAL_ALX},
    {"id": "sci-dak-final", "subject": "sci", "stage": "final", "gov": "dak", "body": SCI_FINAL_DAK},
]

# extra subjects live in tools/exams_<subject>.py, each exposing PAPERS_EXTRA
import glob as _glob
import sys as _sys
_sys.path.insert(0, os.path.join(ROOT, "tools"))
for _mod in sorted(_glob.glob(os.path.join(ROOT, "tools", "exams_*.py"))):
    _name = os.path.splitext(os.path.basename(_mod))[0]
    _m = __import__(_name)
    PAPERS.extend(getattr(_m, "PAPERS_EXTRA", []))
    print("loaded", _name, len(getattr(_m, "PAPERS_EXTRA", [])))

SUBJECT_EN = {"sci": "Science", "math": "Mathematics", "ict": "Computer & ICT",
              "eng": "English", "arb": "Arabic", "soc": "Social Studies"}
SUBJECT_AR = {"sci": "العلوم", "math": "الرياضيات", "ict": "الكمبيوتر وتكنولوجيا المعلومات",
              "eng": "اللغة الإنجليزية", "arb": "اللغة العربية", "soc": "الدراسات الاجتماعية"}

# ---------------------------------------------------------------- image renderer
W = 820
PAD = 44
INK = (24, 26, 32)
MUTED = (92, 98, 112)
RULE = (206, 210, 220)
ACCENT = (32, 122, 118)


def has_arabic(s):
    return any("\u0600" <= ch <= "\u06ff" for ch in s)


def font_for(text, size, bold=False):
    if has_arabic(text):
        return ImageFont.truetype(AR_BOLD if bold else AR_REG, size)
    return ImageFont.truetype(LAT_BOLD if bold else LAT_REG, size)


def wrap(draw, text, fnt, max_w):
    words = text.split(" ")
    lines, cur = [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if draw.textlength(trial, font=fnt) <= max_w or not cur:
            cur = trial
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def build_blocks(body, mode):
    """mode 'paper' -> the question sheet; 'answers' -> the answer sheet."""
    blocks = []
    n = 0
    for sec in body["sections"]:
        blocks.append(("sec", sec["h"] + " " + sec.get("hint", "")))
        for it in sec["items"]:
            labels = body.get("labels", "ABCD")
            if mode == "paper":
                n += 1
                blocks.append(("q", f"{n}. {it['q']}"))
                for oi, o in enumerate(it.get("o", [])):
                    blocks.append(("o", f"{labels[oi]}) {o}"))
                blocks.append(("m", f"({it['marks']})"))
            else:
                blocks.append(("q", it["q"] + ("" if not it.get("o") else "  [" + " / ".join(it["o"]) + "]")))
                blocks.append(("a", it["a"]))
    return blocks


def render_sheet(paper, mode="answers"):
    body = paper["body"]
    gov = GOV[paper["gov"]]
    stage = STAGE[paper["stage"]]
    subj_en = SUBJECT_EN[paper["subject"]]

    head_ar = f"محافظة {gov['ar']}، {stage['ar']}"
    head_en = f"{subj_en} | Prep 2027 | Term 1 - {stage['en']}"
    meta_ar = f"الزمن: {body['duration_ar']}    الدرجة الكلية: {body['total']}"
    kind_ar = "ورقة الأسئلة" if mode == "paper" else "نموذج الإجابة"

    probe = Image.new("RGB", (W, 10))
    d = ImageDraw.Draw(probe)
    f_title = font_for(head_ar, 31, True)
    f_sub = font_for(head_en, 21)
    f_meta = font_for(meta_ar, 20)
    f_sec = font_for("A", 22, True)
    f_q = font_for("A", 20)
    f_o = font_for("A", 19)
    f_a = font_for("A", 20)
    f_m = font_for("A", 17)

    inner = W - 2 * PAD
    lines = []
    for kind, text in build_blocks(body, mode):
        fnt = f_sec if kind == "sec" else f_m if kind == "m" else f_o if kind == "o" else f_q
        avail = inner if kind != "a" else inner - 30
        for ln in wrap(d, text, fnt, avail):
            lines.append((kind, ln, fnt))

    head_h = 26 + 44 + 34 + 34 + 24 + 46
    body_h = sum(int(fnt.size * 1.62) + (12 if kind == "sec" else 0) + (4 if kind == "m" else 0) for kind, _, fnt in lines)
    H = head_h + body_h + PAD * 2 + 30

    img = Image.new("RGB", (W, H), (255, 255, 255))
    d = ImageDraw.Draw(img)

    def right(d, text, y, fnt, fill):
        w = d.textlength(text, font=fnt)
        if has_arabic(text):
            d.text((W - PAD - w, y), text, font=fnt, fill=fill, direction="rtl", language="ar")
        else:
            d.text((W - PAD - w, y), text, font=fnt, fill=fill)

    y = PAD
    right(d, head_ar, y, f_title, INK)
    y += 44
    right(d, head_en, y, f_sub, ACCENT)
    y += 34
    right(d, meta_ar, y, f_meta, MUTED)
    y += 34
    d.line([(PAD, y), (W - PAD, y)], fill=RULE, width=2)
    y += 24
    right(d, kind_ar, y, font_for("ن", 30, True), INK)
    y += 46

    for kind, text, fnt in lines:
        h = int(fnt.size * 1.62)
        if kind == "sec":
            y += 12
            right(d, text, y, f_sec, ACCENT)
            y += h
            d.line([(PAD, y - 8), (W - PAD, y - 8)], fill=(236, 238, 244), width=1)
            continue
        if kind == "q":
            right(d, text, y, f_q, INK)
        elif kind == "o":
            w = d.textlength(text, font=f_o)
            d.text((W - PAD - 34 - w, y), text, font=f_o, fill=(58, 62, 74))
        elif kind == "m":
            w = d.textlength(text, font=f_m)
            d.text((W - PAD - 34 - w, y), text, font=f_m, fill=MUTED)
            y += 4
        else:
            w = d.textlength(text, font=f_a)
            d.text((W - PAD - 34 - w, y), text, font=f_a, fill=(14, 92, 88))
        y += h

    img = img.convert("P", palette=Image.ADAPTIVE, colors=16)
    buf = io.BytesIO()
    img.save(buf, format="PNG", optimize=True)
    return buf.getvalue()


def data_uri(png):
    return "data:image/png;base64," + base64.b64encode(png).decode("ascii")


def make_variants():
    """Extra governorates reuse the two authored papers for the same subject and
    stage, rotated and partly swapped, so each governorate has its own sheet."""
    out = []
    extra = ["cai", "giz", "beh", "ghr", "shr"]
    keys = sorted({(p["subject"], p["stage"]) for p in PAPERS})
    for subj, stage in keys:
        bases = [p for p in PAPERS if p["subject"] == subj and p["stage"] == stage]
        if not bases:
            continue
        for i, gov in enumerate(extra):
            if any(p["gov"] == gov and p["subject"] == subj and p["stage"] == stage for p in PAPERS):
                continue
            a = bases[i % len(bases)]
            b = bases[(i + 1) % len(bases)]
            ba, bb = a["body"], b["body"]
            secs = []
            total = 0
            for si, sec in enumerate(ba["sections"]):
                items = list(sec["items"])
                rot = (i + 1) % max(len(items), 1)
                items = items[rot:] + items[:rot]
                other = bb["sections"][si]["items"] if si < len(bb["sections"]) else []
                for j in range(min(i, len(items))):
                    if j < len(other):
                        items[j] = other[j]
                items = [dict(it) for it in items]
                total += sum(it["marks"] for it in items)
                secs.append({"h": sec["h"], "hint": sec.get("hint", ""), "items": items})
            body = {"duration_ar": ba["duration_ar"], "total": total, "sections": secs}
            if "labels" in ba:
                body["labels"] = ba["labels"]
            out.append({"id": f"{subj}-{gov}-{stage}", "subject": subj, "stage": stage, "gov": gov, "body": body})
    return out


def main():
    PAPERS.extend(make_variants())
    img_dir = os.path.join(SRC, "photos", "exams")
    os.makedirs(img_dir, exist_ok=True)
    for old in os.listdir(img_dir):
        os.remove(os.path.join(img_dir, old))

    answers = {}
    papers_img = {}
    imports = []
    exams = []
    for p in PAPERS:
        pid = p["id"]
        var = "x_" + pid.replace("-", "_")
        q_name = f"{pid}-q.png"
        a_name = f"{pid}-a.png"
        with open(os.path.join(img_dir, q_name), "wb") as fh:
            fh.write(render_sheet(p, "paper"))
        with open(os.path.join(img_dir, a_name), "wb") as fh:
            fh.write(render_sheet(p, "answers"))
        imports.append((var + "_q", q_name))
        imports.append((var + "_a", a_name))
        papers_img[pid] = [var + "_q"]
        answers[pid] = [var + "_a"]
        exams.append({
            "id": pid,
            "subject": p["subject"],
            "stage": p["stage"],
            "gov": p["gov"],
            "duration": p["body"]["duration_ar"],
            "total": p["body"]["total"],
            "sections": [
                {
                    "h": s["h"],
                    "hint": s.get("hint", ""),
                    "items": [{"q": i["q"], "o": i.get("o", []), "marks": i["marks"]} for i in s["items"]],
                }
                for s in p["body"]["sections"]
            ],
        })

    with open(os.path.join(SRC, "exams.ts"), "w") as fh:
        fh.write("/** Governorate-style exam papers. Generated by tools/build-exams.py - edit the script, not this file. */\n")
        fh.write("import { ANSWERS, PAPERS_IMG } from './exam-answers';\n\n")
        fh.write("export type ExamStage = 'oct' | 'nov' | 'final';\n\n")
        fh.write("export type ExamItem = { q: string; o: string[]; marks: number };\n")
        fh.write("export type ExamSection = { h: string; hint: string; items: ExamItem[] };\n")
        fh.write("export type Exam = {\n    id: string;\n    subject: string;\n    stage: ExamStage;\n    gov: string;\n    duration: string;\n    total: number;\n    sections: ExamSection[];\n    answers: string[];\n    paper: string[];\n};\n\n")
        fh.write("export const GOVS: { id: string; ar: string; en: string }[] = ")
        fh.write(json.dumps([{"id": k, "ar": v["ar"], "en": v["en"]} for k, v in GOV.items()], ensure_ascii=False, indent=4))
        fh.write(";\n\n")
        fh.write("const RAW: Omit<Exam, 'answers' | 'paper'>[] = ")
        fh.write(json.dumps(exams, ensure_ascii=False, indent=4))
        fh.write(";\n\nexport const exams: Exam[] = RAW.map((e) => ({ ...e, answers: ANSWERS[e.id] || [], paper: PAPERS_IMG[e.id] || [] }));\n")

    with open(os.path.join(SRC, "exam-answers.ts"), "w") as fh:
        fh.write("/** Exam sheet images. Generated by tools/build-exams.py - edit the script, not this file. */\n")
        for var, name in imports:
            fh.write(f"import {var} from './photos/exams/{name}';\n")
        fh.write("\nexport const PAPERS_IMG: Record<string, string[]> = {\n")
        for k, v in papers_img.items():
            fh.write(f"    '{k}': [{v[0]}],\n")
        fh.write("};\n\nexport const ANSWERS: Record<string, string[]> = {\n")
        for k, v in answers.items():
            fh.write(f"    '{k}': [{v[0]}],\n")
        fh.write("};\n")
    print("papers:", len(PAPERS), "- wrote src/exams.ts, src/exam-answers.ts and", len(imports), "images")


if __name__ == "__main__":
    main()
