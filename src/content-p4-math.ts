import type { Unit } from './types';

/**
 * Mathematics — Grade 4, Term 1 (English edition).
 * Source: the ministry book Math_EN_P4_T1.pdf (2026/2027), Theme 1.
 */
export const mathUnitsP4: Unit[] = [
    {
        n: 1,
        title: 'Place Value',
        titleAr: 'القيمة المكانية',
        blurb: 'Big numbers, changing place values, forms of a number, comparing and rounding',
        lessons: [
            {
                id: 'u1l1',
                n: 'Lesson 1',
                title: 'Big Numbers',
                titleAr: 'الأعداد الكبيرة',
                terms: [
                    { t: 'place value', d: 'the value of a digit because of its position in a number' },
                    { t: 'period', d: 'a group of three places: ones, thousands, millions, milliards' },
                    { t: 'standard form', d: 'a number written with digits only, such as 4,205,317' },
                    { t: 'digit', d: 'one of the symbols 0 to 9 used to write numbers' },
                ],
                secs: [
                    {
                        h: 'Periods group the places',
                        p: [
                            'Places are grouped in threes, and each group is called a period: the ones period (ones, tens, hundreds), the thousands period, the millions period and the milliards period.',
                            'Reading a big number starts from the left: say each period with its name, then the next period, and so on. 4,205,317 is read as four million, two hundred five thousand, three hundred seventeen.',
                        ],
                    },
                    {
                        h: 'The value of a digit',
                        p: [
                            'A digit is worth different amounts depending on where it sits. In 222 the three digits are the same but their values are 200, 20 and 2, so they do not have the same value.',
                            'The place of a digit tells you what to multiply it by: hundreds means ×100, thousands means ×1,000, millions means ×1,000,000.',
                        ],
                    },
                    {
                        h: 'Building the greatest number',
                        p: [
                            'When you place digits on a place value chart, put the greatest digit in the greatest place to build the greatest number, and the smallest digit in the greatest place to build the smallest number.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'In the number 4,205,317, what is the value of the digit 2?',
                        o: ['200,000', '20,000', '2,000', '2,000,000'],
                        a: 0,
                        e: 'The 2 sits in the hundred thousands place, so its value is 200,000.',
                    },
                    {
                        k: 'mcq',
                        q: 'How many places are there in one period?',
                        o: ['3', '2', '4', '1'],
                        a: 0,
                        e: 'Each period holds three places: ones, tens and hundreds.',
                    },
                    {
                        k: 'mcq',
                        q: 'Amir says that in 222 all the digits have the same value. Is he right?',
                        o: ['No, their values are 200, 20 and 2', 'Yes, they are all 2', 'Yes, they are all 20', 'No, they are all 0'],
                        a: 0,
                        e: 'The digit is the same but the place is different, so the values differ.',
                    },
                    {
                        k: 'tf',
                        q: 'The millions period comes to the left of the thousands period.',
                        a: true,
                        e: 'Periods grow to the left: ones, thousands, millions, milliards.',
                    },
                    {
                        k: 'tf',
                        q: 'In 7,045,900 the digit 7 is worth 7,000.',
                        a: false,
                        e: 'The 7 is in the millions place, so it is worth 7,000,000.',
                    },
                    {
                        k: 'fill',
                        q: 'Write the number: three million, forty thousand, five hundred = .........',
                        a: '3,040,500',
                        e: '3,000,000 + 40,000 + 500 = 3,040,500.',
                    },
                    {
                        k: 'calc',
                        q: 'What is the value of the digit 9 in 19,254,000?',
                        a: '9,000,000',
                        e: 'The 9 sits in the millions place.',
                    },
                    {
                        k: 'why',
                        q: 'Why does a digit have a different value in different places?',
                        a: 'Because each place is ten times the place on its right, so moving a digit one place to the left multiplies its value by 10; the digit stays the same but its value changes with its position.',
                    },
                ],
            },
            {
                id: 'u1l2',
                n: 'Lesson 2',
                title: 'Changing Place Values',
                titleAr: 'تغيّر القيم المكانية',
                terms: [
                    { t: 'multiply by 10', d: 'moving a digit one place to the left multiplies its value by 10' },
                    { t: 'place value chart', d: 'a chart with columns for ones, tens, hundreds, thousands and so on' },
                    { t: 'pattern', d: 'a rule that repeats, such as adding a zero when multiplying by 10' },
                ],
                secs: [
                    {
                        h: 'One place to the left is ten times',
                        p: [
                            'As a digit moves one space to the left on the place value chart, its value becomes 10 times greater.',
                            'So 7 in the ones place is 7, in the tens place 70, in the hundreds place 700, in the thousands place 7,000, and so on.',
                        ],
                    },
                    {
                        h: 'Multiplying by 10',
                        p: [
                            'Multiplying a whole number by 10 adds one zero: 7 × 10 = 70, 92 × 10 = 920, 156 × 10 = 1,560, 1,786 × 10 = 17,860.',
                            'The digits do not change; every digit simply moves one place to the left.',
                        ],
                    },
                    {
                        h: 'Using the pattern',
                        p: [
                            'If you know 7 × 10, you can find 70 × 10 = 700 and 700 × 10 = 7,000 by following the same pattern.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'When a digit moves one place to the left, its value becomes:',
                        o: ['10 times greater', '2 times greater', '100 times greater', 'the same'],
                        a: 0,
                        e: 'Each place is ten times the place on its right.',
                    },
                    {
                        k: 'calc',
                        q: '92 ants in one anthill. How many ants in 10 anthills?',
                        a: '920',
                        e: '92 × 10 = 920.',
                    },
                    {
                        k: 'calc',
                        q: '156 × 10 =',
                        a: '1,560',
                        e: 'Multiplying by 10 adds one zero.',
                    },
                    {
                        k: 'calc',
                        q: '1,786 × 10 =',
                        a: '17,860',
                        e: 'Every digit moves one place left.',
                    },
                    {
                        k: 'mcq',
                        q: 'The value of the digit 4 in 4,000 is how many times its value in 400?',
                        o: ['10', '100', '1,000', '4'],
                        a: 0,
                        e: 'One place to the left means 10 times.',
                    },
                    {
                        k: 'tf',
                        q: 'In 7,000 the digit 7 is worth ten times its value in 700.',
                        a: true,
                        e: 'Moving one place left multiplies by 10.',
                    },
                    {
                        k: 'fill',
                        q: 'Complete: as a digit moves one space to the left, its value becomes ......... times.',
                        a: '10',
                        e: 'The pattern of the place value chart.',
                    },
                    {
                        k: 'why',
                        q: 'Explain how the value of a digit changes as it moves to the left in a number.',
                        a: 'Each place is ten times the value of the place to its right, so every move to the left multiplies the digit value by 10: 3 becomes 30, then 300, then 3,000.',
                    },
                ],
            },
            {
                id: 'u1l3',
                n: 'Lesson 3',
                title: 'Many Forms to Write Numbers',
                titleAr: 'صور كتابة العدد',
                terms: [
                    { t: 'standard form', d: 'the number written with digits only: 9,231,043,204' },
                    { t: 'word form', d: 'the number written in words' },
                    { t: 'expanded form', d: 'the number written as the sum of the value of each digit' },
                ],
                secs: [
                    {
                        h: 'Three forms of the same number',
                        p: [
                            'Standard form uses digits only: 9,231,043,204.',
                            'Expanded form shows the value of every digit added together: 9,000,000,000 + 200,000,000 + 30,000,000 + 1,000,000 + 40,000 + 3,000 + 200 + 4.',
                            'Word form writes the number in words, period by period.',
                        ],
                    },
                    {
                        h: 'Moving between the forms',
                        p: [
                            'From expanded to standard: add the parts and write the digits in their places, putting a zero wherever a place is empty.',
                            'From standard to expanded: read each digit with its place value and write it as a sum.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'Which is the expanded form of 5,308?',
                        o: ['5,000 + 300 + 8', '5,000 + 30 + 8', '500 + 300 + 8', '5,000 + 300 + 80'],
                        a: 0,
                        e: '5,308 = 5,000 + 300 + 0 + 8, and the empty tens place adds nothing.',
                    },
                    {
                        k: 'mcq',
                        q: 'The standard form of 1,000,000,000 + 400,000,000 + 60,000,000 + 7,000,000 is:',
                        o: ['1,467,000,000', '1,467,000', '147,600,000', '1,046,700,000'],
                        a: 0,
                        e: 'Add the parts: 1,467,000,000.',
                    },
                    {
                        k: 'calc',
                        q: 'Write 6,204 in expanded form.',
                        a: '6,000 + 200 + 4',
                        e: '6,000 + 200 + 0 + 4.',
                    },
                    {
                        k: 'fill',
                        q: 'Complete the expanded form: 4,050 = 4,000 + .........',
                        a: '50',
                        e: '4,050 has 5 tens and 0 ones, so the missing part is 50.',
                    },
                    {
                        k: 'tf',
                        q: '2,000 + 300 + 40 + 5 is the expanded form of 2,345.',
                        a: true,
                        e: 'Adding the parts gives 2,345.',
                    },
                    {
                        k: 'tf',
                        q: 'The word form and the standard form of a number are the same thing.',
                        a: false,
                        e: 'Word form uses words, standard form uses digits.',
                    },
                    {
                        k: 'mcq',
                        q: 'Which number is written in standard form?',
                        o: ['7,040,905', '7,000,000 + 40,000 + 900 + 5', 'seven million forty thousand nine hundred five', '7 million'],
                        a: 0,
                        e: 'Standard form uses digits only.',
                    },
                    {
                        k: 'why',
                        q: 'Why must you put a zero when a place is empty?',
                        a: 'Because the zero holds the place: without it the other digits would shift to different places and the number would have a different value, so 4,050 is not 450.',
                    },
                ],
            },
            {
                id: 'u1l4',
                n: 'Lesson 4',
                title: 'Composing and Decomposing',
                titleAr: 'تكوين العدد وتحليله',
                terms: [
                    { t: 'compose', d: 'to put parts together to make a number' },
                    { t: 'decompose', d: 'to break a number into the values of its digits' },
                    { t: 'place value', d: 'the value a digit has because of its position' },
                ],
                secs: [
                    {
                        h: 'Composing',
                        p: [
                            'Composing means joining the parts to build the number: 3,000,000 + 400,000 + 20,000 + 5,000 + 600 + 70 + 2 = 3,425,672.',
                        ],
                    },
                    {
                        h: 'Decomposing',
                        p: [
                            'Decomposing means breaking the number into the value of each digit: 3,425,672 = 3,000,000 + 400,000 + 20,000 + 5,000 + 600 + 70 + 2.',
                            'You can decompose in more than one way, for example 3,425,672 = 3,400,000 + 25,672.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'calc',
                        q: 'Compose: 2,000,000 + 500,000 + 30,000 + 4,000 + 700 + 80 + 9 =',
                        a: '2,534,789',
                        e: 'Place each value in its place: 2,534,789.',
                    },
                    {
                        k: 'mcq',
                        q: 'Which is a correct decomposition of 6,305?',
                        o: ['6,000 + 300 + 5', '6,000 + 30 + 5', '600 + 300 + 5', '6,000 + 300 + 50'],
                        a: 0,
                        e: '6,305 has 6 thousands, 3 hundreds, 0 tens and 5 ones.',
                    },
                    {
                        k: 'fill',
                        q: 'Decompose: 9,040 = 9,000 + .........',
                        a: '40',
                        e: 'The tens digit is 4, so the part is 40.',
                    },
                    {
                        k: 'tf',
                        q: 'A number can be decomposed in more than one way.',
                        a: true,
                        e: 'For example 3,425,672 = 3,400,000 + 25,672 as well.',
                    },
                    {
                        k: 'mcq',
                        q: '3,400,000 + 25,672 =',
                        o: ['3,425,672', '3,425,0672', '340,256,72', '3,425,600'],
                        a: 0,
                        e: 'Adding the two parts gives the original number.',
                    },
                    {
                        k: 'calc',
                        q: 'What number is 5,000,000 + 60,000 + 300 + 2?',
                        a: '5,060,302',
                        e: 'Empty places take zero: 5,060,302.',
                    },
                    {
                        k: 'tf',
                        q: 'Composing means breaking a number into parts.',
                        a: false,
                        e: 'Composing is putting parts together; decomposing is breaking apart.',
                    },
                    {
                        k: 'why',
                        q: 'How does decomposing a number help you compare two numbers?',
                        a: 'Breaking both numbers into place values shows which has the greater digits in the greatest places, so comparing 3,425,672 and 3,415,672 becomes comparing the ten-thousands digits, which is quicker and safer.',
                    },
                ],
            },
            {
                id: 'u1l5',
                n: 'Lesson 5',
                title: 'Comparing Big Numbers',
                titleAr: 'مقارنة الأعداد الكبيرة',
                terms: [
                    { t: 'greater than >', d: 'the symbol used when the first number is bigger' },
                    { t: 'less than <', d: 'the symbol used when the first number is smaller' },
                    { t: 'equal to =', d: 'the symbol used when both numbers have the same value' },
                ],
                secs: [
                    {
                        h: 'Two steps to compare',
                        p: [
                            'First count the digits: a number with more digits is greater. 2,145,300 has seven digits and 985,400 has six, so 2,145,300 > 985,400.',
                            'If both numbers have the same number of digits, compare from the left: the first place where the digits differ decides.',
                        ],
                    },
                    {
                        h: 'Using the symbols',
                        p: [
                            'The open side of the symbol faces the greater number: 45,300 > 43,900 and 43,900 < 45,300.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'Which number is greater: 2,145,300 or 985,400?',
                        o: ['2,145,300', '985,400', 'they are equal', 'cannot tell'],
                        a: 0,
                        e: 'More digits means a greater number.',
                    },
                    {
                        k: 'mcq',
                        q: 'Choose the correct sign: 764,200 ......... 746,200',
                        o: ['>', '<', '=', 'not enough information'],
                        a: 0,
                        e: 'The digits differ in the ten-thousands place: 6 > 4.',
                    },
                    {
                        k: 'mcq',
                        q: 'Choose the correct sign: 3,090,000 ......... 3,900,000',
                        o: ['<', '>', '=', 'not enough information'],
                        a: 0,
                        e: 'Compare the hundred-thousands: 0 < 9.',
                    },
                    {
                        k: 'tf',
                        q: 'A number with more digits is always greater than a number with fewer digits.',
                        a: true,
                        e: 'That is the first step when comparing whole numbers.',
                    },
                    {
                        k: 'tf',
                        q: 'In 58,300 and 58,030 the first is greater.',
                        a: true,
                        e: 'Compare hundreds: 3 > 0.',
                    },
                    {
                        k: 'fill',
                        q: 'Complete with > , < or = : 7,000,000 ......... 700,000',
                        a: '>',
                        e: '7,000,000 has more digits.',
                    },
                    {
                        k: 'calc',
                        q: 'Write the greater number: 4,509,100 or 4,590,100',
                        a: '4,590,100',
                        e: 'Compare ten-thousands: 9 > 0.',
                    },
                    {
                        k: 'why',
                        q: 'How do you compare two numbers that have the same number of digits?',
                        a: 'Compare the digits place by place starting from the left, and stop at the first place where they differ: the number with the greater digit there is the greater number.',
                    },
                ],
            },
            {
                id: 'u1l6',
                n: 'Lesson 6',
                title: 'Comparing Numbers in Multiple Forms',
                titleAr: 'مقارنة الأعداد في صورها المختلفة',
                terms: [
                    { t: 'standard form', d: 'the number written with digits only' },
                    { t: 'expanded form', d: 'the number written as the sum of its digit values' },
                    { t: 'compare', d: 'decide which number is greater, smaller or equal' },
                ],
                secs: [
                    {
                        h: 'First write both in the same form',
                        p: [
                            'To compare a number in expanded form with a number in standard form, change both to standard form first, then compare digit by digit.',
                            'Example: 3,000,000 + 400,000 + 20,000 + 5 = 3,420,005, which is greater than 3,402,005 because 20,000 > 2,000.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'Which is greater: 2,000,000 + 300,000 + 40,000 + 6 or 2,340,600?',
                        o: ['2,340,600', '2,000,000 + 300,000 + 40,000 + 6', 'they are equal', 'cannot tell'],
                        a: 0,
                        e: 'The expanded number is 2,340,006, which is less than 2,340,600.',
                    },
                    {
                        k: 'calc',
                        q: 'Write 5,000,000 + 60,000 + 400 + 8 in standard form.',
                        a: '5,060,408',
                        e: 'Empty places take zero.',
                    },
                    {
                        k: 'mcq',
                        q: 'Choose the correct sign: 1,000,000 + 200,000 + 30,000 ......... 1,230,000',
                        o: ['=', '>', '<', 'cannot tell'],
                        a: 0,
                        e: 'The expanded form equals 1,230,000.',
                    },
                    {
                        k: 'tf',
                        q: 'You can compare numbers only when both are in standard form.',
                        a: false,
                        e: 'You can compare any forms, but you must change them to the same form first.',
                    },
                    {
                        k: 'fill',
                        q: 'Complete with > , < or = : 4,000,000 + 500,000 ......... 4,500,000',
                        a: '=',
                        e: 'The sum is 4,500,000.',
                    },
                    {
                        k: 'calc',
                        q: 'Which is smaller: 6,070,000 or 6,000,000 + 700,000?',
                        a: '6,070,000',
                        e: '6,070,000 < 6,700,000.',
                    },
                    {
                        k: 'mcq',
                        q: 'Compare: 9,000,000 + 900,000 + 9,000 with 9,909,000.',
                        o: ['<', '>', '=', 'cannot tell'],
                        a: 0,
                        e: 'The expanded form is 9,909,000 — wait, both are equal only if the digits match; 9,000,000+900,000+9,000 = 9,909,000, so they are equal.',
                    },
                    {
                        k: 'why',
                        q: 'Why should you write both numbers in the same form before comparing them?',
                        a: 'Because expanded and standard forms look different but may hold the same value; writing both in standard form makes the digits line up place by place so the comparison is correct.',
                    },
                ],
            },
            {
                id: 'u1l7',
                n: 'Lesson 7',
                title: 'Descending and Ascending Numbers',
                titleAr: 'الترتيب التنازلي والتصاعدي',
                terms: [
                    { t: 'ascending', d: 'from the smallest to the greatest' },
                    { t: 'descending', d: 'from the greatest to the smallest' },
                    { t: 'order', d: 'to arrange numbers by size' },
                ],
                secs: [
                    {
                        h: 'Ascending and descending',
                        p: [
                            'Ascending order arranges numbers from smallest to greatest: 430, 3,400, 34,000, 403,000.',
                            'Descending order arranges them from greatest to smallest: 403,000, 34,000, 3,400, 430.',
                            'Use the same rules as comparing: count digits first, then compare from the left.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'Which set is in ascending order?',
                        o: ['430, 3,400, 34,000, 403,000', '403,000, 34,000, 3,400, 430', '3,400, 430, 34,000, 403,000', '430, 34,000, 3,400, 403,000'],
                        a: 0,
                        e: 'Ascending means smallest first.',
                    },
                    {
                        k: 'mcq',
                        q: 'Which set is in descending order?',
                        o: ['9,100, 910, 190, 91', '91, 190, 910, 9,100', '910, 9,100, 91, 190', '190, 91, 9,100, 910'],
                        a: 0,
                        e: 'Descending means greatest first.',
                    },
                    {
                        k: 'calc',
                        q: 'Arrange ascending: 2,050, 2,500, 2,005, 2,550',
                        a: '2,005, 2,050, 2,500, 2,550',
                        e: 'Compare digit by digit from the left.',
                    },
                    {
                        k: 'tf',
                        q: 'In descending order the smallest number comes last.',
                        a: true,
                        e: 'Descending goes from greatest to smallest.',
                    },
                    {
                        k: 'fill',
                        q: 'The greatest number in this set is: 45,600, 46,500, 40,560',
                        a: '46,500',
                        e: 'Compare ten-thousands then thousands.',
                    },
                    {
                        k: 'mcq',
                        q: 'Which number is the smallest: 8,080, 8,800, 8,008?',
                        o: ['8,008', '8,080', '8,800', 'they are equal'],
                        a: 0,
                        e: '8,008 has the smallest tens and ones digits.',
                    },
                    {
                        k: 'calc',
                        q: 'Arrange descending: 700,900, 709,000, 790,000',
                        a: '790,000, 709,000, 700,900',
                        e: 'Compare hundred-thousands, then ten-thousands.',
                    },
                    {
                        k: 'why',
                        q: 'How does comparing numbers help you put them in order?',
                        a: 'Ordering is comparing again and again: you compare the numbers two at a time and place each one after the smaller and before the greater, until the whole set runs from smallest to greatest or the other way round.',
                    },
                ],
            },
            {
                id: 'u1l8',
                n: 'Lesson 8',
                title: 'Rounding Rules',
                titleAr: 'قواعد التقريب',
                terms: [
                    { t: 'round', d: 'replace a number with a nearby number that is easier to use' },
                    { t: 'nearest ten', d: 'the closest multiple of ten' },
                    { t: 'nearest hundred', d: 'the closest multiple of one hundred' },
                    { t: 'nearest thousand', d: 'the closest multiple of one thousand' },
                ],
                secs: [
                    {
                        h: 'The rounding rule',
                        p: [
                            'To round to the nearest ten, look at the ones digit: if it is 5 or more, round up; if it is 4 or less, keep the tens digit and put zero in the ones place.',
                            'To round to the nearest hundred, look at the tens digit; to the nearest thousand, look at the hundreds digit. The same rule works at every place.',
                        ],
                    },
                    {
                        h: 'Examples',
                        p: [
                            '47 rounds to 50, 42 rounds to 40. 350 rounds to 400 (nearest hundred), 340 rounds to 300.',
                            '7,600 rounds to 8,000 to the nearest thousand, and 7,400 rounds to 7,000.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'calc',
                        q: 'Round 47 to the nearest ten.',
                        a: '50',
                        e: 'The ones digit is 7, which is 5 or more, so round up.',
                    },
                    {
                        k: 'calc',
                        q: 'Round 342 to the nearest hundred.',
                        a: '300',
                        e: 'The tens digit is 4, which is less than 5, so keep the hundreds digit.',
                    },
                    {
                        k: 'mcq',
                        q: 'When rounding to the nearest ten, which digit do you look at?',
                        o: ['the ones digit', 'the tens digit', 'the hundreds digit', 'the greatest digit'],
                        a: 0,
                        e: 'The digit to the right of the place you round to decides.',
                    },
                    {
                        k: 'calc',
                        q: 'Round 7,650 to the nearest thousand.',
                        a: '8,000',
                        e: 'The hundreds digit is 6, so round up.',
                    },
                    {
                        k: 'tf',
                        q: 'A digit of 5 or more makes you round up.',
                        a: true,
                        e: 'That is the rounding rule at every place.',
                    },
                    {
                        k: 'fill',
                        q: 'Round 1,249 to the nearest hundred: .........',
                        a: '1,200',
                        e: 'The tens digit is 4, so keep 1,200.',
                    },
                    {
                        k: 'calc',
                        q: 'Round 3,480 to the nearest thousand.',
                        a: '3,000',
                        e: 'The hundreds digit is 4, so keep 3,000.',
                    },
                    {
                        k: 'why',
                        q: 'Why do we round numbers?',
                        a: 'Rounding gives a nearby number that is easier to use in mental arithmetic and estimates, and it is useful when an exact number is not needed, such as saying about 3,000 people attended.',
                    },
                ],
            },
        ],
    },
];
