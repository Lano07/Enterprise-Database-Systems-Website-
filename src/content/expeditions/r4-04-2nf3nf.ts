import type { Level, TableData } from '../../expedition/types'

const VANE_TABLE: TableData = {
  caption: 'Vane’s giant Enrolment table, key (StudentId, CourseId)',
  head: ['StudentId', 'CourseId', 'StudentName', 'CourseTitle', 'Credits', 'Grade'],
  rows: [
    ['S1', 'C1', 'Ana', 'Databases', 3, 'A'],
    ['S1', 'C2', 'Ana', 'Networks', 3, 'B'],
    ['S2', 'C1', 'Ben', 'Databases', 3, 'B'],
    ['S2', 'C3', 'Ben', 'Calculus', 4, 'A'],
  ],
}

const ENROLLMENT: TableData = {
  caption: 'ENROLLMENT (key: studentNo, classId)',
  head: ['studentNo', 'classId', 'grade', 'room'],
  rows: [
    [1001, 'CS101', 'A', 'LT1'],
    [1002, 'CS101', 'B', 'LT1'],
    [1001, 'MA110', 'B', 'Rm4'],
  ],
}

const COURSE_BLOATED: TableData = {
  caption: 'Course (key: CourseId)',
  head: ['CourseId', 'CourseTitle', 'DeptId', 'DeptName'],
  rows: [
    ['C1', 'Databases', 'D1', 'Computing'],
    ['C2', 'Networks', 'D1', 'Computing'],
    ['C3', 'Calculus', 'D2', 'Mathematics'],
  ],
}

const CLIENT_RENTAL: TableData = {
  caption: 'ClientRental (1NF sample)',
  head: ['clientNo', 'propertyNo', 'cName', 'pAddress', 'rent', 'ownerNo', 'oName'],
  rows: [
    ['CR76', 'PG4', 'John Kay', '6 Lawrence St, Glasgow', 350, 'CO40', 'Tina Murphy'],
    ['CR76', 'PG16', 'John Kay', '5 Novar Dr, Glasgow', 450, 'CO93', 'Tony Shaw'],
    ['CR56', 'PG4', 'Aline Stewart', '6 Lawrence St, Glasgow', 350, 'CO40', 'Tina Murphy'],
    ['CR56', 'PG36', 'Aline Stewart', '2 Manor Rd, Glasgow', 375, 'CO93', 'Tony Shaw'],
    ['CR56', 'PG16', 'Aline Stewart', '5 Novar Dr, Glasgow', 450, 'CO93', 'Tony Shaw'],
  ],
}

