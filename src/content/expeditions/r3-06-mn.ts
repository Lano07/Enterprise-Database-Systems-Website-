import type { Level, TableData } from '../../expedition/types'

const PROJECT_BAD: TableData = {
  caption: 'Project with EmpNum added (the broken design)',
  head: ['ProjectNum', 'ProjectName', 'Location', 'EmpNum'],
  rows: [
    ['P1', 'Payroll', 'Chaguanas', 'E1'],
    ['P1', 'Payroll', 'Chaguanas', 'E2'],
    ['P1', 'Payroll', 'Chaguanas', 'E3'],
    ['P2', 'Website', 'Kingston', 'E2'],
    ['P2', 'Website', 'Kingston', 'E4'],
  ],
}

const ASSIGNMENT: TableData = {
  caption: 'Assignment',
  head: ['EmpNum', 'ProjectNum', 'DateStarted', 'NumHours'],
  rows: [
    ['E1', 'P1', '2026-01-12', 40],
    ['E2', 'P1', '2026-01-19', 25],
    ['E3', 'P1', '2026-02-02', 10],
    ['E2', 'P2', '2026-03-01', 15],
    ['E4', 'P2', '2026-03-01', 30],
  ],
}

const level: Level = {
  id: 'x-r3-mn', realm: 'r3', order: 6, lesson: 'r3-mn', topic: 'mn-resolve',
  title: 'Many-to-many and bridge entities',
  summary: 'Why a foreign key cannot hold a many-to-many link, how an Assignment bridge entity with a composite {PK, FK} key fixes it, plus the library example, one-to-one tables and exam assumptions.',
  sublevels: [
    {
      id: 'r3-6-1', title: 'The Minotaur of Repeats', goal: 'Show why a foreign key cannot store a many-to-many relationship', scene: 'caves',
      beats: [
        { t: 'scene', scene: 'caves', caption: 'THE CARTOGRAPHERS’ CAVES, ATLAS MOUNTAINS, MOROCCO · DUSK' },
        { t: 'narrate', text: 'Snow still clings to the high Atlas, but inside the rock it is warm and still. Lamplight shows entity maps painted in ochre and indigo across every wall. Rope bridges sag over black chasms.' },
        { t: 'say', who: 'grant', text: 'Last level you learned to read min..max on a relationship line. Now the hard case: both ends say 0..* or 1..*. That is a **many-to-many**.' },
        { t: 'say', who: 'juno', text: 'The Order’s cartographers painted these maps long before computers. Same instinct though: entities in boxes, links between them. Fez had a university library by 859, so they were organised people.' },
        { t: 'say', who: 'archivist', text: 'Seeker, the Minotaur of this cave multiplies whatever is stored badly. Feed it a foreign key where none belongs and it will breed your rows.' },
        { t: 'say', who: 'rook', text: 'An employee works on many projects, and a project has many employees. I will just put EmpNum into Project. Easy.' },
        { t: 'journal', title: 'Why a foreign key fails', md: `
## Case 1: EmpNum in the Project table
To record five assignments, the project rows must **repeat**: P1 Payroll (Chaguanas) three times, P2 Website twice.

- ProjectNum is no longer unique, so the **primary key is violated**.
- Even with PK (ProjectNum, EmpNum), every project fact repeats once per employee.
- With **40** descriptive attributes and **200** employees that is **40 × 200 = 8,000** stored values instead of 40.
- Changing a project location could mean **200 updates**.

## Case 2: ProjectNum in the Employee table
The same thing in reverse: an employee on 20 projects repeats all **30** employee attributes **20** times, **30 × 20 = 600** values instead of 30.

Foreign keys on either side give you **multi-valued cells** or **repeated rows**.

:::key
Either side's foreign key forces repeated rows or multi-valued cells. The relationship needs a home of its own.
:::
` },
        { t: 'pick', who: 'grant', prompt: 'Rook’s design stores Project(ProjectNum, ProjectName, Location, EmpNum). Click every row that **repeats the facts of project P1**.', table: PROJECT_BAD, mode: 'rows', answer: [0, 1, 2],
          explain: 'P1 Payroll in Chaguanas appears three times, once for each employee. ProjectNum is no longer unique, so it cannot be the primary key.' },
        { t: 'choice', who: 'juno', prompt: 'Rook says: “Fine, make the key (ProjectNum, EmpNum) so the rows are allowed.” What is still wrong?', options: [
          { text: 'Every project fact (name, location, and so on) is still repeated for each employee, so storage balloons and updates multiply', correct: true, reply: 'Yes. The key is now legal, but redundancy remains: change the location and you must touch every copy.' },
          { text: 'A composite key is never allowed in a relational table', reply: 'Composite keys are fine, and you will use one in a moment. The trouble is repeated facts.' },
          { text: 'Nothing, the design is correct', reply: 'It runs, but it stores each project fact once per employee. That is the redundancy the Minotaur feeds on.' },
          { text: 'EmpNum cannot be a foreign key', reply: 'It can be a foreign key. The problem is where it lives, not what it is.' },
        ] },
        { t: 'num', who: 'grant', prompt: 'A project has **40** descriptive attributes and **200** employees are assigned to it, with EmpNum placed in Project. How many attribute values are stored for that project\'s descriptive facts?', answer: 8000, explain: '40 × 200 = 8,000 values, instead of just 40 when the project is stored once.', unit: 'values' },
        { t: 'say', who: 'vane', text: 'Delightful. A cave full of repeated rows, and every repeat is one more place for a value to drift. Soon every entry will simply be NULL.' },
        { t: 'num', who: 'grant', prompt: 'Now the other direction: ProjectNum placed in Employee, with **30** employee attributes and an employee on **20** projects. How many values for that employee\'s facts?', answer: 600, explain: '30 × 20 = 600 values, instead of 30.', unit: 'values' },
        { t: 'choice', who: 'archivist', prompt: 'Why can the many-to-many between Employee and Project **not** be implemented by putting EmpNum in Project?', options: [
          { text: 'Project rows and their facts would repeat for every assigned employee, violating the PK or creating redundancy', correct: true, reply: 'Correct, Seeker. A foreign key can say “one”, never “many” in a single cell.' },
          { text: 'Foreign keys cannot reference employees', reply: 'They can. Any candidate key can be referenced.' },
          { text: 'SQL does not allow two tables to share a column', reply: 'Sharing columns across tables is how every foreign key works.' },
          { text: 'It would make Project a weak entity', reply: 'Weak entities depend on an owner for identity. That is a different matter.' },
        ] },
        { t: 'say', who: 'grant', text: 'Exam angle: when asked “why can’t a foreign key do it?”, name **both** directions and say *repeated rows or multi-valued cells*. Two marks sit there.' },
      ],
    },
    {
      id: 'r3-6-2', title: 'The Rope Bridge', goal: 'Build the Assignment bridge entity with its composite key and multiplicities', scene: 'caves', topic: 'mn-resolve',
      beats: [
        { t: 'narrate', text: 'The painted map shows two cliffs, Employee and Project, and between them a frayed rope bridge marked with a single word in old script: ASSIGNMENT.' },
        { t: 'say', who: 'archivist', text: 'A bridge touches both cliffs but belongs to neither. Name it, Seeker, and give it a key.' },
        { t: 'journal', title: 'The bridge (intersection) entity', md: `
Keep **one row per employee** and **one row per project**. Record the links in a separate **Assignment** relation, also called an *intersection* or *associative* entity.

\`\`\`text
Employee   (EmpNum, EmpName, DOB, DeptNum*)
Project    (ProjectNum, ProjectName, Location)
Assignment (EmpNum*, ProjectNum*, DateStarted, NumHours)   -- PK = (EmpNum, ProjectNum)
\`\`\`

- Composite PK **(EmpNum, ProjectNum)**: each pair occurs once, while either identifier may repeat.
- Both components are also **foreign keys**, written {PK, FK}.
- **DateStarted** and **NumHours** describe the *assignment*, so they are attributes of the relationship.

:::def Bridge entity
A relation created to resolve an M:N relationship. Its primary key combines the two parents' keys, and each part is a foreign key back to its parent.
:::
` },
        { t: 'show', who: 'grant', text: 'Here is the Assignment table. Notice E2 appears twice and P1 appears three times, yet every employee and project fact is stored once elsewhere.', visual: { kind: 'table', table: ASSIGNMENT } },
        { t: 'key', who: 'archivist', prompt: 'Assignment(EmpNum, ProjectNum, DateStarted, NumHours): an employee is on a given project at most once. Select the attributes of the **candidate key**.', attrs: ['EmpNum', 'ProjectNum', 'DateStarted', 'NumHours'], fds: ['EmpNum, ProjectNum -> DateStarted, NumHours'],
          explain: '(EmpNum, ProjectNum) identifies each assignment, and neither alone does, because both repeat. DateStarted and NumHours are facts about the pair.' },
        { t: 'pick', who: 'juno', prompt: 'Click the two columns that are **both primary-key parts and foreign keys** ({PK, FK}).', table: ASSIGNMENT, mode: 'cols', answer: [0, 1],
          explain: 'EmpNum references Employee and ProjectNum references Project, and together they form the primary key.' },
        { t: 'sort', who: 'grant', prompt: 'File each attribute where it belongs: does it describe the **Employee**, the **Project**, or the **assignment** itself?', bins: ['Employee', 'Project', 'Assignment (relationship)'], items: [
          { text: 'EmpName', bin: 0 }, { text: 'DOB', bin: 0 }, { text: 'Location', bin: 1 }, { text: 'ProjectName', bin: 1 }, { text: 'DateStarted', bin: 2 }, { text: 'NumHours', bin: 2 },
        ], explain: 'EmpName and DOB are facts about one employee, ProjectName and Location about one project. DateStarted and NumHours only make sense for a particular employee on a particular project.' },
        { t: 'say', who: 'vane', text: 'Two lines meeting at a middle box. I see it: every project needs a crew, every employee needs a project. Rope bridges everywhere, I shall march my men across!' },
        { t: 'journal', title: 'Two 1:* relationships keep the rules', md: `
The M:N becomes **two one-to-many relationships**, and the bridge keeps the **original minimums and maximums**:

| Relationship | Multiplicity | Where it comes from |
|---|---|---|
| Employee to Assignment | **1..1** to **0..*** | An employee may have **no** assignments (the 0..* beside Project) |
| Project to Assignment | **1..1** to **1..*** | Every project has **at least one** employee (the 1..* beside Employee) |

Each Assignment row belongs to exactly one employee and exactly one project (1..1 on the parent side). *Repeat identifiers, not entity facts.*

:::exam Show the whole answer
For "show how a bridge resolves it" give: the bridge name with attributes, the composite PK, both FKs, the relationship attributes placed in the bridge, and the two 1:* multiplicities.
:::
` },
        { t: 'show', who: 'grant', text: 'Employee to Assignment, drawn the way the cartographers would.', visual: { kind: 'erd', a: 'Employee', b: 'Assignment', name: 'is given', ma: '1..1', mb: '0..*', attrsA: ['EmpNum', 'EmpName', 'DOB'], attrsB: ['EmpNum*', 'ProjectNum*', 'DateStarted', 'NumHours'] } },
        { t: 'choice', who: 'grant', prompt: 'Original rule: “every project has at least one employee.” After resolving, what is the multiplicity from **Project to Assignment**?', options: [
          { text: '1..1 on the Project side and 1..* on the Assignment side', correct: true, reply: 'Right. One project, at least one assignment row. The minimum of 1 survives the resolution.' },
          { text: '1..1 on the Project side and 0..* on the Assignment side', reply: 'That would allow a project nobody works on. The rule says at least one, so the minimum is 1.' },
          { text: '0..* on both sides', reply: 'The bridge makes each side 1:*; the parent end is always 1..1, since an assignment row belongs to exactly one project.' },
          { text: '1..* on the Project side and 1..1 on the Assignment side', reply: 'That is backwards: it is the assignment that belongs to exactly one project, not the project to one assignment.' },
        ] },
        { t: 'choice', who: 'archivist', prompt: 'Which statement about Assignment(EmpNum, ProjectNum, DateStarted, NumHours) is correct?', options: [
          { text: 'Its primary key is (EmpNum, ProjectNum), and each of EmpNum and ProjectNum is also a foreign key', correct: true, reply: 'Correct. The composite key makes each pair occur once and both parts point back to the parents.' },
          { text: 'Its primary key is DateStarted', reply: 'Two employees can start a project on the same date, so DateStarted is not unique.' },
          { text: 'Its primary key is EmpNum and ProjectNum is an alternate key', reply: 'EmpNum repeats whenever an employee has several projects, so alone it cannot be a key.' },
          { text: 'Its primary key is NumHours and both ids are derived', reply: 'Hours are not unique and the ids are stored, not derived.' },
        ] },
        { t: 'say', who: 'juno', text: 'Vane’s crew just walked off the wrong rope bridge. He read the 0..* beside Project as “every employee has a project” and led them to an empty cliff. Oops.' },
        { t: 'say', who: 'grant', text: 'Always read the multiplicity at the **far** end of the line. 0..* means an employee may have none.' },
      ],
    },
    {
      id: 'r3-6-3', title: 'The Library Beneath the Mountain', goal: 'Apply bridges to a library, add one-to-one tables and defend your assumptions', scene: 'caves', topic: 'multiplicity',
      beats: [
        { t: 'scene', scene: 'caves', caption: 'THE LOWER GALLERY · LAMPLIGHT AND DUST' },
        { t: 'narrate', text: 'The last gallery is a library: a stone ledger of loans, one line per borrowing. A vault door at the end holds this realm’s fragment of the Codex.' },
        { t: 'journal', title: 'Library example and one-to-one', md: `
## Member borrows Book
Member *borrows* Book is 0..* both ways, so resolve it with:

\`\`\`text
Loan (MemberId*, BookId*, DateBorrowed, DateDue, DateReturned)
\`\`\`

A composite key (MemberId, BookId) **assumes a member cannot borrow the same book twice**. If repeat loans are allowed, use a **surrogate LoanId** as the PK instead.

- Books with several authors: **BookAuthor(BookId, AuthorId)**.
- A book has one publisher: put **PublisherId** in Book as an FK (1:*, **no bridge needed**).

## One-to-one
Extra employee data can sit in the same table, or in a separate table **with the same primary key**:

\`\`\`text
EmployeeSalary (EmpNum {PK, FK}, JobTitle, Salary)
\`\`\`
` },
        { t: 'choice', who: 'grant', prompt: 'Loan(MemberId, BookId, DateBorrowed, DateDue, DateReturned) has PK (MemberId, BookId). What assumption does this key make, and what is the alternative?', options: [
          { text: 'A member cannot borrow the same book more than once; use a surrogate LoanId', correct: true, reply: 'Yes. The pair must be unique, so a second loan of the same book would clash. A LoanId removes the limit.' },
          { text: 'Books have one author; use BookAuthor', reply: 'Authors are a separate relationship. The Loan key says nothing about them.' },
          { text: 'Loans are never returned; drop DateReturned', reply: 'DateReturned is just another attribute of the loan, unrelated to the key.' },
          { text: 'Members have one address; split the address', reply: 'Addresses are not in this relation, so the key has nothing to say about them.' },
        ] },
        { t: 'match', who: 'juno', prompt: 'Match each library situation with the correct design.', pairs: [
          ['A book is written by several authors, and an author writes several books', 'A bridge: BookAuthor(BookId, AuthorId)'],
          ['A book has exactly one publisher, and a publisher has many books', 'PublisherId as a foreign key in Book, no bridge'],
          ['A member may borrow the same book again later', 'Loan with a surrogate LoanId as the PK'],
          ['Each employee has at most one salary record sharing the employee’s id', 'EmployeeSalary with EmpNum as {PK, FK}'],
        ], explain: 'Many-to-many needs a bridge. One-to-many needs just a foreign key on the many side. Repeat loans need a surrogate key, and one-to-one tables reuse the same primary key.' },
        { t: 'say', who: 'vane', text: 'Rook, those silly rope bridges are a waste. A Book table with a column AuthorIds holding “1,2,3” would be far neater.' },
        { t: 'choice', who: 'grant', prompt: 'Vane proposes one Book row with a multi-valued AuthorIds cell. What is the correct reply?', options: [
          { text: 'Multi-valued cells break the relational model; use BookAuthor(BookId, AuthorId) with a composite key', correct: true, reply: 'Quite. Vane is wrong again: one value per cell, and the many-to-many gets its own table.' },
          { text: 'It is fine because a cell can hold a list', reply: 'Relational cells are atomic. Lists inside cells are exactly the multi-valued trap from the first gallery.' },
          { text: 'Add a column Author2 and Author3 instead', reply: 'Repeating columns just move the problem sideways and cap the number of authors.' },
        ] },
        { t: 'journal', title: 'Worked practice: Library Book Management', md: `
**BOOK** (a title) is separate from **COPY** (a physical copy). **BORROWING** (a checkout transaction) is separate from **BORROWING_ITEM** (the copies in it).

| Relationship | Left to right | Right to left |
|---|---|---|
| BOOK, COPY | one book has 2..* copies (“multiple” read literally; 1..* is fine if stated) | one copy belongs to 1..1 book |
| MEMBER, BORROWING | a member makes 0..* borrowings | a borrowing belongs to 1..1 member |
| BORROWING, BORROWING_ITEM | a borrowing contains 1..* items | an item belongs to 1..1 borrowing |
| COPY, BORROWING_ITEM | a copy appears in 0..* items over time | an item refers to 1..1 copy |

BORROWING_ITEM is the bridge between BORROWING and COPY.

:::exam Marks come from assumptions
The solution scheme gives marks for **stated assumptions**, e.g. “a member may be registered before borrowing, so 0..*”. Lifetime participation (a copy borrowed many times over the years) is not the same as simultaneous use (one active checkout), which is a separate current-state rule.
:::
` },
        { t: 'match', who: 'grant', prompt: 'Match each side of the library model to its multiplicity and reason.', pairs: [
          ['MEMBER to BORROWING (a member makes…)', '0..*: a member may be registered before borrowing'],
          ['BORROWING to BORROWING_ITEM (contains…)', '1..*: a borrowing needs at least one item'],
          ['BORROWING_ITEM to COPY (refers to…)', '1..1: every item refers to exactly one copy'],
          ['COPY to BORROWING_ITEM (appears in…)', '0..*: a copy may never have been borrowed, or many times'],
        ], explain: 'Read each far end: members may have no borrowings yet, a borrowing is meaningless without an item, an item is one specific copy, and a copy can appear in many items over its lifetime.' },
        { t: 'choice', who: 'archivist', prompt: 'A copy is borrowed many times over the years, but only one person holds it at a time. Which is the right multiplicity for COPY to BORROWING_ITEM, and why?', options: [
          { text: '0..*: lifetime participation is many; the one-at-a-time limit is a separate current-state rule', correct: true, reply: 'Well argued, Seeker. State that assumption in the exam and the marks follow.' },
          { text: '0..1, because only one person holds it at a time', reply: 'That confuses simultaneous use with lifetime participation. Over time a copy appears in many items.' },
          { text: '1..1, because every copy is borrowed exactly once', reply: 'Copies can be borrowed many times, or never.' },
          { text: '1..*, because a copy is borrowed at least once from the day it is bought', reply: 'A new copy may sit on the shelf, so the minimum is 0.' },
        ] },
        { t: 'narrate', text: 'The painted bridges blaze gold. The vault door grinds open, and the fragment of the Relational Codex glows on a stone plinth. Vane’s crew is somewhere across the chasm, still arguing over which cliff they started on.' },
        { t: 'say', who: 'archivist', text: 'You have bridged what could not be stored. Take the fragment, Seeker. The next lies north, in the heat beneath the ice.' },
        { t: 'say', who: 'juno', text: 'Got it: a volcanic forge buried under an Icelandic glacier. Pack gloves and a very warm coat.' },
        { t: 'say', who: 'grant', text: 'Remember the Minotaur: when two things relate many to many, give the relationship its own table. Next stop, the forge.' },
      ],
    },
  ],
}
export default level
