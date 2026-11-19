import type { Level, TableData } from '../../expedition/types'

const CLIENT: TableData = {
  caption: 'Client (some attributes)',
  head: ['clientNo', 'fName', 'lName', 'prefType', 'maxRent'],
  rows: [
    ['CR76', 'John', 'Kay', 'Flat', 425],
    ['CR56', 'Aline', 'Stewart', 'Flat', 350],
    ['CR74', 'Mike', 'Ritchie', 'House', 750],
    ['CR62', 'Mary', 'Tregear', 'Flat', 600],
  ],
}

const PROPERTY: TableData = {
  caption: 'PropertyForRent (some attributes)',
  head: ['propertyNo', 'city', 'type', 'rooms', 'rent'],
  rows: [
    ['PA14', 'Aberdeen', 'House', 6, 650],
    ['PL94', 'London', 'Flat', 4, 400],
    ['PG4', 'Glasgow', 'Flat', 3, 350],
    ['PG36', 'Glasgow', 'Flat', 3, 375],
    ['PG21', 'Glasgow', 'House', 5, 600],
    ['PG16', 'Glasgow', 'Flat', 4, 450],
  ],
}

const PAIRED: TableData = {
  caption: 'σ Employee.DeptNum = Department.DeptNum (Employee × Department): 4 of the 12 pairings survive, both DeptNum columns kept',
  head: ['EmpNum', 'EmpName', 'Employee.DeptNum', 'Salary', 'Department.DeptNum', 'DeptName', 'Budget'],
  rows: [
    ['E1', 'Lopez', 'D1', 60000, 'D1', 'Marketing', 500000],
    ['E2', 'Chang', 'D1', 55000, 'D1', 'Marketing', 500000],
    ['E3', 'Smith', 'D2', 36000, 'D2', 'Production', 2000000],
    ['E4', 'Ali', 'D2', 48000, 'D2', 'Production', 2000000],
  ],
}

const CV_EQUI: TableData = {
  caption: 'The lecture’s equijoin: both occurrences of clientNo are retained',
  head: ['Client.clientNo', 'fName', 'lName', 'Viewing.clientNo', 'propertyNo', 'comment'],
  rows: [
    ['CR76', 'John', 'Kay', 'CR76', 'PG4', 'too remote'],
    ['CR56', 'Aline', 'Stewart', 'CR56', 'PA14', 'too small'],
    ['CR56', 'Aline', 'Stewart', 'CR56', 'PG4', null],
    ['CR56', 'Aline', 'Stewart', 'CR56', 'PG36', null],
    ['CR62', 'Mary', 'Tregear', 'CR62', 'PA14', 'no dining room'],
  ],
}

const DEPARTMENT: TableData = {
  caption: 'Department: the second guild ledger',
  head: ['DeptNum', 'DeptName', 'Budget'],
  rows: [
    ['D1', 'Marketing', 500000],
    ['D2', 'Production', 2000000],
    ['D3', 'Research', 300000],
  ],
}

const NAT_EMP: TableData = {
  caption: 'Employee ⋈ Department, as in the guild handout: DeptNum appears once, and D3 is missing',
  head: ['EmpNum', 'EmpName', 'DeptNum', 'Salary', 'DeptName', 'Budget'],
  rows: [
    ['E1', 'Lopez', 'D1', 60000, 'Marketing', 500000],
    ['E2', 'Chang', 'D1', 55000, 'Marketing', 500000],
    ['E3', 'Smith', 'D2', 36000, 'Production', 2000000],
    ['E4', 'Ali', 'D2', 48000, 'Production', 2000000],
  ],
}

const NATURAL: TableData = {
  caption: 'π clientNo, fName, lName (Client) ⋈ π clientNo, propertyNo, comment (Viewing): one clientNo column',
  head: ['clientNo', 'fName', 'lName', 'propertyNo', 'comment'],
  rows: [
    ['CR76', 'John', 'Kay', 'PG4', 'too remote'],
    ['CR56', 'Aline', 'Stewart', 'PA14', 'too small'],
    ['CR56', 'Aline', 'Stewart', 'PG4', null],
    ['CR56', 'Aline', 'Stewart', 'PG36', null],
    ['CR62', 'Mary', 'Tregear', 'PA14', 'no dining room'],
  ],
}

const STATUS: TableData = {
  caption: 'π propertyNo, street, city (PropertyForRent) ⟕ Viewing: the status report',
  head: ['propertyNo', 'street', 'city', 'clientNo', 'viewDate', 'comment'],
  rows: [
    ['PA14', '16 Holhead', 'Aberdeen', 'CR56', '2013-05-24', 'too small'],
    ['PA14', '16 Holhead', 'Aberdeen', 'CR62', '2013-05-14', 'no dining room'],
    ['PL94', '6 Argyll St', 'London', null, null, null],
    ['PG4', '6 Lawrence St', 'Glasgow', 'CR76', '2013-04-20', 'too remote'],
    ['PG4', '6 Lawrence St', 'Glasgow', 'CR56', '2013-05-26', null],
    ['PG36', '2 Manor Rd', 'Glasgow', 'CR56', '2013-04-28', null],
    ['PG21', '18 Dale Rd', 'Glasgow', null, null, null],
    ['PG16', '5 Novar Dr', 'Glasgow', null, null, null],
  ],
}

const FULL: TableData = {
  caption: 'The guild handout’s outer join, Employee ⟗ Department: every row of both relations appears at least once',
  head: ['EmpNum', 'EmpName', 'DeptNum', 'Salary', 'DeptName', 'Budget'],
  rows: [
    ['E1', 'Lopez', 'D1', 60000, 'Marketing', 500000],
    ['E2', 'Chang', 'D1', 55000, 'Marketing', 500000],
    ['E3', 'Smith', 'D2', 36000, 'Production', 2000000],
    ['E4', 'Ali', 'D2', 48000, 'Production', 2000000],
    [null, null, 'D3', null, 'Research', 300000],
  ],
}

const MGMT: TableData = {
  caption: 'π staffNo, lName (Staff) ⟗ π propertyNo, staffNo (PropertyForRent): orphans from both sides',
  head: ['staffNo', 'lName', 'propertyNo'],
  rows: [
    ['SL21', 'White', null],
    ['SG37', 'Beech', 'PG36'],
    ['SG37', 'Beech', 'PG21'],
    ['SG14', 'Ford', 'PG16'],
    ['SA9', 'Howe', 'PA14'],
    ['SG5', 'Brand', null],
    ['SL41', 'Lee', 'PL94'],
    [null, null, 'PG4'],
  ],
}

const HANDOUT_A: TableData = {
  caption: 'A: each employee’s DeptNum and Salary, plus one new D2 employee on 60000 (added for this example)',
  head: ['DeptNum', 'Salary'],
  rows: [['D1', 60000], ['D1', 55000], ['D2', 36000], ['D2', 48000], ['D2', 60000]],
}

const DIVIDEND: TableData = {
  caption: 'The lock’s dividend, π clientNo, propertyNo (Viewing). Its divisor is {PG4, PG36}',
  head: ['clientNo', 'propertyNo'],
  rows: [['CR56', 'PA14'], ['CR76', 'PG4'], ['CR56', 'PG4'], ['CR62', 'PA14'], ['CR56', 'PG36']],
}

