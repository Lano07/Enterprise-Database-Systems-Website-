import type { Level, TableData } from '../../expedition/types'

const ENROL: TableData = {
  caption: 'Enrolment (Figure 1 sample)',
  head: ['StudentId', 'StudentName', 'CourseId', 'CourseTitle', 'Credits', 'Grade'],
  rows: [
    ['S1', 'Ann', 'C1', 'Databases', 4, 'A'],
    ['S1', 'Ann', 'C2', 'Networks', 3, 'B'],
    ['S2', 'Ben', 'C1', 'Databases', 4, 'B'],
    ['S3', 'Cara', 'C2', 'Networks', 3, 'A'],
  ],
}

const NAMES: TableData = {
  caption: 'Student (sample)',
  head: ['StudentId', 'StudentName'],
  rows: [
    ['S1', 'Ann'],
    ['S2', 'Ann'],
    ['S3', 'Cara'],
  ],
}

const COURSE: TableData = {
  caption: 'Course(CourseId, CourseTitle, DeptId, DeptName)',
  head: ['CourseId', 'CourseTitle', 'DeptId', 'DeptName'],
  rows: [
    ['C1', 'Databases', 'D1', 'Computing'],
    ['C2', 'Networks', 'D1', 'Computing'],
    ['C3', 'Calculus', 'D2', 'Mathematics'],
  ],
}

