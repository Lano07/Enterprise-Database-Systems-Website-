import type { Level, TableData } from '../../expedition/types'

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

const VIEWING: TableData = {
  caption: 'Viewing: a DreamHome ledger, copied into the vault',
  head: ['clientNo', 'propertyNo', 'viewDate', 'comment'],
  rows: [
    ['CR56', 'PA14', '2013-05-24', 'too small'],
    ['CR76', 'PG4', '2013-04-20', 'too remote'],
    ['CR56', 'PG4', '2013-05-26', null],
    ['CR62', 'PA14', '2013-05-14', 'no dining room'],
    ['CR56', 'PG36', '2013-04-28', null],
  ],
}

const PRODUCT_FIRST10: TableData = {
  caption: 'π clientNo, fName, lName (Client) × π clientNo, propertyNo, comment (Viewing): the first 10 of its 20 tuples',
  head: ['Client.clientNo', 'fName', 'lName', 'Viewing.clientNo', 'propertyNo', 'comment'],
  rows: [
    ['CR76', 'John', 'Kay', 'CR56', 'PA14', 'too small'],
    ['CR76', 'John', 'Kay', 'CR76', 'PG4', 'too remote'],
    ['CR76', 'John', 'Kay', 'CR56', 'PG4', null],
    ['CR76', 'John', 'Kay', 'CR62', 'PA14', 'no dining room'],
    ['CR76', 'John', 'Kay', 'CR56', 'PG36', null],
    ['CR56', 'Aline', 'Stewart', 'CR56', 'PA14', 'too small'],
    ['CR56', 'Aline', 'Stewart', 'CR76', 'PG4', 'too remote'],
    ['CR56', 'Aline', 'Stewart', 'CR56', 'PG4', null],
    ['CR56', 'Aline', 'Stewart', 'CR62', 'PA14', 'no dining room'],
    ['CR56', 'Aline', 'Stewart', 'CR56', 'PG36', null],
  ],
}

const EMP_X_DEPT: TableData = {
  caption: 'Employee × Department, as the guild handout prints it: 4 × 3 = 12 tuples and 4 + 3 = 7 attributes (the two DeptNums prefixed)',
  head: ['EmpNum', 'EmpName', 'Employee.DeptNum', 'Salary', 'Department.DeptNum', 'DeptName', 'Budget'],
  rows: [
    ['E1', 'Lopez', 'D1', 60000, 'D1', 'Marketing', 500000],
    ['E1', 'Lopez', 'D1', 60000, 'D2', 'Production', 2000000],
    ['E1', 'Lopez', 'D1', 60000, 'D3', 'Research', 300000],
    ['E2', 'Chang', 'D1', 55000, 'D1', 'Marketing', 500000],
    ['E2', 'Chang', 'D1', 55000, 'D2', 'Production', 2000000],
    ['E2', 'Chang', 'D1', 55000, 'D3', 'Research', 300000],
    ['E3', 'Smith', 'D2', 36000, 'D1', 'Marketing', 500000],
    ['E3', 'Smith', 'D2', 36000, 'D2', 'Production', 2000000],
    ['E3', 'Smith', 'D2', 36000, 'D3', 'Research', 300000],
    ['E4', 'Ali', 'D2', 48000, 'D1', 'Marketing', 500000],
    ['E4', 'Ali', 'D2', 48000, 'D2', 'Production', 2000000],
    ['E4', 'Ali', 'D2', 48000, 'D3', 'Research', 300000],
  ],
}

const EMP_DEPT_PAIRS: TableData = {
  caption: 'σ Employee.DeptNum = Department.DeptNum (Employee × Department): 4 tuples, still 7 attributes',
  head: ['EmpNum', 'EmpName', 'Employee.DeptNum', 'Salary', 'Department.DeptNum', 'DeptName', 'Budget'],
  rows: [
    ['E1', 'Lopez', 'D1', 60000, 'D1', 'Marketing', 500000],
    ['E2', 'Chang', 'D1', 55000, 'D1', 'Marketing', 500000],
    ['E3', 'Smith', 'D2', 36000, 'D2', 'Production', 2000000],
    ['E4', 'Ali', 'D2', 48000, 'D2', 'Production', 2000000],
  ],
}

const SCHEMAS = `Branch (branchNo, street, city, postcode)
    4 attributes, 5 tuples

PropertyForRent (propertyNo, street, city, postcode, type,
                 rooms, rent, ownerNo, staffNo, branchNo)
    10 attributes, 6 tuples`

const FIRST_NAMES = `π fName (Staff)  :  John, Ann, David, Mary, Susan, Julie   (6 tuples)
π fName (Client) :  John, Aline, Mike, Mary                (4 tuples)`

const PRODUCT_OPERANDS = `
**π clientNo, fName, lName (Client)**: 4 tuples, 3 attributes

| clientNo | fName | lName |
|---|---|---|
| CR76 | John | Kay |
| CR56 | Aline | Stewart |
| CR74 | Mike | Ritchie |
| CR62 | Mary | Tregear |

**π clientNo, propertyNo, comment (Viewing)**: 5 tuples, 3 attributes

| clientNo | propertyNo | comment |
|---|---|---|
| CR56 | PA14 | too small |
| CR76 | PG4 | too remote |
| CR56 | PG4 | null |
| CR62 | PA14 | no dining room |
| CR56 | PG36 | null |
`

