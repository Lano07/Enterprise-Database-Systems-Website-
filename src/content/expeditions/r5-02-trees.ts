import type { Level, TableData } from '../../expedition/types'

// Query trees drawn as plain text (leaves at the bottom, the root at the top), as in the lecture slides.
const TREE_DEPT = [
  '          π EName, Salary',
  '                 |',
  '          ⋈ DNo = DeptNo',
  '            /          \\',
  'σ DName = "Marketing"   EMPLOYEE',
  '          |',
  '     DEPARTMENT',
].join('\n')

const LOAN: TableData = {
  caption: 'Loan: the ten-row ledger from the join lecture',
  head: ['LoanId', 'MemberId', 'BookId', 'DateOut', 'DateDue', 'DateReturned'],
  rows: [
    ['01234', '05711045', 'ROB7600', '27-10-2005', '04-11-2005', null],
    ['01235', '05731045', 'ADM3713', '27-10-2005', '10-11-2005', null],
    ['01236', '05711035', 'OSB14565', '27-10-2005', '04-11-2005', null],
    ['01237', '05731045', 'ROB7600', '20-10-2005', '27-10-2005', '27-10-2005'],
    ['01238', '05721045', 'ELM1074', '27-10-2005', '04-11-2005', null],
    ['01239', '05711045', 'ADM3713', '20-10-2005', '24-10-2005', '24-10-2005'],
    ['01240', '05710095', 'OSB14565', '21-10-2005', '04-11-2005', null],
    ['01241', '05711045', 'ELM1074', '05-10-2005', '14-10-2005', '14-10-2005'],
    ['01242', '05611045', 'HMN8660', '27-10-2005', '04-11-2005', null],
    ['01243', '05781045', 'ADM3713', '18-10-2005', '27-10-2005', '27-10-2005'],
  ],
}

const PROPERTY: TableData = {
  caption: 'PropertyForRent (some columns)',
  head: ['propertyNo', 'street', 'city', 'type', 'rooms', 'rent', 'staffNo', 'branchNo'],
  rows: [
    ['PA14', '16 Holhead', 'Aberdeen', 'House', 6, 650, 'SA9', 'B007'],
    ['PL94', '6 Argyll St', 'London', 'Flat', 4, 400, 'SL41', 'B005'],
    ['PG4', '6 Lawrence St', 'Glasgow', 'Flat', 3, 350, null, 'B003'],
    ['PG36', '2 Manor Rd', 'Glasgow', 'Flat', 3, 375, 'SG37', 'B003'],
    ['PG21', '18 Dale Rd', 'Glasgow', 'House', 5, 600, 'SG37', 'B003'],
    ['PG16', '5 Novar Dr', 'Glasgow', 'Flat', 4, 450, 'SG14', 'B003'],
  ],
}