const level: Level = {
  id: 'x-r4-fd', realm: 'r4', order: 2, lesson: 'r4-fd', topic: 'fds',
  title: 'Functional dependencies',
  summary: 'What A → B means, how to find real-world FDs, and how to spot partial and transitive dependencies.',
  sublevels: [
    {
      id: 'r4-2-1', title: 'The Law of Determination', goal: 'Read, test and write functional dependencies', scene: 'forge',
      beats: [
        { t: 'scene', scene: 'forge', caption: 'THE SUNKEN FORGE OF NORMALIA · ICELAND' },
        { t: 'narrate', text: 'Steam hisses from vents in black basalt. In January 1973 the Eldfell volcano split open on Heimaey and the town was evacuated overnight by fishing boats. Here, fire is trusted only when it is shaped.' },
        { t: 'say', who: 'grant', text: 'Last time you met the **update anomalies**: edit one copy of a fact and the other copies lie. The cure is a forge. We hammer redundant tables into pure forms.' },
        { t: 'say', who: 'juno', text: 'The forge door cracks whenever a table is redundant. Fun fact: it is cracking right now. We need the *rule* that tells us where the redundancy hides.' },
        { t: 'journal', title: 'Functional dependency', md: `
:::def
For a table R with attributes A and B, **B is functionally dependent on A** (written **A → B**) if and only if, **for each value of A, no more than one value of B is associated**. A *determines* B. A and B can be sets of attributes.
:::

If several rows share the same A value, they **all have the same B value**.

- A is the **determinant** (the left side).
- Rows that agree on A must agree on B.
- Rows that differ on A are free to agree or differ on B.
` },
        { t: 'choice', who: 'archivist', prompt: 'Seeker, the first seal asks: **A → B** holds when…', options: [
          { text: 'Each value of A is associated with no more than one value of B', correct: true, reply: 'Correct. A determines B: rows that agree on A must agree on B.' },
          { text: 'Each value of B is associated with exactly one value of A', reply: 'That reads the arrow backwards. It would be B → A.' },
          { text: 'A and B are both keys', reply: 'A dependency says nothing about both being keys. Keys are a special case of determinants.' },
          { text: 'A appears before B in the table', reply: 'Column order is irrelevant to the relational model. The rule is about values.' },
        ] },
        { t: 'show', who: 'grant', text: 'Figure 1: the Enrolment table. It stores students, courses and grades all in one place, which is exactly what makes it fragile.', visual: { kind: 'table', table: ENROL } },
        { t: 'journal', title: 'FDs in Figure 1', md: `
From Figure 1 the following FDs hold:

- **StudentId → StudentName**
- **CourseId → CourseTitle, Credits** (shorthand for CourseId → CourseTitle **and** CourseId → Credits)
- **(StudentId, CourseId) → Grade**

\`\`\`text
StudentId            -> StudentName
CourseId             -> CourseTitle, Credits
StudentId, CourseId  -> Grade
\`\`\`

Notice Grade needs **both** attributes: a student has a different grade in each course.
` },
        { t: 'num', who: 'juno', prompt: '**CourseId → CourseTitle, Credits** is shorthand. How many separate single-attribute FDs does it stand for?', answer: 2, explain: 'CourseId → CourseTitle and CourseId → Credits: one FD per attribute on the right-hand side.' },
        { t: 'sort', who: 'grant', prompt: 'Judge each candidate FD for Enrolment **in the real world**, not only in the four sample rows.', bins: ['Holds', 'Does not hold'], items: [
          { text: 'StudentId → StudentName', bin: 0 },
          { text: 'CourseId → Credits', bin: 0 },
          { text: 'StudentId, CourseId → Grade', bin: 0 },
          { text: 'StudentName → StudentId', bin: 1 },
          { text: 'CourseId → StudentId', bin: 1 },
          { text: 'StudentId → Grade', bin: 1 },
        ], explain: 'One student id means one name, and one course id means one credit value. But names repeat across students, a course has many students, and one student has a grade per course.' },
        { t: 'say', who: 'vane', text: 'Ah, the famous Dr. Grant. I forged a table of my own: **StudentName → StudentId**. Look, no two names clash! I am never wrong about databases.' },
        { t: 'journal', title: 'FDs come from the real world', md: `
:::warn FDs come from the real world
How to find FDs is subjective, but they **must reflect the real-world situation**, not just today’s sample. Two students who happen to share a name don’t make StudentName a determinant of anything.
:::

A sample can only **disprove** an FD (by showing two rows that agree on A but differ on B). It can never prove one. Ask: *could the real world ever produce two rows that agree on A and differ on B?*

:::exam
Exam angle: A → B means each A value is tied to **no more than one** B value. When given a table, hunt for two rows with the same left side and different right sides: one pair kills the FD.
:::
` },
        { t: 'pick', who: 'grant', prompt: 'Vane claims **StudentName → StudentId**. Click the rows that **break** it.', table: NAMES, mode: 'rows', answer: [0, 1], explain: 'S1 and S2 are both named Ann, so one name maps to two ids. Even if no clash existed today, the real world allows one.' },
      ],
    },
    {
      id: 'r4-2-2', title: 'Half a Key', goal: 'Find candidate keys and spot partial dependencies', scene: 'forge', topic: 'partial-transitive',
      beats: [
        { t: 'scene', scene: 'forge', caption: 'THE TWO-KEY ANVIL · IN THE SHADOW OF HEKLA' },
        { t: 'narrate', text: 'The anvil needs two hammers struck together. Medieval Icelanders called nearby Hekla a gateway to hell; its ash has fallen on farms for centuries. Half a strike here shapes nothing.' },
        { t: 'say', who: 'grant', text: 'In Enrolment no single attribute identifies a row. Time to use the FDs to find the key.' },
        { t: 'key', who: 'archivist', prompt: 'Using the three FDs of Figure 1, select the attributes of the **candidate key** of Enrolment(StudentId, StudentName, CourseId, CourseTitle, Credits, Grade).', attrs: ['StudentId', 'StudentName', 'CourseId', 'CourseTitle', 'Credits', 'Grade'], fds: ['StudentId -> StudentName', 'CourseId -> CourseTitle, Credits', 'StudentId, CourseId -> Grade'],
          explain: '{StudentId, CourseId} determines everything: names via StudentId, title and credits via CourseId, grade via both. Neither attribute alone does that, so the key is composite.' },
        { t: 'journal', title: 'Partial dependency', md: `
A **partial dependency** is only possible with a **composite primary key**.

:::def
If the key is **(A, B) → C**, but one **part** of the key determines an attribute (**A → C**), then **A → C is a partial dependency**.
:::

Figure 1 has key (StudentId, CourseId). Both of these are partial:

- **StudentId → StudentName**
- **CourseId → CourseTitle, Credits**

Only **(StudentId, CourseId) → Grade** depends on the **whole** key (a *full* dependency).

Why it hurts: Ann’s name is repeated on every course she takes, and the title of Databases on every student enrolled. That is the redundancy that causes anomalies.
` },
        { t: 'say', who: 'vane', text: 'Simple. Every dependency on a key is partial, so just turn every value into NULL and nothing can depend on anything.' },
        { t: 'choice', who: 'grant', prompt: 'Vane’s forge uses Enrolment2(**StudentId**, StudentName, Grade) with a **single-attribute** primary key StudentId. Can it have a partial dependency?', options: [
          { text: 'No: a partial dependency needs a composite key, since there is no “part” of a one-attribute key', correct: true, reply: 'Exactly. With a single-attribute key every dependency on it is on the whole key.' },
          { text: 'Yes: every non-key attribute is partially dependent', reply: 'Partial means dependent on part of a composite key. A single attribute has no proper part.' },
          { text: 'Yes, StudentName → Grade would be partial', reply: 'StudentName is not part of the key at all. That would be a different problem, not a partial dependency.' },
        ] },
        { t: 'sort', who: 'grant', prompt: 'Enrolment has primary key **(StudentId, CourseId)**. Classify each dependency.', bins: ['Partial dependency', 'Full dependency'], items: [
          { text: 'StudentId → StudentName', bin: 0 },
          { text: 'CourseId → CourseTitle', bin: 0 },
          { text: 'CourseId → Credits', bin: 0 },
          { text: 'StudentId, CourseId → Grade', bin: 1 },
        ], explain: 'Each of the first three depends on only one half of the key. Grade needs both StudentId and CourseId.' },
        { t: 'show', who: 'juno', text: 'Highlighted: the columns that depend on only half the key. They get duplicated every time a student or course repeats.', visual: { kind: 'table', table: ENROL, hlCols: [1, 3, 4] } },
        { t: 'closure', who: 'juno', prompt: 'Compute the closure **{CourseId}+** under the three FDs: everything CourseId determines by itself. Select all of them.', attrs: ['StudentId', 'StudentName', 'CourseId', 'CourseTitle', 'Credits', 'Grade'], fds: ['StudentId -> StudentName', 'CourseId -> CourseTitle, Credits', 'StudentId, CourseId -> Grade'], start: ['CourseId'],
          explain: '{CourseId}+ = {CourseId, CourseTitle, Credits}. Grade needs StudentId too. CourseId alone reaching non-key attributes is exactly what makes it a partial dependency.' },
        { t: 'choice', who: 'grant', prompt: 'Exam time. Enrolment has PK (StudentId, CourseId). Which dependency is **partial**?', options: [
          { text: 'CourseId → CourseTitle', correct: true, reply: 'Yes. CourseId is only part of the composite key, yet determines CourseTitle.' },
          { text: '(StudentId, CourseId) → Grade', reply: 'That depends on the whole key: a full dependency.' },
          { text: 'DeptId → DeptName', reply: 'That one comes from a different shape of problem: a non-key attribute determining another. Keep it for the next chamber.' },
          { text: 'StudentId → StudentId', reply: 'A trivial dependency: anything determines itself. It is not a partial dependency on a non-prime attribute.' },
        ] },
        { t: 'relic', title: 'Codd’s further normalization', year: '1971', text: 'In 1971 Edgar F. Codd published **“Further Normalization of the Data Base Relational Model”**, which introduced the **second and third normal forms**. Both are defined by exactly the dependencies you just classified.' },
      ],
    },
    {
      id: 'r4-2-3', title: 'The Chain Furnace', goal: 'Recognise transitive dependencies and classify every FD', scene: 'forge', topic: 'partial-transitive',
      beats: [
        { t: 'scene', scene: 'forge', caption: 'THE CHAIN FURNACE · GEOTHERMAL DEPTHS' },
        { t: 'narrate', text: 'Pipes of hot water run from the earth to heat the homes of Reykjavík. Heat passes through each link in a chain; break one link and everything downstream fails.' },
        { t: 'journal', title: 'Transitive dependency', md: `
:::def
With primary key **A**, if a **non-prime** attribute **B** determines another non-prime attribute **C** (**B → C**), then C depends on A *through* B: a **transitive dependency** (**A → B → C**).
:::

A *non-prime* attribute is one that is not part of any candidate key.

**Example:** Course(CourseId, CourseTitle, DeptId, DeptName) has **DeptId → DeptName**.

\`\`\`text
CourseId -> DeptId -> DeptName
\`\`\`

DeptName is stored on every course of the department. Rename Computing and you must edit every row.
` },
        { t: 'show', who: 'grant', text: 'Here is Course. Computing is repeated on two rows.', visual: { kind: 'table', table: COURSE, hlCols: [2, 3] } },
        { t: 'fill', who: 'archivist', prompt: 'In Course, which attribute is the **non-prime determinant** that creates the transitive dependency CourseId → ? → DeptName? Type its name.', accept: ['DeptId', 'deptid'], placeholder: 'attribute name', explain: 'DeptId is not the key, yet it determines DeptName. CourseId → DeptId → DeptName is the chain.' },
        { t: 'closure', who: 'juno', prompt: 'Compute **{CourseId}+** in Course. The FDs: CourseId → CourseTitle, DeptId and DeptId → DeptName. Select every attribute reached.', attrs: ['CourseId', 'CourseTitle', 'DeptId', 'DeptName'], fds: ['CourseId -> CourseTitle, DeptId', 'DeptId -> DeptName'], start: ['CourseId'],
          explain: 'CourseId gives CourseTitle and DeptId; DeptId then gives DeptName. The closure is every attribute, so CourseId is the key, and DeptName is reached only through the DeptId chain.' },
        { t: 'choice', who: 'grant', prompt: 'PropertyOwner(propertyNo, pAddress, rent, ownerNo, oName) has PK propertyNo. Which dependency is **transitive**?', options: [
          { text: 'ownerNo → oName', correct: true, reply: 'Yes. ownerNo is non-prime and determines another non-prime attribute: propertyNo → ownerNo → oName.' },
          { text: 'propertyNo → rent', reply: 'That is a direct dependency on the key itself. Fine and healthy.' },
          { text: 'propertyNo → ownerNo', reply: 'Also directly on the key. It is the first link of the chain, not the transitive step.' },
          { text: '(propertyNo, ownerNo) → oName', reply: 'This includes the key, so it is not a dependency of oName *through* a non-key attribute. The culprit is ownerNo → oName alone.' },
        ] },
        { t: 'journal', title: 'Classifying any FD', md: `
Given a table and its primary key, ask where the left side sits:

| Left side (determinant) | Right side | Type |
|---|---|---|
| **Part** of a composite key | Non-prime attribute | **Partial** |
| A **non-prime** attribute | Another non-prime attribute | **Transitive** |
| The **whole** key | Anything | Full (healthy) |

Partial dependencies are what **2NF** removes; transitive dependencies are what **3NF** removes.

:::exam
Exam angle: first write down the primary key. Partial = *part of the key* determines something. Transitive = *a non-key attribute* determines another non-key attribute. Always label the chain A → B → C.
:::
` },
        { t: 'sort', who: 'grant', prompt: 'Classify each dependency. Enrolment has PK (StudentId, CourseId); Course has PK CourseId; PropertyOwner has PK propertyNo.', bins: ['Partial', 'Transitive', 'Neither (full on the key)'], items: [
          { text: 'Enrolment: StudentId → StudentName', bin: 0 },
          { text: 'Enrolment: CourseId → Credits', bin: 0 },
          { text: 'Course: DeptId → DeptName', bin: 1 },
          { text: 'PropertyOwner: ownerNo → oName', bin: 1 },
          { text: 'Course: CourseId → DeptId', bin: 2 },
          { text: 'Enrolment: StudentId, CourseId → Grade', bin: 2 },
        ], explain: 'Half-key determinants are partial. Non-key determining non-key is transitive. The key (or its whole) determining something is a full, healthy dependency.' },
        { t: 'say', who: 'vane', text: 'Behold: a single enormous table with every fact in it! Student, course, department, grade. Nothing can possibly go wrong. *The giant table cracks and collapses into slag.* ...Hm.' },
        { t: 'say', who: 'juno', text: 'Every partial and transitive dependency was a fault line in that table. Now we know where the cracks are.' },
        { t: 'say', who: 'archivist', text: 'The forge has named its faults, Seeker. Next, the repeating groups that burn before any other fault: **unnormalized data**, and the first hammer-stroke, **1NF**.' },
      ],
    },
  ],
}
export default level
