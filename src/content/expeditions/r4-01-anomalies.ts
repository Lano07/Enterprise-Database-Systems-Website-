import type { Level, TableData } from '../../expedition/types'

const STUDENT: TableData = {
  caption: 'Student (Figure 1)',
  head: ['StudentId', 'StudentName', 'CourseId', 'CourseTitle', 'Credits', 'Grade'],
  rows: [
    [98710, 'Mike Aladdin', 'COMP420', 'Database Systems', 4, 'A'],
    [98710, 'Mike Aladdin', 'COMP325', 'Software Engineering', 4, 'C'],
    [98710, 'Mike Aladdin', 'COMP480', 'Advanced Programming', 3, 'B'],
    [85871, 'David Brown', 'COMP325', 'Software Engineering', 4, 'B'],
    [85871, 'David Brown', 'COMP370', 'Computer Graphics', 2, 'A'],
    [88701, 'Roger Flo', 'COMP420', 'Database Systems', 4, 'B'],
    [98733, 'Randy Martin', 'COMP420', 'Database Systems', 4, 'A'],
    [98744, 'Jack Smith', 'COMP455', 'Analysis of Algorithms', 4, 'C'],
  ],
}

const CORRUPT: TableData = {
  caption: 'Student after a careless insert',
  head: ['StudentId', 'StudentName', 'CourseId', 'CourseTitle', 'Credits', 'Grade'],
  rows: [
    [98710, 'Mike Aladdin', 'COMP420', 'Database Systems', 4, 'A'],
    [88701, 'Roger Flo', 'COMP420', 'Database Systems', 4, 'B'],
    [98733, 'Randy Martin', 'COMP420', 'Database Systems', 4, 'A'],
    [85871, 'David Brown', 'COMP420', 'DB Systems', 3, 'B'],
  ],
}

const FDS = ['StudentId -> StudentName', 'CourseId -> CourseTitle, Credits', 'StudentId, CourseId -> Grade']
const ATTRS = ['StudentId', 'StudentName', 'CourseId', 'CourseTitle', 'Credits', 'Grade']