const level: Level = {
  id: 'x-r2-setops', realm: 'r2', order: 5, lesson: 'r2-setops', topic: 'setops',
  title: 'Union, set difference, intersection and Cartesian product',
  summary: 'Four doors deeper in the Ledger Vault: union-compatibility and projecting first, union with at most I + J tuples, set difference where the order of the operands matters, intersection and R ∩ S = R − (R − S), and the Cartesian product (I × J tuples, N + M attributes), whose meaningful pairs a selection keeps: exactly what a join does.',
  sublevels: [
    {
      id: 'r2-5-1', title: 'Two Slots, One Shape', goal: 'Test union-compatibility, project first, and take a union that eliminates duplicates', scene: 'venice',
      beats: [
        { t: 'scene', scene: 'venice', caption: 'THE LEDGER VAULT · THE GATE OF TWO SLOTS · 1:53 AM' },
        { t: 'narrate', text: 'You splash down the draining channel in Vane’s wake. The gate at its end is stamped ∪, with two ledger slots side by side, marked Branch and PropertyForRent. Through its bars, three more doors wait, stamped −, ∩ and ×.' },
        { t: 'say', who: 'archivist', text: 'σ and π question one ledger at a time, Seeker. These four seals question two at once. And three of them accept only ledgers of the same shape.' },
        { t: 'say', who: 'grant', text: 'Here is a question no single ledger can answer: in which cities does DreamHome do business at all, through a branch office or a property for rent? Branch knows some cities, PropertyForRent knows others.' },
        { t: 'say', who: 'grant', text: 'German merchants in Venice traded from their own fondaco beside the Rialto, rebuilt by 1508 and frescoed by Giorgione and the young Titian. Merge a German ledger with a Venetian one, and the columns had better match.' },
        { t: 'journal', title: 'Two ledgers at once: union-compatibility and union', md: `
## Binary set operations
**Selection** and **projection** extract information from only **one** relation. In many cases we need to **combine information from several relations**, so the algebra has four **binary, set-oriented** operations:

| Operation | Notation | Produces |
|---|---|---|
| Union | R ∪ S | The tuples in R, in S, or in both |
| Set difference | R − S | The tuples in R but not in S |
| Intersection | R ∩ S | The tuples in both R and S |
| Cartesian product | R × S | Every tuple of R paired with every tuple of S |

## Union-compatibility
:::def Union-compatible
**Union, set difference and intersection** require **union-compatible** relations: the **schemas must match**, meaning the **same number of attributes**, with corresponding attributes **from matching domains**.
:::

You usually **project first** to make two relations compatible. On the guild roster:

| Pair | Union-compatible? | Why |
|---|---|---|
| Employee and Department | No | 4 attributes against 3 |
| π DeptNum (Employee) and π DeptNum (Department) | Yes | One attribute each, both department numbers |
| π EmpName (Employee) and π Budget (Department) | No | One attribute each, but names and budgets come from different domains |

The Relational Operators handout calls such tables **type compatible**: tables that have **the same column heading**. Only the **shape** matters; the number of tuples never does.

## Union: R ∪ S
:::def Union
The union of R and S defines a relation that contains **all the tuples of R, or S, or both**, with **duplicate tuples eliminated**. R and S must be union-compatible.
:::

If R has **I** tuples and S has **J** tuples, their union is obtained by concatenating them into one relation with **at most I + J** tuples. It holds fewer whenever a tuple appears in both, because that tuple is kept only once.

*List all cities where there is either a branch office or a property for rent.* First project Branch and PropertyForRent over **city**. The projected relations are union-compatible, so they can be combined using union:

\`\`\`text
π city (Branch) ∪ π city (PropertyForRent)
\`\`\`

| π city (Branch) | π city (PropertyForRent) | Result |
|---|---|---|
| London | Aberdeen | London |
| Aberdeen | London | Aberdeen |
| Glasgow | Glasgow | Glasgow |
| Bristol | | Bristol |

I counts the **projected** relation: π city (Branch) has **4** tuples, not 5, because projection already removed the second London. So the union could hold up to 4 + 3 = 7 tuples, but London, Aberdeen and Glasgow appear in both, and the result has **4**.

The supplementary note adds a second picture: if R(Course) lists the courses offered by the CS department and S(Course) those offered by the Math department, **R ∪ S** is every course offered by **either** department. Union combines data from several sources into a single set.

:::tip Typing it at the lecterns
Write ∪, −, ∩ and × **between** two expressions, e.g. \`π[DeptNum](Employee) ∪ π[DeptNum](Department)\`. The lecterns read binary operations **left to right**, so put parentheses round any part that must happen first, e.g. \`π[branchNo](Branch) − (π[branchNo](Staff) ∪ π[branchNo](PropertyForRent))\`.
:::

:::tip In SQL
SQL’s UNION also eliminates duplicate rows (UNION ALL keeps them), just like the algebra.
:::

:::exam
For union-compatibility give **both** conditions: the same number of attributes and matching domains. Say that you **project first** to achieve it, and quote the bound: R ∪ S has **at most I + J** tuples, because duplicates are eliminated.
:::
` },
        { t: 'multi', who: 'archivist', prompt: 'Before the ∪ door opens, show the Order you can tell the shapes apart. Which pairs are **union-compatible**?', options: [
          'π city (Branch) and π city (PropertyForRent)',
          'Branch and PropertyForRent',
          'π fName, lName (Staff) and π fName, lName (Client)',
          'π city (Branch) and π salary (Staff)',
          'π clientNo, propertyNo (Viewing) and π clientNo (Client)',
          'π branchNo (Branch) and π branchNo (Staff)',
        ], answer: [0, 2, 5],
          explain: 'Compatible pairs have the same number of attributes **and** matching domains: city names with city names, (first name, last name) with (first name, last name), branch numbers with branch numbers. Branch and PropertyForRent have 4 and 10 attributes; the Viewing pair has 2 against 1; and π city (Branch) with π salary (Staff) has the right count, but city names are not salaries.' },
        { t: 'narrate', text: 'A hired clerk from Vane’s launch shoulders past you and rams two whole ledgers, Branch and PropertyForRent, into the slots. Bronze teeth bite, chew, and spit both back across the flagstones. Vane sighs from the bow.' },
        { t: 'say', who: 'vane', text: 'Temperamental door. A union is a union, Rook. Feed it both ledgers whole and stop fussing over shapes.' },
        { t: 'choice', who: 'grant', prompt: 'Why did the door spit out **Branch** and **PropertyForRent**?', visual: { kind: 'code', lang: 'text', code: SCHEMAS }, options: [
          { text: 'They are not union-compatible: Branch has 4 attributes and PropertyForRent has 10. Project both onto city first', correct: true, reply: 'Exactly. Union needs matching schemas. π city on each side gives two one-attribute relations of city names, and those the door will take.' },
          { text: 'Union accepts only relations with the same number of tuples', reply: 'The door never counts tuples: Branch has 5 and PropertyForRent 6, and that is fine. The schemas are what must match: the same number of attributes, from matching domains.' },
          { text: 'Union works only on relations with exactly one attribute', reply: 'Any matching shape will do. π fName, lName (Staff) ∪ π fName, lName (Client) is a perfectly good two-attribute union.' },
          { text: 'Nothing is wrong: the door is jammed', reply: 'The door works perfectly. Four attributes can never line up with ten, so no union of those two relations exists.' },
        ] },
        { t: 'say', who: 'rook', text: 'So the slots never count rows. They only check the shape.' },
        { t: 'ra', who: 'archivist', prompt: 'Then feed the ∪ door properly, Seeker. List every **city** where there is either a branch office or a property for rent: project both ledgers over city, then unite them.',
          starter: 'π[city](Branch) ∪ ',
          solution: 'π[city](Branch) ∪ π[city](PropertyForRent)',
          explain: 'London, Aberdeen, Glasgow and Bristol. π city (Branch) gave 4 tuples and π city (PropertyForRent) gave 3, so the union could have held 7. London, Aberdeen and Glasgow sit in both, and a union keeps each tuple once: 4 tuples.' },
        { t: 'num', who: 'juno', prompt: 'Juno is printing disguise badges and needs every first name in the archive. **π fName (Staff)** has 6 tuples and **π fName (Client)** has 4. How many tuples are in **π fName (Staff) ∪ π fName (Client)**?', visual: { kind: 'code', lang: 'text', code: FIRST_NAMES }, answer: 8, unit: 'tuples',
          explain: 'At most 6 + 4 = 10, but John and Mary are in both relations, and a union keeps each tuple once: 10 − 2 = 8 (John, Ann, David, Mary, Susan, Julie, Aline, Mike).' },
        { t: 'ra', who: 'archivist', prompt: 'The second seal wants a roll call of **everyone** named in the archive. Unite the **fName, lName** (in that order) of every member of Staff, every Client and every PrivateOwner.',
          solution: '(π[fName, lName](Staff) ∪ π[fName, lName](Client)) ∪ π[fName, lName](PrivateOwner)',
          explain: '14 people: 6 staff, 4 clients and 4 owners, the full I + J + K, because no complete (fName, lName) tuple appears twice. John White and John Kay share a first name, but tuples are compared whole, so both stay. And closure let the first union feed the second.' },
        { t: 'narrate', text: 'The ∪ door folds open like a ledger. The next door is sheathed in grey lead, and somewhere outside the walls an engine coughs into life on the canal.' },
      ],
    },
    {
      id: 'r2-5-2', title: 'Under the Leads', goal: 'Take the tuples in R but not in S, and explain why the operands cannot be swapped', scene: 'venice',
      beats: [
        { t: 'scene', scene: 'venice', caption: 'THE LEDGER VAULT · THE DOOR OF THE LEADS · 1:57 AM' },
        { t: 'narrate', text: 'The second door is sheathed in grey lead plates. Carved into it is a cramped cell under a sloping roof, a ragged hole cut through the ceiling, and two figures climbing out beneath the stars.' },
        { t: 'say', who: 'grant', text: 'The Piombi, the Leads: prison cells under the lead roof of the Doge’s Palace. On the night of 31 October 1756, Giacomo Casanova escaped through that roof with a fellow prisoner, Father Balbi.' },
        { t: 'say', who: 'juno', text: 'So picture the warden next morning: names on the roll, minus prisoners actually in a cell. Whoever’s left over got away. Officer Rook, that’s your next operation.' },
        { t: 'say', who: 'archivist', text: 'In one of its branch cities, Seeker, the Order kept an office but rented out no property at all. Name every such city.' },
        { t: 'journal', title: 'Set difference: R − S', md: `
:::def Set difference
The set difference operation defines a relation consisting of the tuples that are **in relation R, but not in S**. As with union, R and S must be **union-compatible**.
:::

The Relational Operators handout puts it the same way: **A MINUS B** is the set of all tuples belonging to A but **not** B. Difference returns **all the rows in one table that are not found in the other table**.

## The lecture’s example
*List all cities where there is a branch office but no properties for rent.* Project Branch and PropertyForRent over city to form union-compatible relations, then use set difference to obtain the required cities:

| π city (Branch) | Also in π city (PropertyForRent)? | Kept by the difference? |
|---|---|---|
| London | Yes | No |
| Aberdeen | Yes | No |
| Glasgow | Yes | No |
| Bristol | No | **Yes** |

\`\`\`text
π city (Branch) − π city (PropertyForRent)   →   Bristol
\`\`\`

The supplementary note’s version: if R(Course) lists all the courses offered by the CS department and S(Course) lists the graduate-level CS courses, **R − S** is the set of **undergraduate** CS courses. Difference finds what is **exclusive** to one relation.

## Three traps
1. **Order matters.** R − S keeps what R has and S lacks; S − R asks the opposite question. In general, **R − S ≠ S − R**.
2. **It is not arithmetic.** Nothing subtracts counts. The result is a relation holding the tuples of R that are not in S, and it may be an **empty relation** with zero tuples, which is still a relation, so closure holds.
3. **Listen for “no”, “never” and “but not”.** *Branches with no staff* is π branchNo (Branch) − π branchNo (Staff), which gives B004 and B002. The relation you keep from goes **first**; the relation you exclude goes **after** the minus.

:::tip In SQL
Standard SQL writes set difference as **EXCEPT**, and Oracle calls it **MINUS**. Like the algebra, both return each row only once.
:::

:::exam
Define R − S as the tuples in R but not in S, state that R and S must be **union-compatible**, quote **π city (Branch) − π city (PropertyForRent) = Bristol**, and point out that the operands cannot be swapped.
:::
` },
        { t: 'ra', who: 'archivist', prompt: 'Name the city: a branch office but **no** properties for rent. Project both ledgers over **city**, then take the difference.',
          solution: 'π[city](Branch) − π[city](PropertyForRent)',
          explain: 'Bristol. London, Aberdeen and Glasgow each have a property, so they are taken away; only Bristol (branch B004) survives. Both operands are one attribute of city names: union-compatible, as − requires.' },
        { t: 'say', who: 'vane', text: 'Difference is just subtraction, Doctor. Four branch cities minus three property cities: one city. Flip it round if you like. The answer will not change.' },
        { t: 'choice', who: 'grant', prompt: 'Vane says the order does not matter. What does **π city (PropertyForRent) − π city (Branch)** return?', options: [
          { text: 'An empty relation: every city with a property also has a branch, so nothing is left', correct: true, reply: 'Right. R − S and S − R ask different questions: one answers Bristol, the other answers nothing at all. And it is not subtraction of counts: an empty relation is still a relation, so closure holds.' },
          { text: 'Bristol, because difference works the same in both directions', reply: 'Bristol is not even in π city (PropertyForRent), so it cannot survive a difference that starts there. Order matters.' },
          { text: 'Minus one city: 3 − 4', reply: 'Set difference is not arithmetic on counts, and no relation holds −1 tuples. It keeps the tuples of the first relation that are missing from the second: here, none.' },
          { text: 'An error, because the operands are in the wrong order', reply: 'The expression is perfectly legal: both sides are union-compatible either way round. It simply returns an empty relation.' },
        ], after: { kind: 'code', lang: 'text', code: 'π city (Branch) − π city (PropertyForRent)   →  Bristol          (1 tuple)\nπ city (PropertyForRent) − π city (Branch)   →  empty relation   (0 tuples)' } },
        { t: 'say', who: 'rook', text: 'So R − S has a direction. Swap the operands and I am asking a different question.' },
        { t: 'say', who: 'juno', text: 'Warden’s rule of thumb: when a question says “no”, “never” or “but not”, reach for the minus. The relation you keep from goes first; whatever you exclude goes after it.' },
        { t: 'match', who: 'juno', prompt: 'Five questions are chalked on the warden’s slate. Match each one to the difference that answers it.', pairs: [
          ['Properties that have never been viewed', 'π propertyNo (PropertyForRent) − π propertyNo (Viewing)'],
          ['Registered clients who have never viewed a property', 'π clientNo (Registration) − π clientNo (Viewing)'],
          ['Clients who have viewed a property but never registered', 'π clientNo (Viewing) − π clientNo (Registration)'],
          ['Departments with no employees', 'π DeptNum (Department) − π DeptNum (Employee)'],
          ['Staff who have registered no clients', 'π staffNo (Staff) − π staffNo (Registration)'],
        ], explain: 'Start from the relation the question is about, then subtract the one that must be excluded. Swapping the operands asks the opposite question: π clientNo (Viewing) − π clientNo (Registration) finds viewers who never registered, not registered clients who never viewed.' },
        { t: 'ra', who: 'archivist', prompt: 'The lead seal: list the **propertyNo** of every property that has **never** been viewed.', visual: { kind: 'table', table: VIEWING },
          solution: 'π[propertyNo](PropertyForRent) − π[propertyNo](Viewing)',
          explain: 'PL94, PG21 and PG16. PropertyForRent holds six properties; π propertyNo (Viewing) holds the three that were viewed (PA14, PG4 and PG36, each kept once). Remember those three unviewed properties: they matter again deeper in the vault.' },
        { t: 'narrate', text: 'Water slaps through a grating in the wall. Through the bars you glimpse the canal outside: Vane’s black launch, running without lights, racing for the vault’s far water gate.' },
        { t: 'choice', who: 'juno', timer: 15, prompt: 'The lead door is grinding shut! Its last tumbler asks: what must be true of R and S before **R − S** is allowed?', options: [
          { text: 'They must be union-compatible: the same number of attributes, from matching domains', correct: true, reply: 'Tumbler clicks! Like union and intersection, difference needs matching schemas.' },
          { text: 'S must be a subset of R', reply: 'No such rule. π city (PropertyForRent) − π city (Branch) is legal even though Bristol, in the second relation, is missing from the first.' },
          { text: 'They must have the same number of tuples', reply: 'Cardinality never matters. Schemas do.' },
          { text: 'Nothing: − works on any two relations', reply: 'Only × works on any two relations. ∪, − and ∩ all demand union-compatible operands.' },
        ] },
        { t: 'sql', who: 'juno', prompt: 'My laptop mirrors the vault in Oracle SQL. Say the slate’s second question in that dialect: return the **clientNo** of every client in **Registration** who does not appear in **Viewing**, using Oracle’s set-difference keyword.', dataset: 'dreamhome',
          starter: 'SELECT clientNo FROM Registration\n___\nSELECT clientNo FROM Viewing;',
          solution: 'SELECT clientNo FROM Registration MINUS SELECT clientNo FROM Viewing;',
          hint: 'Replace ___ with MINUS, Oracle’s name for set difference. Standard SQL calls it EXCEPT.',
          explain: 'CR74: Mike Ritchie registered at branch B003 but has never viewed a property. MINUS (EXCEPT in standard SQL) is the algebra’s −, and like the algebra it returns each row only once.' },
        { t: 'narrate', text: 'The lead door swings inward on groaning hinges. Beyond it waits a third door, carved as a little humpbacked bridge.' },
      ],
    },
    {
      id: 'r2-5-3', title: 'Common Ground', goal: 'Intersect two relations, compare whole tuples, and rebuild R ∩ S as R − (R − S)', scene: 'venice',
      beats: [
        { t: 'scene', scene: 'venice', caption: 'THE LEDGER VAULT · THE DOOR OF FISTS · 2:02 AM' },
        { t: 'narrate', text: 'The third door is carved as a small humpbacked bridge with no railings. Set into its crown are four marble footprints, two facing two, and the keyhole sits exactly between them.' },
        { t: 'say', who: 'grant', text: 'The Ponte dei Pugni, the Bridge of Fists. Rival factions, the Castellani and the Nicolotti, fought bare-fisted for its crown and knocked the losers into the canal, until the fights were banned in 1705.' },
        { t: 'say', who: 'archivist', text: 'The crown was the only ground both sides claimed, Seeker. Name every city where the Order kept both a branch office and at least one property for rent.' },
        { t: 'journal', title: 'Intersection: R ∩ S', md: `
:::def Intersection
The intersection operation defines a relation consisting of the set of all tuples that are **in both R and S**. Again, R and S must be **union-compatible**.
:::

*List all cities where there is both a branch office and at least one property for rent.* Project both relations over city, then use intersection to combine the projected relations:

\`\`\`text
π city (Branch) ∩ π city (PropertyForRent)   →   Aberdeen, London, Glasgow
\`\`\`

The handout says intersection results in **the rows that appear in both tables**. The supplementary note: if R(Course) lists the courses taken by Alice and S(Course) those taken by Bob, **R ∩ S** is the set of courses taken by **both** Alice and Bob. Intersection finds what two relations have in **common**.

## Built from difference
:::key The identity R ∩ S = R − (R − S)
R − S is everything R has that S lacks. Remove that from R, and what remains is exactly what R and S share. That is why intersection is **not** one of the five fundamental operations: it can be expressed with set difference.
:::

For the cities: R − S is Bristol, so R − (R − S) takes Bristol away from London, Aberdeen, Glasgow and Bristol, leaving **Aberdeen, London and Glasgow**: the intersection.

## Whole tuples
∪, − and ∩ compare **entire tuples**: two tuples are the same only if they agree on **every** attribute. Glasgow is in both ledgers, yet **π street, city (Branch) ∩ π street, city (PropertyForRent)** is empty: (163 Main St, Glasgow) matches none of the four Glasgow property addresses. Even Argyll St is a near miss: (16 Argyll St, Aberdeen) is not (6 Argyll St, London).

## One picture, four regions
With R = π city (Branch) and S = π city (PropertyForRent):

| Region | Expression | Cities |
|---|---|---|
| Only in R | R − S | Bristol |
| In both | R ∩ S | Aberdeen, Glasgow, London |
| Only in S | S − R | None: an empty relation |
| Anywhere | R ∪ S | Aberdeen, Bristol, Glasgow, London |

Every tuple of R lies in exactly one of the first two regions: 1 + 3 = 4.

## The handout’s A and B
The Relational Operators handout runs union, intersection and difference on two selections from the guild roster:

| Relation | Expression | Tuples |
|---|---|---|
| A | σ DeptNum = 'D1' (Employee) | E1 Lopez, E2 Chang |
| B | σ Salary > 40000 (Employee) | E1 Lopez, E2 Chang, E4 Ali |

Both come from Employee, so they are union-compatible. The handout reads **A − B** as *all employees in D1 who do not earn more than 40,000*, and from the data **no rows** satisfy it: an empty relation.

## Two selections from one relation
When R and S are both selections from the **same** relation, the set operations mirror the connectives inside a predicate:

| Set operation | One selection |
|---|---|
| σ p (R) ∩ σ q (R) | σ p AND q (R) |
| σ p (R) ∪ σ q (R) | σ p OR q (R) |
| σ p (R) − σ q (R) | σ p AND NOT q (R) |

*Managers at branch B003:* σ position = 'Manager' (Staff) ∩ σ branchNo = 'B003' (Staff) is the same relation as σ position = 'Manager' AND branchNo = 'B003' (Staff): **SG5, Susan Brand**.

:::exam
Define R ∩ S as the tuples in both R and S, mention union-compatibility, and be ready to justify **R ∩ S = R − (R − S)** in words or with the DreamHome cities.
:::
` },
        { t: 'ra', who: 'archivist', prompt: 'List every **city** with **both** a branch office and at least one property for rent. Project both ledgers over city, then intersect them.',
          solution: 'π[city](Branch) ∩ π[city](PropertyForRent)',
          explain: 'Aberdeen, London and Glasgow: present in both relations. Bristol is only in π city (Branch), so it falls away. Put this door beside the lead door: R ∩ S plus R − S rebuild R, 3 cities + 1 city = 4.' },
        { t: 'say', who: 'vane', text: 'The canal was quicker, Doctor. Now, shared ground: Staff and Client share two first names, John and Mary. Intersect their full names and you will catch two spies on both payrolls.' },
        { t: 'choice', who: 'grant', prompt: 'What does **π fName, lName (Staff) ∩ π fName, lName (Client)** actually return?', options: [
          { text: 'An empty relation: tuples are compared whole, and (John, White) is not (John, Kay), nor is (Mary, Howe) the same as (Mary, Tregear)', correct: true, reply: 'Correct. A shared first name is not a shared tuple: intersection keeps only tuples that agree on every attribute. No spies tonight, Silas.' },
          { text: 'John and Mary', reply: 'That is π fName (Staff) ∩ π fName (Client), with one attribute. With two attributes the whole tuple must match, and none does.' },
          { text: 'John White, John Kay, Mary Howe and Mary Tregear', reply: 'Those are the people who share a first name. An intersection keeps only tuples that appear, unchanged, in both relations.' },
          { text: 'Nothing, because the relations are not union-compatible', reply: 'They are compatible: two attributes each, first names with first names and last names with last names. The result is legal, just empty.' },
        ] },
        { t: 'say', who: 'juno', text: 'Something’s nagging me. Branch and PropertyForRent both have a postcode column. Does any postcode turn up in both ledgers?' },
        { t: 'choice', who: 'archivist', prompt: 'Four identities are engraved round the keyhole. Only one holds for every R and S. Which expresses **R ∩ S** using set difference?', options: [
          { text: 'R ∩ S = R − (R − S)', correct: true, reply: 'True, Seeker. R − S is what R has that S lacks; remove it from R and only the shared tuples remain.' },
          { text: 'R ∩ S = R − S', reply: 'R − S is exactly the part of R that S does not share. For the cities it gives Bristol, the one city outside the intersection.' },
          { text: 'R ∩ S = (R ∪ S) − R', reply: 'Removing R from R ∪ S leaves what only S has. That is S − R, which is empty for the cities.' },
          { text: 'R ∩ S = S − R', reply: 'S − R is what S has that R lacks: the opposite of shared ground.' },
        ] },
        { t: 'ra', who: 'archivist', prompt: 'Now open the keyhole with that identity. **Without using ∩**, list every **postcode** found in both Branch and PropertyForRent, where R = π postcode (Branch) and S = π postcode (PropertyForRent).',
          starter: 'π[postcode](Branch) − ( )',
          solution: 'π[postcode](Branch) − (π[postcode](Branch) − π[postcode](PropertyForRent))',
          explain: 'G11 9QX: the Glasgow branch at 163 Main St and flat PG4 on Lawrence St share a postcode. R − S held the four branch postcodes with no property; taking those away from R left the one they share. That is R ∩ S, built from difference alone.' },
        { t: 'say', who: 'rook', text: 'So ∩ is a shortcut. Difference could always do its job.' },
        { t: 'sort', who: 'grant', prompt: 'Exam drill. Which set operation answers each question? (Project first wherever the schemas differ.)', bins: ['Union (∪)', 'Set difference (−)', 'Intersection (∩)'], items: [
          { text: 'Every course offered by the CS department or by the Math department', bin: 0 },
          { text: 'Cities with a branch office or a property for rent', bin: 0 },
          { text: 'CS courses that are not graduate-level courses', bin: 1 },
          { text: 'Branches that have no staff', bin: 1 },
          { text: 'Courses taken by both Alice and Bob', bin: 2 },
          { text: 'Clients who have viewed a property and have also registered at a branch', bin: 2 },
        ], explain: '“Or” is union, “not” or “no” is difference, “both” or “also” is intersection. All three need union-compatible operands, e.g. π clientNo (Viewing) ∩ π clientNo (Registration), or π branchNo (Branch) − π branchNo (Staff).' },
        { t: 'say', who: 'grant', text: 'Draw R and S as two overlapping circles, as the logician John Venn did in 1880: only R, both, only S. Every set operation is a choice of regions.' },
        { t: 'match', who: 'grant', prompt: "The handout’s own pair. **A = σ DeptNum = 'D1' (Employee)** holds Lopez and Chang; **B = σ Salary > 40000 (Employee)** holds Lopez, Chang and Ali. Match each expression to its result.", visual: { kind: 'table', table: EMPLOYEE }, pairs: [
          ['A ∪ B', 'Lopez, Chang and Ali'],
          ['A ∩ B', 'Lopez and Chang'],
          ['A − B', 'No tuples: an empty relation'],
          ['B − A', 'Ali only'],
        ], explain: 'Union: anyone in A or B. Intersection: anyone in both. A − B asks for the D1 employees who do not earn more than 40000, and there are none, just as the handout says. B − A is Ali, the only high earner outside D1.' },
        { t: 'choice', who: 'grant', prompt: 'A and B are both selections from Employee. Which **single selection** produces exactly **A ∩ B**?', options: [
          { text: "σ DeptNum = 'D1' AND Salary > 40000 (Employee)", correct: true, reply: 'Yes. A tuple is in both selections exactly when it satisfies both predicates, so ∩ becomes AND: Lopez and Chang.' },
          { text: "σ DeptNum = 'D1' OR Salary > 40000 (Employee)", reply: 'OR gives A ∪ B: Lopez, Chang and Ali.' },
          { text: "σ DeptNum = 'D1' AND NOT (Salary > 40000) (Employee)", reply: 'AND NOT gives A − B: the D1 employees who do not earn over 40000. Nobody.' },
          { text: "σ DeptNum = 'D1' (Employee) × σ Salary > 40000 (Employee)", reply: 'That pairs every tuple of A with every tuple of B: 2 × 3 = 6 tuples of 8 attributes. A product, not an intersection, and the next hall is full of them.' },
        ] },
        { t: 'relic', title: 'Boole’s algebra of classes', year: '1854', text: 'In 1854 George Boole, a largely self-taught mathematician teaching at Queen’s College, Cork, published *An Investigation of the Laws of Thought*. He wrote logic as algebra on **classes** of things: **xy** for the things that are both x and y, and **1 − x** for everything that is not x. In 1937 Claude Shannon showed that the same algebra could design switching circuits. Boolean AND, OR and NOT now sit inside every query predicate, mirroring ∩, ∪ and set difference.' },
        { t: 'narrate', text: 'The bridge door splits down the middle, right between the footprints. Beyond it, candlelight glitters off a hundred mirrors.' },
      ],
    },
    {
      id: 'r2-5-4', title: 'The Hall of Mirrors', goal: 'Size a Cartesian product, prefix clashing names, and select the pairs that mean something', scene: 'venice',
      beats: [
        { t: 'scene', scene: 'venice', caption: 'THE LEDGER VAULT · THE HALL OF MIRRORS · 2:07 AM' },
        { t: 'narrate', text: 'The × door opens onto a hall of facing mirrors. Lay a page of the Client ledger on one lectern and a Viewing slip on the other, and the glass shows every client standing beside every viewing, over and over.' },
        { t: 'say', who: 'grant', text: 'Venetian mirrors. The Republic guarded its mirror secrets jealously, until France poached them: in 1665 Colbert lured Murano mirror-makers to Paris, and by 1684 French mirrors lined the Hall of Mirrors at Versailles.' },
        { t: 'journal', title: 'Cartesian product: R × S', md: `
:::def Cartesian product
The Cartesian product operation defines a relation that is the **concatenation of every tuple of relation R with every tuple of relation S**. It multiplies two relations to define another relation consisting of **all possible pairs of tuples** from the operand relations.
:::

The guild handout starts from plain sets: the Cartesian product of two sets A and B is the set of **pairs** formed by choosing the first element from A and the second from B. When A and B are sets of tuples, **A × B** (“A times B”) joins each tuple in A to each tuple in B: **all combinations**. The supplementary note’s smallest example: R(Student) = {Alice, Bob} and S(Course) = {DBMS, Networks} give four pairs: (Alice, DBMS), (Alice, Networks), (Bob, DBMS) and (Bob, Networks).

## How big is it?
If one relation has **I** tuples and **N** attributes and the other has **J** tuples and **M** attributes:

| | R | S | R × S |
|---|---|---|---|
| Cardinality (tuples) | I | J | **I × J** |
| Degree (attributes) | N | M | **N + M** |

Tuples **multiply**; attributes **add**. The heading is R’s attributes followed by S’s: (a1, …, aN, b1, …, bM).

## Clashing names
If the relations have attributes with the **same name**, the names are **prefixed with the relation name** to preserve uniqueness: **Client.clientNo** and **Viewing.clientNo**.

## The lecture’s example
*List the names and comments of all clients who have viewed a property for rent.* Client names are held in Client; viewing details are held in Viewing. First combine them with a Cartesian product:

\`\`\`text
π clientNo, fName, lName (Client) × π clientNo, propertyNo, comment (Viewing)
\`\`\`

That gives **4 × 5 = 20 tuples** with **3 + 3 = 6 attributes**: Client.clientNo, fName, lName, Viewing.clientNo, propertyNo, comment.

The raw product contains **more information than required**. Many pairs have **different clientNo values**, such as John Kay beside Aline Stewart’s viewing, and mean nothing. To obtain the required list, perform a **selection** on the product where the client numbers match:

\`\`\`text
σ Client.clientNo = Viewing.clientNo (π clientNo, fName, lName (Client) × π clientNo, propertyNo, comment (Viewing))
\`\`\`

Five tuples survive, one per viewing: John Kay’s, Aline Stewart’s three and Mary Tregear’s. Mike Ritchie viewed nothing, so none of his five pairs survive. A selection over a Cartesian product is **exactly what a join does**; the supplementary note calls the product a **building block for join operations**.

## The guild roster
The handout prints **Employee × Department** in full: all 4 employees paired with all 3 departments, **12 tuples** of **4 + 3 = 7 attributes**, with DeptNum appearing twice, which the lecture’s convention writes as Employee.DeptNum and Department.DeptNum. Lopez beside Research is one of the meaningless pairs: Lopez works in D1.

:::warn No union-compatibility needed
Only ∪, − and ∩ demand matching schemas. × places the attributes of both relations side by side, so **any** two relations can be multiplied.
:::

:::tip In SQL
Listing two tables in FROM without a join condition produces a Cartesian product, and a WHERE condition that matches their keys plays the part of σ. Lab 3 puts it bluntly: **a join predicate is not optional**. Three trainees and four centres combined without a matching condition give twelve candidate pairs, and adding DISTINCT can hide that symptom rather than repair it.
:::

:::exam
State **I × J** tuples and **N + M** attributes, mention the **relation-name prefix** for clashing attributes, and explain that most pairs are meaningless, so a selection on matching attributes follows: exactly a join. Expect the Client × Viewing figures: **20 tuples, 6 attributes**.
:::
` },
        { t: 'say', who: 'juno', text: 'Fun fact: Cartesian means “after Descartes”. The coordinate grid named after him pairs every x with every y. A product is that grid: R’s tuples down the side, S’s across the top, one pair in every cell.' },
        { t: 'num', who: 'juno', prompt: 'Warm-up. **Branch** has 5 tuples and 4 attributes; **Staff** has 6 tuples and 8 attributes. How many **tuples** are in **Branch × Staff**?', answer: 30, unit: 'tuples',
          explain: 'I × J = 5 × 6 = 30: every branch paired with every member of staff, including all the pairs where that person works at some other branch. Tuples multiply.' },
        { t: 'choice', who: 'grant', prompt: 'And what does the heading of **Branch × Staff** look like?', options: [
          { text: '12 attributes, with branchNo appearing twice, as Branch.branchNo and Staff.branchNo', correct: true, reply: 'Right: N + M = 4 + 8 = 12. Both branchNo attributes survive, prefixed with their relation names to keep them unique.' },
          { text: '11 attributes: the two branchNo attributes merge into one', reply: 'Merging common attributes is what a natural join does, and that waits deeper in the vault. A product keeps both copies: N + M.' },
          { text: '32 attributes: 4 × 8', reply: 'Tuples multiply; attributes add. 4 + 8 = 12.' },
          { text: '12 attributes, two of them simply called branchNo', reply: 'A relation cannot hold two attributes with the same name. Clashing names are prefixed with the relation name: Branch.branchNo and Staff.branchNo.' },
        ] },
        { t: 'ra', who: 'archivist', prompt: 'The lectern poses the lecture’s question: the names and comments of all clients who have viewed a property. Step one is the raw product. Write **π clientNo, fName, lName (Client) × π clientNo, propertyNo, comment (Viewing)**, with Client’s projection on the left.', visual: { kind: 'md', md: PRODUCT_OPERANDS },
          solution: 'π[clientNo, fName, lName](Client) × π[clientNo, propertyNo, comment](Viewing)',
          explain: '20 tuples of 6 attributes: 4 × 5 and 3 + 3. The result shows Client.clientNo and Viewing.clientNo, prefixed because their names clash. Every client now stands beside every viewing, including other people’s.' },
        { t: 'pick', who: 'juno', prompt: 'Here are the first 10 of those 20 tuples. Most are nonsense: John Kay paired with somebody else’s viewing. Click every tuple where **Client.clientNo = Viewing.clientNo**.', table: PRODUCT_FIRST10, mode: 'rows', answer: [1, 5, 7, 9],
          explain: 'Four tuples match: John Kay’s viewing of PG4 and Aline Stewart’s three viewings. The other six pair a client with someone else’s viewing. Across all 20 tuples only 5 match, one per viewing, and σ Client.clientNo = Viewing.clientNo keeps exactly those.' },
        { t: 'ra', who: 'grant', prompt: 'The guild handout multiplies its own two ledgers, and a mirror shows all 12 pairs. Keep only the pairs that mean something: wrap **Employee × Department** in a selection whose predicate says the two department numbers are equal, naming each copy by its relation, `Employee.DeptNum` and `Department.DeptNum`. Keep all 7 attributes.', visual: { kind: 'table', table: EMP_X_DEPT },
          starter: 'Employee × Department',
          solution: 'σ[Employee.DeptNum = Department.DeptNum](Employee × Department)',
          explain: '4 tuples, still 7 attributes: each employee beside their own department. The other 8 pairs fall away, including all four that put an employee beside Research (D3), which has no employees. A selection over a Cartesian product: in the halls ahead, that is called a join.',
          after: { kind: 'table', table: EMP_DEPT_PAIRS, hlCols: [2, 4] } },
        { t: 'say', who: 'vane', text: 'Mirrors and tricks. A product is only a union with ambition, Rook, so it needs matching shapes like the rest. Client has 7 attributes and Viewing has 4. Client × Viewing is illegal.' },
        { t: 'choice', who: 'juno', timer: 15, prompt: 'Vane is about to smash the mirror holding **Client × Viewing**, claiming it is illegal. Is it?', options: [
          { text: 'It is legal: × places the attributes side by side (7 + 4 = 11), so any two relations can be multiplied. Only ∪, − and ∩ need union-compatibility', correct: true, reply: 'Mirror saved! Client × Viewing is perfectly legal: 4 × 5 = 20 tuples, 7 + 4 = 11 attributes.' },
          { text: 'It is illegal: every binary operation needs union-compatible operands', reply: 'Only the three set operations ∪, − and ∩ do. A product concatenates tuples, so the shapes never have to match.' },
          { text: 'It is legal only after projecting both onto the same attributes', reply: 'Projecting to matching attributes was for ∪, − and ∩. The lecture projected Client and Viewing before × only to keep the attributes its question needed.' },
          { text: 'It is legal only if both have the same number of tuples', reply: 'Cardinalities multiply, 4 × 5 = 20. They never have to be equal.' },
        ], after: { kind: 'code', lang: 'text', code: 'Client × Viewing\n  tuples:      4 × 5 = 20\n  attributes:  7 + 4 = 11\n  clashing name clientNo  →  Client.clientNo, Viewing.clientNo' } },
        { t: 'sql', who: 'grant', prompt: 'Exam favourite. In SQL, two tables listed in FROM with no join condition produce a Cartesian product: the starter returns all **20** pairs. Add a WHERE clause so only the **5** matching pairs remain, keeping the same six columns.', dataset: 'dreamhome',
          starter: 'SELECT c.clientNo, c.fName, c.lName, v.clientNo, v.propertyNo, v.comment\nFROM Client c, Viewing v\n',
          solution: 'SELECT c.clientNo, c.fName, c.lName, v.clientNo, v.propertyNo, v.comment FROM Client c, Viewing v WHERE c.clientNo = v.clientNo;',
          hint: 'Add WHERE c.clientNo = v.clientNo, the SQL twin of σ Client.clientNo = Viewing.clientNo.',
          explain: 'Five rows. FROM Client c, Viewing v built the product; WHERE kept the pairs whose client numbers agree. Forget the condition and you get all 20 pairs: the SQL lecture warns that omitting a needed join condition from the comma form produces a Cartesian product.' },
        { t: 'ra', who: 'juno', prompt: 'The last mirror is etched: *Show what we could offer, but do not.* List every **(city, type)** pair, city first, where city is a **branch** city and type is a property type found in PropertyForRent, but DreamHome has **no** property of that type in that city. Build every pair with ×, then subtract the pairs that exist.',
          starter: '(π[city](Branch) × π[type](PropertyForRent)) − ',
          solution: '(π[city](Branch) × π[type](PropertyForRent)) − π[city, type](PropertyForRent)',
          explain: 'London–House, Aberdeen–Flat, Bristol–House and Bristol–Flat. The product built all 4 × 2 = 8 combinations, and the 4 that really exist were subtracted. Closure let the result of × feed −. Division, at the last lock, is built from these very pieces: π, × and −.' },
        { t: 'journal', title: 'What the four doors taught you', md: `
| Operation | Notation | Function | Union-compatible operands? |
|---|---|---|---|
| Union | R ∪ S | All the tuples of R, or S, or both, duplicates eliminated | Required |
| Set difference | R − S | The tuples in R that are not in S | Required |
| Intersection | R ∩ S | The tuples in both R and S | Required |
| Cartesian product | R × S | Every tuple of R concatenated with every tuple of S | Not needed |

- **Union-compatible**: the same number of attributes, from matching domains (the handout says **type compatible**: the same column heading). You usually **project first**.
- **R ∪ S** has **at most I + J** tuples, because duplicates are eliminated.
- **R − S** keeps what R has and S lacks. Order matters, and the result may be an **empty relation**.
- **R ∩ S = R − (R − S)**, so intersection is derived, not fundamental.
- Set operations compare **whole tuples**: (John, White) is not (John, Kay).
- On one relation: ∩ mirrors **AND**, ∪ mirrors **OR**, − mirrors **AND NOT**.
- **R × S** has **I × J** tuples and **N + M** attributes; clashing names are **prefixed** (Client.clientNo, Viewing.clientNo).
- Most pairs of a product are meaningless, so a **selection** on matching attributes follows: σ Client.clientNo = Viewing.clientNo (… × …). That is exactly what a **join** does.

:::exam
A favourite short question: “R has 4 tuples and 3 attributes, S has 5 tuples and 3 attributes. Give the cardinality and degree of R × S.” Answer: **20 tuples, 6 attributes**. Then say why most of them are meaningless and how a selection turns the product into a join.
:::
` },
        { t: 'narrate', text: 'The mirrors go dark one by one, until a single image remains: twenty pairings, glowing. Vane has slipped away down a passage at the far end of the hall, and his voice floats back up it.' },
        { t: 'say', who: 'vane', text: 'Your last lock asks which client viewed every three-room property. Easy: join Client to Viewing and read off the names. I will have the Fragment before you finish multiplying.' },
        { t: 'say', who: 'grant', text: 'A join only tells you who viewed some of them, Silas. Division tells you who viewed all of them. Joins first, then division, Rook. Move.' },
      ],
    },
  ],
}
export default level
