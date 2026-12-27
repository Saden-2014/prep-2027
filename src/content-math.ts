import type { Unit } from './types';

export const mathUnits: Unit[] = [
    {
        n: 1,
        title: 'Numbers and Their Operations',
        blurb: 'Real numbers, intervals, radicals, roots and exponents',
        lessons: [
            {
                id: 'u1l1',
                n: 'Lesson 1',
                title: 'Real Numbers',
                terms: [
                    { t: 'Natural numbers (N)', d: 'The counting numbers 1, 2, 3, … (with 0 in the extended set)' },
                    { t: 'Integers (Z)', d: 'The natural numbers, zero, and the negative whole numbers' },
                    { t: 'Rational number (Q)', d: 'Any number that can be written as a/b where a and b are integers and b ≠ 0' },
                    { t: 'Irrational number (Q′)', d: 'A number that cannot be written as a/b, so its decimal is infinite and non-recurring' },
                    { t: 'Real numbers (R)', d: 'The union of the rational and irrational numbers: R = Q ∪ Q′' },
                    { t: 'Perfect square', d: 'A number whose square root is an integer, such as 9, 25 and 100' },
                    { t: 'Recurring decimal', d: 'A decimal in which a digit or a block of digits repeats, such as 0.333… = 0.3̄' },
                ],
                secs: [
                    {
                        h: 'The number sets and how they nest',
                        p: [
                            'N ⊂ Z ⊂ Q. Every natural number is an integer, and every integer is rational because it can be written over 1.',
                            'A rational number is any number you can write as a/b with a and b integers and b ≠ 0. That covers integers, fractions, terminating decimals such as 0.25, and recurring decimals such as 0.3̄.',
                        ],
                    },
                    {
                        h: 'Irrational numbers',
                        p: [
                            'An irrational number cannot be written as a/b. Its decimal form goes on for ever without repeating, so a calculator can only give an approximation.',
                            'The square root of a number that is not a perfect square is irrational: √2 ≈ 1.4142135…, √3 ≈ 1.732…, √8 = 2√2. The cube root of a number that is not a perfect cube is irrational: ∛5 ≈ 1.7099… . π is irrational too.',
                            'Careful: √4 = 2 and ∛8 = 2 are rational, because 4 and 8 are perfect squares and perfect cubes.',
                        ],
                    },
                    {
                        h: 'The real numbers',
                        p: [
                            'The set of real numbers is R = Q ∪ Q′, and Q ∩ Q′ = ∅, so a number is rational or irrational, never both.',
                            'Every real number has exactly one place on the number line, and the number line holds no gaps. Ordering real numbers works as it always has: for 2 < √5 < 3 it is enough to know that 2² = 4 and 3² = 9, so √5 lies between 2 and 3.',
                        ],
                    },
                    {
                        h: 'Working with approximations',
                        p: [
                            'To compare or compute with irrational numbers, use a sensible approximation: √2 ≈ 1.41, √2 + 1 ≈ 2.41. Use the calculator value to the number of decimal places the question asks for.',
                            'There is no square root of a negative real number, because no real number squared gives a negative result.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'Which of the following numbers is irrational?',
                        o: ['√16', '0.75', '√7', '−3'],
                        a: 2,
                        e: '√16 = 4 is rational, but 7 is not a perfect square, so √7 is irrational.',
                    },
                    {
                        k: 'mcq',
                        q: 'Which set is the union of the rational and the irrational numbers?',
                        o: ['N', 'Z', 'Q', 'R'],
                        a: 3,
                    },
                    {
                        k: 'mcq',
                        q: '0.4̄ = 0.444… is',
                        o: ['a natural number', 'an integer', 'a rational number', 'an irrational number'],
                        a: 2,
                        e: 'It repeats, so it can be written as a fraction (4/9).',
                    },
                    {
                        k: 'mcq',
                        q: 'The number ∛27 is',
                        o: ['irrational, because it is a cube root', 'rational, because 27 is a perfect cube', 'neither rational nor irrational', 'a natural number and also irrational'],
                        a: 1,
                    },
                    {
                        k: 'tf',
                        q: 'Every integer is a rational number.',
                        a: true,
                    },
                    {
                        k: 'tf',
                        q: 'Q ∩ Q′ = R.',
                        a: false,
                        e: 'The two sets do not overlap: Q ∩ Q′ = ∅, and their union is R.',
                    },
                    {
                        k: 'fill',
                        q: 'The set of irrational numbers is denoted by the symbol ________.',
                        a: 'Q′',
                    },
                    {
                        k: 'fill',
                        q: '√2 is approximately equal to ________ (to two decimal places).',
                        a: '1.41',
                    },
                    {
                        k: 'why',
                        q: 'Explain why √9 is rational while √10 is irrational.',
                        a: 'Because 9 is a perfect square and √9 = 3, which can be written as 3/1. The number 10 is not a perfect square, so √10 = 3.16227766… has a decimal that never ends and never repeats, and it cannot be written as a fraction a/b.',
                    },
                    {
                        k: 'calc',
                        q: 'Put the numbers √5, 2.2, 9/4 and √4 in order from smallest to largest.',
                        a: '√4 = 2, √5 ≈ 2.236, 9/4 = 2.25, 2.2 = 2.2. Order: √4 < 2.2 < √5 < 9/4.',
                    },
                ],
            },
            {
                id: 'u1l2',
                n: 'Lesson 2',
                title: 'Intervals and Their Operations',
                terms: [
                    { t: 'Interval', d: 'A part of the number line between two values' },
                    { t: 'Bounded interval', d: 'An interval with two finite ends, closed, open or half-open' },
                    { t: 'Closed interval [a, b]', d: 'All real numbers x with a ≤ x ≤ b, ends included' },
                    { t: 'Open interval ]a, b[', d: 'All real numbers x with a < x < b, ends excluded' },
                    { t: 'Unbounded interval', d: 'An interval open at one or both sides, such as ]a, ∞[' },
                    { t: 'Union (∪)', d: 'All the numbers that belong to either interval' },
                    { t: 'Intersection (∩)', d: 'Only the numbers that belong to both intervals' },
                ],
                secs: [
                    {
                        h: 'Writing an interval',
                        p: [
                            'A bounded interval is written with two ends: [2, 5] includes 2 and 5, ]2, 5[ excludes both, and [2, 5[ includes 2 but not 5.',
                            'On the number line a solid dot means the end belongs to the interval, and an open circle means it does not.',
                        ],
                    },
                    {
                        h: 'Unbounded intervals',
                        p: [
                            'When the interval runs to the end of the number line, use ∞ with an open bracket: ]3, ∞[ means every number greater than 3, and ]−∞, 2] means every number less than or equal to 2.',
                            'Infinity is never included, so it always takes an open bracket, whatever the other end looks like.',
                        ],
                    },
                    {
                        h: 'Union and intersection',
                        p: [
                            'The union of two intervals keeps everything that belongs to either one. [1, 4] ∪ [3, 7] = [1, 7], because the two overlap and join into one piece.',
                            'The intersection keeps only what the two share. [1, 4] ∩ [3, 7] = [3, 4]. If they do not overlap at all, the intersection is the empty set ∅.',
                            'Sketch both intervals on the number line before writing the answer; the picture settles the brackets.',
                        ],
                    },
                    {
                        h: 'Intervals and inequalities',
                        p: [
                            'An inequality turns into an interval: −1 < x ≤ 3 is ]−1, 3], and x ≥ 0 is [0, ∞[.',
                            'When you solve an inequality, adding or subtracting a value keeps the direction, but multiplying or dividing by a negative number flips the inequality sign.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'The interval ]−2, 4] contains',
                        o: ['−2 but not 4', '4 but not −2', 'both −2 and 4', 'neither −2 nor 4'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: '[1, 5] ∩ [4, 8] equals',
                        o: ['[1, 8]', '[4, 5]', ']4, 5[', '∅'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'Which interval means x > 3?',
                        o: ['[3, ∞[', ']3, ∞[', ']−∞, 3[', '[−∞, 3]'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'The inequality −3 ≤ x < 2 is written as',
                        o: ['[−3, 2]', ']−3, 2[', '[−3, 2[', ']−3, 2]'],
                        a: 2,
                    },
                    {
                        k: 'tf',
                        q: 'The interval [2, 6[ includes the number 6.',
                        a: false,
                    },
                    {
                        k: 'tf',
                        q: 'Infinity always takes an open bracket.',
                        a: true,
                    },
                    {
                        k: 'fill',
                        q: '[0, 3] ∪ [3, 6] = ________.',
                        a: '[0, 6]',
                    },
                    {
                        k: 'fill',
                        q: 'If two intervals do not overlap, their intersection is the ________ set.',
                        a: 'empty',
                    },
                    {
                        k: 'why',
                        q: 'Explain why ]−∞, 4[ ∪ [4, ∞[ = R.',
                        a: 'Because every real number is either less than 4 or greater than or equal to 4. Together the two intervals cover the whole number line with no gap, so their union is all of R.',
                    },
                    {
                        k: 'calc',
                        q: 'Solve 2x − 3 < 7 and write the solution as an interval.',
                        a: '2x < 10, so x < 5. Solution set: ]−∞, 5[.',
                    },
                ],
            },
            {
                id: 'u1l3',
                n: 'Lesson 3',
                title: 'Operations on Real Numbers',
                terms: [
                    { t: 'Like radical terms', d: 'Terms with the same radical part, such as 2√3 and 5√3' },
                    { t: 'Unlike radical terms', d: 'Terms whose radical parts differ, such as √2 and √3' },
                    { t: 'Coefficient', d: 'The number multiplying the radical, as in the 2 of 2√3' },
                    { t: 'Simplest radical form', d: 'The radical written with the largest perfect square taken out, as √12 = 2√3' },
                    { t: 'Closure', d: 'A set is closed under an operation when the result is always in the same set' },
                    { t: 'Commutative property', d: 'a + b = b + a and a × b = b × a' },
                    { t: 'Distributive property', d: 'a(b + c) = ab + ac' },
                ],
                secs: [
                    {
                        h: 'Adding and subtracting radicals',
                        p: [
                            'Radicals are added like algebraic terms: only like radical terms combine. 2√3 + 5√3 = 7√3, exactly as 2x + 5x = 7x.',
                            'Unlike terms stay as they are: √2 + √3 cannot be shortened.',
                            'Simplify first. √12 = √(4 × 3) = 2√3, so √12 + √3 = 2√3 + √3 = 3√3. √50 − √8 = 5√2 − 2√2 = 3√2.',
                        ],
                    },
                    {
                        h: 'Multiplying and dividing radicals',
                        p: [
                            'For non-negative a and b: √a × √b = √(ab), and √a ÷ √b = √(a/b) with b ≠ 0.',
                            'So √6 × √6 = 6, √8 × √2 = √16 = 4, and √18 ÷ √2 = √9 = 3.',
                            'With coefficients, multiply the coefficients and the radicals separately: 3√2 × 2√5 = 6√10.',
                        ],
                    },
                    {
                        h: 'The properties of operations on R',
                        p: [
                            'Addition and multiplication on R are commutative and associative, and multiplication is distributive over addition. Every real number a has an additive inverse −a, and every non-zero real number has a multiplicative inverse 1/a.',
                            'The identity elements are 0 for addition and 1 for multiplication: a + 0 = a and a × 1 = a.',
                        ],
                    },
                    {
                        h: 'Why the properties matter',
                        p: [
                            'The properties are what let you rearrange and simplify without changing the value: 5 × 17 × 2 is easier as (5 × 2) × 17 = 170 because multiplication is commutative and associative.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: '2√5 + 3√5 equals',
                        o: ['5√5', '5√10', '6√5', 'cannot be added'],
                        a: 0,
                    },
                    {
                        k: 'mcq',
                        q: '√12 written in simplest form is',
                        o: ['2√3', '3√2', '4√3', '6√2'],
                        a: 0,
                    },
                    {
                        k: 'mcq',
                        q: '√3 × √12 equals',
                        o: ['√15', '6', '3√2', '36'],
                        a: 1,
                        e: '√3 × √12 = √36 = 6.',
                    },
                    {
                        k: 'mcq',
                        q: 'Which property is used in 4(x + 3) = 4x + 12?',
                        o: ['Commutative', 'Associative', 'Distributive', 'Closure'],
                        a: 2,
                    },
                    {
                        k: 'tf',
                        q: '√2 + √3 = √5.',
                        a: false,
                        e: 'Radicals are not added under the root: √2 + √3 ≈ 3.146, while √5 ≈ 2.236.',
                    },
                    {
                        k: 'tf',
                        q: 'Every non-zero real number has a multiplicative inverse.',
                        a: true,
                    },
                    {
                        k: 'fill',
                        q: '√50 − √8 = ________.',
                        a: '3√2',
                    },
                    {
                        k: 'fill',
                        q: 'The additive inverse of −7 is ________.',
                        a: '7',
                    },
                    {
                        k: 'why',
                        q: 'Explain why √8 + √2 can be written as 3√2.',
                        a: 'Because √8 = √(4 × 2) = 2√2, so the two terms become 2√2 + √2 = 3√2. They are like radical terms once the first is simplified.',
                    },
                    {
                        k: 'calc',
                        q: 'Simplify 3√2 × 2√5 + √40.',
                        a: '3√2 × 2√5 = 6√10. √40 = 2√10. So the answer is 6√10 + 2√10 = 8√10.',
                    },
                ],
            },
            {
                id: 'u1l4',
                n: 'Lesson 4',
                title: 'Laws of Square and Cube Roots',
                terms: [
                    { t: '√(a × b) = √a × √b', d: 'The root of a product is the product of the roots, for a, b ≥ 0' },
                    { t: '√(a ÷ b) = √a ÷ √b', d: 'The root of a quotient is the quotient of the roots, b > 0' },
                    { t: '(√a)² = a', d: 'Squaring a square root returns the number, for a ≥ 0' },
                    { t: '√(a²) = |a|', d: 'The square root of a square is the absolute value, always non-negative' },
                    { t: '∛(a³) = a', d: 'The cube root of a cube returns the number, positive or negative' },
                    { t: '∛(−a) = −∛a', d: 'A cube root of a negative number is negative, unlike a square root' },
                ],
                secs: [
                    {
                        h: 'Square roots of products and quotients',
                        p: [
                            '√(a × b) = √a × √b and √(a ÷ b) = √a ÷ √b, for non-negative a and positive b. This is the rule behind simplifying radicals: √72 = √(36 × 2) = 6√2.',
                            'The rule does not work for sums: √(9 + 16) = √25 = 5, while √9 + √16 = 3 + 4 = 7. Never split a root over a plus or minus.',
                        ],
                    },
                    {
                        h: 'Squaring and square-rooting',
                        p: [
                            '(√a)² = a for a ≥ 0, so (√7)² = 7.',
                            '√(a²) = |a|, because a square root is never negative: √((−5)²) = √25 = 5 = |−5|.',
                        ],
                    },
                    {
                        h: 'Cube roots',
                        p: [
                            '∛(a³) = a for every real a, and ∛(−a) = −∛a. So ∛(−8) = −2, ∛(−125) = −5, and ∛(a × b) = ∛a × ∛b.',
                            'A square root of a negative number does not exist in R, but a cube root of a negative number does. That difference is the key idea of the lesson.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: '√(16 × 25) equals',
                        o: ['20', '41', '9', '400'],
                        a: 0,
                    },
                    {
                        k: 'mcq',
                        q: '√((−6)²) equals',
                        o: ['−6', '6', '36', '−36'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: '∛(−27) equals',
                        o: ['3', '−3', 'no real value', '−9'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'Which statement is false?',
                        o: ['√(a × b) = √a × √b for a, b ≥ 0', '√(a + b) = √a + √b', '(√a)² = a for a ≥ 0', '∛(−a) = −∛a'],
                        a: 1,
                    },
                    {
                        k: 'tf',
                        q: '√(a²) = a for every real number a.',
                        a: false,
                        e: 'It equals |a|; for a = −4, √16 = 4, not −4.',
                    },
                    {
                        k: 'tf',
                        q: 'A cube root of a negative number is negative.',
                        a: true,
                    },
                    {
                        k: 'fill',
                        q: '√(49 ÷ 9) = ________.',
                        a: '7/3',
                    },
                    {
                        k: 'fill',
                        q: '∛(8 × 125) = ________.',
                        a: '10',
                    },
                    {
                        k: 'why',
                        q: 'Explain why √(9 + 16) is not equal to √9 + √16.',
                        a: 'Because the root of a sum is not the sum of the roots. √(9 + 16) = √25 = 5, while √9 + √16 = 3 + 4 = 7. The product and quotient rules allow splitting, the sum rule does not.',
                    },
                    {
                        k: 'calc',
                        q: 'Simplify √48 + √27 − √12.',
                        a: '√48 = 4√3, √27 = 3√3, √12 = 2√3. So 4√3 + 3√3 − 2√3 = 5√3.',
                    },
                ],
            },
            {
                id: 'u1l5',
                n: 'Lesson 5',
                title: 'Laws of Exponents in Real Numbers',
                terms: [
                    { t: 'aᵐ × aⁿ = aᵐ⁺ⁿ', d: 'Multiplying powers of the same base adds the exponents' },
                    { t: 'aᵐ ÷ aⁿ = aᵐ⁻ⁿ', d: 'Dividing powers of the same base subtracts the exponents, a ≠ 0' },
                    { t: '(aᵐ)ⁿ = aᵐⁿ', d: 'A power of a power multiplies the exponents' },
                    { t: '(ab)ⁿ = aⁿbⁿ', d: 'A power of a product is the product of the powers' },
                    { t: 'a⁰ = 1', d: 'Any non-zero base to the power zero is 1' },
                    { t: 'a⁻ⁿ = 1 ÷ aⁿ', d: 'A negative exponent gives the reciprocal' },
                    { t: 'a^(m/n) = ⁿ√(aᵐ)', d: 'A rational exponent is a root: a^(1/2) = √a' },
                ],
                secs: [
                    {
                        h: 'The three main laws',
                        p: [
                            'Same base, multiplying: add the exponents. aᵐ × aⁿ = aᵐ⁺ⁿ, so 2³ × 2⁴ = 2⁷.',
                            'Same base, dividing: subtract the exponents. aᵐ ÷ aⁿ = aᵐ⁻ⁿ, so 5⁶ ÷ 5² = 5⁴.',
                            'Power of a power: multiply. (aᵐ)ⁿ = aᵐⁿ, so (3²)⁴ = 3⁸.',
                        ],
                    },
                    {
                        h: 'Products, quotients and zero',
                        p: [
                            '(ab)ⁿ = aⁿbⁿ and (a/b)ⁿ = aⁿ/bⁿ, so (2x)³ = 8x³.',
                            'a⁰ = 1 for every a ≠ 0, because aᵐ ÷ aᵐ = a⁰ and anything divided by itself is 1.',
                        ],
                    },
                    {
                        h: 'Negative and rational exponents',
                        p: [
                            'a⁻ⁿ = 1/aⁿ, so 2⁻³ = 1/8 and (2/3)⁻² = (3/2)² = 9/4.',
                            'A rational exponent is a root: a^(1/n) = ⁿ√a and a^(m/n) = ⁿ√(aᵐ). So 8^(1/3) = 2, 16^(3/4) = (⁴√16)³ = 2³ = 8, and 27^(2/3) = 3² = 9.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: '2³ × 2⁴ equals',
                        o: ['2⁷', '2¹²', '4⁷', '2'],
                        a: 0,
                    },
                    {
                        k: 'mcq',
                        q: '(x³)² equals',
                        o: ['x⁵', 'x⁶', 'x⁹', '2x³'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: '5⁰ equals',
                        o: ['0', '1', '5', 'undefined'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: '16^(3/4) equals',
                        o: ['4', '8', '12', '64'],
                        a: 1,
                        e: '⁴√16 = 2, and 2³ = 8.',
                    },
                    {
                        k: 'tf',
                        q: '3⁻² = 1/9.',
                        a: true,
                    },
                    {
                        k: 'tf',
                        q: '(a + b)² = a² + b².',
                        a: false,
                        e: '(a + b)² = a² + 2ab + b².',
                    },
                    {
                        k: 'fill',
                        q: '7⁵ ÷ 7² = 7^________.',
                        a: '3',
                    },
                    {
                        k: 'fill',
                        q: '27^(2/3) = ________.',
                        a: '9',
                    },
                    {
                        k: 'why',
                        q: 'Explain why a⁰ = 1 for any non-zero number a.',
                        a: 'Because aᵐ ÷ aᵐ = a^(m−m) = a⁰ by the division law, and any non-zero number divided by itself equals 1. So a⁰ must be 1.',
                    },
                    {
                        k: 'calc',
                        q: 'Simplify (2a³b²)² ÷ (4a²b).',
                        a: '(2a³b²)² = 4a⁶b⁴. Dividing: 4a⁶b⁴ ÷ 4a²b = a⁴b³.',
                    },
                ],
            },
        ],
    },
    {
        n: 2,
        title: 'Algebra',
        blurb: 'Factorizing: common factor, trinomials, special cases, grouping',
        lessons: [
            {
                id: 'u2l1',
                n: 'Lesson 1',
                title: 'Factorizing by Taking Out the Greatest Common Factor',
                terms: [
                    { t: 'Factorizing', d: 'Writing an expression as a product of its factors' },
                    { t: 'Greatest common factor (GCF)', d: 'The largest factor shared by every term' },
                    { t: 'GCF of the coefficients', d: 'The greatest number dividing all the coefficients' },
                    { t: 'GCF of the variables', d: 'The lowest power of each variable that appears in every term' },
                    { t: 'Check by expanding', d: 'Multiplying the factors back to confirm the original expression' },
                ],
                secs: [
                    {
                        h: 'What factorizing means',
                        p: [
                            'Factorizing is the reverse of expanding. Expanding turns 3(x + 2) into 3x + 6; factorizing turns 3x + 6 back into 3(x + 2).',
                            'Always take out the greatest common factor, not just any common factor, so that what stays inside the bracket has no common factor left.',
                        ],
                    },
                    {
                        h: 'How to find the GCF',
                        p: [
                            'For the numbers: take the greatest number that divides every coefficient. For 12x³ + 18x² the GCF of 12 and 18 is 6.',
                            'For the variables: take the lowest power of each variable that appears in all terms. Here x² appears in both terms, so the variable part is x². The GCF is 6x², and 12x³ + 18x² = 6x²(2x + 3).',
                        ],
                    },
                    {
                        h: 'Signs and whole expressions',
                        p: [
                            'If the first term is negative, taking out a negative GCF often makes the bracket cleaner: −4x² − 8x = −4x(x + 2).',
                            'The GCF can be a whole bracket: 3(x + 1) + y(x + 1) = (x + 1)(3 + y).',
                            'Check every answer by expanding it again: 6x²(2x + 3) = 12x³ + 18x², so the factorization is right.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'The GCF of 8x³ and 12x² is',
                        o: ['4x²', '2x²', '4x³', '24x³'],
                        a: 0,
                    },
                    {
                        k: 'mcq',
                        q: 'Factorized, 6x² − 9x is',
                        o: ['3x(2x − 3)', '3(2x² − 3x)', 'x(6x − 9)', '3x(2x − 9)'],
                        a: 0,
                    },
                    {
                        k: 'mcq',
                        q: 'Factorized, 10a²b + 15ab² is',
                        o: ['5ab(2a + 3b)', '5a b(2a + 3b²)', '5ab(2a + 3)', '5(2a²b + 3ab²)'],
                        a: 0,
                    },
                    {
                        k: 'mcq',
                        q: 'Taking out a negative GCF from −6x² − 9x gives',
                        o: ['−3x(2x + 3)', '3x(2x + 3)', '−3x(2x − 3)', '−3(2x² + 3x)'],
                        a: 0,
                    },
                    {
                        k: 'tf',
                        q: 'Factorizing is the reverse process of expanding.',
                        a: true,
                    },
                    {
                        k: 'tf',
                        q: 'x(6x − 9) is fully factorized.',
                        a: false,
                        e: 'The bracket still has a common factor 3, so the full answer is 3x(2x − 3).',
                    },
                    {
                        k: 'fill',
                        q: '12x³ + 18x² = 6x²(________).',
                        a: '2x + 3',
                    },
                    {
                        k: 'fill',
                        q: '3(x + 1) + y(x + 1) = (x + 1)(________).',
                        a: '3 + y',
                    },
                    {
                        k: 'why',
                        q: 'Explain why the GCF must include the lowest power of the variable, not the highest.',
                        a: 'Because the factor has to divide every term. If a term contains only x², then x³ does not divide it. The lowest power that appears in all terms is the largest power common to all of them.',
                    },
                    {
                        k: 'calc',
                        q: 'Factorize fully: 4x³y − 8x²y² + 12xy³.',
                        a: 'The GCF is 4xy. So 4x³y − 8x²y² + 12xy³ = 4xy(x² − 2xy + 3y²).',
                    },
                ],
            },
            {
                id: 'u2l2',
                n: 'Lesson 2',
                title: 'Factorizing a Trinomial',
                terms: [
                    { t: 'Trinomial', d: 'An expression with three terms, such as x² + 5x + 6' },
                    { t: 'Monic trinomial', d: 'A trinomial whose leading coefficient is 1, as in x² + bx + c' },
                    { t: 'Sum and product rule', d: 'Find two numbers whose sum is b and whose product is c' },
                    { t: 'Factor pair', d: 'Two numbers that multiply to give the constant term' },
                ],
                secs: [
                    {
                        h: 'The rule for x² + bx + c',
                        p: [
                            'Look for two numbers whose product is c and whose sum is b. Then x² + bx + c = (x + p)(x + q), with p × q = c and p + q = b.',
                            'Example: x² + 5x + 6. The pairs of 6 are 1×6 and 2×3. Only 2 + 3 = 5, so x² + 5x + 6 = (x + 2)(x + 3).',
                        ],
                    },
                    {
                        h: 'When c is negative',
                        p: [
                            'If c is negative the two numbers have opposite signs, and their difference gives b.',
                            'Example: x² − x − 12. We need a product of −12 and a sum of −1: the numbers are −4 and 3. So x² − x − 12 = (x − 4)(x + 3).',
                            'If b and c are both positive, both numbers are positive. If b is negative and c positive, both are negative.',
                        ],
                    },
                    {
                        h: 'Checking the answer',
                        p: [
                            'Expand back to check: (x + 2)(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6. The middle term comes from adding the two inner and outer products, so a wrong pair shows up immediately.',
                            'Take out a common factor first when there is one: 2x² + 10x + 12 = 2(x² + 5x + 6) = 2(x + 2)(x + 3).',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'x² + 7x + 12 factorizes as',
                        o: ['(x + 3)(x + 4)', '(x + 2)(x + 6)', '(x + 1)(x + 12)', '(x − 3)(x − 4)'],
                        a: 0,
                    },
                    {
                        k: 'mcq',
                        q: 'x² − 5x + 6 factorizes as',
                        o: ['(x − 2)(x − 3)', '(x + 2)(x + 3)', '(x − 1)(x − 6)', '(x − 2)(x + 3)'],
                        a: 0,
                    },
                    {
                        k: 'mcq',
                        q: 'x² + 2x − 15 factorizes as',
                        o: ['(x + 5)(x − 3)', '(x − 5)(x + 3)', '(x + 15)(x − 1)', '(x − 15)(x + 1)'],
                        a: 0,
                    },
                    {
                        k: 'mcq',
                        q: 'For x² + bx + c, the two numbers must have',
                        o: ['sum b and product c', 'sum c and product b', 'sum b and difference c', 'product b only'],
                        a: 0,
                    },
                    {
                        k: 'tf',
                        q: 'If c is negative, the two numbers have opposite signs.',
                        a: true,
                    },
                    {
                        k: 'tf',
                        q: '(x − 4)(x − 3) = x² − 7x + 12.',
                        a: true,
                    },
                    {
                        k: 'fill',
                        q: 'x² + 9x + 20 = (x + 4)(________).',
                        a: 'x + 5',
                    },
                    {
                        k: 'fill',
                        q: 'x² − x − 6 = (x − 3)(________).',
                        a: 'x + 2',
                    },
                    {
                        k: 'why',
                        q: 'Explain why x² + 4x + 6 cannot be factorized into two brackets with integer terms.',
                        a: 'Because no pair of integers has a product of 6 and a sum of 4. The pairs of 6 are 1 and 6 (sum 7) and 2 and 3 (sum 5), and none of them adds to 4, so there is no integer factorization.',
                    },
                    {
                        k: 'calc',
                        q: 'Factorize fully: 3x² − 3x − 36.',
                        a: 'Take out 3 first: 3(x² − x − 12). Then x² − x − 12 = (x − 4)(x + 3). Answer: 3(x − 4)(x + 3).',
                    },
                ],
            },
            {
                id: 'u2l3',
                n: 'Lesson 3',
                title: 'Factorizing Special Cases',
                terms: [
                    { t: 'Difference of two squares', d: 'a² − b² = (a − b)(a + b)' },
                    { t: 'Perfect square trinomial', d: 'a² + 2ab + b² = (a + b)² or a² − 2ab + b² = (a − b)²' },
                    { t: 'Perfect square', d: 'A term such as x², 9, 25x² whose square root is exact' },
                    { t: 'Sum of two squares', d: 'a² + b², which does not factorize over the integers' },
                ],
                secs: [
                    {
                        h: 'Difference of two squares',
                        p: [
                            'a² − b² = (a − b)(a + b). The condition is a difference of two terms, both perfect squares.',
                            'x² − 9 = (x − 3)(x + 3). 4x² − 25 = (2x − 5)(2x + 5). 49 − y² = (7 − y)(7 + y).',
                            'A sum of two squares, a² + b², does not factorize over the integers: x² + 9 stays as it is.',
                        ],
                    },
                    {
                        h: 'Perfect square trinomials',
                        p: [
                            'a² + 2ab + b² = (a + b)² and a² − 2ab + b² = (a − b)². The test: the first and last terms are perfect squares, and the middle term is twice the product of their square roots.',
                            'x² + 6x + 9 = (x + 3)², because 2 × x × 3 = 6x. x² − 10x + 25 = (x − 5)², because 2 × x × 5 = 10x.',
                        ],
                    },
                    {
                        h: 'Recognizing the case first',
                        p: [
                            'Two terms with a minus sign between them: try the difference of two squares. Three terms: test whether it is a perfect square trinomial, and if not, use the sum and product rule of the previous lesson.',
                            'Always take out a common factor first: 2x² − 18 = 2(x² − 9) = 2(x − 3)(x + 3).',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'x² − 16 factorizes as',
                        o: ['(x − 4)(x + 4)', '(x − 4)²', '(x − 8)(x + 2)', 'it cannot be factorized'],
                        a: 0,
                    },
                    {
                        k: 'mcq',
                        q: 'x² + 8x + 16 equals',
                        o: ['(x + 4)²', '(x + 8)²', '(x + 4)(x − 4)', '(x + 2)(x + 8)'],
                        a: 0,
                    },
                    {
                        k: 'mcq',
                        q: 'Which expression cannot be factorized over the integers?',
                        o: ['x² − 25', 'x² + 25', 'x² − 6x + 9', 'x² − 1'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: '9x² − 4 factorizes as',
                        o: ['(3x − 2)(3x + 2)', '(3x − 2)²', '(9x − 2)(x + 2)', '(3x − 4)(3x + 1)'],
                        a: 0,
                    },
                    {
                        k: 'tf',
                        q: 'x² − 12x + 36 is a perfect square trinomial.',
                        a: true,
                    },
                    {
                        k: 'tf',
                        q: 'a² + b² = (a + b)².',
                        a: false,
                        e: '(a + b)² = a² + 2ab + b², which is not a² + b².',
                    },
                    {
                        k: 'fill',
                        q: 'x² − 49 = (x − 7)(________).',
                        a: 'x + 7',
                    },
                    {
                        k: 'fill',
                        q: 'x² − 10x + 25 = (________)².',
                        a: 'x − 5',
                    },
                    {
                        k: 'why',
                        q: 'Explain how you decide that x² + 14x + 49 is a perfect square trinomial.',
                        a: 'The first term is x² and the last is 49 = 7², both perfect squares, and the middle term 14x equals 2 × x × 7. That matches a² + 2ab + b², so it equals (x + 7)².',
                    },
                    {
                        k: 'calc',
                        q: 'Factorize fully: 3x² − 27.',
                        a: '3x² − 27 = 3(x² − 9) = 3(x − 3)(x + 3).',
                    },
                ],
            },
            {
                id: 'u2l4',
                n: 'Lesson 4',
                title: 'Factorizing by Grouping',
                terms: [
                    { t: 'Grouping', d: 'Splitting four terms into two pairs, factorizing each pair, then taking out the common bracket' },
                    { t: 'Common binomial factor', d: 'A bracket such as (x + 2) that appears in both groups' },
                    { t: 'Rearranging terms', d: 'Changing the order of terms so that the groups share a factor' },
                ],
                secs: [
                    {
                        h: 'Four terms, two pairs',
                        p: [
                            'With four terms, group them in pairs, take the GCF out of each pair, and look for a bracket that both pairs share.',
                            'Example: ax + ay + bx + by = a(x + y) + b(x + y) = (x + y)(a + b).',
                        ],
                    },
                    {
                        h: 'Choosing the grouping',
                        p: [
                            'The first grouping you try may not work. If the brackets do not match, rearrange the terms and try another pairing.',
                            'Example: x² + 3x + 2x + 6 groups as x(x + 3) + 2(x + 3) = (x + 3)(x + 2). Grouping the first and third terms instead gives a different route to the same answer.',
                        ],
                    },
                    {
                        h: 'Mixed with the special cases',
                        p: [
                            'Grouping often comes after another step: 2x² + 2x − 3x − 3 = 2x(x + 1) − 3(x + 1) = (x + 1)(2x − 3).',
                            'Check by expanding, as always.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'ax + ay + bx + by factorizes as',
                        o: ['(x + y)(a + b)', '(x + a)(y + b)', '(a + x)(b + y)', '(a + b + x + y)'],
                        a: 0,
                    },
                    {
                        k: 'mcq',
                        q: 'x² + 3x + 2x + 6 factorizes as',
                        o: ['(x + 3)(x + 2)', '(x + 6)(x + 1)', '(x + 3)(x + 6)', '(x² + 6)(3 + 2)'],
                        a: 0,
                    },
                    {
                        k: 'mcq',
                        q: '2x² − 3x − 2x + 3 factorizes as',
                        o: ['(2x − 3)(x − 1)', '(2x + 3)(x + 1)', '(2x − 1)(x − 3)', 'it cannot be factorized'],
                        a: 0,
                        e: 'x(2x − 3) − 1(2x − 3) = (2x − 3)(x − 1).',
                    },
                    {
                        k: 'mcq',
                        q: 'Grouping is the natural method when the expression has',
                        o: ['two terms', 'three terms', 'four terms', 'one term'],
                        a: 2,
                    },
                    {
                        k: 'tf',
                        q: 'If the two groups do not share a bracket, you may rearrange the terms and try again.',
                        a: true,
                    },
                    {
                        k: 'tf',
                        q: 'ab + ac + db + dc = (a + d)(b + c).',
                        a: true,
                    },
                    {
                        k: 'fill',
                        q: '3x + 3y + ax + ay = (x + y)(________).',
                        a: '3 + a',
                    },
                    {
                        k: 'fill',
                        q: 'x² + 4x + 3x + 12 = (x + 4)(________).',
                        a: 'x + 3',
                    },
                    {
                        k: 'why',
                        q: 'Explain why the two groups must share an identical bracket.',
                        a: 'Because that bracket then becomes the common factor of the whole expression. If the brackets differ, no single factor is shared by all four terms, and the grouping has not factorized anything.',
                    },
                    {
                        k: 'calc',
                        q: 'Factorize: 6x² + 9x − 4x − 6.',
                        a: '3x(2x + 3) − 2(2x + 3) = (2x + 3)(3x − 2).',
                    },
                ],
            },
        ],
    },
];