const TRAP = `PropertyForRent ⋈ Branch
shared names: street, city, postcode, branchNo   (all four must agree)

                  street          city      postcode  branchNo
PG4   (property)  6 Lawrence St   Glasgow   G11 9QX   B003
B003  (branch)    163 Main St     Glasgow   G11 9QX   B003    street differs: no match
PA14  (property)  16 Holhead      Aberdeen  AB7 5SU   B007
B007  (branch)    16 Argyll St    Aberdeen  AB2 3SU   B007    street and postcode differ: no match

...and so on: no property agrees with any branch on all four names.
result: an empty relation (0 tuples)`

const level: Level = {
  id: 'x-r2-joins', realm: 'r2', order: 6, lesson: 'r2-joins', topic: 'joins',
  title: 'Joins, semijoin and division',
  summary: 'The Ledger Vault’s last lock: joins built as a selection over a Cartesian product (theta, equi and natural), left, right and full outer joins that keep the unmatched, the semijoin that returns one side, and division, which finds the client who viewed every three-room property, rebuilt at the end from π, × and −.',
  sublevels: [
    {
      id: 'r2-6-1', title: 'The Brokers’ Hall', goal: 'Build a join as a selection over a Cartesian product, and write theta joins and equijoins', scene: 'venice',
      beats: [
        { t: 'scene', scene: 'venice', caption: 'THE LEDGER VAULT · THE BROKERS’ HALL · 2:14 AM' },
        { t: 'narrate', text: 'The last lock is no single door but a passage of them. You leave the darkened mirrors and their twenty pairings behind: every client beside every viewing, most of them nonsense. Ahead, a hall of paired desks ends at a door sealed with a bronze ⋈. Beneath the floor gratings, an outboard motor idles.' },
        { t: 'say', who: 'grant', text: 'The Rialto’s brokers, the sensali, earned their living by pairing the right buyer with the right seller. Pair everyone with everyone and you don’t have a market. You have a riot.' },
        { t: 'say', who: 'archivist', text: 'Seeker. The product gave you every pairing. The Order kept only the true ones. Show me how a true pairing is chosen.' },
        { t: 'journal', title: 'Join: a selection over a Cartesian product', md: `
## Why join?
**Selection** and **Projection** extract information from only **one** relation. A **Join** combines **two** relations to form a new relation. The guild handout puts it plainly: a join combines **related tuples from two relations into single tuples**, and it matters to any relational database with more than one relation, because it lets us **link related tables**.

## Built from the Cartesian product
The raw Cartesian product contains more information than required: many of its pairs combine tuples that have nothing to do with each other. Typically we want only those combinations that satisfy certain conditions, so we normally use a **Join** instead of the raw product.

:::def Join
A Join is a **derivative of the Cartesian product**. It is equivalent to performing a **Selection**, using the **join predicate**, over the **Cartesian product** of the operand relations.
:::

Join is one of the **most important** operations in an RDBMS, and one of the **most expensive**: the product it is defined over holds I × J pairings.

## The lecture’s twenty pairings
*List the names and comments of all clients who have viewed a property for rent.* Names live in Client; viewing details live in Viewing.

\`\`\`text
π clientNo, fName, lName (Client) × π clientNo, propertyNo, comment (Viewing)
   4 × 5 = 20 tuples and 3 + 3 = 6 attributes; most pair a client with someone else’s viewing

σ Client.clientNo = Viewing.clientNo ( π clientNo, fName, lName (Client) × π clientNo, propertyNo, comment (Viewing) )
   keeps only the 5 pairings whose two clientNo values agree
\`\`\`

Both projections have an attribute called clientNo, so the product prefixes each with its relation name, **Client.clientNo** and **Viewing.clientNo**, to keep the names unique.

## The guild’s twelve pairings
The handout derives its join from the product in the same way. **Employee × Department** holds 4 × 3 = **12** pairings with 4 + 3 = 7 attributes, and only the pairings where **Employee.DeptNum = Department.DeptNum** are true. Lopez beside Research is not: Lopez works in D1.

## The join family
There are various forms of the Join operation, each with subtle differences:

1. **Theta join**
2. **Equijoin**, a particular type of theta join
3. **Natural join**
4. **Outer join**: left, right and full
5. **Semijoin**
` },
        { t: 'ra', who: 'archivist', prompt: 'The first desk holds the guild handout’s product, **Employee × Department**: 12 pairings, most of them false. Keep only the **true** ones. Wrap the product in a **selection** whose predicate says the two department numbers are equal, naming each copy by its relation: `Employee.DeptNum` and `Department.DeptNum`.',
          starter: 'Employee × Department',
          solution: 'σ[Employee.DeptNum = Department.DeptNum](Employee × Department)',
          explain: '4 tuples and 4 + 3 = 7 attributes, out of 12 pairings. σ judged every pairing and kept the four where an employee sits beside their own department. A selection over a Cartesian product: that is a join. Research (D3) has vanished, because nobody works there.',
          after: { kind: 'table', table: PAIRED, hlCols: [2, 4] } },
        { t: 'choice', who: 'archivist', prompt: 'The door’s riddle is cast in bronze. Which expression is **equivalent** to the join **R ⋈F S**?', options: [
          { text: 'σF (R × S): a selection with predicate F over the Cartesian product', correct: true, reply: 'The first bolt slides back. A join is a selection, using the join predicate, over the product of its operands. You have just built one by hand.' },
          { text: 'πF (R × S): a projection over the Cartesian product', reply: 'Projection keeps columns; it cannot test a predicate. Judging pairings is the work of selection, σ.' },
          { text: 'R − (R − S)', reply: 'That identity builds intersection from set difference, and it needs union-compatible relations. A join combines relations with different schemas.' },
          { text: 'σF (R) × S: select from R first, then take the product', reply: 'F compares an attribute of R with an attribute of S, so it can only be tested once the tuples are paired. The selection goes over the product.' },
        ] },
        { t: 'say', who: 'rook', text: 'So a join is a product with a bouncer at the door. Does the bouncer only ever check that two values are equal?' },
        { t: 'say', who: 'juno', text: 'Juno on comms. Funny you ask. The next desk is the brokers’ affordability ledger: every client, every property, and a scale weighing maxRent against rent. Not an equals sign in sight.' },
        { t: 'journal', title: 'Theta joins and equijoins', md: `
## Theta join: R ⋈F S
The **Theta join** defines a relation that contains the tuples satisfying the predicate **F** from the Cartesian product of R and S.

- The predicate F is of the form **R.a θ S.b**, where θ may be one of the comparison operators **<, ≤, >, ≥, = or ≠**.
- It can be rewritten in terms of the basic Selection and Cartesian product operations: **R ⋈F S = σF (R × S)**.
- As with a Cartesian product, the **degree** of a theta join is the **sum of the degrees** of the operand relations.

## Equijoin
If the predicate F contains **only equality** (=), the term **Equijoin** is used. The result of a Cartesian product plus a Selection can be obtained directly with an equijoin:

\`\`\`text
π clientNo, fName, lName (Client) ⋈ Client.clientNo = Viewing.clientNo π clientNo, propertyNo, comment (Viewing)
\`\`\`

**Both occurrences** of the join attribute are retained in the result: Client.clientNo **and** Viewing.clientNo.

| Predicate F | Kind of join |
|---|---|
| Client.clientNo = Viewing.clientNo | Equijoin: equality only (and still a theta join) |
| Client.maxRent ≥ PropertyForRent.rent | A theta join, but **not** an equijoin |

## Typing joins at the lecterns
The lecture writes F as a subscript after ⋈. The lecterns take it in square brackets, between the two operands:

\`\`\`text
R ⋈[R.a = S.b] S      an equijoin: the predicate F goes in the brackets
R ⋈[R.a >= S.b] S     a theta join: type >=, <= and <> for ≥, ≤ and ≠
\`\`\`

When both operands have an attribute with the same name, qualify it with its relation: Client.clientNo, Viewing.clientNo.

:::exam
Know the identity **R ⋈F S = σF(R × S)**, the form of F (**R.a θ S.b**, with θ one of <, ≤, >, ≥, =, ≠), that a theta join’s degree is the **sum** of its operands’ degrees, and that an **equijoin** uses only equality and keeps **both** copies of the join attribute.
:::
` },
        { t: 'show', who: 'juno', text: 'The client side of the scale. maxRent is the most each client is prepared to pay; rent, on the property ledger, is what each property costs.', visual: { kind: 'table', table: CLIENT } },
        { t: 'ra', who: 'grant', prompt: 'A broker pairs each **client** with every **property** whose **rent** is **no more than** the client’s **maxRent**. Type the theta-join predicate between the empty brackets. The projection onto **clientNo, propertyNo, rent** is already carved.', visual: { kind: 'table', table: PROPERTY },
          starter: 'π[clientNo, propertyNo, rent](Client ⋈[ ] PropertyForRent)',
          solution: 'π[clientNo, propertyNo, rent](Client ⋈[Client.maxRent >= PropertyForRent.rent] PropertyForRent)',
          explain: '15 pairings survive out of the product’s 4 × 6 = 24. Mike Ritchie (750) can afford all six properties; Aline Stewart (350) gets only PG4, at exactly 350, because ≥ includes equality. The comparison is ≥, not =, so this is a theta join but not an equijoin.' },
        { t: 'num', who: 'juno', prompt: 'Juno strips off the projection, leaving the bare theta join of **Client** and **PropertyForRent** on **Client.maxRent ≥ PropertyForRent.rent**. Client has **7** attributes and PropertyForRent has **10**. What is the **degree** of the join?', answer: 17,
          explain: '7 + 10 = 17. Like a Cartesian product, a theta join keeps every attribute of both operands. The predicate removes tuples, never attributes.' },
        { t: 'sort', who: 'grant', prompt: 'The brokers left six predicates on the desk. Sort them: which make an **equijoin**, and which make a theta join that is **not** an equijoin?', bins: ['Equijoin: only = in F', 'Theta join, not an equijoin: F uses <, ≤, >, ≥ or ≠'], items: [
          { text: 'Client.clientNo = Viewing.clientNo', bin: 0 },
          { text: 'Staff.branchNo = Branch.branchNo', bin: 0 },
          { text: 'Employee.DeptNum = Department.DeptNum', bin: 0 },
          { text: 'Client.maxRent ≥ PropertyForRent.rent', bin: 1 },
          { text: 'PropertyForRent.rent < Client.maxRent', bin: 1 },
          { text: 'Client.prefType ≠ PropertyForRent.type', bin: 1 },
        ], explain: 'Every one of these is a theta join of the form R.a θ S.b. The three that use only = are equijoins, the special case; <, ≥ and ≠ give theta joins that are not equijoins. (The ≠ join pairs each client with every property that is not their preferred type.)' },
        { t: 'ra', who: 'archivist', prompt: 'The last desk asks for the lecture’s shortcut. In the Hall of Mirrors you built σ Client.clientNo = Viewing.clientNo over the product. Write the same relation in **one step**, as an **equijoin**: type the predicate between the empty brackets.',
          starter: 'π[clientNo, fName, lName](Client) ⋈[ ] π[clientNo, propertyNo, comment](Viewing)',
          solution: 'π[clientNo, fName, lName](Client) ⋈[Client.clientNo = Viewing.clientNo] π[clientNo, propertyNo, comment](Viewing)',
          explain: '5 tuples and 3 + 3 = 6 attributes: exactly the relation your selection over the product produced, now in one operation. Both occurrences of the join attribute are retained, Client.clientNo and Viewing.clientNo. Remember that: on the bridge ahead, one of them disappears.',
          after: { kind: 'table', table: CV_EQUI, hlCols: [0, 3] } },
        { t: 'say', who: 'vane', text: 'Joins! Glue two ledgers together and call it scholarship. My clerks join ledgers before breakfast, Doctor. It is the cheapest trick there is.' },
        { t: 'choice', who: 'grant', timer: 15, prompt: 'Vane’s voice rises through the floor grating: the join is the cheapest trick there is. Correct him, fast.', options: [
          { text: 'Join is one of the most important and most expensive operations in an RDBMS: it is defined as a selection over a Cartesian product of I × J pairings', correct: true, reply: 'Exactly. Two ledgers of a thousand tuples each mean a million pairings to judge. Important, yes. Cheap, never.' },
          { text: 'He is right: a join never involves a Cartesian product', reply: 'By definition a join is a selection over the product. A DBMS works hard to avoid building it in full, and that effort is the price of the join.' },
          { text: 'He is right: a join only reads one relation', reply: 'A join is binary: it always combines two relations.' },
          { text: 'He is right: a join just updates the first ledger in place', reply: 'No algebra operation changes its operands. The join defines a new relation and leaves both ledgers untouched.' },
        ] },
        { t: 'narrate', text: 'The launch’s wake fades down the channel. The ⋈ door swings open on silent hinges, onto a chamber split by a canal and crossed by a single stone bridge.' },
      ],
    },
    {
      id: 'r2-6-2', title: 'The Bridge of Names', goal: 'Compute natural joins and their degree, and see why an inner join leaves the unmatched behind', scene: 'venice',
      beats: [
        { t: 'scene', scene: 'venice', caption: 'THE LEDGER VAULT · THE BRIDGE OF NAMES · 2:37 AM' },
        { t: 'narrate', text: 'Client ledgers line one bank of the vault canal and Viewing ledgers the other. The single stone bridge between them is carved with the only column name both banks share: CLIENTNO.' },
        { t: 'say', who: 'juno', text: 'Venice has hundreds of bridges, and only four of them cross the Grand Canal. This room has one. I respect a room that knows its limits.' },
        { t: 'say', who: 'archivist', text: 'The equijoin carried clientNo across twice, Seeker. The Order despised waste. On this bridge, a shared name crosses once.' },
        { t: 'journal', title: 'Natural join', md: `
## Natural join: R ⋈ S
The **Natural join** is an **Equijoin** of the two relations R and S over **all common attributes x**. **One occurrence of each common attribute is eliminated** from the result.

- It performs an equijoin over **all** the attributes in the two relations that have the **same name**, so no predicate is written.
- **Degree = deg(R) + deg(S) − the number of attributes in x.**
- At the lecterns: \`R ⋈ S\`, with no brackets.

| | Equijoin | Natural join |
|---|---|---|
| Predicate | Written out: Client.clientNo = Viewing.clientNo | Implied: every attribute with a shared name |
| Join attribute in the result | **Both** copies | **One** copy |
| Degree for the Client and Viewing projections | 3 + 3 = 6 | 3 + 3 − 1 = 5 |

## The guild handout’s notes
A natural join pairs only those tuples which **agree** in whatever attributes are common to the two relations. In **Employee ⋈ Department**:

- The common column **DeptNum appears only once**.
- Every row in Employee is joined to its **corresponding** row in Department.
- If there is **no match**, as for **D3** (Research has no employees), that row **does not appear** in the output.
- If the same DeptNum occurs several times in Employee, the data is listed **for each match**: both D1 employees appear, each with Marketing.

:::key Inner joins leave the unmatched behind
Theta joins, equijoins and natural joins are **inner** joins: a tuple which fails to join with any other **does not appear** in the result. Mike Ritchie (CR74) viewed nothing, so he is missing from Client ⋈ Viewing.
:::

:::warn Every shared name counts
A natural join matches on **every** attribute name the two relations share, whether you meant it to or not. **Project first**, so that only the join attribute is shared, or write an **equijoin**.
:::

:::exam
A favourite calculation: **π clientNo, fName, lName (Client) ⋈ π clientNo, propertyNo, comment (Viewing)** has degree **3 + 3 − 1 = 5**: clientNo, fName, lName, propertyNo, comment. And to tell a natural join from an equijoin: the natural join **eliminates one occurrence** of each common attribute.
:::
` },
        { t: 'num', who: 'grant', prompt: 'Before you cross: **π clientNo, fName, lName (Client) ⋈ π clientNo, propertyNo, comment (Viewing)**. Each side has 3 attributes, and they share 1. What is the **degree** of this natural join?', answer: 5,
          explain: '3 + 3 − 1 = 5: clientNo, fName, lName, propertyNo and comment. The equijoin at the last desk had 6, because it kept both clientNo columns.' },
        { t: 'ra', who: 'archivist', prompt: 'Cross the bridge. Write the **natural join** of the Client projection (already carved) with **π clientNo, propertyNo, comment (Viewing)**. No predicate: the shared name does the matching.',
          starter: 'π[clientNo, fName, lName](Client)',
          solution: 'π[clientNo, fName, lName](Client) ⋈ π[clientNo, propertyNo, comment](Viewing)',
          explain: '5 tuples and 5 attributes, with a single clientNo column: the lecture’s natural join result. Look who is missing: Mike Ritchie (CR74) viewed nothing, so he had nothing to agree with. Inner joins leave the unmatched behind.',
          after: { kind: 'table', table: NATURAL, hlCols: [0] } },
        { t: 'choice', who: 'grant', prompt: 'One for the exam. What distinguishes a **natural join** from an **equijoin** on the same attribute?', options: [
          { text: 'The natural join eliminates one occurrence of each common attribute; the equijoin keeps both', correct: true, reply: 'That’s the sentence examiners want. Same matching tuples, one clientNo column instead of two.' },
          { text: 'A natural join keeps the unmatched tuples', reply: 'That is an outer join. A natural join is an inner join: CR74 just vanished from your result.' },
          { text: 'An equijoin may only use the < operator', reply: 'Equi means equal: an equijoin uses only =. The comparisons <, ≤, >, ≥ and ≠ make other theta joins.' },
          { text: 'A natural join is just a Cartesian product', reply: 'A natural join keeps only the pairings that agree on the common attributes: a selection over the product, not the whole product.' },
        ] },
        { t: 'pick', who: 'juno', prompt: 'The guild roster crosses next. Before you run **Employee ⋈ Department**, click the **Department** tuple that will **not** appear in the result.', table: DEPARTMENT, mode: 'rows', answer: [2],
          explain: 'D3, Research, has no employees, so nothing agrees with it and it does not appear. D1 will appear twice, once for each of its two employees, with Marketing listed for each match.' },
        { t: 'num', who: 'juno', prompt: 'Right, D3 drops out. Now the size: how many **tuples** will **Employee ⋈ Department** hold?', answer: 4,
          explain: '4. Every employee agrees with exactly one department on DeptNum, so each appears once, and Marketing is listed for both D1 employees, once per match. D3 matches nobody, so it is left out. DeptNum appears only once: 4 + 3 − 1 = 6 attributes.',
          after: { kind: 'table', table: NAT_EMP, hlCols: [2] } },
        { t: 'ra', who: 'grant', prompt: 'Put the bridge to work. List the **EmpName** of every employee who works in **Marketing**: select the Marketing department, naturally join it with Employee, then project the names.',
          starter: 'π[EmpName]( )',
          solution: "π[EmpName](Employee ⋈ σ[DeptName = 'Marketing'](Department))",
          explain: 'Lopez and Chang. σ found Marketing (D1), the natural join matched it on DeptNum to both D1 employees, and π kept their names. Three operations nested inside one another: closure at work.' },
        { t: 'say', who: 'rook', text: 'Hold on. If a natural join matches on every shared name, what happens when two ledgers share names you never meant to match?' },
        { t: 'narrate', text: 'As if on cue, a motor coughs beyond the far wall. Vane’s launch noses through a flooded arch, and he steps onto the bridge with a ledger under each arm.' },
        { t: 'say', who: 'vane', text: 'PropertyForRent ⋈ Branch. Every property beside its branch, and not one fiddly predicate. Natural joins are so wonderfully convenient.' },
        { t: 'choice', who: 'juno', prompt: 'Vane’s join comes back **empty**. Juno pulls up the trace. Why?', visual: { kind: 'code', lang: 'text', code: TRAP }, options: [
          { text: 'A natural join matches on every shared name: street, city, postcode and branchNo all had to agree, and no property stands on its branch office’s street', correct: true, reply: 'Got it. He asked for four matches when he meant one. The join did exactly what he wrote.' },
          { text: 'PropertyForRent and Branch share no attributes, so nothing can match', reply: 'They share four: street, city, postcode and branchNo. That is the whole problem.' },
          { text: 'Natural joins only work on attributes called clientNo', reply: 'A natural join works on any shared names. Here it found too many of them.' },
          { text: 'Properties are never linked to branches', reply: 'Every property has a branchNo foreign key. The join demanded far more than branchNo.' },
        ] },
        { t: 'ra', who: 'grant', prompt: 'Show him how it’s done. List each property’s **propertyNo** and the **street of the branch office** that manages it, in that order. Either project PropertyForRent first, so that branchNo is the only shared name, or write an equijoin on branchNo.',
          solution: 'π[propertyNo, street](π[propertyNo, branchNo](PropertyForRent) ⋈ Branch)',
          explain: 'Six tuples: PA14 with 16 Argyll St, PL94 with 22 Deer Rd, and the four Glasgow properties with 163 Main St. With branchNo the only shared name, the natural join matched what you meant. (The equijoin route must say Branch.street, because both relations have a street.)' },
        { t: 'narrate', text: 'Vane snaps both ledgers shut, steps back into his launch and slides away toward the deeper halls, still muttering about convenience.' },
      ],
    },
    {
      id: 'r2-6-3', title: 'The Rooms Nobody Saw', goal: 'Keep unmatched tuples with left, right and full outer joins, and return only one side with a semijoin', scene: 'venice',
      beats: [
        { t: 'scene', scene: 'venice', caption: 'THE LEDGER VAULT · THE HALL OF EMPTY ROOMS · 3:02 AM' },
        { t: 'narrate', text: 'A gallery of property files, each pinned with the viewings it received. Three files carry no pins at all. On the floor lies a page torn from Vane’s notebook: INNER JOINS ONLY. WHAT NOBODY VISITED, NOBODY FINDS.' },
        { t: 'say', who: 'grant', text: 'He wants the unviewed properties to vanish from every report. Which tells me the Order hid something in exactly those.' },
        { t: 'say', who: 'juno', text: 'In 2022 the old city’s population dropped below fifty thousand. Venice knows all about empty rooms. Let’s find these ones before he does.' },
        { t: 'journal', title: 'Outer joins: nobody left behind', md: `
## When a tuple has no partner
Often a tuple in one relation does **not have a matching tuple** in the other. We may still want tuples from one of the relations to **appear in the result even when there are no matching values** in the other relation. This can be accomplished using the **Outer join**.

:::def (Left) outer join: R ⟕ S
A join in which tuples from R that do **not** have matching values in the common attributes of S are **also included** in the result relation. **Missing values in the second relation are set to null.**
:::

The advantage of an outer join is that **information is preserved**: tuples that would have been lost in an inner join are retained.

| Join | What it keeps |
|---|---|
| Inner: theta, equi, natural | Only the tuples that find a match |
| **Left outer** R ⟕ S | Every tuple of the **left-hand** relation R; S’s attributes are null where there is no match |
| **Right outer** R ⟖ S | Every tuple of the **right-hand** relation S; R’s attributes are null where there is no match |
| **Full outer** R ⟗ S | **All** tuples of **both** relations, padded with nulls whenever no matching tuples are found |

## The status report
*Produce a status report on property viewings*: a relation containing the properties that have been viewed, with comments, **and** those that have not been viewed.

\`\`\`text
π propertyNo, street, city (PropertyForRent) ⟕ Viewing
\`\`\`

The left outer join keeps **all** tuples from PropertyForRent. **PL94, PG21 and PG16** have no viewings, so their Viewing attributes (clientNo, viewDate, comment) are **null**. Strictly speaking this is a **left (natural) outer join**: it matches on the common attribute propertyNo and keeps every tuple in the left-hand relation.

:::warn Two kinds of empty
CR56’s viewings of PG4 and PG36 have no comment. Those nulls were **already in Viewing**: blank comments on matching rows remain blank. Padding is different: an unmatched tuple gets null in **every** attribute that comes from the other relation.
:::

:::tip The handout’s outer join
The guild handout’s outer join “includes all rows from **both** relations”: a row with no match appears with the additional columns filled with null, so every record from both relations is listed **at least once**. In the terms above, that is a **full** outer join: D3 (Research) appears with null EmpNum, EmpName and Salary.
:::

## At the lecterns
\`\`\`text
R ⟕ S   or  R ljoin S    left outer join (natural: matches on the common attributes)
R ⟖ S   or  R rjoin S    right outer join
R ⟗ S   or  R fjoin S    full outer join
R ⟕[R.a = S.b] S         an outer join with a written predicate
\`\`\`

The lectern palette has a button for ⟕ only, so type the words **rjoin** and **fjoin** for the other two. Left and right always refer to the **position** of the operand in the expression.

:::exam
Asked to distinguish the joins using Client and Viewing? **Theta join**: σF(Client × Viewing). **Equijoin**: equality only, **both** clientNo columns kept. **Natural join**: **one** clientNo. **Left outer join** Client ⟕ Viewing: also keeps **CR74**, who viewed nothing, with null Viewing attributes, so **information is preserved**.
:::
` },
        { t: 'ra', who: 'archivist', prompt: 'Produce the Order’s **status report on property viewings**: the **propertyNo, street and city** of **every** property, with its viewings if it has any. Put the PropertyForRent projection on the **left** and left outer join it to Viewing (type ⟕, or the word ljoin).',
          solution: 'π[propertyNo, street, city](PropertyForRent) ⟕ Viewing',
          explain: '8 tuples and 6 attributes. Viewed properties appear once per viewing; PL94, PG21 and PG16 appear once each, with null clientNo, viewDate and comment. An inner join would have returned only 5 tuples and lost all three.' },
        { t: 'pick', who: 'grant', prompt: 'Here is the report. Click every tuple that the outer join **padded** with nulls. Careful: some viewings simply had no comment.', table: STATUS, mode: 'rows', answer: [2, 6, 7],
          explain: 'PL94, PG21 and PG16 had no matching Viewing tuple at all, so every attribute from Viewing was padded with null. CR56’s viewings of PG4 and PG36 are real matches whose comment was already null in Viewing.' },
        { t: 'ra', who: 'juno', prompt: 'The door at the end of this hall has a dial with three rings. Ninety-four, twenty-one, sixteen, I bet. Order of the Index, you are such nerds. But my copy of the report starts from **Viewing**: Viewing must stay on the **left**, **π propertyNo, street, city (PropertyForRent)** goes on the right, and **every** property must still appear. Which outer join does that? Write the expression (the words ljoin, rjoin and fjoin all work).',
          solution: 'Viewing ⟖ π[propertyNo, street, city](PropertyForRent)',
          explain: '8 tuples again, now with Viewing’s four attributes first, then street and city. A **right** outer join keeps every tuple of the right-hand relation, so PL94, PG21 and PG16 come back with null clientNo, viewDate and comment. Left and right only name the operand that is preserved: R ⟖ S holds the same information as S ⟕ R. A full outer join gives these 8 tuples too, because every viewing refers to a real property, as referential integrity demands, so the left side has no orphans to keep.' },
        { t: 'match', who: 'juno', prompt: 'Before we go, I’m labelling the hall’s four doors. Match each join to what it keeps.', pairs: [
          ['Theta join, equijoin or natural join', 'Only the tuples that find a match'],
          ['Left outer join R ⟕ S', 'Every tuple of R, with nulls where S has no match'],
          ['Right outer join R ⟖ S', 'Every tuple of S, with nulls where R has no match'],
          ['Full outer join R ⟗ S', 'Every tuple of both relations, padded with nulls wherever no match is found'],
        ], explain: 'Inner joins keep only matches. Outer joins preserve information: the left one keeps all of the left-hand relation, the right one all of the right-hand relation, and the full one both.' },
        { t: 'ra', who: 'grant', prompt: 'The guild handout’s outer join, shown here, lists **every row of both** relations at least once. Build DreamHome’s version, a management report: **π staffNo, lName (Staff)** on the **left**, **π propertyNo, staffNo (PropertyForRent)** on the right, matched on their one common attribute, staffNo. Keep every member of staff **and** every property, managed or not.', visual: { kind: 'table', table: FULL, hlRows: [4] },
          solution: 'π[staffNo, lName](Staff) ⟗ π[propertyNo, staffNo](PropertyForRent)',
          explain: '8 tuples of 3 attributes. Five are management pairs (Ann Beech manages two properties). John White (SL21) and Susan Brand (SG5) manage nothing, so their propertyNo is padded with null; PG4 has no manager, since its staffNo is null, so it comes back with null staffNo and lName. A left outer join would lose PG4 (7 tuples), a right outer join would lose White and Brand (6), and an inner join would lose all three (5). Only the full outer join keeps the orphans of both sides.',
          after: { kind: 'table', table: MGMT, hlRows: [0, 5, 7] } },
        { t: 'pick', who: 'grant', prompt: 'Exam drill, with the relations examiners love: in **Client ⟕ Viewing**, which client comes back padded with nulls? Click the tuple.', table: CLIENT, mode: 'rows', answer: [2],
          explain: 'CR74, Mike Ritchie, viewed nothing. An inner join drops him; the left outer join keeps him, with null propertyNo, viewDate and comment. That is your example for “information is preserved”.' },
        { t: 'sql', who: 'juno', prompt: 'My laptop runs SQL, and my version of the status report uses a plain **JOIN**: three properties vanish. Fix it so that **every** property appears, returning **propertyNo, street, city, clientNo, viewDate, comment**.', dataset: 'dreamhome',
          starter: 'SELECT p.propertyNo, p.street, p.city, v.clientNo, v.viewDate, v.comment\nFROM PropertyForRent p JOIN Viewing v ON p.propertyNo = v.propertyNo;',
          solution: 'SELECT p.propertyNo, p.street, p.city, v.clientNo, v.viewDate, v.comment FROM PropertyForRent p LEFT JOIN Viewing v ON p.propertyNo = v.propertyNo;',
          hint: 'A plain JOIN is an inner join. Make it a LEFT JOIN, with PropertyForRent on the left.',
          explain: 'Eight rows: the algebra’s status report exactly. SQL’s LEFT JOIN is the left outer join, so PL94, PG21 and PG16 come back with NULL in every Viewing column.' },
        { t: 'say', who: 'vane', text: 'Count your ghost houses, Rook. To learn who works in Glasgow you need both ledgers whole, every Staff column and every Branch column. My crew is loading them now.' },
        { t: 'journal', title: 'Semijoin: one side only', md: `
## Semijoin: R ▷F S
The **Semijoin** operation performs a **join** of the two relations and then **projects over the attributes of the first operand**.

:::def Semijoin
**R ▷F S = πA (R ⋈F S)**, where **A is the set of all attributes of R**. It produces a relation containing the tuples of R that **participate in the join** of R with S satisfying the predicate F.
:::

- Matched tuples are kept, but **only R’s attributes** are returned: S chooses which tuples of R survive and contributes no columns.
- One advantage of a semijoin is that it **decreases the number of tuples that need to be handled** to form the join.
- It can be rewritten using the **Projection** and **Join** operations, exactly as in the definition.

## Example: the Glasgow staff
*List complete details of all staff who work at the branch in Glasgow.* Only Staff attributes are needed, so keep the Staff tuples that match the selected Branch tuple:

\`\`\`text
Staff ▷ Staff.branchNo = Branch.branchNo (σ city = 'Glasgow' (Branch))
\`\`\`

σ selects the Glasgow branch, B003. The semijoin returns the complete Staff tuples that match it, **SG37, SG14 and SG5**, with all **eight** Staff attributes and nothing from Branch. Spelled out with the definition, A is Staff’s eight attributes:

\`\`\`text
π staffNo, fName, lName, position, sex, DOB, salary, Staff.branchNo
   ( Staff ⋈ Staff.branchNo = Branch.branchNo (σ city = 'Glasgow' (Branch)) )
\`\`\`

At the lecterns the predicate goes in brackets after ▷: \`R ▷[R.a = S.b] S\`. Without brackets, \`R ▷ S\` matches on the common attributes. In SQL a semijoin usually appears as a subquery:

\`\`\`sql
SELECT s.* FROM Staff s
WHERE s.branchNo IN (SELECT branchNo FROM Branch WHERE city = 'Glasgow');
\`\`\`

:::exam
What does a semijoin return? **Complete tuples of the first operand only**: the ones that participate in the join. Write **R ▷F S = πA(R ⋈F S)**, with A the set of all attributes of R.
:::
` },
        { t: 'ra', who: 'archivist', prompt: 'Travel lighter than Vane. List **complete details** of every member of staff who works at the branch in **Glasgow**, with **Staff attributes only**. The selection of the Glasgow branch is carved; type the semijoin predicate.',
          starter: "Staff ▷[ ] σ[city = 'Glasgow'](Branch)",
          solution: "Staff ▷[Staff.branchNo = Branch.branchNo] σ[city = 'Glasgow'](Branch)",
          explain: 'Ann Beech (SG37), David Ford (SG14) and Susan Brand (SG5): 3 tuples, 8 attributes, every one of them Staff’s. The Branch tuple did its job as a filter and stayed behind.' },
        { t: 'choice', who: 'grant', prompt: 'Vane says he needs both ledgers whole. Compare your semijoin with the **equijoin** of Staff and the Glasgow branch on Staff.branchNo = Branch.branchNo. What is the difference?', options: [
          { text: 'The same three staff, but the semijoin returns only Staff’s 8 attributes while the equijoin returns 8 + 4 = 12: the semijoin is πA of the join', correct: true, reply: 'Exactly. The semijoin uses Branch to choose tuples and leaves its columns behind, so there is less to handle. Vane is hauling ballast.' },
          { text: 'The semijoin returns the Branch attributes for Glasgow', reply: 'A semijoin returns the attributes of its first operand: Staff’s. Branch is only the filter.' },
          { text: 'The semijoin returns every member of staff, with nulls for those outside Glasgow', reply: 'Padding with nulls is what outer joins do. A semijoin keeps only the Staff tuples that participate in the join.' },
          { text: 'There is no difference: semijoin is another name for equijoin', reply: 'An equijoin keeps the attributes of both operands. A semijoin projects the join down to the first operand’s attributes.' },
        ] },
        { t: 'relic', title: 'Semijoins for SDD-1', year: '1981', text: 'In 1981 Philip Bernstein and Dah-Ming Chiu published *Using Semi-Joins to Solve Relational Queries* in the Journal of the ACM. Semijoins were put to work in **SDD-1**, an early distributed database built at Computer Corporation of America, where shipping whole relations between sites was slow and costly. Send only the join values across, keep only the tuples that will join, and far less data has to travel.' },
        { t: 'narrate', text: 'Vane’s launch wallows past the gallery, so low in the water that it scrapes the steps. At the end of the hall you turn the dial’s three rings to 94, 21 and 16, the rooms nobody saw, and the last lock of the Ledger Vault rumbles awake.' },
      ],
    },
    {
      id: 'r2-6-4', title: 'Omnia', goal: 'Use division to find who is related to every member of a set, rebuild it from π, × and −, and recover the Fragment of Rules', scene: 'venice', topic: 'division',
      beats: [
        { t: 'scene', scene: 'venice', caption: 'THE LEDGER VAULT · THE LAST LOCK · 3:41 AM' },
        { t: 'narrate', text: 'At the heart of the passage waits the ÷ seal: a round door, and on it a bronze winged lion. All over Venice the lion of Saint Mark holds an open book reading PAX TIBI MARCE, EVANGELISTA MEUS. This lion’s book bears a single word: OMNIA. All of them.' },
        { t: 'say', who: 'archivist', text: 'The last lock, Seeker. Its question turns on a single word: every. Name the client who viewed every three-room property, and the Fragment is yours.' },
        { t: 'journal', title: 'Division: related to every …', md: `
## Division: R ÷ S
The **Division** operation defines a relation over the attributes **C** that consists of the set of tuples from R that **match the combination of every tuple in S**. It is one of the classic operators introduced by **E. F. Codd**, the father of the relational model.

:::def Division
For **R(A, B)** and **S(B)**: the result is defined over **C = the attributes of R that are not in S**, and contains the tuples of R (over C) that match **every** tuple in S. In short: *keep the A values that pair with every required B.*
:::

Division is useful for queries of the form **“find all x that are related to every y in a given set”**: all X such that, for **every** Y in the set, the pair (X, Y) is present in another relation. The students who took **all** the required courses, the employees who work on **all** projects, the suppliers that supply **all** parts of a given type.

## The guild handout’s simple version
The handout’s **A DIVIDE B** returns the rows in A that match **every** row in B, and it requires table A to have **two columns** and table B **one**. The general definition allows more: C is simply whatever attributes R has that S does not.

## Worked example: every three-room property
*Identify all clients who have viewed **all** properties with three rooms.*

1. Use **Selection** to find all properties with three rooms: PG4 and PG36.
2. Use **Projection** to keep only those property numbers. That is the **divisor**, S(propertyNo).
3. The **dividend** pairs each client with each property they viewed: π clientNo, propertyNo (Viewing).
4. Use **Division** to obtain the clients who match **every** property in the divisor.

\`\`\`text
π clientNo, propertyNo (Viewing) ÷ π propertyNo (σ rooms = 3 (PropertyForRent))
\`\`\`

| clientNo | propertyNo | propertyNo in the divisor? |
|---|---|---|
| CR56 | PA14 | no |
| CR76 | PG4 | **yes** |
| CR56 | PG4 | **yes** |
| CR62 | PA14 | no |
| CR56 | PG36 | **yes** |

**CR56** appears with PG4 **and** PG36: in. **CR76** appears with PG4 only: out. **CR62** appears with neither: out. The result, over C = {clientNo}, is **{CR56}**.

At the lecterns: \`R ÷ S\` (or \`R divide S\`). Every attribute of S must also be an attribute of R.

:::warn Every is not any
Clients who viewed **at least one** three-room property: CR76 and CR56, a join (or semijoin) question. Clients who viewed **every** three-room property: CR56 only. That is division. The two coincide only when the divisor has **one tuple**: Aberdeen has a single property, PA14, so the clients who viewed every Aberdeen property (CR56 and CR62) are exactly those who viewed any.
:::

## Built from the five
Division is **not** one of the five fundamental operations: it can be rebuilt from **π, × and −**. With C the attributes of R that are not in S:

\`\`\`text
R ÷ S  =  π C (R)  −  π C ( (π C (R) × S) − R )
\`\`\`

Read it as a double negative:

1. **π C (R) × S** pairs every candidate with every required tuple: every pair that *should* exist.
2. Taking away **R**, the pairs that really exist, leaves the **missing** pairs.
3. **π C** of those gives every candidate missing **at least one** required tuple.
4. Take those away from all the candidates. Whoever is left misses **none**, so is related to **every** tuple of S.

At the three-room lock the missing pairs are (CR76, PG36), (CR62, PG4) and (CR62, PG36), so CR76 and CR62 drop out and **CR56** remains. SQL has no ÷ either, and uses the same double negative: two NOT EXISTS.

:::exam
For “find the clients who viewed every property with three rooms”: write the expression, name the **divisor** {PG4, PG36} and the **dividend** pairs, then explain that division keeps the clientNo values that appear with **every** divisor tuple. CR56 does; CR76 has only PG4. Result **{CR56}**.
:::
` },
        { t: 'sort', who: 'grant', prompt: 'Exam tip: listen for the word **every**. Sort each request: does it need **division**?', bins: ['Division: related to every y in a set', 'Not division'], items: [
          { text: 'Clients who have viewed every property with three rooms', bin: 0 },
          { text: 'Students who took all the required courses', bin: 0 },
          { text: 'Suppliers that supply all parts of a given type', bin: 0 },
          { text: 'Clients who have viewed at least one property with three rooms', bin: 1 },
          { text: 'Employees who work in the Marketing department', bin: 1 },
          { text: 'Properties that have never been viewed', bin: 1 },
        ], explain: '“All” and “every” over a set are division’s signature. “At least one” is a join or semijoin; “in Marketing” is a join with a selection; “never viewed” is a set difference, or the nulls of an outer join.' },
        { t: 'multi', who: 'grant', prompt: 'The guild handout’s version. **A** holds each employee’s DeptNum and Salary, with one new D2 employee on 60000 added for the example. **B** is a one-column table holding a single salary: **60000**. Which departments are in **A ÷ B**?', visual: { kind: 'table', table: HANDOUT_A },
          options: ['D1', 'D2', 'D3', 'None: no department has every salary'], answer: [0, 1],
          explain: 'D1 and D2. Each pairs with 60000: D1 through Lopez, D2 through the new employee. The result is defined over C = {DeptNum}, the attribute of A that is not in B, and D3 never appears in A, so it cannot appear in A ÷ B. With a one-row divisor, “every” and “any” mean the same. Give B two rows, 60000 and 55000, and only D1 survives: no D2 employee earns 55000.' },
        { t: 'say', who: 'vane', text: 'Step aside, children. Clients who viewed a three-room property: CR76 and CR56. Two names. Open up, little lion.' },
        { t: 'choice', who: 'juno', timer: 20, prompt: 'Vane enters CR76 and CR56, and the lion’s eyes flare red. What did he get wrong?', visual: { kind: 'table', table: DIVIDEND }, options: [
          { text: 'Division needs every divisor tuple: CR76 viewed PG4 but never PG36, so only CR56 qualifies', correct: true, reply: 'The lion rejected him, not us. He answered “any”; the lion asked “every”. CR56 alone pairs with both PG4 and PG36.' },
          { text: 'Nothing: the lock is broken', reply: 'The lock is fine. There is no (CR76, PG36) tuple, so CR76 does not match every divisor tuple.' },
          { text: 'He should have entered every client in Viewing', reply: 'That ignores the divisor entirely. Only a client paired with both PG4 and PG36 qualifies.' },
          { text: 'He should have entered PG4 and PG36', reply: 'Those are the divisor itself. The result is defined over C = {clientNo}: it lists clients, not properties.' },
        ] },
        { t: 'ra', who: 'archivist', prompt: 'The lion’s eyes still burn, Seeker. It will hear no more names until the ÷ seal opens to its own definition, as the ∩ seal once did. **Without ÷**, find the **clientNo** of every client who viewed **every** three-room property. Inside the empty brackets, pair every viewer with every three-room property, take away the pairs in **π clientNo, propertyNo (Viewing)**, and keep clientNo: the clients who **miss** a viewing. The outer − removes them.',
          starter: 'π[clientNo](Viewing) − π[clientNo]( )',
          solution: 'π[clientNo](Viewing) − π[clientNo]((π[clientNo](Viewing) × π[propertyNo](σ[rooms = 3](PropertyForRent))) − π[clientNo, propertyNo](Viewing))',
          explain: 'CR56. The product held the 3 × 2 = 6 viewings that should exist; taking away the real ones left the three that never happened: (CR76, PG36), (CR62, PG4) and (CR62, PG36). So CR76 and CR62 each miss at least one, and removing them from {CR56, CR76, CR62} leaves CR56. Every operation you used was fundamental: R ÷ S = π C (R) − π C ((π C (R) × S) − R).' },
        { t: 'sql', who: 'juno', prompt: 'Same trick in SQL, which has no ÷ either: a client qualifies when there is **no** three-room property that the client has **not** viewed. Fill the blank so the query returns the **clientNo** of every client who viewed **all** three-room properties.', dataset: 'dreamhome',
          starter: 'SELECT DISTINCT v.clientNo\nFROM Viewing v\nWHERE NOT EXISTS (\n  SELECT * FROM PropertyForRent p\n  WHERE p.rooms = 3\n    AND ___ (\n      SELECT * FROM Viewing v2\n      WHERE v2.clientNo = v.clientNo AND v2.propertyNo = p.propertyNo));',
          solution: 'SELECT DISTINCT v.clientNo FROM Viewing v WHERE NOT EXISTS (SELECT * FROM PropertyForRent p WHERE p.rooms = 3 AND NOT EXISTS (SELECT * FROM Viewing v2 WHERE v2.clientNo = v.clientNo AND v2.propertyNo = p.propertyNo));',
          hint: 'Replace ___ with NOT EXISTS: no three-room property may be missing from this client’s viewings.',
          explain: 'CR56, and only CR56. For CR76 the middle query finds PG36, a three-room property CR76 never viewed, so the outer NOT EXISTS fails. Two NOT EXISTS make one “for every”: the same double negative as π, × and −.' },
        { t: 'ra', who: 'archivist', prompt: 'Now the lion will hear a name, not a number. Write the **division** inside the empty parentheses, so that the natural join with Client can supply the **fName** and **lName** of the client who viewed **every** property with **three rooms**.',
          starter: 'π[fName, lName](Client ⋈ ( ))',
          solution: 'π[fName, lName](Client ⋈ (π[clientNo, propertyNo](Viewing) ÷ π[propertyNo](σ[rooms = 3](PropertyForRent))))',
          explain: 'Aline Stewart. σ found the three-room properties, π made the divisor {PG4, PG36}, ÷ kept the clients paired with both, {CR56}, and the natural join with Client turned that clientNo into a name. Six operations, each result feeding the next: the whole vault in one expression.' },
        { t: 'journal', title: 'Every operation on one page', md: `
## The summary table
| Operation | Notation | Function |
|---|---|---|
| Selection | σ p (R) | The tuples of R that satisfy the predicate |
| Projection | π a1…an (R) | A vertical subset of R; duplicates eliminated |
| Union | R ∪ S | Tuples in R, in S or in both; union-compatible |
| Set difference | R − S | Tuples in R that are not in S; union-compatible |
| Intersection | R ∩ S | Tuples in both R and S; union-compatible |
| Cartesian product | R × S | Every tuple of R concatenated with every tuple of S |
| Theta join | R ⋈F S | Tuples of R × S that satisfy the predicate F |
| Equijoin | R ⋈F S | A theta join whose F contains only equality comparisons |
| Natural join | R ⋈ S | An equijoin over all common attributes, one copy of each kept |
| (Left) outer join | R ⟕ S | Unmatched tuples of R kept as well, padded with nulls |
| Semijoin | R ▷F S | The tuples of R that participate in the join with S |
| Division | R ÷ S | The tuples over C (attributes of R not in S) that match every tuple of S |

:::tip Practise in the arena
The [Relational Algebra Pipeline](#/arena?lang=ra) evaluates any expression on the DreamHome relations and the guild roster, and shows the relation produced at every step.
:::

:::exam
Grant’s last tip for the paper: **“every”** or **“all”** over a set means **division**; **“including those with none”** means an **outer join**; **“details of R only, for those that match S”** means a **semijoin**; and any theta join can be rewritten as **σF(R × S)**.
:::

## What Venice taught you
- A **database solution** pays off when an organisation must coordinate multiple users, data items and application components, with concurrent updates and shared reporting. Its objective: **one controlled representation of data** with consistent access and enforceable rules.
- **Business rules** are precise, declarative, atomic, unambiguous and testable: *Subject + must/may + verb + object + quantity*, written in both directions.
- The **relational algebra** is procedural, the calculus non-procedural, and the two are formally equivalent. **Closure** lets every result relation feed the next operation, set-at-a-time.
- The **five fundamental operations**, σ, π, ∪, −, ×, perform most retrieval tasks; **join, intersection and division** are built from them.
- **Joins** pair related tuples (theta, equi, natural, outer, semi); **division** answers “every”.
` },
        { t: 'match', who: 'archivist', prompt: 'The Fragment’s case has one last seal. Match each operation to what it produces.', pairs: [
          ['Theta join R ⋈F S', 'The tuples of R × S that satisfy the predicate F'],
          ['Equijoin', 'A theta join whose predicate uses only equality'],
          ['Natural join R ⋈ S', 'An equijoin over all common attributes, one copy of each kept'],
          ['(Left) outer join R ⟕ S', 'Every tuple of R, padded with nulls where S has no match'],
          ['Semijoin R ▷F S', 'The tuples of R that participate in the join, with R’s attributes only'],
          ['Division R ÷ S', 'The tuples over C that match every tuple of S'],
        ], explain: 'The whole join family, plus division. Grant’s advice: be able to write the summary table from memory, notation and all.' },
        { t: 'narrate', text: 'The lion’s book swings open. Inside, on faded red velvet, lies a slab of glass etched with operators: the Fragment of Rules. As you lift it, light pours through the glass and throws a new map across the dome: mountains, a cave mouth, and boxes joined by lines.' },
        { t: 'say', who: 'archivist', text: 'Rules that constrain, operations that answer. The Fragment of Rules is yours, Seeker. The next guardian waits where the Order drew its maps.' },
        { t: 'say', who: 'vane', text: 'Keep the trinket. I have a copy of that map now, and the caves of the Atlas will be far less forgiving. Their maps lie about how many of everything there are.' },
        { t: 'say', who: 'juno', text: 'Caves in the Atlas Mountains of Morocco. I’m booking us out of Marco Polo airport before he buys every seat on the plane.' },
        { t: 'say', who: 'grant', text: 'Boxes joined by lines, carved in rock: someone drew entity maps down there. Pack for the mountains, Rook. And bring a pencil.' },
      ],
    },
  ],
}
export default level