const level: Level = {
  id: 'x-r4-anomalies', realm: 'r4', order: 1, lesson: 'r4-anomalies', topic: 'anomalies',
  title: 'The Anomaly Golem',
  summary: 'Why redundancy is dangerous: the insertion, deletion and update anomalies in the Student table, and the dependencies that cause them.',
  sublevels: [
    {
      id: 'r4-1-1', title: 'The Cracked Forge', goal: 'Say what normalization is for and why redundancy hurts', scene: 'forge',
      beats: [
        { t: 'scene', scene: 'forge', caption: 'THE SUNKEN FORGE OF NORMALIA, ICELAND' },
        { t: 'narrate', text: 'The ferry leaves you on black volcanic sand. Steam rises from the ground, and below the cliffs a forge glows red under the lava rock. Iceland was shaped by fire, and so was this place.' },
        { t: 'say', who: 'juno', text: 'Rook, the sensors say the island still builds itself. Surtsey rose out of the sea here in 1963. The Order picked a good spot to hide a fragment.' },
        { t: 'say', who: 'grant', text: 'The Althing met on this island from the year 930, so the Icelanders have long prized one set of laws kept in one place. Keep that thought. It is today’s lesson.' },
        { t: 'say', who: 'archivist', text: 'Seeker, the Forge cracks wherever a table holds the same fact twice. Learn why, or the Anomaly Golem will crush you.' },
        { t: 'journal', title: 'Why normalize?', md: `
## Normalization

**Normalization** is a design technique. It starts by examining the relationships between attributes, called **functional dependencies**, and applies a series of tests, the **normal forms**, to find the best grouping of attributes into a set of suitable relations.

:::def
Normalization **removes certain types of redundancy**, because redundancy causes **update anomalies**.
:::

- The goal is to store each fact in **at most one place**.
- Some **controlled redundancy** is allowed: the **foreign keys** that link relations together.
- Redundancy that you can not control is what the Forge calls a crack.

:::key
Normalization: examine functional dependencies, apply the normal forms, group attributes into relations, and remove redundancy so there are no update anomalies.
:::
` },
        { t: 'fill', who: 'grant', prompt: 'Normalization removes certain types of ______, because it is the cause of update anomalies. One word.', accept: ['redundancy', 'redundant data', 'data redundancy'], placeholder: 'one word', explain: 'Redundancy (storing the same fact in more than one place) is the root of every update anomaly.' },
        { t: 'say', who: 'vane', text: 'Redundancy? Nonsense. Copies are safety. Store everything everywhere. Then, when I make every copy NULL, nobody can tell which one was real.' },
        { t: 'choice', who: 'grant', prompt: 'Vane argues more copies of a fact means safer data. What is the normalization goal?', options: [
          { text: 'Store each fact in at most one place, allowing only controlled redundancy', correct: true, reply: 'Exactly. One home per fact, plus foreign keys to point at it.' },
          { text: 'Store every fact as many times as possible', reply: 'That is Vane’s mistake. Every extra copy is one more copy that can disagree with the others.' },
          { text: 'Remove all foreign keys so tables are independent', reply: 'Foreign keys are the allowed controlled redundancy. Removing them would cut the links between relations.' },
          { text: 'Make every table as wide as possible', reply: 'Wide tables mix facts about different things together, which is where the redundancy comes from.' },
        ] },
        { t: 'sort', who: 'juno', prompt: 'Sort each repeated value: **controlled** redundancy (allowed) or **uncontrolled** (causes anomalies)?', bins: ['Controlled', 'Uncontrolled'], items: [
          { text: 'CourseId stored as a foreign key in an Enrolment table', bin: 0 },
          { text: 'The title “Database Systems” re-typed in every enrolment row', bin: 1 },
          { text: 'branchNo stored in Staff to link to Branch', bin: 0 },
          { text: 'A course’s credits copied into every student row', bin: 1 },
        ], explain: 'Foreign keys are the planned way to repeat a key value. Copying descriptive facts such as titles and credits into every row is the dangerous kind.' },
        { t: 'order', who: 'grant', prompt: 'Put the normalization process in order, as the lecture describes it.', items: [
          'Examine the relationships (functional dependencies) between attributes',
          'Apply a series of tests, the normal forms',
          'Group the attributes into suitable relations',
          'Each fact ends up stored in at most one place',
        ], explain: 'Examine dependencies, test with the normal forms, regroup attributes into relations, and end with every fact stored once (plus controlled foreign keys).' },
        { t: 'say', who: 'juno', text: 'The big door is humming. It wants proof that you can see the problem in a real table. Walk in.' },
        { t: 'show', who: 'archivist', text: 'The registry’s great table. Study it, Seeker. Every row is an enrolment, yet it also carries facts about students and courses.', visual: { kind: 'table', table: STUDENT } },
      ],
    },
    {
      id: 'r4-1-2', title: 'The Anomaly Golem', goal: 'Recognise insertion, deletion and update anomalies in the Student table', scene: 'forge',
      beats: [
        { t: 'scene', scene: 'forge', caption: 'THE FOUNDRY FLOOR, MOLTEN LIGHT' },
        { t: 'narrate', text: 'Forge-hammers hang silent over an anvil. Lava glows in the channels. A huge shape of stacked rows rises from the heap: the Golem is made of the registry’s table.' },
        { t: 'journal', title: 'Anomalies in the Student table', md: `
## The Student table (Figure 1)

| StudentId | StudentName | CourseId | CourseTitle | Credits | Grade |
|---|---|---|---|---|---|
| 98710 | Mike Aladdin | COMP420 | Database Systems | 4 | A |
| 98710 | Mike Aladdin | COMP325 | Software Engineering | 4 | C |
| 98710 | Mike Aladdin | COMP480 | Advanced Programming | 3 | B |
| 85871 | David Brown | COMP325 | Software Engineering | 4 | B |
| 85871 | David Brown | COMP370 | Computer Graphics | 2 | A |
| 88701 | Roger Flo | COMP420 | Database Systems | 4 | B |
| 98733 | Randy Martin | COMP420 | Database Systems | 4 | A |
| 98744 | Jack Smith | COMP455 | Analysis of Algorithms | 4 | C |

## The three anomalies

| Anomaly | What goes wrong in this table |
|---|---|
| **Insertion** | Recording that 85871 took COMP420 means re-typing the name, title and credits. A slip (“DB Systems”, 3 credits) leaves COMP420 with **two titles or two credit values**. |
| **Deletion** | Deleting Jack Smith deletes **everything known about COMP455**, because he was its only student. |
| **Update** | Changing Database Systems to 3 credits in **only some** rows leaves the table inconsistent. The credit should be stored in one place only. |

:::key
All three come from storing course facts once per **enrolment** instead of once per **course**.
:::
` },
        { t: 'say', who: 'grant', text: 'Anomaly means something odd. These are not bugs in the DBMS. They are consequences of how we designed the table.' },
        { t: 'pick', who: 'juno', prompt: 'The Golem’s left arm is the same fact stored again and again. Click every row that repeats the **COMP420 title and credits**.', table: STUDENT, mode: 'rows', answer: [0, 5, 6], explain: 'COMP420 appears in three rows (Mike, Roger, Randy), each carrying its own copy of “Database Systems” and 4 credits.' },
        { t: 'say', who: 'vane', text: 'Insert? Easy. I add David to COMP420 and call the title “DB Systems”, 3 credits. Who will notice a difference of one letter and a credit?' },
        { t: 'show', who: 'grant', text: 'Vane’s insert, applied. Look at COMP420 now.', visual: { kind: 'table', table: CORRUPT, hlRows: [3] } },
        { t: 'choice', who: 'grant', prompt: 'What anomaly has Vane just caused by re-typing the course details?', options: [
          { text: 'An insertion anomaly: COMP420 now has two titles and two credit values', correct: true, reply: 'Yes. Adding one enrolment meant re-typing course facts, and the slip left COMP420 contradicting itself.' },
          { text: 'A deletion anomaly', reply: 'Nothing was deleted. The damage came while adding a row.' },
          { text: 'An update anomaly', reply: 'Close, but no existing row was changed. The inconsistency arose when a new row was inserted.' },
          { text: 'No anomaly: the table is still valid SQL', reply: 'Valid SQL is not the same as consistent data. The table now stores contradictory facts.' },
        ] },
        { t: 'say', who: 'archivist', text: 'The Golem’s right arm swings. Jack Smith, the only student of COMP455, is withdrawing. Strike where the loss will land.' },
        { t: 'pick', who: 'archivist', prompt: 'Jack Smith withdraws, so his row is deleted. Click the row that **holds the only record of COMP455**.', table: STUDENT, mode: 'rows', answer: [7], explain: 'Jack’s row is the only one mentioning COMP455, so deleting it erases the course’s title and credits.' },
        { t: 'choice', who: 'juno', prompt: 'Why does deleting Jack Smith remove all information about COMP455?', options: [
          { text: 'Course facts are stored only inside enrolment rows, and his was the only COMP455 row', correct: true, reply: 'Right. The title and credits have no home of their own, so the last enrolment takes them away.' },
          { text: 'Because COMP455 is the primary key', reply: 'COMP455 alone is not the key (the table has many rows per course). The problem is where the facts live.' },
          { text: 'Because of referential integrity', reply: 'No foreign key cascade is involved. The facts were simply stored inside his row.' },
          { text: 'Because grades are derived', reply: 'Grades are not derived here. The issue is that course facts depend on CourseId but are stored per enrolment.' },
        ] },
        { t: 'say', who: 'grant', text: 'Now the nasty one. The registrar wants Database Systems changed to 3 credits. Edit it where it is stored.' },
        { t: 'num', who: 'grant', prompt: 'How many rows of Figure 1 must be updated to change COMP420 to 3 credits consistently?', answer: 3, explain: 'COMP420 appears in 3 rows (Mike, Roger, Randy). Miss one and the table has two credit values for the same course: an update anomaly.' },
        { t: 'match', who: 'juno', prompt: 'Match each event in the student table to the anomaly it illustrates.', pairs: [
          ['Typing “DB Systems, 3 credits” when adding 85871 to COMP420', 'Insertion anomaly'],
          ['Deleting Jack Smith loses all data on COMP455', 'Deletion anomaly'],
          ['Changing COMP420 credits in only some rows', 'Update anomaly'],
        ], explain: 'All three come from storing course facts once per enrolment instead of once per course.',
          after: { kind: 'md', md: '**Insertion** needs a re-typed copy. **Deletion** loses facts that have no home. **Update** must touch every copy.' } },
        { t: 'say', who: 'rook', text: 'So the Golem is just one fact copied many times, and it breaks whenever we add, remove or change a copy.' },
      ],
    },
    {
      id: 'r4-1-3', title: 'Roots of the Rot', goal: 'Trace the anomalies back to dependencies on part of the key', scene: 'forge',
      beats: [
        { t: 'scene', scene: 'forge', caption: 'THE LOWER FORGE, WHERE THE MOLTEN CRACKS RUN DEEP' },
        { t: 'narrate', text: 'Below the foundry floor the rock splits in long glowing seams. Hekla stands on the horizon. Medieval Europe called that volcano the gateway to Hell, and tonight it does not look kind.' },
        { t: 'say', who: 'archivist', text: 'To slay a Golem, Seeker, you must name the dependencies that made it. Facts that rely on only part of the key.' },
        { t: 'journal', title: 'The cause: dependencies', md: `
## Why these anomalies happen

The key of the Student table is the **composite key {StudentId, CourseId}**: one row per student per course. But most columns do not need the whole key.

\`\`\`text
StudentId            -> StudentName
CourseId             -> CourseTitle, Credits
StudentId, CourseId  -> Grade
\`\`\`

- **StudentName** depends only on **StudentId** (part of the key).
- **CourseTitle** and **Credits** depend only on **CourseId** (part of the key).
- Only **Grade** needs both.

A non-key attribute that depends on only **part** of a composite key is a **partial dependency**. It is the cause of the redundancy: the fact is repeated for every row sharing that part of the key.

:::key
Course facts depend on CourseId alone but are stored with the enrolment. Give them their own Course relation and the fact lives in one place, so it survives deletion, is typed once, and is updated once.
:::

:::exam
Written exam (Student table): describe the **insertion, deletion and update anomalies** with a concrete example of each (COMP420 re-typed, deleting Jack Smith loses COMP455, changing credits in some rows). Identify the **composite key (StudentId, CourseId)**, the **partial dependencies**, and name **redundancy** as the root cause.
:::
` },
        { t: 'key', who: 'grant', prompt: 'Open the seal with the **candidate key** of Student(StudentId, StudentName, CourseId, CourseTitle, Credits, Grade). Use the dependencies in the journal.', attrs: ATTRS, fds: FDS,
          explain: '{StudentId, CourseId} is the key. StudentId alone gives only the name, CourseId alone gives only title and credits, and together they also determine Grade, so the pair reaches every attribute.' },
        { t: 'closure', who: 'juno', prompt: 'What does **CourseId** determine on its own? Select every attribute of the closure {CourseId}+.', attrs: ATTRS, fds: FDS, start: ['CourseId'],
          explain: '{CourseId}+ = {CourseId, CourseTitle, Credits}. It does not reach Grade or StudentName, so CourseId is only part of the key, and its title and credits are a partial dependency.' },
        { t: 'multi', who: 'grant', prompt: 'Which attributes depend on only **part** of the key {StudentId, CourseId}? Select all.', options: ['StudentName', 'CourseTitle', 'Credits', 'Grade'], answer: [0, 1, 2],
          explain: 'StudentName depends on StudentId alone, CourseTitle and Credits on CourseId alone. Grade needs both parts of the key, so it is not a partial dependency.' },
        { t: 'pick', who: 'juno', prompt: 'Click the column that must stay with the **enrolment** because it depends on the whole key.', table: STUDENT, mode: 'cols', answer: [5], explain: 'Grade belongs to a student-in-a-course, so it needs both StudentId and CourseId. It stays in the enrolment relation.' },
        { t: 'show', who: 'grant', text: 'Hammer the table into pieces: each fact gets one home, linked by controlled foreign keys. (You will do this properly in the next levels.)', visual: { kind: 'code', lang: 'text', code: 'Student   (StudentId, StudentName)\nCourse    (CourseId, CourseTitle, Credits)\nEnrolment (StudentId*, CourseId*, Grade)' } },
        { t: 'choice', who: 'archivist', prompt: 'After that split, what happens when Jack Smith withdraws and his enrolment row is deleted?', options: [
          { text: 'The Course row for COMP455 survives, because course facts are stored once, separately', correct: true, reply: 'Correct. The fact now lives in one place, so removing an enrolment cannot destroy it.' },
          { text: 'COMP455’s title and credits are lost again', reply: 'Only the Enrolment row goes. The title and credits live in the Course relation.' },
          { text: 'The foreign keys must be deleted too', reply: 'Foreign keys are the controlled redundancy that link relations. Deleting a row does not remove them from the design.' },
        ] },
        { t: 'say', who: 'vane', text: 'Pah. Watch. I will forge the largest table the world has seen, every fact about everything in one great slab of glorious redundancy!' },
        { t: 'narrate', text: 'Vane pours molten data into a mould the size of a ship. For a moment it holds, then the slab cracks end to end, copies of one fact drifting apart. It collapses into a heap of contradictions, and he barely escapes.' },
        { t: 'say', who: 'vane', text: 'The table was perfectly good! It simply... disagreed with itself.' },
        { t: 'say', who: 'grant', text: 'That is the whole lesson, Vane. Copies drift. Next, Rook, we learn to read the dependencies the way a smith reads a flame: the functional dependencies.' },
        { t: 'say', who: 'juno', text: 'Heads up. A new door just opened below the cracked slab. It is stamped with arrows pointing from one column to another. Looks like dependency country.' },
      ],
    },
  ],
}
export default level