const level: Level = {
  id: 'x-r5-trees', realm: 'r5', order: 2, lesson: 'r5-trees', topic: 'trees',
  title: 'Query trees: restrict before you join',
  summary: 'Read and build query trees: relations at the leaves, operations inside, the result at the root. The lecture’s Book and Loan examples, bottom-up execution, and why restricting before joining is more efficient.',
  sublevels: [
    {
      id: 'r5-2-1', title: 'The Astronomical Dial', goal: 'Read a query tree: input relations at the leaves, operations as internal nodes, the result at the root', scene: 'observatory',
      beats: [
        { t: 'scene', scene: 'observatory', caption: 'THE ASTRONOMICAL DIAL · 10:21 PM' },
        { t: 'narrate', text: 'The great dial blazes to life above Old Town Square. Its rings and pointers form an astrolabe: the zodiac, the golden Sun, the turning Moon. Tonight, thin lines of light branch across it like the roots of a tree.' },
        { t: 'say', who: 'juno', text: 'Fun fact: the outer ring of that dial counts Old Czech hours, which started the day at sunset. Less fun fact: there is now a second ring, and it is counting down to midnight.' },
        { t: 'say', who: 'archivist', text: 'The engine does not think in sentences, Seeker. It thinks in trees. Every query it weighs is first drawn as one. Learn to read them before the great gear turns.' },
        { t: 'show', who: 'archivist', text: 'The tree on the dial: the lecture’s example query tree. Leaves at the bottom, the root at the top.', visual: { kind: 'code', lang: 'text', code: TREE_DEPT } },
        { t: 'journal', title: 'Query trees', md: `
:::def Query tree
A **query tree** is a tree structure that corresponds to a **relational algebra expression**. The **input relations are the leaf nodes** of the tree and the **relational algebra operations are the internal nodes**.
:::

## How a query tree executes
1. An internal node’s operation **executes when its operands are available**.
2. That internal node is then **replaced by the relation that results** from executing the operation.
3. Execution **terminates when the root node is executed** and produces the **result relation**.

So a tree runs **bottom-up**: from the leaves, through the operations, to the root.

| Symbol | Operation | Where it comes from in SQL |
|---|---|---|
| **σ** (sigma) | Restrict: keep the rows that satisfy a condition | a WHERE condition on one table |
| **π** (pi) | Project: keep only some columns | the SELECT list |
| **⋈** (bowtie) | Join: combine rows of two relations that match | the condition matching two tables |

The dial shows the lecture’s example: restrict DEPARTMENT to Marketing, join the result with EMPLOYEE on DNo = DeptNo, then project EName and Salary at the root.
` },
        { t: 'sort', who: 'grant', prompt: 'Sort every node on the dial’s tree.', visual: { kind: 'code', lang: 'text', code: TREE_DEPT }, bins: ['Leaf node: an input relation', 'Internal node: an operation'], items: [
          { text: 'DEPARTMENT', bin: 0 },
          { text: 'EMPLOYEE', bin: 0 },
          { text: 'σ DName = "Marketing"', bin: 1 },
          { text: '⋈ DNo = DeptNo', bin: 1 },
          { text: 'π EName, Salary', bin: 1 },
        ], explain: 'Relations sit at the leaves; every relational algebra operation is an internal node. π EName, Salary is internal too: it is the root, the last operation to run.' },
        { t: 'choice', who: 'archivist', prompt: 'Which node finishes the execution and produces the **result relation**?', visual: { kind: 'code', lang: 'text', code: TREE_DEPT }, options: [
          { text: 'π EName, Salary, the root', correct: true, reply: 'Yes. Execution terminates when the root node is executed and produces the result relation.' },
          { text: 'DEPARTMENT, because it is read first', reply: 'Leaves are inputs, not operations. Reading DEPARTMENT is where the work starts, not where it ends.' },
          { text: 'σ DName = "Marketing", because it filters the rows', reply: 'σ is the first operation to run, as soon as DEPARTMENT is available. Its result then feeds the join, so it cannot be last.' },
          { text: '⋈ DNo = DeptNo, because joining is the hardest step', reply: 'The join runs once both of its operands are ready, but its result still has to be projected. The root finishes last.' },
        ] },
        { t: 'say', who: 'juno', text: 'The Order’s archive has an algebra engine, and the dial’s tables are in it as Employee and Department. Their columns are EmpName, Salary, DeptName and DeptNum, so the join is a natural join on DeptNum.' },
        { t: 'ra', who: 'juno', prompt: "Write the dial’s tree as one relational algebra expression: restrict **Department** to DeptName = 'Marketing', join the result with **Employee**, then project **EmpName** and **Salary**.", starter: 'π[EmpName, Salary](', solution: "π[EmpName, Salary](σ[DeptName = 'Marketing'](Department) ⋈ Employee)",
          explain: 'Written inside out, the way the tree runs bottom-up: σ keeps department D1 (Marketing), the join on DeptNum brings in Lopez and Chang, and π at the root keeps their names and salaries. The engine’s list of steps is the tree, executed node by node.' },
        { t: 'say', who: 'grant', text: 'Now the lecture’s own first example, from a library database: one relation, Book(BookId, BookName, Edition), and one condition.' },
        { t: 'journal', title: 'Example 1: one table, one condition', md: `
**Display the name of the book whose BookId is 'ADM3713'.**

\`\`\`sql
SELECT BookName
FROM Book
WHERE BookId = 'ADM3713';
\`\`\`

The equivalent relational algebra expression:

\`\`\`text
π BookName (σ BookId = 'ADM3713' (Book))
\`\`\`

The corresponding query tree: **Book** is the leaf, **σ** sits above it, and **π** is the root.

\`\`\`text
     π BookName
         |
σ BookId = 'ADM3713'
         |
       Book
\`\`\`

:::tip From expression to tree
The **innermost** operation is the **lowest** internal node. Work outwards: each enclosing operation sits one level higher, and the outermost one is the root.
:::
` },
        { t: 'ra', who: 'grant', prompt: "Example 1’s shape on the archive’s DreamHome tables: display the **street** of the branch whose branchNo is **B003**. One leaf (Branch), σ above it, π at the root.", starter: 'π[street](', solution: "π[street](σ[branchNo = 'B003'](Branch))",
          explain: 'Branch is the leaf, σ branchNo = B003 keeps one tuple, and π street at the root returns 163 Main St. Same shape as Example 1: one leaf, one restriction, one projection.' },
        { t: 'say', who: 'archivist', text: 'One table makes a single branch, Seeker. The next card names two ledgers.' },
      ],
    },
    {
      id: 'r5-2-2', title: 'Two Ledgers, One Join', goal: 'Turn the lecture’s two-table query into relational algebra and a query tree, then run it bottom-up', scene: 'observatory',
      beats: [
        { t: 'scene', scene: 'observatory', caption: 'THE DIAL’S INNER RING · 10:33 PM' },
        { t: 'narrate', text: 'A second brass card drops from the slot. This one names two of the Order’s ledgers at once: the Loan register and the Book catalogue.' },
        { t: 'show', who: 'juno', text: 'The second card: Example 2 from the lecture. Display the BookId and BookName of all books borrowed on 27 March 2007.', visual: { kind: 'code', lang: 'sql', code: "SELECT BookId, BookName\nFROM Loan, Book\nWHERE Loan.BookId = Book.BookId\nAND DateOut = '27-Mar-2007';" } },
        { t: 'say', who: 'grant', text: 'Two relations, and a WHERE clause doing two different jobs. One condition matches each loan to its book; the other picks a date. In a tree, those two jobs become two different nodes.' },
        { t: 'match', who: 'grant', prompt: 'Match each piece of the card to the part of the query tree it becomes.', pairs: [
          ['SELECT BookId, BookName', 'π BookId, BookName, the root'],
          ['FROM Loan, Book', 'The leaves: Loan and Book'],
          ["DateOut = '27-Mar-2007'", 'σ, a restriction on Loan'],
          ['Loan.BookId = Book.BookId', '⋈, the join of Loan and Book'],
        ], explain: 'The SELECT list becomes the projection at the root, the relations in FROM become the leaves, the date condition restricts Loan, and the matching condition becomes the join.' },
        { t: 'journal', title: 'Example 2 as a query tree', md: `
The equivalent relational algebra expression:

\`\`\`text
π BookId, BookName ((σ DateOut = '27-Mar-2007' (Loan)) ⋈ Loan.BookId = Book.BookId Book)
\`\`\`

\`\`\`text
            π BookId, BookName
                     |
        ⋈ Loan.BookId = Book.BookId
              /              \\
σ DateOut = '27-Mar-2007'     Book
            |
          Loan
\`\`\`

## Executing it bottom-up
1. The leaves **Loan** and **Book** are the inputs.
2. **σ DateOut = '27-Mar-2007'** has its operand (Loan), so it executes and is replaced by its result: only the loans made on that date.
3. **⋈ Loan.BookId = Book.BookId** now has both operands, so it executes, pairing each of those loans with its book.
4. **π BookId, BookName**, the root, executes last and produces the result relation.

:::tip A detail a real DBMS would catch
Loan and Book both have a BookId attribute, so a real DBMS rejects an unqualified BookId in the SELECT list as **ambiguous**: the validator from the first gear at work. The revised join lecture qualifies it: **SELECT b.BookId, b.BookName**.
:::
` },
        { t: 'order', who: 'archivist', prompt: 'The dial’s gears turn only in execution order. Arrange the steps of Example 2’s tree.', items: [
          'Loan and Book, the leaves, are available as inputs',
          "σ DateOut = '27-Mar-2007' executes on Loan and is replaced by its result",
          '⋈ Loan.BookId = Book.BookId executes, now that both of its operands are available',
          'π BookId, BookName executes at the root and produces the result relation',
        ], explain: 'An internal node runs as soon as its operands exist. σ needs only Loan; the join needs σ’s result and Book; the projection needs the join’s result. The root finishes last.' },
        { t: 'say', who: 'juno', text: 'Snag: the Order’s Loan ledger has no loans from March 2007. I’m swapping in the ten-row ledger from the join lecture and its date, 27-10-2005. Same tree, new date.' },
        { t: 'pick', who: 'juno', prompt: 'Run the restriction by hand. Click every Loan tuple that survives **σ DateOut = 27-10-2005** and travels up to the join.', table: LOAN, mode: 'rows', answer: [0, 1, 2, 4, 8],
          explain: 'Loans 01234, 01235, 01236, 01238 and 01242 were taken out on 27-10-2005. Five of the ten tuples go up to the join; the other five are discarded before the join ever sees them.' },
        { t: 'say', who: 'vane', text: 'Charming. Restrict, then join. Why not join the whole ledger first and restrict at the end? The answer is identical.' },
        { t: 'say', who: 'grant', text: 'The answer is identical, Silas. The work is not. Rook, count what the join would be fed his way.' },
        { t: 'num', who: 'grant', prompt: 'Vane’s way: join all ten Loan tuples with Book **first**. Every loan matches exactly one book, because Loan.BookId is a foreign key referencing Book’s primary key. How many rows does the join produce before σ trims them?', visual: { kind: 'table', table: LOAN }, answer: 10,
          explain: 'Ten loans, each matched to exactly one book: 10 joined rows, of which σ then keeps 5. Restricting first, only the 5 qualifying Loan tuples reach the join and it produces 5 rows. Same result, half the joining.' },
        { t: 'say', who: 'archivist', text: 'Five tuples or ten. On a ledger of millions, that choice is the difference between midnight and morning. Climb to the gear of orders.' },
      ],
    },
    {
      id: 'r5-2-3', title: 'Restrict Before You Join', goal: 'Explain why several query trees can answer one query and why restricting before joining is more efficient', scene: 'observatory',
      beats: [
        { t: 'scene', scene: 'observatory', caption: 'THE GEAR OF ORDERS · 10:49 PM' },
        { t: 'narrate', text: 'Two gear trains sit side by side, both built for the same query. In one, a small σ gear turns beneath the great ⋈ wheel. In the other, someone has bolted it on above.' },
        { t: 'journal', title: 'Many trees, one answer', md: `
**Several possible query trees may correspond to the same query.** The internal nodes can be reordered: for Example 2, the join of Book and Loan could be done **before** the restriction on Loan. (Below, d is the date asked for, and ⋈ BookId joins Loan.BookId = Book.BookId.)

**Preferred: restrict before join**

\`\`\`text
     π BookId, BookName
             |
          ⋈ BookId
         /        \\
 σ DateOut = d    BOOK
       |
     LOAN
\`\`\`

**Less efficient: join before restrict**

\`\`\`text
     π BookId, BookName
             |
       σ DateOut = d
             |
          ⋈ BookId
         /        \\
      LOAN        BOOK
\`\`\`

Both trees produce the same result relation. They do not cost the same. With the ten-row Loan ledger and d = 27-10-2005:

| | Restrict first | Join first |
|---|---|---|
| Loan tuples that reach the join | 5 | 10 |
| Rows the join produces | 5 | 10 |
| Rows left after σ | 5 | 5 |

:::key The rule
In general, it is **more efficient to perform the restriction before the join**, because **fewer tuples reach the join operation**.
:::

:::exam
A favourite written question: describe the steps in processing a query, **draw the query tree** for Example 2 (leaves Loan and Book; σ DateOut above Loan; ⋈ Loan.BookId = Book.BookId joining that result with Book; π BookId, BookName at the root), and **explain why restricting before joining is preferred**: fewer tuples reach the join, which is the expensive operation.
:::
` },
        { t: 'say', who: 'vane', text: 'Same answer, Doctor. Order is a superstition for clerks. Join everything; filter at leisure.' },
        { t: 'say', who: 'grant', text: 'Same answer, yes. Several trees can answer one query, and the optimizer may pick any of them. A good one picks the tree that sends fewer tuples into the join.' },
        { t: 'choice', who: 'archivist', timer: 15, prompt: 'The great wheel is turning. Which gear train do you engage?', options: [
          { text: 'Restrict first: σ DateOut sits below the join, so only the qualifying loans reach ⋈', correct: true, reply: 'Engaged. Fewer tuples reach the join operation, so the same answer costs less work. That is why restricting before joining is generally more efficient.' },
          { text: 'Join first, as Vane built it: the answer is the same', reply: 'The answer is the same, but every Loan tuple is dragged through the join before σ throws half of them away.' },
          { text: 'Either one: the same answer always means the same cost', reply: 'Equivalent trees return the same relation, but each operation handles a different number of tuples, so the cost differs.' },
          { text: 'Neither: a restriction may only be applied directly to a leaf', reply: 'Not so. In Vane’s tree σ sits above the join and it is still a valid tree. It is simply the less efficient one.' },
        ] },
        { t: 'say', who: 'juno', text: 'Same lesson on the DreamHome archive. The Order wants every Glasgow property, with the name of the member of staff who manages it.' },
        { t: 'pick', who: 'juno', prompt: "Restrict first. Click every PropertyForRent tuple that survives **σ city = 'Glasgow'** and goes on to the join.", table: PROPERTY, mode: 'rows', answer: [2, 3, 4, 5],
          explain: 'PG4, PG36, PG21 and PG16 are in Glasgow: 4 of the 6 tuples reach the join. PG4 has no staffNo, so it finds no partner in Staff, which will leave 3 rows.' },
        { t: 'ra', who: 'grant', prompt: "Build the whole tree in the algebra engine, restriction first: restrict **PropertyForRent** to city = 'Glasgow', join the result with **Staff** on PropertyForRent.staffNo = Staff.staffNo, and project **propertyNo**, **fName** and **lName**. The starter is missing the restriction: add it as the join’s left operand, then watch the cardinality of each step.",
          starter: 'π[propertyNo, fName, lName]( ⋈[PropertyForRent.staffNo = Staff.staffNo] Staff)', solution: "π[propertyNo, fName, lName](σ[city = 'Glasgow'](PropertyForRent) ⋈[PropertyForRent.staffNo = Staff.staffNo] Staff)",
          explain: 'The steps show it: σ hands 4 tuples to the join, the join keeps 3 (PG4 has no staff), and π returns them. Join first instead and the join would process all 6 properties, producing 5 rows before σ cut them to 3.' },
        { t: 'sql', who: 'grant', prompt: 'Now write the same tree as SQL: the **propertyNo** of each Glasgow property with the **fName** and **lName** of the member of staff who manages it. The join is written for you; add the restriction.', dataset: 'dreamhome',
          starter: 'SELECT p.propertyNo, s.fName, s.lName\nFROM PropertyForRent p JOIN Staff s ON p.staffNo = s.staffNo\nWHERE ',
          solution: "SELECT p.propertyNo, s.fName, s.lName FROM PropertyForRent p JOIN Staff s ON p.staffNo = s.staffNo WHERE p.city = 'Glasgow';",
          hint: "Finish the WHERE clause with p.city = 'Glasgow'.",
          explain: 'PG36 and PG21 (Ann Beech) and PG16 (David Ford). SQL only says what you want. The DBMS turns it into a tree, and the optimizer is free to apply the city restriction before the join, exactly as you did by hand.' },
        { t: 'relic', title: 'Wong and Youssefi’s decomposition', year: '1976', text: 'At UC Berkeley, Michael Stonebraker and Eugene Wong’s **INGRES** project built one of the first relational database systems. In 1976 Wong and Karel Youssefi described its query processor: it **decomposed** each query and ran the pieces that touch a single relation first, shrinking relations before combining them. Restrict before you join, in code.' },
        { t: 'say', who: 'vane', text: 'Trees, trees. Trees do not fetch data, little archaeologist. Disks do. And my Syndicate has been rearranging the Order’s shelves.' },
        { t: 'say', who: 'archivist', text: 'For once he speaks truly. A plan must still read the stored data. Go west, beneath the Old Town, to the library of the Jesuits, and learn to search.' },
        { t: 'narrate', text: 'Juno finds a tunnel behind the clockwork. In the Middle Ages much of the Old Town was raised by a few metres to escape the Vltava’s floods, and old ground floors became cellars. The tunnel threads through them, heading west.' },
      ],
    },
  ],
}
export default level
