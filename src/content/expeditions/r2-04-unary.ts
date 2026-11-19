import type { Level, TableData } from '../../expedition/types'

const STAFF: TableData = {
  caption: 'Staff: the vault’s copy of the DreamHome ledger',
  head: ['staffNo', 'fName', 'lName', 'position', 'sex', 'DOB', 'salary', 'branchNo'],
  rows: [
    ['SL21', 'John', 'White', 'Manager', 'M', '1945-10-01', 30000, 'B005'],
    ['SG37', 'Ann', 'Beech', 'Assistant', 'F', '1960-11-10', 12000, 'B003'],
    ['SG14', 'David', 'Ford', 'Supervisor', 'M', '1958-03-24', 18000, 'B003'],
    ['SA9', 'Mary', 'Howe', 'Assistant', 'F', '1970-02-19', 9000, 'B007'],
    ['SG5', 'Susan', 'Brand', 'Manager', 'F', '1940-06-03', 24000, 'B003'],
    ['SL41', 'Julie', 'Lee', 'Assistant', 'F', '1965-06-13', 9000, 'B005'],
  ],
}

const STAFF_SEL: TableData = {
  caption: 'σ salary > 10000 (Staff): 4 tuples, still all 8 attributes',
  head: ['staffNo', 'fName', 'lName', 'position', 'sex', 'DOB', 'salary', 'branchNo'],
  rows: [
    ['SL21', 'John', 'White', 'Manager', 'M', '1945-10-01', 30000, 'B005'],
    ['SG37', 'Ann', 'Beech', 'Assistant', 'F', '1960-11-10', 12000, 'B003'],
    ['SG14', 'David', 'Ford', 'Supervisor', 'M', '1958-03-24', 18000, 'B003'],
    ['SG5', 'Susan', 'Brand', 'Manager', 'F', '1940-06-03', 24000, 'B003'],
  ],
}

const STAFF_PROJ: TableData = {
  caption: 'π staffNo, fName, lName, salary (Staff): all 6 tuples, 4 attributes',
  head: ['staffNo', 'fName', 'lName', 'salary'],
  rows: [
    ['SL21', 'John', 'White', 30000],
    ['SG37', 'Ann', 'Beech', 12000],
    ['SG14', 'David', 'Ford', 18000],
    ['SA9', 'Mary', 'Howe', 9000],
    ['SG5', 'Susan', 'Brand', 24000],
    ['SL41', 'Julie', 'Lee', 9000],
  ],
}

const POSITIONS: TableData = {
  caption: 'π position (Staff): 3 tuples, not 6',
  head: ['position'],
  rows: [['Manager'], ['Assistant'], ['Supervisor']],
}

const PROPERTY: TableData = {
  caption: 'PropertyForRent: the vault’s copy',
  head: ['propertyNo', 'street', 'city', 'postcode', 'type', 'rooms', 'rent', 'ownerNo', 'staffNo', 'branchNo'],
  rows: [
    ['PA14', '16 Holhead', 'Aberdeen', 'AB7 5SU', 'House', 6, 650, 'CO46', 'SA9', 'B007'],
    ['PL94', '6 Argyll St', 'London', 'NW2', 'Flat', 4, 400, 'CO87', 'SL41', 'B005'],
    ['PG4', '6 Lawrence St', 'Glasgow', 'G11 9QX', 'Flat', 3, 350, 'CO40', null, 'B003'],
    ['PG36', '2 Manor Rd', 'Glasgow', 'G32 4QX', 'Flat', 3, 375, 'CO93', 'SG37', 'B003'],
    ['PG21', '18 Dale Rd', 'Glasgow', 'G12', 'House', 5, 600, 'CO87', 'SG37', 'B003'],
    ['PG16', '5 Novar Dr', 'Glasgow', 'G12 9AX', 'Flat', 4, 450, 'CO93', 'SG14', 'B003'],
  ],
}

const CITY_ROOMS: TableData = {
  caption: 'π city, rooms (PropertyForRent): 5 tuples (PG4 and PG36 merged)',
  head: ['city', 'rooms'],
  rows: [['Aberdeen', 6], ['London', 4], ['Glasgow', 3], ['Glasgow', 5], ['Glasgow', 4]],
}

const EMPLOYEE: TableData = {
  caption: 'Employee: the guild roster, copied into the vault',
  head: ['EmpNum', 'EmpName', 'DeptNum', 'Salary'],
  rows: [
    ['E1', 'Lopez', 'D1', 60000],
    ['E2', 'Chang', 'D1', 55000],
    ['E3', 'Smith', 'D2', 36000],
    ['E4', 'Ali', 'D2', 48000],
  ],
}

const NEST_FAIL = `σ[salary > 20000](π[fName, lName](Staff))

π fName, lName (Staff)    →  6 tuples, attributes: fName, lName
σ salary > 20000 ( … )    →  error: no attribute “salary”. Available: fName, lName.`