const level: Level = {
  id: 'x-r4-2nf3nf', realm: 'r4', order: 4, lesson: 'r4-2nf3nf', topic: '3nf',
  title: '1NF → 2NF → 3NF',
  summary: 'Remove partial dependencies for 2NF and transitive dependencies for 3NF, then normalize DreamHome’s ClientRental step by step.',
  sublevels: [
    {
      id: 'r4-4-1', title: 'The Cracked Anvil', goal: 'Find partial dependencies and decompose to 2NF', scene: 'forge', topic: '2nf',
      beats: [
        { t: 'scene', scene: 'forge', caption: 'THE SUNKEN FORGE OF NORMALIA, ICELAND · LAVA-LIT HALLS BENEATH A SLEEPING VOLCANO' },
        { t: 'narrate', text: 'Basalt walls glow orange. Icelanders have heated homes with volcanic steam for generations, and the Order borrowed that fire to hammer messy tables into clean ones.' },
        { t: 'say', who: 'grant', text: 'You can already spot dependencies and put a table into 1NF. Today we finish the job: 2NF, then 3NF. The forge cracks whenever a table is redundant.' },
        { t: 'say', who: 'vane', text: 'Behold my masterwork: one enormous table with everything in it. No joins, no fuss. Redundancy is just *generosity*, Doctor.' },
        { t: 'show', who: 'vane', text: 'Vane’s “masterwork”. Count how many times Databases and Ana are written.', visual: { kind: 'table', table: VANE_TABLE } },
        { t: 'journal', title: 'Second normal form', md: `
:::def 2NF
A relation is in 2NF if it is in 1NF and **every non-primary-key attribute is fully functionally dependent on the (whole) primary key**, i.e. there are **no partial dependencies**.
:::
- A **partial dependency** is a non-key attribute that depends on only *part* of a composite key.
- 2NF can only be violated when the key is **composite**. A relation with a single-attribute key is automatically in at least 2NF.
- **Procedure:** for R(A, B, C, D) with key (A, B) and partial dependency A → D, replace R with **R1(A, D)** (key A) and **R2(A, B, C)** (key (A, B)), where A in R2 is a **foreign key** to R1.
- In words: *place the partially dependent attribute(s) in a new relation together with a copy of their determinant.*
` },
        { t: 'pick', who: 'grant', prompt: 'The key is (StudentId, CourseId). Click every attribute that depends on **only part** of that key.', table: VANE_TABLE, mode: 'cols', answer: [2, 3, 4],
          explain: 'StudentName depends on StudentId alone; CourseTitle and Credits depend on CourseId alone. Only Grade needs the whole key.' },
        { t: 'say', who: 'juno', text: 'Rename Databases and Vane’s table needs two row edits. Miss one and the table disagrees with itself. That is the update anomaly.' },
        { t: 'sort', who: 'grant', prompt: 'For Enrolment(StudentId, CourseId, StudentName, CourseTitle, Credits, Grade) with key (StudentId, CourseId), classify each dependency.', bins: ['Partial dependency (breaks 2NF)', 'Full dependency'],
          items: [
            { text: 'StudentId → StudentName', bin: 0 },
            { text: 'CourseId → CourseTitle', bin: 0 },
            { text: 'CourseId → Credits', bin: 0 },
            { text: '(StudentId, CourseId) → Grade', bin: 1 },
          ],
          explain: 'A determinant that is a proper part of the key gives a partial dependency. Grade needs the student and the course together, so it stays.' },
        { t: 'say', who: 'vane', text: 'Fine, but suppose my table had a single-column key, say a ticket number. Surely *that* still needs fixing for 2NF?' },
        { t: 'choice', who: 'grant', prompt: 'A 1NF relation has a single-attribute primary key. Is it in 2NF?', options: [
          { text: 'Yes, automatically: a partial dependency needs a proper part of a composite key, and one attribute has none', correct: true, reply: 'Precisely. Silas is wrong again. (Exam footnote: if a composite alternate key exists, check it too.)' },
          { text: 'No, every table needs a decomposition step to reach 2NF', reply: 'Not so. If nothing can depend on part of the key, there is nothing to remove.' },
          { text: 'Only if it contains no NULLs', reply: 'Nulls are a different concern. 2NF is about dependency on part of a key.' },
          { text: 'Only if it has at most three attributes', reply: 'Width is irrelevant. The shape of the key decides.' },
        ] },
        { t: 'journal', title: 'Figure 1 → 2NF', md: `
Applying the procedure to Enrolment moves each partially dependent attribute next to a copy of its determinant:

\`\`\`text
Student   (StudentId, StudentName)
Course    (CourseId, CourseTitle, Credits)
Enrolment (StudentId*, CourseId*, Grade)
\`\`\`

\`*\` marks a **foreign key**. Enrolment keeps the composite key (StudentId, CourseId); its two parts are also foreign keys to Student and Course.
` , },
        { t: 'say', who: 'archivist', text: 'The anvil rings true, Seeker. Each fact now lives in one place only. Vane’s giant table shudders, then splits along its flaws.' },
        { t: 'choice', who: 'grant', prompt: 'Lecture Task 5: ENROLLMENT resolves STUDENT–CLASS, so its key is (studentNo, classId). Which attribute breaks 2NF, and why?', visual: { kind: 'table', table: ENROLLMENT }, options: [
          { text: 'room: it describes the class alone, so it depends on only part of the key', correct: true, reply: 'Right. Room says where the class meets. Move it to CLASS. In the exam, also say “move any other attribute that describes only the class”.' },
          { text: 'grade: it depends on only part of the key', reply: 'Grade is *this student’s* result in *this class*, so it needs both parts: a full dependency.' },
          { text: 'classId: it should not be in the key', reply: 'An associative entity is identified by both parent keys, so (studentNo, classId) is the right key.' },
          { text: 'Nothing, the ERD is in 2NF', reply: 'Room depends on classId alone: a partial dependency, so the ERD violates 2NF.' },
        ] },
      ],
    },
    {
      id: 'r4-4-2', title: 'Transitive Cracks', goal: 'Find transitive dependencies and decompose to 3NF', scene: 'forge', topic: '3nf',
      beats: [
        { t: 'scene', scene: 'forge', caption: 'THE LOWER CRUCIBLE · NEAR THE FISSURE WHERE LAKI OPENED IN 1783' },
        { t: 'narrate', text: 'In 1783 the Laki fissure poured lava for eight months, one of the worst disasters in Icelandic history. Here a thinner crack runs through the second anvil.' },
        { t: 'say', who: 'grant', text: 'A table can be in 2NF and still crack. The remaining flaw hides inside the non-key attributes themselves.' },
        { t: 'journal', title: 'Third normal form', md: `
:::def 3NF
A relation is in 3NF if it is in 1NF and 2NF and **no non-primary-key attribute is transitively dependent** on the primary key.
:::
- **Transitive dependency:** A → B and B → C, where B is *not* a key, so C depends on A only *through* B.
- **Procedure:** for R(A, B, C) with key A and transitive dependency B → C, replace R with **R1(B, C)** (key B) and **R2(A, B)** (key A), where B is a foreign key to R1.
- **Example:** Course(CourseId, CourseTitle, DeptId, DeptName) with DeptId → DeptName gives **Course(CourseId, CourseTitle, DeptId)** and **Department(DeptId, DeptName)**.
` },
        { t: 'show', who: 'juno', text: 'Vane patched his table into this Course relation. Key is CourseId. Spot the repetition.', visual: { kind: 'table', table: COURSE_BLOATED } },
        { t: 'say', who: 'vane', text: 'One-column key! You just told me that means it is fine. Hah!' },
        { t: 'choice', who: 'grant', prompt: 'Course(CourseId, CourseTitle, DeptId, DeptName) has the single-attribute key CourseId and DeptId → DeptName. Why is it **not** in 3NF?', options: [
          { text: 'DeptName depends on CourseId only through the non-key DeptId: a transitive dependency', correct: true, reply: 'Yes. Single-attribute keys dodge 2NF, not 3NF. You warm the forge, Seeker.' },
          { text: 'DeptName is partially dependent on the key', reply: 'The key has one attribute, so no partial dependency is possible. The problem is the chain CourseId → DeptId → DeptName.' },
          { text: 'The table is not in 1NF', reply: 'Every cell holds one value and there are no repeating groups, so it is in 1NF.' },
          { text: 'DeptName does not depend on anything', reply: 'It does depend on DeptId. That dependency is exactly the crack.' },
        ] },
        { t: 'say', who: 'vane', text: 'Rename “Computing” to “Computer Science” and I will only edit the department I care about. I choose D1, row one, done.' },
        { t: 'pick', who: 'juno', prompt: 'Department D1 is renamed. Click **every tuple** that must change.', table: COURSE_BLOATED, mode: 'rows', answer: [0, 1],
          explain: 'C1 and C2 both store D1’s name. Miss one and the table claims D1 has two names: the anomaly caused by the transitive dependency.' },
        { t: 'order', who: 'grant', prompt: 'Put the 3NF procedure for R(A, B, C), key A, with B → C, in order.', items: [
          'Find the transitive dependency B → C (C depends on the key A only through B)',
          'Create R1(B, C) with B as its key',
          'Remove C from R, leaving R2(A, B) with key A',
          'Make B in R2 a foreign key to R1',
        ], explain: 'Isolate the chain, move the dependent attribute beside a copy of its determinant, then link the two relations with the foreign key.' },
        { t: 'fill', who: 'archivist', prompt: 'Complete the second relation produced from Course: Department(DeptId, ____). Type the attribute name.', accept: ['DeptName', 'deptname'], placeholder: 'attribute',
          explain: 'Course(CourseId, CourseTitle, DeptId) keeps the foreign key DeptId; Department(DeptId, DeptName) now stores each department name once.' },
        { t: 'say', who: 'grant', text: 'Exam tip: Say *which* dependency you are removing, name the new relation’s key, and mark the foreign key. Marks hide in those three details.' },
      ],
    },
    {
      id: 'r4-4-3', title: 'The Great Furnace', goal: 'Normalize ClientRental to 3NF and recover the fragment', scene: 'forge', topic: 'process',
      beats: [
        { t: 'scene', scene: 'forge', caption: 'THE GREAT FURNACE · THE FRAGMENT GLOWS BEHIND A WALL OF STEAM' },
        { t: 'narrate', text: 'Far above, the old Althing met at Thingvellir from 930, under open sky, to settle disputes with law instead of force. The furnace demands the same order from tables.' },
        { t: 'say', who: 'vane', text: 'The final trial, Doctor: DreamHome’s ClientRental. If it collapses, the Codex fragment goes up in steam, and every value goes NULL.' },
        { t: 'journal', title: 'The DreamHome walk-through: dependencies', md: `
**1NF relation:** ClientRental(**clientNo, propertyNo**, cName, pAddress, rentStart, rentFinish, rent, ownerNo, oName), with composite key (clientNo, propertyNo).

**Dependencies:**
- clientNo → cName *(partial)*
- propertyNo → pAddress, rent, ownerNo, oName *(partial)*
- ownerNo → oName *(transitive, inside the property group)*
- (clientNo, propertyNo) → rentStart, rentFinish *(full)*

Changing PG4’s rent means updating **two tuples**: the update anomaly caused by the partial dependency.
` },
        { t: 'show', who: 'juno', text: 'A sample of ClientRental. PG4 and PG16 repeat, and so do Tina Murphy and Tony Shaw.', visual: { kind: 'table', table: CLIENT_RENTAL } },
        { t: 'key', who: 'archivist', prompt: 'Which attributes form the candidate key of ClientRental? Select them.', attrs: ['clientNo', 'propertyNo', 'cName', 'pAddress', 'rentStart', 'rentFinish', 'rent', 'ownerNo', 'oName'],
          fds: ['clientNo -> cName', 'propertyNo -> pAddress, rent, ownerNo, oName', 'ownerNo -> oName', 'clientNo, propertyNo -> rentStart, rentFinish'],
          explain: 'Only {clientNo, propertyNo} reaches every attribute: clientNo gives cName, propertyNo gives the property data, and together they give the rental dates.' },
        { t: 'sort', who: 'grant', prompt: 'Classify each dependency of ClientRental.', bins: ['Partial', 'Transitive', 'Full'],
          items: [
            { text: 'clientNo → cName', bin: 0 },
            { text: 'propertyNo → pAddress, rent, ownerNo, oName', bin: 0 },
            { text: 'ownerNo → oName', bin: 1 },
            { text: '(clientNo, propertyNo) → rentStart, rentFinish', bin: 2 },
          ],
          explain: 'Left sides that are part of the key are partial. ownerNo is a non-key attribute determining another non-key attribute: transitive. Only the dates need the whole key.' },
        { t: 'journal', title: 'From 1NF to 2NF to 3NF', md: `
**2NF** (partial dependencies removed):

\`\`\`text
Client        (clientNo, cName)
Rental        (clientNo, propertyNo, rentStart, rentFinish)
PropertyOwner (propertyNo, pAddress, rent, ownerNo, oName)
\`\`\`

Updating Tony Shaw’s name (CO93) still means changing **two** PropertyOwner tuples: the transitive dependency propertyNo → ownerNo → oName.

**3NF** (transitive dependency removed):

\`\`\`text
Client          (clientNo, cName)
Rental          (clientNo*, propertyNo*, rentStart, rentFinish)
PropertyForRent (propertyNo, pAddress, rent, ownerNo*)
Owner           (ownerNo, oName)
\`\`\`

The original relation can be **recreated by joining** the four through their PK/FK links. The decomposition is a series of relational algebra **projections** (π clientNo, cName → Client; …), and nothing is lost.

:::tip Practise
The [Normalization Forge](#/tools/forge) lets you split real tables from these lectures one dependency at a time, while the anomaly meter falls to zero.
:::
` },
        { t: 'match', who: 'juno', prompt: 'Each 3NF relation is a projection of ClientRental. Match the projection to its relation.', pairs: [
          ['π clientNo, cName', 'Client'],
          ['π clientNo, propertyNo, rentStart, rentFinish', 'Rental'],
          ['π propertyNo, pAddress, rent, ownerNo', 'PropertyForRent'],
          ['π ownerNo, oName', 'Owner'],
        ], explain: 'Each projection keeps one determinant with the attributes it determines. Joining them on clientNo, propertyNo and ownerNo rebuilds ClientRental.' },
        { t: 'say', who: 'vane', text: 'Four tables where I had one. How is that “minimal”?' },
        { t: 'journal', title: 'Purpose and benefits', md: `
A suitable set of relations has:
- the **minimal number of attributes** needed to support the data requirements;
- **closely related attributes** (functional dependencies) in the same relation;
- **minimal redundancy**, except the foreign keys needed to join relations.

**Benefits:** easier for users to access and maintain the data, and minimal storage.

:::exam Lecture Task 5
CLASS ENROLLMENT resolves STUDENT–CLASS, so it is identified by (student number, class id). **grade** depends on both parts, but **room** depends on the class id alone, so the ERD **violates 2NF**. Move room (and any other ENROLLMENT attribute that describes only the class) to CLASS.
:::

:::exam Written question
For ClientRental, state the primary key, every FD (partial, transitive, full), the relations at each stage with keys and foreign keys, and that the original is recreated by a join.
:::
` },
        { t: 'multi', who: 'grant', prompt: 'Which statements describe a suitable set of relations after normalization? Select all.', options: [
          'It uses the minimal number of attributes needed',
          'Closely related attributes (FDs) sit in the same relation',
          'Redundancy is minimal, apart from foreign keys needed for joins',
          'There are no foreign keys at all',
          'Every fact is copied into several tables for safety',
        ], answer: [0, 1, 2],
          explain: 'Foreign keys are the deliberate redundancy that lets us join relations. Copying facts into several tables is exactly what normalization removes.' },
        { t: 'relic', title: 'Boyce–Codd normal form', year: '1974', text: 'In 1974 **Raymond Boyce** and **E. F. Codd** defined **Boyce–Codd normal form (BCNF)**, a stricter cousin of 3NF in which every determinant must be a candidate key. Boyce also co-designed SQL’s ancestor, SEQUEL, at IBM.' },
        { t: 'narrate', text: 'Vane’s table shatters into four clean relations. The steam clears. On the anvil lies the fragment, warm as a hearth, engraved with the shapes of Client, Rental, PropertyForRent and Owner.' },
        { t: 'say', who: 'archivist', text: 'You have understood the forge, Seeker. Nothing repeated, nothing lost. Take the fragment of Normalia.' },
        { t: 'say', who: 'juno', text: 'Rook, new signal: a medieval clock in Prague, the Orloj, ticking since 1410. The Order hid the next fragment behind its hours. Time to move.' },
        { t: 'say', who: 'grant', text: 'Next stop, Prague: the Astronomical Clock, and a different problem. Pack well, Rook. Clocks care about order, and so will you.' },
      ],
    },
  ],
}
export default level
