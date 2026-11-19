import type { Level, TableData } from '../../expedition/types'

const FLAT: TableData = {
  caption: 'The sports office’s flat file',
  head: ['STUDENT_ID', 'SPORT_1', 'PRICE_1', 'SPORT_2', 'PRICE_2'],
  rows: [
    ['ST0001', 'Tennis', '$100', 'Badminton', '$150'],
    ['ST0002', 'Soccer', '$175', 'Tennis', '$100'],
    ['ST0003', 'Cycling', '$200', 'Badminton', '$150'],
  ],
}

const level: Level = {
  id: 'x-r2-why', realm: 'r2', order: 1, lesson: 'r2-why', topic: 'db-solution',
  title: 'Why an organisation needs a database solution',
  summary: 'A guild drowning in contradictory ledgers: when a database solution pays off, the flat file and its repeating group, the three-relation fix, and why design starts from business meaning.',
  sublevels: [
    {
      id: 'r2-1-1', title: 'Acqua Alta', goal: 'Say when an organisation needs a database solution and state its design objective', scene: 'venice',
      beats: [
        { t: 'scene', scene: 'venice', caption: 'VENICE, ITALY · 5:50 AM · ACQUA ALTA' },
        { t: 'narrate', text: 'Two days after Trinidad, the Fragment of Foundations rides in your pack as sirens wail across the lagoon: acqua alta, the high tide that floods the city’s lowest squares. Workers lay raised walkways as your water taxi slides past the Rialto.' },
        { t: 'say', who: 'grant', text: 'The Republic of Venice lasted eleven centuries, until Napoleon ended it in 1797, and it ran a trading empire on ink and ledgers. If the Order hid a fragment about rules anywhere, it was here.' },
        { t: 'say', who: 'juno', text: 'Juno on comms. The map the fragment threw on the wall in Trinidad points to Ca’ dei Registri, the House of Registers: an old merchant-guild palazzo behind the Rialto. The guild still meets there.' },
        { t: 'say', who: 'rook', text: 'Still meets? After all these centuries?' },
        { t: 'say', who: 'juno', text: 'Still meets, still keeps everything on paper, and judging by the shouting on my microphone, still argues about it.' },
        { t: 'narrate', text: 'Inside, the guild hall is chaos. Four clerks sit at four desks, each with a copy of the same membership ledger. A merchant asks what she owes. Three clerks quote three different amounts.' },
        { t: 'say', who: 'grant', text: 'Four people updating four copies, and one yearly report nobody trusts. Rook, this is the textbook case for a **database solution**.' },
        { t: 'journal', title: 'When is a database solution worth it?', md: `
A database solution is valuable when an organisation must coordinate:

- **multiple users**;
- **multiple data items**;
- **multiple application components**;
- **concurrent updates and shared reporting** requirements.

:::def Design objective
Provide **one controlled representation of data** that supports **consistent access** and **enforceable rules**.
:::

A database solution **centralises** five things: **structure**, **integrity**, **security**, **concurrency control** and **consistent access**.

The guild has the opposite: four uncontrolled copies, no shared structure, no rule that stops a wrong fee, and no way to tell which copy is current.
` },
        { t: 'multi', who: 'grant', prompt: 'Which facts about the guild show that it needs a database solution? Select all.', options: ['Four clerks update member records at the same time', 'The guild records members, trades, dues and payments', 'The dues desk, the membership desk and the yearly report all depend on the same records', 'The guild hall has a painted ceiling', 'One clerk keeps a private shopping list that nobody else reads or changes'], answer: [0, 1, 2],
          explain: 'Many users, many data items, several application components (desks and reports) and concurrent updates with shared reporting: all the signs. A private list that nobody else touches needs no coordination at all.' },
        { t: 'say', who: 'rook', text: 'So a database stops the shouting?' },
        { t: 'say', who: 'grant', text: 'A database solution centralises the very things the clerks are fighting over. Name them.' },
        { t: 'match', who: 'juno', prompt: 'Match each guild-hall disaster to what a database solution **centralises**.', pairs: [
          ['Each desk draws its own columns for the same members', 'Structure'],
          ['A clerk writes a fee of minus 50 ducats and nothing stops it', 'Integrity'],
          ['Anyone who wanders in can read and alter the payment ledger', 'Security'],
          ['Two clerks change the same member at the same instant and one change is lost', 'Concurrency control'],
          ['The dues desk and the report desk give different answers to the same question', 'Consistent access'],
        ], explain: 'One shared structure, rules that keep values valid, control over who may see and change what, coordination of simultaneous updates, and the same answer for everyone who asks.' },
        { t: 'choice', who: 'grant', prompt: 'Grant hands you a stick of chalk. Write the **design objective** of a database solution on the guild’s blackboard.', options: [
          { text: 'Provide one controlled representation of data that supports consistent access and enforceable rules', correct: true, reply: 'Word for word. One representation, under control, the same for everyone, with rules the system can actually enforce.' },
          { text: 'Give every desk its own copy of the data so nobody has to wait', reply: 'Private copies are exactly how the guild ended up with four ledgers and three different fees.' },
          { text: 'Store as much data as possible, as cheaply as possible', reply: 'Volume and cost are not the objective. Control and consistency are.' },
          { text: 'Replace every paper ledger with a spreadsheet on each clerk’s laptop', reply: 'Four spreadsheets are still four uncontrolled copies, just faster at disagreeing.' },
        ] },
        { t: 'relic', title: 'Pacioli’s Summa', year: '1494', text: 'In 1494 the Franciscan friar and mathematician Luca Pacioli published the *Summa de arithmetica* in Venice. It held the first printed description of **double-entry bookkeeping**, the method Venetian merchants used: every transaction is entered twice, as a debit and as a credit, so the books must balance. A mismatch exposes an error: an early built-in consistency check.' },
        { t: 'say', who: 'juno', text: 'Lovely history. Less lovely: the clerk at desk four says the Order’s clue is hidden somewhere in the membership ledger itself.' },
      ],
    },
    {
      id: 'r2-1-2', title: 'The Two-Column Curse', goal: 'Spot a repeating group, name its real cause and the anomalies it creates', scene: 'venice',
      beats: [
        { t: 'scene', scene: 'venice', caption: 'CA’ DEI REGISTRI · THE MEMBERSHIP DESK' },
        { t: 'narrate', text: 'The membership ledger is enormous. Every merchant’s line has room for exactly two trades and two dues. Where someone joined a third trade, a clerk has scribbled it sideways up the margin.' },
        { t: 'say', who: 'grant', text: 'I have seen this disease before. A university sports office kept one flat file: each student row had room for two sports and their prices. It worked fine, until a student signed up for a third sport.' },
        { t: 'show', who: 'grant', text: 'The sports office’s file. Read the column names before you read the data.', visual: { kind: 'table', table: FLAT } },
        { t: 'pick', who: 'juno', prompt: 'Click every column that belongs to the **repeating group**.', table: FLAT, mode: 'cols', answer: [1, 2, 3, 4],
          explain: 'SPORT_1/PRICE_1 and SPORT_2/PRICE_2 repeat the same kind of fact: a sport and its price. STUDENT_ID appears once per row, so it is not part of the group.' },
        { t: 'journal', title: 'The flat file and its repeating group', md: `
| STUDENT_ID | SPORT_1 | PRICE_1 | SPORT_2 | PRICE_2 |
|---|---|---|---|---|
| ST0001 | Tennis | $100 | Badminton | $150 |
| ST0002 | Soccer | $175 | Tennis | $100 |
| ST0003 | Cycling | $200 | Badminton | $150 |

**SPORT_1/PRICE_1** and **SPORT_2/PRICE_2** form a **repeating group**: they repeat the same kind of fact.

**Immediate limitation:** the file assumes a **fixed maximum of two sports** per student, and it **repeats each sport’s price** (Tennis $100 is stored twice, and so is Badminton $150).

:::key Key clarification
The repeating columns are a **structural symptom**. The underlying issue is that **one student may select many sports**. The file mixes three independent subjects: **student details**, **sport details and price**, and **the fact that a student participates in a sport**.
:::

## Why the flat file becomes fragile
- **Redundancy**: the same price is stored again and again.
- **Update anomalies**: change the Tennis price and you must find and change every copy.
- **Insert/delete anomalies**: a sport nobody has chosen yet has nowhere to live; delete the only student who plays a sport and its price disappears too.
- **A fixed number of repeating columns**: a third sport needs a new column, and every question must search every repeated column.
` },
        { t: 'pick', who: 'grant', prompt: 'The Tennis price rises to $120. Click every cell a clerk would have to change.', table: FLAT, mode: 'cells', answer: [[0, 2], [1, 4]],
          explain: 'Tennis is stored once per student who plays it, in whichever column it happened to land: PRICE_1 for ST0001, PRICE_2 for ST0002. Miss one and the file contradicts itself. That is an update anomaly.' },
        { t: 'sort', who: 'juno', prompt: 'Every one of these disasters comes from the flat file. Name the consequence.', bins: ['Redundancy', 'Update anomaly', 'Insert anomaly', 'Delete anomaly', 'Fixed number of repeating columns'], items: [
          { text: 'Badminton’s $150 is written in two different rows', bin: 0 },
          { text: 'Tennis rises to $120, but only one of its two copies gets changed', bin: 1 },
          { text: 'A new sport, Rowing, cannot be priced until some student signs up for it', bin: 2 },
          { text: 'ST0002 leaves, and the only record of Soccer’s $175 price leaves too', bin: 3 },
          { text: 'ST0003 leaves, and Cycling’s $200 price vanishes from the file', bin: 3 },
          { text: 'A student wants a third sport, and there is no SPORT_3 column', bin: 4 },
        ], explain: 'Stored copies are redundancy. A change applied to some copies but not all is an update anomaly. A fact you cannot record without an unrelated one is an insert anomaly; a fact lost along with an unrelated one is a delete anomaly. The two-sport ceiling is the fixed number of repeating columns.' },
        { t: 'narrate', text: 'A cold draught. Silas Vane leans in the doorway, rain on his coat, a guild ledger tucked under one arm.' },
        { t: 'say', who: 'vane', text: 'Such drama over a spreadsheet, Doctor. Add a SPORT_3 column and a PRICE_3. Add SPORT_4 if you must. Problem solved.' },
        { t: 'choice', who: 'grant', prompt: 'Vane says more columns will fix the file. What is the **underlying** issue he is missing?', options: [
          { text: 'One student may select many sports, so any fixed set of columns will eventually run out', correct: true, reply: 'Exactly. The repeating columns are only a symptom. A one-to-many fact needs its own rows, not more columns.' },
          { text: 'The prices are stored as text with a $ sign', reply: 'Untidy, but not the structural problem. Numeric prices would still be repeated in every row.' },
          { text: 'STUDENT_ID is not numeric', reply: 'ST0001 is a perfectly good identifier. The trouble is the repeating group.' },
          { text: 'The file has too few rows', reply: 'More rows would only mean more copies of every price.' },
        ] },
        { t: 'say', who: 'vane', text: 'Keep your little lesson. I came for the guild’s charter, and I hear it is written entirely in riddles. Good day.' },
        { t: 'say', who: 'juno', text: 'He just walked out with the charter! Relax, I photographed every page while you two were arguing. Meanwhile, I loaded a flat file like this one into my laptop. Try it.' },
        { t: 'sql', who: 'juno', prompt: 'Juno’s flat file is **StudentSportsFlat**(studentId, studentName, sport1, price1, sport2, price2). The starter looks for Tennis players but only checks one column. Fix it so it returns the **studentName** of **every** student who plays Tennis.', dataset: 'sports',
          starter: "SELECT studentName\nFROM StudentSportsFlat\nWHERE sport1 = 'Tennis'",
          solution: "SELECT studentName FROM StudentSportsFlat WHERE sport1 = 'Tennis' OR sport2 = 'Tennis';",
          hint: "A Tennis player may sit in either column: add OR sport2 = 'Tennis'.",
          explain: 'Bill has Tennis in sport1 and Cara has it in sport2. With a repeating group, every question has to search every repeated column, and a sport3 column would mean rewriting every query.' },
      ],
    },
    {
      id: 'r2-1-3', title: 'Three Ledgers, One Truth', goal: 'Build the three-relation solution and trace every design element back to business meaning', scene: 'venice',
      beats: [
        { t: 'scene', scene: 'venice', caption: 'CA’ DEI REGISTRI · THE CLERKS’ GALLERY' },
        { t: 'say', who: 'grant', text: 'Untangle the row. One relation per subject, plus one relation for the fact that links them. First, find the subjects.' },
        { t: 'sort', who: 'grant', prompt: 'The flat file mixes **three independent subjects**. Which subject does each fact belong to?', bins: ['Student details', 'Sport details and price', 'A student participates in a sport'], items: [
          { text: 'ST0001 is a registered student', bin: 0 },
          { text: 'ST0003 has a student record even before choosing any sport', bin: 0 },
          { text: 'Tennis costs $100', bin: 1 },
          { text: 'Badminton costs $150', bin: 1 },
          { text: 'ST0002 plays Soccer', bin: 2 },
          { text: 'ST0003 plays Cycling', bin: 2 },
        ], explain: 'Facts about a student alone, facts about a sport alone (its price), and facts that link one student to one sport. Each subject becomes its own relation: Student, Sport and Participation.' },
        { t: 'journal', title: 'The database solution: three relations', md: `
Split the flat file into three relations. **Participation** records each student–sport selection.

\`\`\`text
Student       (studentId, firstName, lastName)
Sport         (sportId, name, price)
Participation (studentId, sportId, semesterDetails)   -- PK = (studentId, sportId)
\`\`\`

- **Student**: one row per student. Primary key studentId.
- **Sport**: one row per sport and its price. Primary key sportId. Each price is now stored **once**.
- **Participation**: one row per student–sport selection. Primary key (studentId, sportId), and each part is also a **foreign key**.

| Relationship end | Multiplicity |
|---|---|
| A Student makes … Participations | \`0..*\` |
| Each Participation belongs to … Student | \`1..1\` |
| A Sport is selected in … Participations | \`0..*\` |
| Each Participation refers to … Sport | \`1..1\` |

This removes repeated sport facts and supports **any number** of selections. **Assumption:** students and sports may be recorded before any selection is made, hence the minimum of 0.
` },
        { t: 'show', who: 'grant', text: 'One side of the design. Start at an entity and read the multiplicity at the far end: a Student makes 0..* Participations; each Participation belongs to 1..1 Student.', visual: { kind: 'erd', a: 'Student', b: 'Participation', name: 'makes', ma: '1..1', mb: '0..*', attrsA: ['studentId {PK}', 'firstName', 'lastName'], attrsB: ['studentId {PK, FK}', 'sportId {PK, FK}', 'semesterDetails'] } },
        { t: 'key', who: 'grant', prompt: 'Participation(studentId, sportId, semesterDetails): a student selects a given sport at most once. Select its **primary key**.', attrs: ['studentId', 'sportId', 'semesterDetails'], fds: ['studentId, sportId -> semesterDetails'],
          explain: '{studentId, sportId} is a composite key. One student makes many participations and one sport appears in many, so neither attribute alone identifies a row, but together they do. Each part is also a foreign key.' },
        { t: 'match', who: 'juno', prompt: 'Juno is sketching the design on the gallery wall. Fill in each multiplicity.', pairs: [
          ['A Student makes … Participations', '0..*'],
          ['Each Participation belongs to … Student', '1..1'],
          ['A Sport is selected in … Participations', '0..*'],
          ['Each Participation refers to … Sport', '1..1'],
        ], explain: 'Each Participation row is exactly one student choosing exactly one sport, so both of its ends are 1..1. A student or a sport may have zero or more selections.' },
        { t: 'choice', who: 'grant', prompt: 'Why is the minimum on the Participation side **0** and not 1?', options: [
          { text: 'Students and sports may be recorded before any selection is made', correct: true, reply: 'That is the design’s stated assumption. A new student, or a brand-new sport, can exist with no participations yet.' },
          { text: 'Because every student must select at least one sport', reply: 'That rule would make the minimum 1 (1..*), not 0.' },
          { text: 'Because Participation has no primary key', reply: 'It does: (studentId, sportId). Keys and minimum participation are separate questions.' },
          { text: 'Because some sports are free', reply: 'A price says nothing about how many selections a student must make.' },
        ] },
        { t: 'say', who: 'juno', text: 'I rebuilt my copy the same way: Student(studentId, studentName), Sport(sport, price) and Participation(studentId, sport). Same idea, fewer columns. Watch what happens to the third sport now.' },
        { t: 'sql', who: 'juno', prompt: 'The third sport that broke the flat file: **Ann (studentId 100)** signs up for **Tennis**. Insert her participation, then list the **sport** of every Participation row for studentId 100.', dataset: 'sports',
          starter: "INSERT INTO Participation (studentId, sport) VALUES (100, ___);\nSELECT sport FROM Participation WHERE studentId = 100;",
          solution: "INSERT INTO Participation (studentId, sport) VALUES (100, 'Tennis'); SELECT sport FROM Participation WHERE studentId = 100;",
          hint: "Replace ___ with 'Tennis' (in single quotes), then submit both statements.",
          explain: 'Football, Swimming, Tennis. A third selection is just one more row: no new column, no query rewritten, and Tennis’s price still lives once, in Sport.' },
        { t: 'journal', title: 'Start from meaning, not tables', md: `
A database design should not begin with tables alone. It begins with the **meaning and constraints of the business**:

1. **Business statements**
2. **Atomic, testable business rules**
3. **Entities, attributes and relationships**
4. **Cardinality and constraints**
5. **Database schema**

:::def Traceability
Each important **table, relationship, key, validation rule or workflow constraint** should be traceable to an **approved business requirement**.
:::

:::exam
For “Why does an organisation need a database solution?”, name the four coordination needs (multiple users, data items and application components, plus concurrent updates with shared reporting), state the design objective, then use the sports flat file to show the repeating group, redundancy and the anomalies.
:::
` },
        { t: 'order', who: 'grant', prompt: 'Order the journey from business statements to a database design.', items: ['Business statements', 'Atomic, testable business rules', 'Entities, attributes and relationships', 'Cardinality and constraints', 'Database schema'],
          explain: 'Design starts from what the business means and must enforce. Tables come last, and every one of them should trace back to an approved requirement.' },
        { t: 'choice', who: 'grant', prompt: 'The guild’s new schema includes a CHECK that dues can never be negative. What should that constraint be **traceable** to?', options: [
          { text: 'An approved business requirement, such as the guild’s rule on dues', correct: true, reply: 'Yes. Every important table, key, validation rule or workflow constraint should trace back to an approved requirement, so nobody has to guess why it exists.' },
          { text: 'The database administrator’s personal preference', reply: 'Preferences leave with the person. Constraints should exist because the business requires them.' },
          { text: 'Whatever the old flat file happened to contain', reply: 'The old file is evidence, not authority. It also contained four contradictory ledgers.' },
          { text: 'Nothing: constraints need no justification', reply: 'Untraceable constraints are how systems end up enforcing rules that nobody remembers approving.' },
        ] },
        { t: 'narrate', text: 'Juno puts her scans of the stolen charter on your screen. The guild’s statute book, its *mariegola*, is written entirely in riddles.' },
        { t: 'say', who: 'grant', text: 'Venetian guilds kept their statutes in books called mariegole. This one is a puzzle box. And riddles, Rook, are just badly written business rules. Let’s rewrite them.' },
      ],
    },
  ],
}
export default level