const level: Level = {
  id: 'x-r2-unary', realm: 'r2', order: 4, lesson: 'r2-unary', topic: 'unary',
  title: 'Selection (σ) and projection (π)',
  summary: 'The Ledger Vault’s two unary gates: σ keeps the tuples that satisfy a predicate (a horizontal subset, every attribute kept), compound predicates with ∧, ∨, ¬ and parentheses, π keeps the named attributes in order with duplicates eliminated (a vertical subset), and nesting σ inside π, with SQL’s WHERE and SELECT DISTINCT.',
  sublevels: [
    {
      id: 'r2-4-1', title: 'The Quarantine Grille', goal: 'Use σ to take a horizontal subset: only the tuples that satisfy a predicate, each with all its attributes', scene: 'venice',
      beats: [
        { t: 'scene', scene: 'venice', caption: 'THE LEDGER VAULT · THE σ GATE · 12:55 AM' },
        { t: 'narrate', text: 'The seal door booms shut behind you. A flooded channel runs between the ledger shelves to the two inner gates. The nearer is a grille of bronze bars stamped σ. Behind it, on a rack, hang six bronze plates: the six tuples of the Staff ledger.' },
        { t: 'say', who: 'juno', text: 'Juno on comms. Recap from the seal chamber: five fundamental operations, and only two are unary, σ and π. This gate is σ. Bronze bars, ledger plates, a slot for a condition… it’s a filter.' },
        { t: 'say', who: 'grant', text: 'Venice knew filters. In 1423 it set up a permanent plague hospital on a lagoon island, and later made ships from infected ports wait forty days, quaranta giorni. Hence the word quarantine.' },
        { t: 'say', who: 'grant', text: 'Every arriving ship was judged against one condition, and if it held, the whole ship waited: crew, cargo and all. Selection runs one test on every tuple and copies out each tuple that passes, whole.' },
        { t: 'say', who: 'archivist', text: 'Seeker. The grille bears a condition, and every tuple of the ledger will be tested against it. Each that satisfies it is copied out whole, with all it carries. The rest are left out of the result.' },
        { t: 'pick', who: 'archivist', prompt: 'The inscription reads **σ salary > 10000 (Staff)**. Click every tuple that passes the grille.', table: STAFF, mode: 'rows', answer: [0, 1, 2, 4],
          explain: 'SL21 (30000), SG37 (12000), SG14 (18000) and SG5 (24000) satisfy salary > 10000. SA9 and SL41 earn 9000 each: the predicate is false for them, so they are discarded.',
          after: { kind: 'table', table: STAFF_SEL } },
        { t: 'choice', who: 'grant', prompt: 'Four plates glow behind the bars. What does the result relation **σ salary > 10000 (Staff)** look like?', options: [
          { text: '4 tuples, each still carrying all 8 Staff attributes', correct: true, reply: 'Right. Selection cuts rows, never columns. The four matching tuples keep all eight attributes: a horizontal subset of Staff.' },
          { text: '4 tuples with only the salary attribute, since salary is in the predicate', reply: 'Naming salary in the predicate does not keep only salary. Choosing attributes is projection’s job; σ keeps every attribute.' },
          { text: 'All 6 tuples, plus a new true/false attribute showing who passed', reply: 'σ adds no attributes and marks nothing. Tuples that fail the predicate are simply not in the result.' },
          { text: '2 tuples: SA9 and SL41', reply: 'Those are the two that fail. σ keeps the tuples that satisfy the predicate and discards the rest.' },
        ] },
        { t: 'journal', title: 'Selection (σ): a horizontal subset', md: `
## Two unary operations
**Selection** and **Projection** are **unary** operations: each works on a **single relation R**. The lecture defines R over the attributes A = (a1, a2, …, aN). Selection chooses among R’s **tuples**; projection, deeper in the vault, chooses among R’s **attributes**.

## Selection (or Restriction)
:::def Selection
**σ predicate (R)** works on a single relation R and defines a relation that contains **only those tuples of R that satisfy the specified condition (predicate)**.
:::

- Selection **keeps the tuples that match the predicate and discards the rest**.
- Every tuple it keeps arrives with **all** of its attributes.
- The result is a **horizontal subset** of R: whole rows, possibly fewer of them.
- The predicate tests the **values** inside each tuple, never its position. The order of tuples in a relation has no significance (World 1), so “the first four rows” is not a predicate.
- Like every algebra operation, it defines a **new** relation. R itself is not changed.

| Name | Where you meet it |
|---|---|
| **Selection** (σ) | The lecture: “Unary Operations: Selection (or Restriction)” |
| **Restriction** | The lecture’s other name for the same operation |
| **Restrict** | The Relational Operators handout: it “can be used to list all rows of a table or some subset of rows that match a specified criterion”, yields “a horizontal subset of a table”, and “is also referred to as a select operation”. With Project and Join, it is one of the three most commonly used operations |

## Worked example
*List all staff with a salary greater than 10000.* The **input relation** is Staff; the **predicate** is salary > 10000.

**σ salary > 10000 (Staff)**

| staffNo | fName | lName | position | sex | DOB | salary | branchNo |
|---|---|---|---|---|---|---|---|
| SL21 | John | White | Manager | M | 1945-10-01 | 30000 | B005 |
| SG37 | Ann | Beech | Assistant | F | 1960-11-10 | 12000 | B003 |
| SG14 | David | Ford | Supervisor | M | 1958-03-24 | 18000 | B003 |
| SG5 | Susan | Brand | Manager | F | 1940-06-03 | 24000 | B003 |

Mary Howe (SA9) and Julie Lee (SL41) earn 9000, so the predicate is false for them and they are discarded. The four matching tuples keep **all eight** Staff attributes.

## The shape of a selection
| | Input: Staff | Output: σ salary > 10000 (Staff) |
|---|---|---|
| Degree (number of attributes) | 8 | **8**: σ never removes attributes |
| Cardinality (number of tuples) | 6 | **4**: a selection returns anything from 0 tuples up to all of R’s |

## Typing it in the vault
The lecture writes the predicate as a subscript; the vault’s lecterns take it in square brackets: \`σ[salary > 10000](Staff)\`. Numbers are written bare, and **text constants go in single quotes**, as in \`σ[position = 'Manager'](Staff)\`.

:::exam
Define selection precisely: it produces a relation containing **only those tuples of R that satisfy the predicate**, a **horizontal subset** with **every attribute kept**. In a worked answer, name the input relation and the predicate, then list the result tuples.
:::
` },
        { t: 'ra', who: 'archivist', prompt: "A second inscription glows beneath the first. Carve your own selection: list every member of staff who works at branch **'B003'**, with all their attributes. Text constants go in single quotes.",
          starter: 'σ[ ](Staff)',
          solution: "σ[branchNo = 'B003'](Staff)",
          explain: 'Ann Beech, David Ford and Susan Brand: degree 8, cardinality 3. The same eight attributes as Staff, fewer tuples: a horizontal subset, built in one statement.' },
        { t: 'narrate', text: 'The grille lifts. A fresh bronze tablet slides out of a slot in the wall, carrying only the chosen lines. On the rack, all six original plates still hang exactly where they were.' },
        { t: 'say', who: 'rook', text: 'So σ writes out a new list of who passed. The plates that failed don’t go anywhere.' },
        { t: 'narrate', text: 'An engine purrs behind you. Silas Vane’s black launch glides up the channel, two Syndicate divers crouched in its stern.' },
        { t: 'say', who: 'vane', text: 'Conditions, Rook? Tedious. My divers will simply pry the top four plates off that rack. The same four people, and no predicate required.' },
        { t: 'choice', who: 'grant', prompt: 'Vane wants **“the first four tuples”** instead of a condition. What is wrong with that as a selection?', options: [
          { text: 'σ keeps the tuples that satisfy a predicate on their attribute values. A relation’s tuples have no order, so “the first four” is not a condition on the tuples at all', correct: true, reply: 'Exactly. Rehang the plates and his “top four” changes. A predicate such as salary > 10000 picks the same tuples however the ledger is arranged.' },
          { text: 'Nothing: the top four plates are the right four people', reply: 'Look again. The top four include Mary Howe on 9000 and miss Susan Brand on 24000. And even a lucky match would prove nothing, because tuple order has no significance.' },
          { text: 'Taking tuples by position is projection, not selection', reply: 'Projection chooses attributes, not tuples. Neither operation picks tuples by position.' },
          { text: 'It works, as long as he sorts the plates by salary first', reply: 'Sorting doesn’t help: a relation is a set, so its tuples have no order to rely on. Selection needs a predicate, such as salary > 10000, that each tuple satisfies or fails, whatever the order.' },
        ] },
        { t: 'fill', who: 'archivist', prompt: 'The divers’ crowbars bounce off the bronze. One line is engraved along the top of the rack, copied from the Relational Operators handout, which calls σ **Restrict**: “Restrict yields a ______ subset of a table.” Type the missing word.',
          accept: ['horizontal', 'horizontal subset', 'a horizontal subset'], placeholder: 'One word',
          explain: 'Horizontal: σ slices across the table and keeps whole rows. The handout adds that Restrict can list all rows of a table or some subset that matches a criterion, and that it is also called a select operation. The vertical one, projection, waits ahead.' },
        { t: 'narrate', text: 'Vane’s launch backs off into the dark. Ahead, a second grille rises from the water, studded with three bronze levers, and lagoon water begins to spurt around its hinges.' },
      ],
    },
    {
      id: 'r2-4-2', title: 'Three Levers', goal: 'Build σ predicates from comparisons with AND (∧), OR (∨), NOT (¬) and parentheses, and predict exactly which tuples they keep', scene: 'venice',
      beats: [
        { t: 'scene', scene: 'venice', caption: 'THE LEDGER VAULT · THE GRILLE OF LEVERS · 1:01 AM' },
        { t: 'narrate', text: 'Up close, the second grille’s three levers are marked ∧, ∨ and ¬. The spurts around its hinges have become a steady pour, and cold water swirls about your boots.' },
        { t: 'say', who: 'juno', text: 'Bad news. Vane’s people have opened a sluice from the lagoon, and the vault is filling. Water plus old ink means smudged ledgers. Every value, gone.' },
        { t: 'say', who: 'vane', text: 'Not gone, Juno. NULL. A clean, honest nothing in every cell. The lagoon is merely doing my filing.' },
        { t: 'say', who: 'grant', text: 'Then we work fast, and we word our conditions carefully. In 1297 Venice passed the Serrata, the ‘closing’ of its Great Council. Over the following decades its seats became hereditary.' },
        { t: 'say', who: 'vane', text: 'The ‘closing’! Your precious closure property, Doctor. Even the Venetians understood it.' },
        { t: 'say', who: 'grant', text: 'Wrong lesson, Silas. The Serrata worked like a selection: a test applied to every family, keeping some and leaving out the rest. Closure means each operation outputs a relation that can feed the next.' },
        { t: 'ra', who: 'archivist', prompt: "The ∧ lever. Keep the staff whose salary is **greater than 10000** AND whose sex is **'F'**. The first comparison is carved for you; add the second after AND.",
          starter: 'σ[salary > 10000 AND ](Staff)',
          solution: "σ[salary > 10000 AND sex = 'F'](Staff)",
          explain: "SG37 Ann Beech (12000) and SG5 Susan Brand (24000). John White and David Ford pass the salary test but fail sex = 'F'; Mary Howe and Julie Lee fail the salary test. With AND, both comparisons must be true for the same tuple." },
        { t: 'journal', title: 'Building a predicate', md: `
## The predicate
A **predicate** is a condition that is tested against **each tuple of R** and comes out **true or false**. σ keeps exactly the tuples for which it is true.

- A simple predicate compares an **attribute of R** with a value, using a comparison operator: **=**, **≠**, **<**, **≤**, **>** or **≥**. The vault accepts the symbols, or <>, <= and >=.
- Compare like with like: salary with a number, position with a job title. That is what domains (World 1) are for: comparing a street with a phone number is nonsense.
- A predicate can only use **R’s own attributes**. Staff holds branchNo but no city, so **σ city = 'Glasgow' (Staff)** is not a valid selection.

## Compound predicates
More complex predicates are formed using **AND (∧)**, **OR (∨)** and **NOT (¬)**.

| Connective | A tuple is kept when… | Example on Staff | Tuples kept |
|---|---|---|---|
| AND (∧) | **both** conditions are true | salary > 10000 ∧ sex = 'F' | SG37, SG5 |
| OR (∨) | **at least one** condition is true | position = 'Supervisor' ∨ salary > 25000 | SL21, SG14 |
| NOT (¬) | the condition is **false** | ¬ (position = 'Assistant') | SL21, SG14, SG5 |

:::warn Order of evaluation
**NOT** is applied first, then **AND**, then **OR**, much as × comes before + in arithmetic. Whenever you mix AND and OR, add **parentheses** so the predicate says exactly what you mean.
:::

## Two selections, or one?
Closure lets one selection feed another, and a selection of a selection keeps the same tuples as **one** selection whose predicate joins both conditions with AND. **σ salary > 10000 (σ sex = 'F' (Staff))** and **σ salary > 10000 ∧ sex = 'F' (Staff)** both give Ann Beech and Susan Brand.

## The course’s other examples
- **The handout’s Employee table.** Restrict “can be used to list all rows of a table or some subset of rows that match a specified criterion”, and “the criterion specified may be a compound condition”. Two selections on that table: **σ DeptNum = 'D1' (Employee)** gives 2 rows (Lopez and Chang), and the compound **σ DeptNum = 'D1' ∧ Salary < 58000 (Employee)** gives 1 row (Chang).
- **The supplementary note.** For Student(Name, Age, Dept), **σ Age > 21 ∧ Dept = 'CS' (Student)** returns all students who are older than 21 **and** belong to the Computer Science department. Selection is “particularly useful for narrowing down large datasets to only those rows relevant to a query”. The note writes the condition as θ, as in σθ (R); the slides write σ predicate (R). Same operation.

## All, some or none
| Predicate on Staff | Tuples kept |
|---|---|
| salary ≥ 9000 | **all 6**: restrict can list every row of a table |
| sex = 'M' | **some**: SL21 and SG14 |
| salary > 40000 | **none**: an **empty relation**, which is still a relation |

## In the vault and in SQL
Type the connectives as words or as symbols: \`σ[salary > 10000 AND sex = 'F'](Staff)\` or \`σ[salary > 10000 ∧ sex = 'F'](Staff)\`. In SQL, σ’s predicate becomes the **WHERE** clause:

\`\`\`sql
SELECT *
FROM   Staff
WHERE  salary > 10000 AND sex = 'F';
\`\`\`

:::exam
For a compound selection, write explicit **parentheses** wherever AND and OR mix, then test the predicate on one tuple that should pass and one that should fail.
:::
` },
        { t: 'pick', who: 'grant', prompt: "The ∨ lever is engraved **σ position = 'Manager' ∨ salary < 10000 (Staff)**. Click every tuple it keeps.", table: STAFF, mode: 'rows', answer: [0, 3, 4, 5],
          explain: 'SL21 and SG5 are Managers; SA9 and SL41 earn 9000, which is under 10000. With OR, one true comparison is enough. SG37 and SG14 fail both, so they are discarded.' },
        { t: 'say', who: 'vane', text: "Allow me. I want the managers and the assistants, so: σ position = 'Manager' ∧ position = 'Assistant' (Staff). Obviously." },
        { t: 'choice', who: 'juno', timer: 15, prompt: "Vane hauls on the ∧ lever. Quick: what does **σ position = 'Manager' ∧ position = 'Assistant' (Staff)** return?", options: [
          { text: 'An empty relation: no single tuple can be a Manager and an Assistant at once', correct: true, reply: 'Right! Nothing passes, and the grille stays shut on him. “Managers and assistants” in English means a tuple that is either one, so the predicate needs ∨.' },
          { text: 'The 2 Managers and the 3 Assistants', reply: 'That is what he meant, but ∧ demands that both comparisons be true for the same tuple. Nobody holds two positions.' },
          { text: 'Only the 2 Managers, because the first comparison wins', reply: 'There is no “first one wins”. With ∧, every tuple must satisfy both comparisons.' },
          { text: 'An error: a predicate may not mention the same attribute twice', reply: 'Mentioning an attribute twice is perfectly legal. This predicate is simply never true.' },
        ] },
        { t: 'say', who: 'rook', text: 'Note to self: when English says “and”, the predicate might need OR.' },
        { t: 'pick', who: 'archivist', prompt: 'The ¬ lever is engraved **σ ¬ (salary > 10000) (Staff)**. Click every tuple it keeps.', table: STAFF, mode: 'rows', answer: [3, 5],
          explain: 'SA9 Mary Howe and SL41 Julie Lee, the two on 9000. NOT keeps a tuple exactly when the condition inside it is false, so this lever keeps precisely the tuples the first grille turned away. Between them, the two grilles account for all six tuples of Staff.' },
        { t: 'ra', who: 'juno', prompt: "My turn, and I blew it. I wanted the **Managers and Supervisors who work at branch 'B003'** and dictated the predicate below in a hurry. Evaluate it, see who slips through, then add parentheses so the branch test applies to both positions.",
          starter: "σ[position = 'Manager' OR position = 'Supervisor' AND branchNo = 'B003'](Staff)",
          solution: "σ[(position = 'Manager' OR position = 'Supervisor') AND branchNo = 'B003'](Staff)",
          explain: 'SG14 David Ford and SG5 Susan Brand. Without parentheses, AND is applied before OR, so the predicate meant Manager OR (Supervisor AND B003) and let John White of B005 through. The parentheses make OR happen first; AND then applies the branch test to the whole group.' },
        { t: 'ra', who: 'archivist', prompt: "The guild roster hangs from the last bar. **Restrict** Employee to the members of department **'D2'** who earn **more than 40000**: one compound condition.", visual: { kind: 'table', table: EMPLOYEE },
          solution: "σ[DeptNum = 'D2' AND Salary > 40000](Employee)",
          explain: 'One tuple: E4 Ali, D2, 48000. Smith is in D2 but earns 36000. As the handout says, the criterion may be a compound condition, and the result is still a horizontal subset of Employee, with all four attributes kept.' },
        { t: 'sort', who: 'grant', prompt: 'The water is at your knees. The last lever wants each predicate on **Staff** sorted by how many of its six tuples it keeps.', bins: ['Keeps all 6 tuples', 'Keeps some of them', 'Keeps none: an empty relation'], items: [
          { text: 'salary > 0', bin: 0 },
          { text: "sex = 'M' ∨ sex = 'F'", bin: 0 },
          { text: "branchNo = 'B003'", bin: 1 },
          { text: "¬ (position = 'Supervisor')", bin: 1 },
          { text: 'salary > 50000', bin: 2 },
          { text: "position = 'Manager' ∧ position = 'Assistant'", bin: 2 },
        ], explain: 'Every salary is positive and every sex is M or F, so those two keep all six: restrict can list all rows of a table. B003 has three staff, and five of the six are not Supervisors. Nobody earns over 50000 and nobody holds two positions, so those return an empty relation, which is still a relation.' },
        { t: 'narrate', text: 'The last lever drops. The grille rises with a shriek of bronze and you wade through, the water now at your waist. Ahead, a doorway stamped π glows above the flood.' },
      ],
    },
    {
      id: 'r2-4-3', title: 'The Camera Obscura', goal: 'Use π to take a vertical subset: the named attributes, in the order named, with duplicate tuples eliminated', scene: 'venice',
      beats: [
        { t: 'scene', scene: 'venice', caption: 'THE LEDGER VAULT · THE π CHAMBER · 1:07 AM' },
        { t: 'narrate', text: 'Worn steps carry you up out of the flood, through the π door, into a dry, round, pitch-dark room. The Staff ledger lies open on a lit lectern beneath a brass lens ringed by eight shutters, each etched with one attribute name. The far wall is a white screen.' },
        { t: 'say', who: 'grant', text: 'A camera obscura. Canaletto painted these canals in the 1700s, and a camera obscura said to have been his is kept in the Museo Correr: a box whose lens throws the view onto a screen, ready to trace.' },
        { t: 'say', who: 'juno', text: 'Got it. Open a shutter and that attribute’s column shines on the screen; leave it shut and the column stays dark. Projection, with actual projecting.' },
        { t: 'say', who: 'archivist', text: 'Seeker. The grilles chose tuples. The lens chooses attributes, in the order you name them. And the screen never shows the same image twice.' },
        { t: 'pick', who: 'archivist', prompt: 'Etched on the rim of the lens is the lecture’s task: **Produce a list of salaries for all staff, showing only staffNo, fName, lName and salary.** Open those four shutters: click the four attributes.', table: STAFF, mode: 'cols', answer: [0, 1, 2, 6],
          explain: 'π staffNo, fName, lName, salary (Staff). Four columns shine; position, sex, DOB and branchNo stay dark. Every one of the six tuples still appears, cut down to four values: a vertical subset.',
          after: { kind: 'table', table: STAFF_PROJ } },
        { t: 'narrate', text: 'Vane squelches up the steps behind you, soaked to the knees. At Juno’s direction you close every shutter but one: position. On the screen, the images begin to slide together.' },
        { t: 'say', who: 'vane', text: 'Six members of staff, so six positions on your screen. Simple arithmetic, Doctor.' },
        { t: 'num', who: 'grant', prompt: 'Only the position shutter is open: **π position (Staff)**. Down the ledger, the six tuples read Manager, Assistant, Supervisor, Assistant, Manager, Assistant. How many tuples appear on the screen?', answer: 3, unit: 'tuples',
          explain: 'Three: Manager, Assistant and Supervisor. A relation is a set and never holds the same tuple twice, so projection eliminates the duplicates. Vane counted the rows of Staff, not the tuples of the result.',
          after: { kind: 'table', table: POSITIONS } },
        { t: 'say', who: 'grant', text: 'Examiners love that one, Rook. Count the distinct tuples of the result, not the rows you started with. Silas counted rows.' },
        { t: 'journal', title: 'Projection (π): a vertical subset', md: `
## Projection
:::def Projection
**π a1, …, an (R)** works on a single relation R and defines a relation that contains a **vertical subset** of R: it extracts the values of the **specified attributes**, in the **specified order**, and **eliminates duplicate tuples**.
:::

- Every attribute you do not name is **omitted**.
- The lecture draws a relation R(A, B, C) passing through **π A, C (R)**: column B is cut away, and A and C remain.
- The handout: the project operation “**extracts specified columns** from a table”. Its example, **π DeptNum (Department)**, yields D1, D2 and D3.
- The supplementary note: projection “focuses on **attributes rather than tuples**”, leaving only “**unique combinations** of the chosen attributes”. For R(Student, Course, Grade), **π Student, Course (R)** returns the student–course pairs, ignoring the grade. It is useful when you want to focus on certain attributes while disregarding others.

## Worked example
*Produce a list of salaries for all staff, showing only staffNo, fName, lName and salary.*

**π staffNo, fName, lName, salary (Staff)**

| staffNo | fName | lName | salary |
|---|---|---|---|
| SL21 | John | White | 30000 |
| SG37 | Ann | Beech | 12000 |
| SG14 | David | Ford | 18000 |
| SA9 | Mary | Howe | 9000 |
| SG5 | Susan | Brand | 24000 |
| SL41 | Julie | Lee | 9000 |

All other Staff attributes are omitted. All six tuples survive: Mary Howe and Julie Lee share a salary, but a duplicate means a **whole tuple** repeated, and each of these tuples has its own staffNo.

:::warn Duplicates disappear
Relations are sets. **π position (Staff)** returns **3 tuples** (Manager, Assistant, Supervisor), **not 6**. SQL keeps duplicates unless you write **SELECT DISTINCT**, which is one of the classic differences between SQL and the algebra.
:::

## Duplicates are whole tuples
Two result tuples merge only when they agree on **every** listed attribute. **π sex, position (Staff)** gives 4 tuples: (M, Manager), (F, Assistant), (M, Supervisor) and (F, Manager). Manager appears twice, once with M and once with F, because those tuples differ in sex.

:::tip When can π lose tuples?
Only when two tuples agree on every listed attribute. If the list contains a **candidate key** such as staffNo, no two tuples can agree, so π keeps every tuple. That is why the worked example still has six.
:::

## σ and π side by side
| | Selection σ | Projection π |
|---|---|---|
| Works on | one relation (unary) | one relation (unary) |
| Chooses | **tuples**: those that satisfy the predicate | **attributes**: those listed |
| Subset | horizontal | vertical |
| Degree of the result | the same as R’s | the number of attributes listed |
| Cardinality of the result | anything from 0 up to R’s | up to R’s; fewer when duplicates merge |

:::key Order: what it does and does not mean
π lays the attributes out **in the order you list them**, so π lName, fName (Staff) shows surnames first. World 1’s property still holds: **the order of attributes has no significance**, so both layouts carry the same facts. When a question asks for an order, give it that order.
:::

## Projection in SQL
The attribute list becomes the **SELECT list**. SQL results may hold duplicate rows, so SQL keeps them unless you add **DISTINCT**:

\`\`\`sql
SELECT position FROM Staff;            -- 6 rows: duplicates kept
SELECT DISTINCT position FROM Staff;   -- 3 rows: the same as π position (Staff)
\`\`\`

In the vault, type \`π[staffNo, fName, lName, salary](Staff)\`.

:::exam
“How many tuples are in π position (Staff)?” Count **distinct** values, not rows: **3**. Then give the reason (a relation is a set, so projection eliminates duplicates) and the SQL contrast (SELECT DISTINCT).
:::
` },
        { t: 'sql', who: 'juno', prompt: 'Vane counts the way SQL does, because SQL keeps duplicate rows. My starter lists the **city** of every branch and returns 5 rows. Make it list each city **once**, the way π city (Branch) would.', dataset: 'dreamhome',
          starter: 'SELECT city\nFROM Branch;',
          solution: 'SELECT DISTINCT city FROM Branch;',
          hint: 'Put DISTINCT straight after SELECT.',
          explain: 'Four rows: London, Aberdeen, Glasgow and Bristol. London appeared twice (B005 and B002) until DISTINCT removed the repeat. The algebra eliminates duplicates automatically; SQL does so only when you ask, one of the classic differences between them.' },
        { t: 'relic', title: 'Zloof’s Query-By-Example', year: '1975', text: 'In 1975 Moshé Zloof of IBM Research presented **Query-By-Example (QBE)**. Instead of typing a query, you filled in an empty skeleton of a table on the screen. A condition such as >10000 written under a column picked out the rows, and **P.** (for “print”) under a column put it in the output: selection and projection, by example.' },
        { t: 'show', who: 'grant', text: 'A second ledger for the lens: PropertyForRent, six properties and ten attributes.', visual: { kind: 'table', table: PROPERTY } },
        { t: 'num', who: 'archivist', prompt: 'Open two shutters, city then rooms: **π city, rooms (PropertyForRent)**. How many tuples appear on the screen?', answer: 5, unit: 'tuples',
          explain: '(Aberdeen, 6), (London, 4), (Glasgow, 3), (Glasgow, 5) and (Glasgow, 4). Only PG4 and PG36 agree on both values, (Glasgow, 3), so they merge. Glasgow still appears three times, because a duplicate must match on every listed attribute.',
          after: { kind: 'table', table: CITY_ROOMS } },
        { t: 'ra', who: 'juno', prompt: 'The guild’s roll-call board wants the roster laid out **DeptNum first, then EmpName**. Project Employee onto those two attributes, in that order.', visual: { kind: 'table', table: EMPLOYEE },
          solution: 'π[DeptNum, EmpName](Employee)',
          explain: 'Four tuples: (D1, Lopez), (D1, Chang), (D2, Smith) and (D2, Ali). Nothing merges, since no two members share both values. π lays attributes out in the order you name them: the same facts as π EmpName, DeptNum, but the board asked for departments first.' },
        { t: 'match', who: 'archivist', prompt: 'Six carved panels guard the exit. Match each description to its term.', pairs: [
          ['Horizontal subset: keeps the tuples that satisfy a predicate', 'Selection (σ)'],
          ['Vertical subset: keeps the chosen attributes, removes duplicates', 'Projection (π)'],
          ['A condition tested against each tuple, coming out true or false', 'Predicate'],
          ['Where σ’s predicate goes in SQL', 'The WHERE clause'],
          ['Where π’s attribute list goes in SQL', 'The SELECT list'],
          ['What SQL must add to eliminate duplicate rows, as π always does', 'DISTINCT'],
        ], explain: 'Selection takes rows (a horizontal subset) and projection takes columns (a vertical subset), each from a single relation. The predicate is the true-or-false test σ applies to every tuple. In SQL the predicate goes in WHERE, the attribute list goes in the SELECT list, and DISTINCT does the duplicate elimination that π always performs.' },
        { t: 'narrate', text: 'The lens flares white, and the screen grinds aside. Beyond it comes the roar of water: a sluice chamber, where the lagoon is still pouring in.' },
      ],
    },
    {
      id: 'r2-4-4', title: 'Rows, Then Columns', goal: 'Nest σ inside π (closure in action), keep the attributes a predicate needs, and translate σ and π into SQL', scene: 'venice',
      beats: [
        { t: 'scene', scene: 'venice', caption: 'THE LEDGER VAULT · THE SLUICE CHAMBER · 1:13 AM' },
        { t: 'narrate', text: 'A narrow stone bridge crosses a chamber where the lagoon thunders in through an open sluice. On the bridge stands a bronze valve wheel with two rings: an inner ring stamped σ, an outer ring stamped π.' },
        { t: 'say', who: 'juno', text: 'Modern Venice fights high tides with MOSE: 78 steel gates across the lagoon inlets, first raised for real on 3 October 2020. This vault has one bronze valve, and Vane opened it. Close it, Rook.' },
        { t: 'say', who: 'archivist', text: 'Seeker. The inner ring turns first. What σ yields, π receives. Name both in a single expression.' },
        { t: 'sort', who: 'grant', prompt: 'Before you touch the wheel, sort the requests chiselled into its rim. Which operation does each one need?', bins: ['σ only', 'π only', 'Both: π applied to a σ'], items: [
          { text: 'Every Staff tuple with a salary above 10000, all attributes kept', bin: 0 },
          { text: 'From Student(Name, Age, Dept): every student older than 21 in CS, with all their details', bin: 0 },
          { text: 'Only the staffNo, fName, lName and salary of every member of staff', bin: 1 },
          { text: 'From R(Student, Course, Grade): the student–course pairs, ignoring the grade', bin: 1 },
          { text: 'The first and last names of the managers', bin: 2 },
          { text: 'The EmpName of every guild member in department D1', bin: 2 },
        ], explain: 'Certain tuples with all their attributes is a selection. Certain attributes of every tuple is a projection. Certain attributes of certain tuples needs both: σ picks the rows, then π picks the columns.' },
        { t: 'ra', who: 'archivist', prompt: "The inner ring’s inscription: **the names of the managers**. Nest **σ position = 'Manager'** inside a projection onto **fName, lName**, in that order.",
          solution: "π[fName, lName](σ[position = 'Manager'](Staff))",
          explain: 'John White and Susan Brand. The inner σ produced a relation of 2 tuples with all 8 attributes; π consumed it and kept 2 attributes. The inner ring locks: closure in action.' },
        { t: 'journal', title: 'Nesting σ and π', md: `
## Closure in action
Because σ outputs a relation, that relation can be the input to π. *Names of managers:*

**π fName, lName (σ position = 'Manager' (Staff))**

\`\`\`text
Staff                           6 tuples, 8 attributes
   ↓  σ position = 'Manager'    keep the rows
result relation                 2 tuples, 8 attributes   (SL21, SG5)
   ↓  π fName, lName            keep the columns
result relation                 2 tuples, 2 attributes   (John White, Susan Brand)
\`\`\`

The inner σ produces a relation; π consumes it. Read a nested expression **inside out**: the innermost operation runs first.

## Rows first, then columns
- **Select first, then project.** σ needs the attributes named in its predicate, so let it run while every attribute is still there. Then π cuts the columns.
- **π fName, lName (σ position = 'Manager' (Staff))** works. **σ position = 'Manager' (π fName, lName (Staff))** does not: position has been projected away before the selection needs it.
- Projecting first is safe only if the inner π keeps **every attribute a later step needs**, with a final π at the end: π fName, lName (σ position = 'Manager' (π fName, lName, position (Staff))) gives the same two names.
- σ takes a **predicate**; π takes a **list of attributes**. Swapping them, as in σ fName, lName (…), does not give a valid expression.

## Duplicates can merge after a selection
π can merge tuples that σ kept. In **π sex (σ salary > 10000 (Staff))**, σ keeps four tuples, and π leaves just two: M and F.

## From algebra to SQL
| Algebra | SQL |
|---|---|
| the relation R | FROM R |
| σ predicate | WHERE predicate |
| π attribute list | SELECT attribute list (add DISTINCT to eliminate duplicates) |

\`\`\`sql
-- π fName, lName (σ position = 'Manager' (Staff))
SELECT fName, lName
FROM   Staff
WHERE  position = 'Manager';
\`\`\`

:::warn σ is not SQL’s SELECT
SQL’s **SELECT list** does projection’s job. The selection’s job is done by **WHERE**.
:::

## Summary
| Operation | Notation | Function |
|---|---|---|
| Selection | σ predicate (R) | Produces a relation that contains only those tuples of R that satisfy the specified predicate |
| Projection | π a1, …, an (R) | Produces a relation that contains a vertical subset of R, extracting the values of specified attributes and eliminating duplicates |

:::exam
“Write a relational algebra expression for…”: find the **rows** wanted (σ predicate), then the **columns** wanted (π list), and nest them as **π list (σ predicate (R))**. Check that every attribute the predicate uses still exists where σ runs, and list attributes in the order the question asks.
:::

:::key One relation at a time
Selection and Projection **extract information from only one relation**. Many questions need information from several relations, and that calls for the **binary** operations.
:::
` },
        { t: 'narrate', text: 'The inner ring clicks home, but the outer ring jams. Vane steps onto the far end of the bridge, dripping and smiling.' },
        { t: 'say', who: 'vane', text: 'Allow me. The outer ring wants the staff who earn more than 20000, by name. So: σ salary > 20000 (π fName, lName (Staff)). Cut the columns first. Less to carry.' },
        { t: 'choice', who: 'grant', prompt: 'Which expression really lists the **first and last names of staff who earn more than 20000**?', options: [
          { text: 'π fName, lName (σ salary > 20000 (Staff))', correct: true, reply: 'Yes. Select first, while salary is still there, then project: John White and Susan Brand.' },
          { text: 'σ salary > 20000 (π fName, lName (Staff))', reply: 'Vane’s version. The inner π keeps only fName and lName, so salary is gone before σ needs it. The predicate has nothing to test.' },
          { text: 'σ fName, lName (π salary > 20000 (Staff))', reply: 'The symbols are swapped. σ takes a predicate and π takes a list of attributes, not the other way round.' },
          { text: 'π salary > 20000 (Staff)', reply: 'π takes a list of attributes, not a condition. And a projection never filters rows by a condition anyway: that is σ’s job.' },
        ], after: { kind: 'code', lang: 'text', code: NEST_FAIL } },
        { t: 'multi', who: 'juno', prompt: 'Vane’s rewrite failed. Which of these give **exactly the same relation** as **π fName, lName (σ salary > 20000 (Staff))**? Select all.', options: [
          'π fName, lName (σ salary > 20000 (π fName, lName, salary (Staff)))',
          'π fName, lName (σ salary > 20000 (π staffNo, fName, lName, salary (Staff)))',
          'π fName, lName (σ salary > 20000 (σ salary > 10000 (Staff)))',
          'σ salary > 20000 (π fName, lName (Staff))',
          'σ salary > 20000 (π fName, lName, salary (Staff))',
          'π fName, lName (σ salary > 20000 (π salary (Staff)))',
        ], answer: [0, 1, 2],
          explain: 'Keeping salary in an inner π and projecting again at the end is safe, and so is a second selection: σ salary > 10000 then σ salary > 20000 keeps the same tuples as σ salary > 20000 alone. σ over π fName, lName has lost salary; σ over π fName, lName, salary still carries salary as a third attribute; and π salary throws away the names the outer π needs.' },
        { t: 'ra', who: 'archivist', prompt: "The outer ring turns only for a list of **branchNo** values: every branch that employs at least one woman (**sex = 'F'**). Nest a selection inside a projection.",
          solution: "π[branchNo](σ[sex = 'F'](Staff))",
          explain: 'B003, B007 and B005. σ kept the four women (SG37, SA9, SG5 and SL41); π kept only branchNo, and the two B003 values, Ann Beech’s and Susan Brand’s, merged into one tuple. Four tuples in, three out.' },
        { t: 'narrate', text: 'The wheel spins free. With a long, grinding groan the sluice gate drops, the roar of the lagoon fades to a trickle, and the water begins to drain.' },
        { t: 'sql', who: 'grant', prompt: 'My exam habit, Rook: translate every expression into SQL. Write **π staffNo, fName, lName, salary (σ salary > 10000 (Staff))** as a query that returns those four columns.', dataset: 'dreamhome',
          starter: 'SELECT \nFROM Staff\nWHERE ',
          solution: 'SELECT staffNo, fName, lName, salary FROM Staff WHERE salary > 10000;',
          hint: 'π’s attribute list goes after SELECT; σ’s predicate goes after WHERE.',
          explain: 'SL21, SG37, SG14 and SG5, four columns each. π became the SELECT list, σ became WHERE and the relation became FROM. No DISTINCT is needed here: staffNo is in the list, so no two rows can be equal.' },
        { t: 'say', who: 'vane', text: "Very tidy. But while you turned wheels, I took what I came for: the Glasgow staff. σ city = 'Glasgow' (Staff). Arrivederci, Doctor." },
        { t: 'choice', who: 'juno', timer: 15, prompt: "Before he reaches his launch: what will **σ city = 'Glasgow' (Staff)** actually give him?", options: [
          { text: 'Nothing usable: Staff has no city attribute, so the predicate cannot be evaluated. City lives in Branch', correct: true, reply: 'He’s sailing off with an error message! A predicate can only use its relation’s own attributes, and Staff knows branchNo, not city.' },
          { text: 'The three staff at branch B003, the Glasgow branch', reply: 'B003 is in Glasgow, but only Branch knows that. Staff holds branchNo, not city, so this predicate cannot be tested on Staff at all.' },
          { text: 'Every member of staff, since none of them has a city to fail the test', reply: 'There is no city attribute to test, so the expression is not valid in the first place. Nobody passes by default.' },
          { text: 'An empty relation, because no Staff tuple has city = Glasgow', reply: 'An empty relation would mean the predicate was tested and failed on every tuple. Here it cannot even be tested: Staff has no city.' },
        ] },
        { t: 'narrate', text: 'Vane drops into his launch, moored below the bridge, and guns it down the draining channel. Beyond the sluice a long hall runs into the dark, and your torch finds bronze doors at its far end, each with two slots shaped like open ledgers.' },
        { t: 'say', who: 'grant', text: 'Selection and projection extract information from only one relation. Those doors want two ledgers at once, and no unary trick will open them. After him, Rook.' },
      ],
    },
  ],
}
export default level
