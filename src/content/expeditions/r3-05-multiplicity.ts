import type { Level, TableData } from '../../expedition/types'

const OVERSEES: TableData = {
  caption: 'PropertyForRent and the staff member who oversees it (staffNo)',
  head: ['propertyNo', 'staffNo'],
  rows: [
    ['PG21', 'SG37'],
    ['PG36', 'SG37'],
    ['PA14', 'SA9'],
    ['PG4', null],
  ],
}

const level: Level = {
  id: 'x-r3-multiplicity', realm: 'r3', order: 5, lesson: 'r3-multiplicity', topic: 'multiplicity',
  title: 'Multiplicity',
  summary: 'Structural constraints: multiplicity, the three binary relationship types, cardinality versus participation (minimum on the opposite side), and writing business-rule sentences.',
  sublevels: [
    {
      id: 'r3-5-1', title: 'The Painted Walls', goal: 'Read multiplicity and classify 1:1, 1:* and *:* relationships', scene: 'caves',
      beats: [
        { t: 'scene', scene: 'caves', caption: 'THE CARTOGRAPHERS’ CAVES, ATLAS MOUNTAINS, MOROCCO' },
        { t: 'narrate', text: 'Keys settled, the trail climbs into the High Atlas. Beyond a Berber village at the snow line, a cave mouth opens onto walls covered in painted maps, every line stamped with tiny numbers.' },
        { t: 'say', who: 'grant', text: 'Fez has had a university since 859, founded by Fatima al-Fihri. These cartographers were just as careful. Their lines carry numbers, and the numbers are rules.' },
        { t: 'journal', title: 'Structural constraints', md: `
Constraints on relationships should reflect **real-world restrictions**:

- *A property for rent must have an owner.*
- *Each branch must have staff.*

The main kind of structural constraint is **multiplicity**.

:::def Multiplicity
The number (or range) of possible occurrences of an entity type that may relate to a **single** occurrence of an associated entity type through a particular relationship.
:::

Multiplicity represents the enterprise’s **business rules**.

:::warn Read the number at the far end
The multiplicity written **beside an entity** states how many instances of **that** entity relate to **one** instance at the **other** end of the line.
:::
` },
        { t: 'choice', who: 'archivist', prompt: 'Seeker, a wall reads: Staff —Oversees— PropertyForRent, with **0..\*** painted beside PropertyForRent. What does it state?', options: [
          { text: 'One member of staff oversees zero or more properties', correct: true, reply: 'Correct. The number beside an entity counts that entity for ONE instance at the other end.' },
          { text: 'One property is overseen by zero or more staff', reply: 'You read the near end. The number beside PropertyForRent counts properties per single staff member.' },
          { text: 'There are exactly zero properties in the database', reply: 'Zero is only the minimum of a range. The star means there is no fixed upper limit.' },
          { text: 'PropertyForRent is a weak entity', reply: 'Multiplicity says nothing about weak entities. It states how many occurrences relate to one.' },
        ] },
        { t: 'say', who: 'vane', text: 'Simple. The 0..* by PropertyForRent means each property relates to zero or more staff. Everyone in my crew read it that way. We took the left tunnel.' },
        { t: 'say', who: 'juno', text: 'Silas, the left tunnel is a dead end full of bats. You read it from the near end. Classic.' },
        { t: 'journal', title: 'The three binary relationship types', md: `
| Type | DreamHome example | Multiplicities |
|---|---|---|
| **1:1** | Staff *Manages* Branch | **1..1** beside Staff (each branch is managed by one member of staff), **0..1** beside Branch (a member of staff manages zero or one branch) |
| **1:*** | Staff *Oversees* PropertyForRent | **0..1** beside Staff (each property is overseen by zero or one staff), **0..*** beside PropertyForRent (a member of staff oversees zero or more properties; 0..100 if the maximum is known) |
| ***:*** | Newspaper *Advertises* PropertyForRent | **0..*** beside Newspaper (a property is advertised in zero or more newspapers), **1..*** beside PropertyForRent (each newspaper advertises one or more properties) |

**Semantic-net evidence for Oversees:** SG37 oversees PG21 and PG36; SA9 oversees PA14; SG5 oversees none; PG4 is overseen by nobody.

:::tip Sample data must tell the truth
A sample only supports a conclusion if it is a **true representation** of all the data. A few lucky rows can mislead you.
:::
` },
        { t: 'show', who: 'grant', text: 'The Manages wall, as an ERD. Read each number at the far end.', visual: { kind: 'erd', a: 'Staff', b: 'Branch', name: 'Manages', ma: '1..1', mb: '0..1' } },
        { t: 'match', who: 'grant', prompt: 'Staff *Manages* Branch. Match each position on the line to its multiplicity.', pairs: [['Beside Staff (one branch has how many managers?)', '1..1'], ['Beside Branch (one staff member manages how many branches?)', '0..1']],
          explain: 'Each branch is managed by exactly one member of staff (1..1 beside Staff). A member of staff manages zero or one branch (0..1 beside Branch).' },
        { t: 'sort', who: 'juno', prompt: 'Sort each relationship by its type.', bins: ['1:1', '1:*', '*:*'], items: [
          { text: 'Staff Manages Branch', bin: 0 },
          { text: 'Staff Oversees PropertyForRent', bin: 1 },
          { text: 'Newspaper Advertises PropertyForRent', bin: 2 },
          { text: 'Each STUDENT may have one PARENT INFORMATION record, which is for one STUDENT', bin: 0 },
          { text: 'A DEPARTMENT offers many COURSES, each offered by one DEPARTMENT', bin: 1 },
        ], explain: 'Maximum one at both ends is 1:1, one at one end and many at the other is 1:*, and many at both ends is *:*.' },
        { t: 'say', who: 'juno', text: 'The Oversees wall has a semantic net: dots for staff, dots for properties, lines between them. Let us test it.' },
        { t: 'pick', who: 'grant', prompt: 'Here are the Oversees links. Click every property overseen by **SG37**.', table: OVERSEES, mode: 'rows', answer: [0, 1],
          explain: 'SG37 oversees PG21 and PG36, so one staff member can oversee several properties (the * end). Each property has at most one overseer (the 0..1 end), and PG4 has none.',
          after: { kind: 'erd', a: 'Staff', b: 'PropertyForRent', name: 'Oversees', ma: '0..1', mb: '0..*' } },
        { t: 'say', who: 'archivist', text: 'Well read, Seeker. The wall of cardinality and participation awaits beyond the chasm.' },
      ],
    },
    {
      id: 'r3-5-2', title: 'Maximum and Minimum', goal: 'Separate cardinality from participation and find participation on the opposite side', scene: 'caves',
      beats: [
        { t: 'scene', scene: 'caves', caption: 'THE GALLERY OF RANGES, DEEPER IN THE CAVES' },
        { t: 'narrate', text: 'Every range on the wall is split by two dots, like “0..1”. A stencil on the floor shows two paint pots, one marked MAX and one marked MIN.' },
        { t: 'say', who: 'grant', text: 'Each range is two constraints glued together. Learn to pull them apart and you will not lose marks in the exam.' },
        { t: 'journal', title: 'Cardinality versus participation', md: `
Multiplicity is made of two separate constraints:

| | Cardinality | Participation |
|---|---|---|
| Describes | The **maximum** number of possible relationship occurrences for an entity | Whether **all** (mandatory) or only **some** (optional) occurrences participate |
| Shown by | The **maximum** values of the multiplicity ranges (1:1, 1:*, *:*) | The **minimum** values: **0 = optional**, **1 = mandatory** |

**Manages:** cardinality is **1:1**. Branch participation is **mandatory** (all branches are managed), shown by the minimum 1 in **1..1 beside Staff**. Staff participation is **optional** (not all staff manage), shown by the minimum 0 in **0..1 beside Branch**.

:::exam
“The participation for a given entity in a relationship is represented by the minimum value on the **opposite** side of the relationship.” This is the most common source of lost marks.
:::
` },
        { t: 'say', who: 'vane', text: 'Branch participation is optional, because the 0..1 is written right next to Branch. Obviously.' },
        { t: 'choice', who: 'grant', prompt: 'Staff (1..1) —Manages— (0..1) Branch. Silas says Branch participation is optional because of the 0..1 beside Branch. Where is Branch’s **mandatory participation** really shown?', options: [
          { text: 'The minimum 1 in the 1..1 beside Staff', correct: true, reply: 'Exactly. Participation is the minimum on the opposite side: every branch is managed by exactly one member of staff.' },
          { text: 'The 0..1 beside Branch', reply: 'That is Silas’s mistake. The 0..1 beside Branch describes Staff’s participation: some staff manage no branch.' },
          { text: 'The maximum 1 in the 0..1 beside Branch', reply: 'A maximum belongs to cardinality, not participation. Participation is always read from a minimum.' },
          { text: 'It is not shown on the diagram', reply: 'It is shown: the minimum on the opposite side carries it.' },
        ] },
        { t: 'sort', who: 'juno', prompt: 'Sort each statement under the constraint it belongs to.', bins: ['Cardinality (maximum)', 'Participation (minimum)'], items: [
          { text: 'The * in 0..*', bin: 0 },
          { text: 'The 1 in 0..1 (the upper limit)', bin: 0 },
          { text: 'Gives the type: 1:1, 1:* or *:*', bin: 0 },
          { text: 'A minimum of 0 means optional', bin: 1 },
          { text: 'A minimum of 1 means mandatory', bin: 1 },
          { text: 'Whether all or only some occurrences take part', bin: 1 },
        ], explain: 'Maximum values give cardinality. Minimum values give participation: 0 is optional, 1 is mandatory.' },
        { t: 'fill', who: 'archivist', prompt: 'Complete the inscription, Seeker: participation is shown by the ______ value on the **opposite** side of the relationship. (one word)', accept: ['minimum', 'min', 'the minimum'], placeholder: 'minimum or maximum?',
          explain: 'Participation is the minimum value on the opposite side. Cardinality is the maximum.' },
        { t: 'show', who: 'juno', text: 'Newspaper Advertises PropertyForRent: 0..* beside Newspaper, 1..* beside PropertyForRent.', visual: { kind: 'erd', a: 'Newspaper', b: 'PropertyForRent', name: 'Advertises', ma: '0..*', mb: '1..*' } },
        { t: 'multi', who: 'grant', prompt: 'Using the minimum on the **opposite** side, select every participation that is **mandatory**.', options: ['Branch in Manages (1..1 beside Staff)', 'Staff in Manages (0..1 beside Branch)', 'Newspaper in Advertises (1..* beside PropertyForRent)', 'PropertyForRent in Advertises (0..* beside Newspaper)', 'PropertyForRent in Oversees (0..1 beside Staff)'], answer: [0, 2],
          explain: 'Branch: opposite minimum is 1. Newspaper: the opposite side is PropertyForRent with minimum 1, so each newspaper advertises at least one property. Staff, PropertyForRent in Advertises and PropertyForRent in Oversees all have an opposite minimum of 0, so they are optional.' },
        { t: 'say', who: 'juno', text: 'So a property may be advertised nowhere, but a newspaper with no adverts would not exist in our rules. Business rules, all the way down.' },
        { t: 'say', who: 'archivist', text: 'The bridge ahead is woven from the rules you now hold. Cross, Seeker, and read the final wall.' },
      ],
    },
    {
      id: 'r3-5-3', title: 'Rules in Words', goal: 'Turn paired business-rule sentences into multiplicities and spot rules a diagram cannot show', scene: 'caves',
      beats: [
        { t: 'scene', scene: 'caves', caption: 'THE ROPE BRIDGE OVER THE CHASM' },
        { t: 'narrate', text: 'Rope bridges span a chasm, each plank stamped with a sentence. Cross using the right ones. Far below, Vane’s crew shouts that their bridge has a plank missing.' },
        { t: 'journal', title: 'Writing the sentences', md: `
The Academic Database task gives cardinalities as paired sentences, which is exactly the business-rule pattern from Realm 2:

- Each ACADEMIC SESSION **must** schedule **one or more** COURSE / Each COURSE **must** be scheduled in **one and only one** ACADEMIC SESSION.
- Each STUDENT **may** enroll in **one or more** COURSE / Each COURSE **must** have enrolled **one or more** STUDENT.
- Each COURSE must be offered by one and only one DEPARTMENT / Each DEPARTMENT may offer one or more COURSES.
- Each STUDENT may have one and only one PARENT INFORMATION / Each PARENT INFORMATION must be for one and only one STUDENT.

:::key Decoding words
- “**must**” gives minimum **1**; “**may**” gives minimum **0**.
- “**one and only one**” gives maximum **1**; “**one or more**” gives maximum **\\***.
:::
` },
        { t: 'say', who: 'grant', text: 'Each sentence describes one end. “Each COURSE must be scheduled in one and only one SESSION” is the number written beside ACADEMIC SESSION.' },
        { t: 'match', who: 'grant', prompt: 'Match each sentence to the multiplicity it gives.', pairs: [
          ['Each ACADEMIC SESSION must schedule one or more COURSE (beside COURSE)', '1..*'],
          ['Each COURSE must be scheduled in one and only one ACADEMIC SESSION (beside ACADEMIC SESSION)', '1..1'],
          ['Each STUDENT may enroll in one or more COURSE (beside COURSE)', '0..*'],
          ['Each STUDENT may have one and only one PARENT INFORMATION (beside PARENT INFORMATION)', '0..1'],
        ], explain: 'Must and one or more give 1..*. Must and one and only one give 1..1. May and one or more give 0..*. May and one and only one give 0..1.' },
        { t: 'match', who: 'juno', prompt: 'Each COURSE must be offered by one and only one DEPARTMENT. Each DEPARTMENT may offer one or more COURSES. Give each multiplicity.', pairs: [['Beside DEPARTMENT', '1..1'], ['Beside COURSE', '0..*']],
          explain: '“Must … one and only one” gives 1..1 at DEPARTMENT. “May … one or more” gives optional many, 0..*, at COURSE.',
          after: { kind: 'erd', a: 'DEPARTMENT', b: 'COURSE', name: 'offers', ma: '1..1', mb: '0..*' } },
        { t: 'say', who: 'vane', text: 'My crew drew EMPLOYEE (1..*) assigned to / responsible for (1..1) DEPARTMENT and read it as “an employee may have many departments.” The plank held anyway.' },
        { t: 'choice', who: 'grant', prompt: 'EMPLOYEE (1..*) —assigned to / responsible for— (1..1) DEPARTMENT. Which reading is correct?', options: [
          { text: 'Each EMPLOYEE must be assigned to exactly one DEPARTMENT; each DEPARTMENT must be responsible for one or more EMPLOYEES', correct: true, reply: '1..1 beside DEPARTMENT: an employee has exactly one department. 1..* beside EMPLOYEE: a department has at least one employee.' },
          { text: 'Each EMPLOYEE may be assigned to one or more DEPARTMENTS', reply: 'That is Silas’s near-end reading. The 1..* sits beside EMPLOYEE, so it counts employees per department.' },
          { text: 'Each DEPARTMENT may be responsible for exactly one EMPLOYEE', reply: 'The 1..* beside EMPLOYEE means a department has one or more employees, and the minimum 1 is “must”, not “may”.' },
          { text: 'Each EMPLOYEE may be assigned to zero departments', reply: 'The minimum beside DEPARTMENT is 1, so assignment is mandatory.' },
        ] },
        { t: 'journal', title: 'Not every rule fits a line', md: `
:::tip Not every rule fits a line
“A member of staff receives an extra day’s holiday for every year of employment” is hard to show in an ER model. Occupancy limits (an aggregate rule) and date clashes (a cross-record rule) also need extra validation, such as a trigger or an application check. An ordinary row-level CHECK constraint cannot count or compare other rows.
:::
` },
        { t: 'multi', who: 'juno', prompt: 'Select every rule that multiplicity alone **cannot** enforce and that needs extra validation.', options: ['A staff member gets an extra day’s holiday for every year of employment', 'A flat may hold at most 4 tenants (occupancy limit)', 'Two viewings of one property must not overlap in date (date clash)', 'Each branch must have staff', 'A property for rent must have an owner'], answer: [0, 1, 2],
          explain: 'Holiday-per-year, occupancy limits and date clashes are calculation, aggregate or cross-record rules. “Each branch must have staff” and “a property must have an owner” are minimum 1 participation, which the model shows directly.' },
        { t: 'choice', who: 'archivist', prompt: 'Why can an ordinary row-level CHECK constraint not enforce an occupancy limit?', options: [
          { text: 'It sees only one row, so it cannot count or compare other rows', correct: true, reply: 'Correct. Counting tenants needs several rows, so use a trigger or an application check.' },
          { text: 'CHECK only works on text columns', reply: 'CHECK works on many types. Its limit is scope: one row at a time.' },
          { text: 'Occupancy limits are already shown by minimum values', reply: 'Minimums show optional or mandatory participation, not an aggregate such as “no more than 4”.' },
        ] },
        { t: 'say', who: 'archivist', text: 'The final plank holds, Seeker. Yet across the chasm lies a fragment shaped like a bridge itself, tying two many-to-many walls together.' },
        { t: 'say', who: 'grant', text: 'Many-to-many cannot live in a table directly. Next we build the bridge entity that resolves it.' },
      ],
    },
  ],
}
export default level
