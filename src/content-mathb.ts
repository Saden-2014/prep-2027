import type { Unit } from './types';

export const mathUnitsB: Unit[] = [
    {
        n: 3,
        title: 'Geometry',
        blurb: 'Congruence, Pythagoras, parallel lines, medians, isosceles triangles, polygons',
        lessons: [
            {
                id: 'u3l1',
                n: 'Lesson 1',
                title: 'Congruence',
                terms: [
                    { t: 'Congruent figures', d: 'Figures with the same shape and the same size; one can be placed exactly on the other' },
                    { t: 'Congruent triangles', d: 'Triangles whose corresponding sides and corresponding angles are equal' },
                    { t: 'Correspondence', d: 'The matching of vertices, sides and angles in the same order' },
                    { t: 'SSS', d: 'Two triangles are congruent if the three sides of one equal the three sides of the other' },
                    { t: 'SAS', d: 'Two triangles are congruent if two sides and the included angle are equal' },
                    { t: 'ASA', d: 'Two triangles are congruent if two angles and the included side are equal' },
                ],
                secs: [
                    {
                        h: 'What congruence means',
                        p: [
                            'Two figures are congruent when they have the same shape and the same size: moving, turning or flipping one puts it exactly on the other.',
                            'For triangles, congruence means every pair of corresponding sides is equal and every pair of corresponding angles is equal. The order of the letters records the correspondence: △ABC ≅ △DEF means A ↔ D, B ↔ E and C ↔ F.',
                        ],
                    },
                    {
                        h: 'The three axioms',
                        p: [
                            'SSS: three sides equal. SAS: two sides and the angle between them equal. ASA: two angles and the side between them equal.',
                            'You do not need all six equalities. Three, in the right arrangement, are enough. But SSA is not a test: two sides and a non-included angle can give two different triangles.',
                        ],
                    },
                    {
                        h: 'Using congruence in a proof',
                        p: [
                            'Write the equalities you were given, name the axiom, state the congruence, then use the corresponding parts. For example: AB = DE (given), BC = EF (given), ∠B = ∠E (given), so △ABC ≅ △DEF by SAS, and therefore AC = DF.',
                            'Common sources of equal parts: a shared side, vertically opposite angles, midpoints, a bisector, and parallel lines giving alternate angles.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'Two triangles are congruent if',
                        o: ['two sides and a non-included angle are equal', 'two sides and the included angle are equal', 'all three angles are equal', 'one side and one angle are equal'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'If △ABC ≅ △XYZ, then the side corresponding to BC is',
                        o: ['XY', 'YZ', 'XZ', 'AB'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'Two triangles with all three angles equal are',
                        o: ['always congruent', 'similar but not necessarily congruent', 'never congruent', 'equal in area only'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'Which axiom uses two angles and the side between them?',
                        o: ['SSS', 'SAS', 'ASA', 'SSA'],
                        a: 2,
                    },
                    {
                        k: 'tf',
                        q: 'Congruent figures have the same area.',
                        a: true,
                    },
                    {
                        k: 'tf',
                        q: 'SSA is a valid test for congruence.',
                        a: false,
                    },
                    {
                        k: 'fill',
                        q: 'Two triangles are congruent by ________ if their three sides are equal.',
                        a: 'SSS',
                    },
                    {
                        k: 'fill',
                        q: 'If △ABC ≅ △DEF, then the angle corresponding to ∠A is ________.',
                        a: '∠D',
                    },
                    {
                        k: 'why',
                        q: 'Explain why a shared side is useful when proving two triangles congruent.',
                        a: 'Because that side is equal to itself in both triangles, so it supplies one of the three equal parts you need without any extra given information.',
                    },
                    {
                        k: 'calc',
                        q: 'In △ABC and △DEF: AB = DE, ∠B = ∠E, BC = EF. Prove the triangles congruent and name the equal part that follows for AC.',
                        a: 'AB = DE (given), ∠B = ∠E (given, the angle included between the two sides), BC = EF (given). So △ABC ≅ △DEF by SAS. Therefore the corresponding sides are equal: AC = DF.',
                    },
                ],
            },
            {
                id: 'u3l2',
                n: 'Lesson 2',
                title: "Pythagoras' Theorem and Its Converse",
                terms: [
                    { t: "Pythagoras' theorem", d: 'In a right triangle, the square of the hypotenuse equals the sum of the squares of the other two sides' },
                    { t: 'Hypotenuse', d: 'The side opposite the right angle, and the longest side' },
                    { t: 'Converse', d: 'If a² + b² = c² for the longest side c, the triangle is right-angled at the opposite vertex' },
                    { t: 'Pythagorean triple', d: 'Three whole numbers that satisfy the theorem, such as 3, 4, 5' },
                ],
                secs: [
                    {
                        h: 'The theorem',
                        p: [
                            'In a right-angled triangle, the square on the hypotenuse equals the sum of the squares on the other two sides: c² = a² + b², where c is the hypotenuse.',
                            'The hypotenuse is always opposite the right angle and is the longest side. Identify it first, before substituting.',
                        ],
                    },
                    {
                        h: 'Finding a missing side',
                        p: [
                            'If the two shorter sides are 6 cm and 8 cm: c² = 36 + 64 = 100, so c = 10 cm.',
                            'If the hypotenuse is 13 cm and one side is 5 cm: b² = 169 − 25 = 144, so b = 12 cm. To find a shorter side, subtract.',
                        ],
                    },
                    {
                        h: 'The converse',
                        p: [
                            'If the square of the longest side equals the sum of the squares of the other two, the triangle is right-angled.',
                            'Test 5, 12, 13: 25 + 144 = 169 = 13², so it is right-angled. Test 4, 6, 8: 16 + 36 = 52, but 64 ≠ 52, so it is not.',
                            'Whole-number triples include 3-4-5, 5-12-13, 8-15-17 and any multiple of them, such as 6-8-10.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'In a right triangle the hypotenuse is',
                        o: ['the shortest side', 'the side opposite the right angle', 'the side next to the right angle', 'any side you choose'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'A right triangle has legs 9 cm and 12 cm. The hypotenuse is',
                        o: ['15 cm', '21 cm', '3 cm', '18 cm'],
                        a: 0,
                    },
                    {
                        k: 'mcq',
                        q: 'A triangle has sides 7, 24, 25. It is',
                        o: ['acute', 'right-angled', 'obtuse', 'impossible'],
                        a: 1,
                        e: '49 + 576 = 625 = 25².',
                    },
                    {
                        k: 'mcq',
                        q: 'The hypotenuse is 10 cm and one leg is 6 cm. The other leg is',
                        o: ['4 cm', '8 cm', '16 cm', '2 cm'],
                        a: 1,
                    },
                    {
                        k: 'tf',
                        q: 'Pythagoras\' theorem applies to every triangle.',
                        a: false,
                    },
                    {
                        k: 'tf',
                        q: '6, 8, 10 is a Pythagorean triple.',
                        a: true,
                    },
                    {
                        k: 'fill',
                        q: 'In a right triangle with legs 5 cm and 12 cm, the hypotenuse is ________ cm.',
                        a: '13',
                    },
                    {
                        k: 'fill',
                        q: 'If c² = a² + b², the angle opposite the side c is ________ degrees.',
                        a: '90',
                    },
                    {
                        k: 'why',
                        q: 'Explain how you use the converse to decide whether a triangle with sides 8, 15, 17 is right-angled.',
                        a: 'Take the longest side, 17, and compare 17² with 8² + 15². 289 = 64 + 225, so the equality holds and the triangle is right-angled, with the right angle opposite the side of length 17.',
                    },
                    {
                        k: 'calc',
                        q: 'A ladder 13 m long leans against a wall. Its foot is 5 m from the wall. How high up the wall does it reach?',
                        a: 'The ladder is the hypotenuse: h² = 13² − 5² = 169 − 25 = 144, so h = 12 m.',
                    },
                ],
            },
            {
                id: 'u3l3',
                n: 'Lesson 3',
                title: 'Applications of Parallelism',
                terms: [
                    { t: 'Transversal', d: 'A line that cuts two or more other lines' },
                    { t: 'Alternate angles', d: 'A pair of equal angles on opposite sides of a transversal between parallel lines' },
                    { t: 'Corresponding angles', d: 'A pair of equal angles in the same position at each intersection' },
                    { t: 'Interior angles on one side', d: 'A pair between parallel lines on the same side; they are supplementary' },
                    { t: 'Midpoint theorem', d: 'The line through the midpoint of one side of a triangle parallel to a second side passes through the midpoint of the third' },
                ],
                secs: [
                    {
                        h: 'Angles made by a transversal',
                        p: [
                            'When two parallel lines are cut by a transversal, corresponding angles are equal, alternate angles are equal, and interior angles on the same side add to 180°.',
                            'Each fact also works in reverse: if a pair of alternate angles (or corresponding angles) is equal, the two lines are parallel. That is how parallelism is proved.',
                        ],
                    },
                    {
                        h: 'The midpoint theorem',
                        p: [
                            'In a triangle, the line drawn through the midpoint of one side parallel to a second side passes through the midpoint of the third side.',
                            'Its consequence: the segment joining the midpoints of two sides of a triangle is parallel to the third side and equal to half of it.',
                            'So if D is the midpoint of AB and DE is parallel to BC, then E is the midpoint of AC and DE = ½ BC.',
                        ],
                    },
                    {
                        h: 'Using it in problems',
                        p: [
                            'In a triangle where a segment joins two midpoints, you can read the length of the third side directly: if the segment is 7 cm, the third side is 14 cm.',
                            'Parallel lines are also the reason alternate angles appear in congruence proofs and in trapezium problems.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'When two parallel lines are cut by a transversal, alternate angles are',
                        o: ['supplementary', 'equal', 'complementary', 'always 90°'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'Two interior angles on the same side of a transversal between parallel lines are',
                        o: ['equal', 'supplementary', 'complementary', 'vertically opposite'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'The segment joining the midpoints of two sides of a triangle is',
                        o: ['equal to the third side', 'half the third side', 'twice the third side', 'not related to the third side'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'If the segment joining two midpoints is 6 cm, the third side is',
                        o: ['3 cm', '6 cm', '12 cm', '18 cm'],
                        a: 2,
                    },
                    {
                        k: 'tf',
                        q: 'If alternate angles are equal, the two lines are parallel.',
                        a: true,
                    },
                    {
                        k: 'tf',
                        q: 'The midpoint theorem works in any triangle.',
                        a: true,
                    },
                    {
                        k: 'fill',
                        q: 'Corresponding angles between parallel lines are ________.',
                        a: 'equal',
                    },
                    {
                        k: 'fill',
                        q: 'If one interior angle is 115°, the interior angle on the same side is ________ degrees.',
                        a: '65',
                    },
                    {
                        k: 'why',
                        q: 'Explain why the segment joining the midpoints of two sides is parallel to the third side.',
                        a: 'Because the line through the midpoint of one side parallel to the third side must pass through the midpoint of the second side, by the midpoint theorem. That line is exactly the segment joining the two midpoints, so it is parallel to the third side.',
                    },
                    {
                        k: 'calc',
                        q: 'In △ABC, D is the midpoint of AB and E is the midpoint of AC. If BC = 18 cm and DE = 2x + 1, find x.',
                        a: 'DE = ½ BC = 9 cm, so 2x + 1 = 9, giving 2x = 8 and x = 4.',
                    },
                ],
            },
            {
                id: 'u3l4',
                n: 'Lesson 4',
                title: 'Medians of the Triangle',
                terms: [
                    { t: 'Median', d: 'The segment from a vertex to the midpoint of the opposite side' },
                    { t: 'Centroid', d: 'The point where the three medians of a triangle meet' },
                    { t: 'Concurrent lines', d: 'Three or more lines that pass through one point' },
                    { t: '2 : 1 ratio', d: 'The centroid divides each median so that the part near the vertex is twice the part near the side' },
                ],
                secs: [
                    {
                        h: 'What a median is',
                        p: [
                            'A median joins a vertex to the midpoint of the opposite side. Every triangle has three medians, one from each vertex.',
                            'A median is not usually an altitude and not usually an angle bisector; it only bisects the opposite side.',
                        ],
                    },
                    {
                        h: 'The three medians meet',
                        p: [
                            'The three medians of any triangle are concurrent: they meet at a single point called the centroid, inside the triangle.',
                            'The centroid divides each median in the ratio 2 : 1 measured from the vertex. If AD is a median and G is the centroid, then AG = 2 GD, so AG = ⅔ AD and GD = ⅓ AD.',
                        ],
                    },
                    {
                        h: 'Using the ratio',
                        p: [
                            'If a median is 12 cm long, the centroid is 8 cm from the vertex and 4 cm from the midpoint of the side.',
                            'The three medians divide the triangle into six small triangles of equal area, a useful fact in area problems.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'A median of a triangle joins a vertex to',
                        o: ['the midpoint of the opposite side', 'the foot of the perpendicular', 'the opposite vertex', 'the centre of the circle'],
                        a: 0,
                    },
                    {
                        k: 'mcq',
                        q: 'The three medians of a triangle meet at the',
                        o: ['orthocentre', 'centroid', 'circumcentre', 'incentre'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'The centroid divides each median in the ratio',
                        o: ['1 : 1', '2 : 1 from the vertex', '1 : 2 from the vertex', '3 : 1'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'A median of length 15 cm is divided by the centroid into',
                        o: ['5 cm and 10 cm', '7.5 cm and 7.5 cm', '3 cm and 12 cm', '10 cm and 5 cm from the side'],
                        a: 0,
                        e: '10 cm from the vertex and 5 cm from the midpoint of the side.',
                    },
                    {
                        k: 'tf',
                        q: 'Every median is also an altitude.',
                        a: false,
                    },
                    {
                        k: 'tf',
                        q: 'The centroid lies inside the triangle.',
                        a: true,
                    },
                    {
                        k: 'fill',
                        q: 'The point where the three medians meet is called the ________.',
                        a: 'centroid',
                    },
                    {
                        k: 'fill',
                        q: 'If the centroid is 6 cm from a vertex on a median, the whole median is ________ cm.',
                        a: '9',
                    },
                    {
                        k: 'why',
                        q: 'Explain why the centroid is closer to the side than to the vertex.',
                        a: 'Because it divides the median in the ratio 2 : 1 from the vertex, so the part from the vertex to the centroid is twice the part from the centroid to the midpoint of the side.',
                    },
                    {
                        k: 'calc',
                        q: 'In △ABC, AD is a median of length 18 cm and G is the centroid. Find AG and GD.',
                        a: 'AG = ⅔ × 18 = 12 cm, and GD = ⅓ × 18 = 6 cm.',
                    },
                ],
            },
            {
                id: 'u3l5',
                n: 'Lesson 5',
                title: 'The Isosceles Triangle',
                terms: [
                    { t: 'Isosceles triangle', d: 'A triangle with two equal sides' },
                    { t: 'Base', d: 'The third side, opposite the vertex where the equal sides meet' },
                    { t: 'Base angles', d: 'The two angles at the ends of the base; they are equal' },
                    { t: 'Vertex angle', d: 'The angle between the two equal sides' },
                    { t: 'Axis of symmetry', d: 'The line through the vertex that bisects the base at right angles' },
                ],
                secs: [
                    {
                        h: 'The base angles are equal',
                        p: [
                            'In an isosceles triangle the two angles opposite the equal sides are equal: if AB = AC then ∠B = ∠C.',
                            'The converse also holds: if two angles of a triangle are equal, the sides opposite them are equal, so the triangle is isosceles.',
                        ],
                    },
                    {
                        h: 'The line of symmetry',
                        p: [
                            'The bisector of the vertex angle of an isosceles triangle bisects the base and is perpendicular to it. It is also the median from the vertex and the altitude from the vertex.',
                            'So in an isosceles triangle one line plays four roles at once: angle bisector, median, altitude, and axis of symmetry.',
                        ],
                    },
                    {
                        h: 'Working with the angles',
                        p: [
                            'If the vertex angle is 40°, the two base angles are (180 − 40) ÷ 2 = 70° each.',
                            'If a base angle is 65°, the vertex angle is 180 − 2 × 65 = 50°.',
                            'An equilateral triangle is a special isosceles triangle with all three angles 60°.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'In an isosceles triangle, the angles opposite the equal sides are',
                        o: ['equal', 'supplementary', 'complementary', 'always 60°'],
                        a: 0,
                    },
                    {
                        k: 'mcq',
                        q: 'The vertex angle of an isosceles triangle is 40°. Each base angle is',
                        o: ['70°', '140°', '40°', '50°'],
                        a: 0,
                    },
                    {
                        k: 'mcq',
                        q: 'Each base angle of an isosceles triangle is 65°. The vertex angle is',
                        o: ['50°', '65°', '115°', '130°'],
                        a: 0,
                    },
                    {
                        k: 'mcq',
                        q: 'The bisector of the vertex angle of an isosceles triangle',
                        o: ['is perpendicular to the base and bisects it', 'is parallel to the base', 'bisects a base angle', 'has no special property'],
                        a: 0,
                    },
                    {
                        k: 'tf',
                        q: 'A triangle with two equal angles has two equal sides.',
                        a: true,
                    },
                    {
                        k: 'tf',
                        q: 'An equilateral triangle is also isosceles.',
                        a: true,
                    },
                    {
                        k: 'fill',
                        q: 'In an isosceles triangle the two equal angles are called the ________ angles.',
                        a: 'base',
                    },
                    {
                        k: 'fill',
                        q: 'If AB = AC in △ABC, then ∠B = ________.',
                        a: '∠C',
                    },
                    {
                        k: 'why',
                        q: 'Explain why the median from the vertex of an isosceles triangle is perpendicular to the base.',
                        a: 'Because in an isosceles triangle the line from the vertex to the midpoint of the base is the bisector of the vertex angle and the altitude at the same time; the two triangles it forms are congruent, so the angles it makes with the base are equal and therefore each is 90°.',
                    },
                    {
                        k: 'calc',
                        q: 'In △ABC, AB = AC and ∠A = 3x, ∠B = x + 20. Find x and the three angles.',
                        a: 'The base angles are equal, so ∠B = ∠C = x + 20. The sum is 180: 3x + 2(x + 20) = 180, so 5x + 40 = 180, x = 28. Then ∠A = 84°, ∠B = ∠C = 48°.',
                    },
                ],
            },
            {
                id: 'u3l6',
                n: 'Lesson 6',
                title: 'Interior and Exterior Angles of Polygons',
                terms: [
                    { t: 'Polygon', d: 'A closed plane figure made of straight sides' },
                    { t: 'Regular polygon', d: 'A polygon with all sides and all angles equal' },
                    { t: 'Interior angle', d: 'The angle inside the polygon at a vertex' },
                    { t: 'Exterior angle', d: 'The angle between one side and the extension of the next side' },
                    { t: 'Sum of interior angles', d: '(n − 2) × 180° for a polygon with n sides' },
                    { t: 'Sum of exterior angles', d: '360° for every convex polygon' },
                ],
                secs: [
                    {
                        h: 'The interior angles',
                        p: [
                            'The interior angles of a polygon with n sides add up to (n − 2) × 180°. A triangle gives 180°, a quadrilateral 360°, a pentagon 540°, a hexagon 720°.',
                            'The rule comes from cutting the polygon into triangles drawn from one vertex: there are n − 2 of them.',
                            'In a regular polygon every interior angle equals (n − 2) × 180° ÷ n.',
                        ],
                    },
                    {
                        h: 'The exterior angles',
                        p: [
                            'The exterior angles of any convex polygon add up to 360°, however many sides it has, because going round the polygon is one full turn.',
                            'In a regular polygon each exterior angle is 360° ÷ n, and each interior angle is 180° minus that value.',
                        ],
                    },
                    {
                        h: 'Working both ways',
                        p: [
                            'A regular polygon with an exterior angle of 40° has 360 ÷ 40 = 9 sides. With an interior angle of 150°, the exterior angle is 30°, so it has 360 ÷ 30 = 12 sides.',
                            'The two angles at a vertex are supplementary: interior + exterior = 180°.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'The sum of the interior angles of a pentagon is',
                        o: ['360°', '540°', '720°', '900°'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'The sum of the exterior angles of any convex polygon is',
                        o: ['180°', '360°', '(n − 2) × 180°', 'n × 180°'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'Each interior angle of a regular hexagon is',
                        o: ['120°', '108°', '135°', '60°'],
                        a: 0,
                    },
                    {
                        k: 'mcq',
                        q: 'A regular polygon has an exterior angle of 45°. It has',
                        o: ['6 sides', '8 sides', '10 sides', '12 sides'],
                        a: 1,
                    },
                    {
                        k: 'tf',
                        q: 'Interior and exterior angles at the same vertex add up to 180°.',
                        a: true,
                    },
                    {
                        k: 'tf',
                        q: 'The sum of the interior angles grows with the number of sides.',
                        a: true,
                    },
                    {
                        k: 'fill',
                        q: 'The sum of the interior angles of an octagon is ________ degrees.',
                        a: '1080',
                    },
                    {
                        k: 'fill',
                        q: 'Each exterior angle of a regular decagon is ________ degrees.',
                        a: '36',
                    },
                    {
                        k: 'why',
                        q: 'Explain why the exterior angles of any polygon add up to 360°.',
                        a: 'Because each exterior angle measures the turn you make at a vertex as you walk around the polygon. Walking all the way round brings you back facing the same direction, which is exactly one full turn, and a full turn is 360°.',
                    },
                    {
                        k: 'calc',
                        q: 'A regular polygon has an interior angle of 144°. Find its number of sides and the sum of its interior angles.',
                        a: 'The exterior angle is 180 − 144 = 36°, so n = 360 ÷ 36 = 10 sides. The interior angles sum to (10 − 2) × 180 = 1440°.',
                    },
                ],
            },
        ],
    },
    {
        n: 4,
        title: 'Statistics',
        blurb: 'Cumulative frequency and measures of central tendency',
        lessons: [
            {
                id: 'u4l1',
                n: 'Lesson 1',
                title: 'Ascending Cumulative Frequency Table and Its Graphical Representation',
                terms: [
                    { t: 'Frequency', d: 'The number of times a value or a class appears' },
                    { t: 'Cumulative frequency', d: 'The running total of the frequencies up to and including a class' },
                    { t: 'Class', d: 'One interval of values in a grouped frequency table' },
                    { t: 'Ogive', d: 'The graph of the cumulative frequency against the upper class boundaries' },
                    { t: 'Upper boundary', d: 'The top end of a class, used on the horizontal axis of the ogive' },
                ],
                secs: [
                    {
                        h: 'Building the table',
                        p: [
                            'A cumulative frequency adds each frequency to the total of the classes before it. If the frequencies are 4, 7, 9, 5, the cumulative frequencies are 4, 11, 20, 25.',
                            'The last cumulative frequency must equal the total number of observations; if it does not, an addition is wrong.',
                        ],
                    },
                    {
                        h: 'Drawing the ogive',
                        p: [
                            'Plot the cumulative frequency on the vertical axis against the upper boundary of each class on the horizontal axis, and join the points with a smooth curve.',
                            'The curve always rises, and it never comes down, because a cumulative frequency can only grow. It starts near zero at the lower end and reaches the total at the top.',
                        ],
                    },
                    {
                        h: 'Reading the graph',
                        p: [
                            'The ogive answers questions such as how many students scored less than 70, or what value half the students fall below: go up from the value on the horizontal axis, or across from a cumulative frequency.',
                            'The value at half the total number of observations is the median, which the next lesson uses.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'If the frequencies are 3, 5, 8, the cumulative frequencies are',
                        o: ['3, 5, 8', '3, 8, 16', '3, 8, 11', '8, 13, 16'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'The last cumulative frequency equals',
                        o: ['the largest frequency', 'the number of classes', 'the total number of observations', 'the mean'],
                        a: 2,
                    },
                    {
                        k: 'mcq',
                        q: 'On the horizontal axis of an ogive we plot',
                        o: ['the frequencies', 'the upper class boundaries', 'the midpoints only', 'the cumulative frequencies'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'An ogive is always',
                        o: ['falling', 'rising', 'a straight line', 'a circle'],
                        a: 1,
                    },
                    {
                        k: 'tf',
                        q: 'Cumulative frequency can decrease from one class to the next.',
                        a: false,
                    },
                    {
                        k: 'tf',
                        q: 'The ogive can be used to estimate how many values fall below a given number.',
                        a: true,
                    },
                    {
                        k: 'fill',
                        q: 'For frequencies 6, 4, 10, the cumulative frequencies are 6, 10 and ________.',
                        a: '20',
                    },
                    {
                        k: 'fill',
                        q: 'The graph of the cumulative frequency is called an ________.',
                        a: 'ogive',
                    },
                    {
                        k: 'why',
                        q: 'Explain why the last point of an ogive must equal the total number of observations.',
                        a: 'Because the cumulative frequency of the last class includes every observation in the table. Adding all the frequencies gives the total, so the final cumulative frequency is that total.',
                    },
                    {
                        k: 'calc',
                        q: 'A table has classes with frequencies 5, 12, 18, 10 and 5. Build the cumulative frequency column and say how many observations are below the end of the third class.',
                        a: 'Cumulative frequencies: 5, 17, 35, 45, 50. Below the end of the third class there are 35 observations, out of a total of 50.',
                    },
                ],
            },
            {
                id: 'u4l2',
                n: 'Lesson 2',
                title: 'Measures of Central Tendency of a Frequency Table with Intervals',
                terms: [
                    { t: 'Midpoint of a class', d: 'The average of the two class boundaries, taken as the value of the class' },
                    { t: 'Mean of a grouped table', d: 'Σ(f × x) ÷ Σf, where x is the midpoint of each class' },
                    { t: 'Median', d: 'The middle value of the ordered data; for a grouped table, the value at half the total frequency' },
                    { t: 'Modal class', d: 'The class with the highest frequency' },
                    { t: 'Central tendency', d: 'A single value that describes the middle of a data set' },
                ],
                secs: [
                    {
                        h: 'The midpoint stands for the class',
                        p: [
                            'A grouped table does not keep the individual values, so each class is represented by its midpoint: the average of its two ends. The class 10–20 has midpoint 15, and 20–30 has 25.',
                        ],
                    },
                    {
                        h: 'The mean',
                        p: [
                            'Multiply each midpoint by its frequency, add those products, and divide by the total frequency: mean = Σ(f × x) ÷ Σf.',
                            'Example: classes with midpoints 15, 25, 35 and frequencies 4, 6, 10. Σ(f × x) = 60 + 150 + 350 = 560, Σf = 20, so the mean is 28.',
                        ],
                    },
                    {
                        h: 'The median and the mode',
                        p: [
                            'The median is the value in the middle of the ordered data. In a grouped table it is found from the cumulative frequency: locate the class where the cumulative frequency reaches half the total.',
                            'The modal class is simply the class with the highest frequency. For the table above it is the class with midpoint 35.',
                        ],
                    },
                    {
                        h: 'Choosing the right measure',
                        p: [
                            'The mean uses every value but is pulled by extremes. The median resists extremes. The mode describes the most common case, which is useful for sizes, colours or shoes.',
                        ],
                    },
                ],
                qs: [
                    {
                        k: 'mcq',
                        q: 'The midpoint of the class 20–30 is',
                        o: ['20', '25', '30', '10'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'For a grouped table, the mean equals',
                        o: ['Σf ÷ Σx', 'Σ(f × x) ÷ Σf', 'Σx ÷ n', 'the modal class'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'The modal class of a frequency table is',
                        o: ['the first class', 'the class with the highest frequency', 'the class with the largest midpoint', 'the middle class'],
                        a: 1,
                    },
                    {
                        k: 'mcq',
                        q: 'Midpoints 10, 20, 30 with frequencies 2, 3, 5. The mean is',
                        o: ['20', '23', '25', '30'],
                        a: 1,
                        e: '(20 + 60 + 150) ÷ 10 = 230 ÷ 10 = 23.',
                    },
                    {
                        k: 'tf',
                        q: 'The median is the value in the middle of the ordered data.',
                        a: true,
                    },
                    {
                        k: 'tf',
                        q: 'The mean of a grouped table uses the individual values, not the midpoints.',
                        a: false,
                    },
                    {
                        k: 'fill',
                        q: 'The midpoint of the class 40–50 is ________.',
                        a: '45',
                    },
                    {
                        k: 'fill',
                        q: 'The class with the highest frequency is called the ________ class.',
                        a: 'modal',
                    },
                    {
                        k: 'why',
                        q: 'Explain why the midpoint is used instead of the original values in a grouped table.',
                        a: 'Because the table keeps only the class each value falls into, not the values themselves. The midpoint is the best single representative of the class, so it stands in for every value in that interval.',
                    },
                    {
                        k: 'calc',
                        q: 'Classes 0–10, 10–20, 20–30 with frequencies 5, 8, 7. Find the mean.',
                        a: 'Midpoints are 5, 15, 25. Σ(f × x) = 25 + 120 + 175 = 320, Σf = 20, so the mean is 16.',
                    },
                ],
            },
        ],
    },
];
