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

const STAFF: TableData = {
  caption: 'Staff: a DreamHome ledger, copied into the vault',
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

const STAFF_AFTER: TableData = { ...STAFF, caption: 'Staff after lock 1: still all six tuples (the three Assistants that σ copied out are highlighted)' }

const PASCAL = `{ Vane’s program: record-at-a-time }
reset(staffFile);
while not eof(staffFile) do
begin
  read(staffFile, s);            { one record per pass of the loop }
  if s.salary > 10000 then
    writeln(s.staffNo, ' ', s.lName);
end;`

const level: Level = {
  id: 'x-r2-ra-intro', realm: 'r2', order: 3, lesson: 'r2-ra-intro', topic: 'ra-basics',
  title: 'Relational algebra: closure and the five fundamental operations',
  summary: 'Into the Ledger Vault: algebra (how) versus calculus (what), closure as a stair of canal locks where every result relation feeds the next, set-at-a-time versus record-at-a-time, and Codd’s eight operations: five fundamental, three built from them.',
  sublevels: [
    {
      id: 'r2-3-1', title: 'Two Keyholes', goal: 'Tell procedural relational algebra from non-procedural relational calculus, and know they are formally equivalent', scene: 'venice',
      beats: [
        { t: 'scene', scene: 'venice', caption: 'CA’ DEI REGISTRI · THE WATER GATE · 11:52 PM' },
        { t: 'narrate', text: 'Midnight at the Rialto. The market stalls are shuttered and the tide slaps at the steps. The guild’s charter, its riddles rewritten as clean business rules, has led you down a flooded stair to an iron water gate below Ca’ dei Registri.' },
        { t: 'say', who: 'grant', text: 'For centuries the Rialto was the only bridge across the Grand Canal. The stone one behind us was finished in 1591. The guild kept its real books a stone’s throw away, below the waterline.' },
        { t: 'say', who: 'juno', text: 'Juno on comms. My camera’s through the grille. Ledger spines: Branch, Staff, PropertyForRent, Viewing… that’s DreamHome! Plus a guild roster: Employee and Department.' },
        { t: 'say', who: 'grant', text: 'DreamHome Properties was a front company of the Order. The rules told us where the books are. To ask them anything, a data model needs a second part.' },
        { t: 'say', who: 'juno', text: 'The gate has two keyholes. One is engraved QUOMODO, the other QUID. Latin for “how” and “what”.' },
        { t: 'say', who: 'archivist', text: 'Seeker. The Order questioned its ledgers in two tongues. One tells the vault how to build an answer; the other only says what the answer is. Know both, or stay outside.' },
        { t: 'say', who: 'rook', text: 'So one keyhole wants directions, and the other just wants the destination.' },
        { t: 'journal', title: 'Two ways to ask', md: `
## Every data model needs a way to ask
Part of any data model is a **manipulation mechanism**, or **query language**, that allows the underlying data to be **retrieved and updated**. For the relational model, **Codd (1971)** defined two languages as the basis for relational languages: the **relational algebra** and the **relational calculus**.

| | Relational algebra | Relational calculus |
|---|---|---|
| Style | High-level **procedural** | **Non-procedural** |
| What it gives the DBMS | **How** to build a new relation from one or more relations in the database | The **definition** of a relation in terms of one or more database relations |
| Feels like | A recipe: which operations, in which order | A description of the finished result |

**High-level** means the algebra talks about whole relations, never files, pointers or disk blocks.

:::def Formally equivalent
The relational algebra and the relational calculus are **formally equivalent**: every expression in one has an equivalent expression in the other. Different style, same power.
:::

## One question, two tongues
*Which staff earn more than 10000?*

- **Algebra (how):** take Staff, keep the tuples with salary > 10000, then keep fName and lName. In the lecture’s notation: **π fName, lName (σ salary > 10000 (Staff))**.
- **Calculus style (what):** the fName and lName of every Staff tuple whose salary is greater than 10000. A definition of the result, with no steps. (The calculus has its own formal notation, which the lecture does not use; its non-procedural style is what matters here.)

## Typing the algebra in the vault
There are **several variations of syntax** for relational algebra commands. The lecture uses a common **symbolic notation** (σ, π, ∪, −, × and friends), presents it informally, and writes a condition or an attribute list as a subscript. The vault’s lecterns take that subscript in **square brackets**:

\`\`\`text
σ[salary > 10000](Staff)                    Selection (σ): keep the tuples that satisfy the condition
π[fName, lName](Staff)                      Projection (π): keep only the named attributes
π[fName, lName](σ[salary > 10000](Staff))   select first (inside), then project (around it)
\`\`\`

:::warn Procedural is not “one row at a time”
Procedural means you state the **steps**. Each step still works on **whole relations**, as the locks will show you.
:::

:::exam
To distinguish them: the algebra is **procedural** (it tells the DBMS **how** to build the relation), the calculus is **non-procedural** (it defines **what** the relation is in terms of existing relations), and the two are **formally equivalent**.
:::
` },
        { t: 'choice', who: 'archivist', prompt: 'The QUOMODO keyhole. Relational algebra is a **high-level procedural** language. What does **procedural** mean here?', options: [
          { text: 'It tells the DBMS **how** to build a new relation, as a sequence of operations on existing relations', correct: true, reply: 'Exactly. QUOMODO turns. You state which operations to apply, and in what order.' },
          { text: 'It only describes **what** the result must contain and leaves the steps to the DBMS', reply: 'That is QUID, the relational calculus: non-procedural. It defines the relation in terms of existing relations without saying how to build it.' },
          { text: 'It processes **one record at a time** inside a loop', reply: 'Procedural is not record-at-a-time. Every algebra step works on whole relations, as the locks will show you.' },
          { text: 'It is a **low-level** language that reads disk blocks directly', reply: 'The algebra is high-level: it talks about relations, never files, pointers or disk blocks.' },
        ] },
        { t: 'sort', who: 'grant', prompt: 'Requests are scratched into the gate. Does each one say **how** to build the result, or only **what** the result is?', bins: ['QUOMODO: procedural, the relational algebra (how)', 'QUID: non-procedural, the relational calculus style (what)'], items: [
          { text: 'Take Staff, keep the tuples with salary > 10000, then keep fName and lName', bin: 0 },
          { text: 'π city (Branch) ∪ π city (PropertyForRent)', bin: 0 },
          { text: 'First project Branch over city, then project PropertyForRent over city, then take the union', bin: 0 },
          { text: 'The fName and lName of every Staff tuple whose salary is greater than 10000', bin: 1 },
          { text: 'Every city in which some branch office or some property for rent is located', bin: 1 },
          { text: 'The EmpName of every Employee whose Salary exceeds 50000', bin: 1 },
        ], explain: 'Algebra requests list the operations and their order (take, keep, project, union), and an algebra expression is itself a sequence of operations. Calculus-style requests only define the result in terms of existing relations and leave the steps to the DBMS.' },
        { t: 'narrate', text: 'An outboard motor growls down the canal. A sleek black launch noses out of the dark, and Silas Vane stands at the bow, immaculate as ever.' },
        { t: 'say', who: 'vane', text: 'Two keyholes, Doctor? Choose QUID. The calculus can ask questions your plodding algebra never could.' },
        { t: 'choice', who: 'grant', prompt: 'Vane says the calculus can express queries the algebra cannot. Correct him.', options: [
          { text: 'They are **formally equivalent**: every expression in one has an equivalent expression in the other', correct: true, reply: 'Codd’s point exactly. Different style, same power. A recipe and a description can define the very same relation.' },
          { text: 'He is right: being non-procedural makes the calculus more powerful', reply: 'Non-procedural changes the style, not the power. Whatever the calculus can define, the algebra can build.' },
          { text: 'He has it backwards: the algebra is more powerful because you control every step', reply: 'Controlling the steps adds no power. The two languages are formally equivalent.' },
          { text: 'They cannot be compared, because they belong to different data models', reply: 'Both were defined by Codd (1971) for the same relational model, as the basis for relational languages.' },
        ] },
        { t: 'ra', who: 'archivist', prompt: 'QUID has accepted the definition “the EmpName of every Employee whose Salary exceeds 50000”. QUOMODO wants the same relation as a recipe: from **Employee**, keep the tuples with **Salary > 50000**, then keep only **EmpName**. The projection is already carved; type the condition between the empty square brackets.', visual: { kind: 'table', table: EMPLOYEE },
          starter: 'π[EmpName](σ[ ](Employee))',
          solution: 'π[EmpName](σ[Salary > 50000](Employee))',
          explain: 'Lopez (60000) and Chang (55000). The definition said what; your expression said how: select, then project. One relation, two tongues: that is formal equivalence in action.' },
        { t: 'match', who: 'archivist', prompt: 'One last test before the gate opens. Match each phrase to its term.', pairs: [
          ['The part of a data model that lets the underlying data be retrieved and updated', 'Manipulation mechanism (query language)'],
          ['High-level procedural: tells the DBMS how to build a new relation', 'Relational algebra'],
          ['Non-procedural: defines a relation in terms of existing relations', 'Relational calculus'],
          ['Every expression in one has an equivalent expression in the other', 'Formally equivalent'],
          ['Defined the algebra and the calculus as the basis for relational languages', 'Codd (1971)'],
        ], explain: 'A data model needs a manipulation mechanism. For the relational model, Codd (1971) defined two: the procedural algebra and the non-procedural calculus, and they are formally equivalent.' },
        { t: 'narrate', text: 'Both keyholes turn. Vane’s launch snarls away down a side canal, hunting for another way in. The water gate swings inward, and your torch finds a stair of stone lock chambers climbing into the dark.' },
      ],
    },
    {
      id: 'r2-3-2', title: 'The Lock Stair', goal: 'Explain closure: every operation takes relations and outputs a relation, so operations can be nested', scene: 'venice',
      beats: [
        { t: 'scene', scene: 'venice', caption: 'BENEATH CA’ DEI REGISTRI · THE LOCK STAIR · 12:09 AM' },
        { t: 'narrate', text: 'A flat-bottomed sandolo waits at the landing. Ahead, stone lock chambers climb toward the vault. Each has oak gates and a bronze lectern whose slot is carved as a lion’s mouth.' },
        { t: 'say', who: 'grant', text: 'Like the bocche di leone in the Doge’s Palace, where Venetians once posted secret denunciations. Here, I suspect, we post ledgers.' },
        { t: 'say', who: 'juno', text: 'Canal locks, not the kind a DBMS uses to keep two users apart. A boat enters, the gates shut, the water lifts it, and the boat that leaves one chamber is the boat that enters the next.' },
        { t: 'say', who: 'archivist', text: 'The vault’s first law, Seeker. What enters a lock is a relation. What leaves a lock is a relation. Nothing else may pass.' },
        { t: 'journal', title: 'Closure: relation in, relation out', md: `
## Relation in, relation out
The relational algebra is a theoretical language whose operations work on **one or more relations** to define **another relation**, **without changing the original relation(s)**.

- Both the **operands** and the **results** are relations.
- So the **output from one operation can become the input to another**.
- So expressions can be **nested** in the algebra, just as arithmetic operations can be nested.

:::def Closure
Relations are **closed under the algebra**, just as **numbers are closed under arithmetic** operations. Whatever operation you apply, relations go in and a relation comes out.
:::

\`\`\`text
Input relation → Operation 1 → Result relation → Operation 2 → Result relation
\`\`\`

| Arithmetic | Relational algebra |
|---|---|
| (3 + 4) × 2 | π fName, lName (σ position = 'Manager' (Staff)) |
| 3 + 4 produces a **number** | σ position = 'Manager' (Staff) produces a **relation** (the 2 managers) |
| × 2 takes that number as its input | π fName, lName takes that relation as its input |
| Numbers in, number out | Relations in, relation out |

Read a nested expression **inside out**: the innermost operation is evaluated first, and its result relation feeds the operation wrapped around it. The original Staff relation is never altered.

:::warn Closure is not locking
Closure has nothing to do with locking tables or closing them to other users. It means that every result is again a relation.
:::

:::tip Watch closure happen
When you evaluate an expression at a lectern, the relations produced by its last few operations appear one after another, each with its **degree** (number of attributes) and **cardinality** (number of tuples), and each one feeds the next. The [Relational Algebra Pipeline](#/arena?lang=ra) shows every step of a longer expression.
:::

:::exam
“What is closure and why does it matter?” Operands and results are both relations, so the output of one operation can be the input to another. That is what lets expressions be **nested**, just like arithmetic.
:::
` },
        { t: 'choice', who: 'archivist', prompt: 'State the vault’s first law. Which statement **is closure**?', options: [
          { text: 'Relations are closed under the algebra, just as numbers are closed under arithmetic: every operation takes relations and outputs a relation, so operations can be nested', correct: true, reply: 'The law exactly, Seeker. Relations in, relation out, and so one result may feed the next.' },
          { text: 'A relation is closed to other users while an operation runs on it', reply: 'That describes locking, a different subject entirely. Closure is about what an operation outputs: always a relation.' },
          { text: 'Every expression must be closed off with a final projection', reply: 'There is no such rule. An expression may end with any operation; whichever comes last, it outputs a relation.' },
          { text: 'Operations must be applied one at a time and can never be combined in one expression', reply: 'The opposite. Because every output is a relation, operations combine and nest, like (3 + 4) × 2.' },
        ] },
        { t: 'order', who: 'juno', prompt: 'The lecture draws closure as a chain: input relation, operation, result relation, operation, result relation. I want the names of the guild’s **D1** members from the roster. Put the chain in order.', visual: { kind: 'table', table: EMPLOYEE }, items: [
          'Input relation: Employee (4 tuples, 4 attributes)',
          "Operation 1: σ DeptNum = 'D1'",
          'Result relation: Lopez and Chang, still with all 4 attributes',
          'Operation 2: π EmpName, applied to that result relation',
          'Result relation: Lopez and Chang (2 tuples, 1 attribute)',
        ], explain: 'Input relation, operation, result relation, operation, result relation. σ keeps every attribute of the tuples it picks; π then keeps one attribute. Each result is a relation, so it can be the next operation’s input: closure.' },
        { t: 'show', who: 'grant', text: 'The ledger for the first real lock: Staff, six tuples and eight attributes. Remember that size.', visual: { kind: 'table', table: STAFF } },
        { t: 'ra', who: 'archivist', prompt: "Lock 1 must keep only the tuples whose position is **'Assistant'**; lock 2 must keep only **fName** and **lName**. Lock 2’s projection is already carved into the gate. Feed it lock 1’s output by writing the selection inside its parentheses.",
          starter: 'π[fName, lName]( )',
          solution: "π[fName, lName](σ[position = 'Assistant'](Staff))",
          explain: 'Ann Beech, Mary Howe and Julie Lee. The pipeline shows the chain: σ outputs a relation of 3 tuples with all 8 attributes, and that relation becomes the input of π, which outputs 3 tuples with 2 attributes. Relation in, relation out, twice: closure.' },
        { t: 'choice', who: 'archivist', prompt: 'The first chamber drains behind you. Lock 1 kept only the three Assistants. What has happened to the other three tuples in **Staff** itself?', options: [
          { text: 'Nothing: Staff still holds all six tuples. σ defined a new relation and left the original unchanged', correct: true, reply: 'Correct, Seeker. The algebra defines new relations; it never alters the relations it reads.' },
          { text: 'They were deleted from Staff', reply: 'Selection is not deletion. Relational algebra operations define another relation without changing the original relations.' },
          { text: 'They were moved into a separate relation of non-Assistants', reply: 'Nothing moves. σ builds a new relation containing the matches; Staff is untouched.' },
          { text: 'They were set to NULL', reply: 'That is the Syndicate’s dream, not the algebra. The original tuples are exactly as they were.' },
        ], after: { kind: 'table', table: STAFF_AFTER, hlRows: [1, 3, 5] } },
        { t: 'say', who: 'vane', text: 'Charming locks. But when a selection finds nothing, what then? No relation, no next lock. Your precious chain snaps.' },
        { t: 'multi', who: 'grant', prompt: 'Vane claims an empty result snaps the chain. Which of these could legally enter the next lock?', options: [
          "The relation produced by σ position = 'Assistant' (Staff)",
          'The original Staff relation itself',
          'An empty relation, which is what σ salary > 50000 (Staff) returns because nobody earns that much',
          'The relation produced by π city (Branch)',
          'A bare number, 4, scribbled on a slip of paper',
          'A clerk’s note saying “a few assistants, I think”',
        ], answer: [0, 1, 2, 3],
          explain: 'Any relation may enter: a base relation, a result relation, even an empty one, which is still a relation, just with zero tuples. The next lock simply receives an empty relation and outputs another. A bare number or a vague note is not a relation at all, so it can never enter the algebra. Closure holds even when nothing matches.',
          after: { kind: 'code', lang: 'text', code: 'π[fName](σ[salary > 50000](Staff))\n\nσ[salary > 50000](Staff)   →  an empty relation: 0 tuples, 8 attributes\nπ[fName]( … )              →  an empty relation: 0 tuples, 1 attribute' } },
        { t: 'ra', who: 'archivist', prompt: "Three chambers left. Lock 1 is already set: **σ[city = 'Glasgow'](PropertyForRent)**. Wrap it in lock 2, a selection keeping **rent < 400**, then wrap that in lock 3, a projection onto **propertyNo, rent** (in that order).",
          starter: "σ[city = 'Glasgow'](PropertyForRent)",
          solution: "π[propertyNo, rent](σ[rent < 400](σ[city = 'Glasgow'](PropertyForRent)))",
          explain: 'Lock 1 outputs the four Glasgow properties, lock 2 keeps PG4 (350) and PG36 (375), and lock 3 keeps two attributes. Three operations, three result relations, each one the next one’s input. (A single selection on city = ‘Glasgow’ AND rent < 400 gives the same relation; the σ chamber will show you how.)' },
        { t: 'narrate', text: 'The last chamber fills and the sandolo rises to a high landing. From somewhere ahead comes a sound you did not expect: pages turning.' },
      ],
    },
    {
      id: 'r2-3-3', title: 'One Page at a Time', goal: 'Contrast set-at-a-time relational operations with record-at-a-time processing', scene: 'venice',
      beats: [
        { t: 'scene', scene: 'venice', caption: 'THE LEDGER VAULT · THE COUNTING GALLERY · 12:31 AM' },
        { t: 'narrate', text: 'The landing opens onto a long gallery lined with ledgers. At the far end, three of Vane’s hired clerks hunch over the vault’s copy of Staff under a Murano glass lantern, turning it page by page.' },
        { t: 'say', who: 'vane', text: 'One record at a time, carefully. That is how real work is done. My clerks will have the vault’s secrets before your algebra finishes its sentence.' },
        { t: 'say', who: 'juno', text: 'He’s got a laptop going too. Is that… Pascal? Niklaus Wirth published Pascal in 1970 as a language for teaching programming. Vane is using it to rob a vault.' },
        { t: 'show', who: 'juno', text: 'Vane’s program, straight off his screen. Count how many records it handles on each pass of the loop.', visual: { kind: 'code', lang: 'text', code: PASCAL } },
        { t: 'journal', title: 'Set-at-a-time versus record-at-a-time', md: `
## Relation-at-a-time
The relational algebra is a **relation-at-a-time** (or **set**) language: **all tuples, possibly from several relations, are manipulated in one statement without looping**.

The operations of a relational system are **set-at-a-time**: operators act on tables, which are **sets of rows (tuples)**. An operation is not done on one row of a table, but on **the entire table**.

## Record-at-a-time
Operations in **non-relational** systems are typically **record-at-a-time**: they are done on **one record at a time**. For example, a **Pascal** program processes one record at a time from a file: read a record, test it, print it, go round the loop again.

| | Set-at-a-time (relational) | Record-at-a-time (non-relational) |
|---|---|---|
| Unit of work | A whole relation: a set of tuples | One record |
| Looping | None: one statement | Read, test, repeat until the end of the file |
| Several relations | Tuples from several relations in one statement | Each file is still read one record at a time |
| Example | π staffNo, lName (σ salary > 10000 (Staff)) | Vane’s Pascal loop over the staff file |

:::key What “without looping” means
It describes **what you write**. Underneath, the DBMS still reads blocks of tuples from disk (World 5 shows how), but that is the DBMS’s job, not yours.
:::

:::exam
“Relational operations are set-at-a-time”: they act on whole tables (sets of rows), not on one row at a time. Contrast them with **record-at-a-time** processing in non-relational systems, such as a **Pascal** program reading a file one record at a time.
:::
` },
        { t: 'sort', who: 'grant', prompt: 'Your algebra against Vane’s clerks. Sort each way of working.', bins: ['Set-at-a-time (relational)', 'Record-at-a-time (non-relational)'], items: [
          { text: 'σ salary > 10000 (Staff): every qualifying tuple in one statement', bin: 0 },
          { text: 'π city (Branch) ∪ π city (PropertyForRent): tuples from two relations in one statement', bin: 0 },
          { text: 'An operator applied to an entire table, a set of rows, at once', bin: 0 },
          { text: 'Vane’s clerks turn the Staff ledger page by page, checking each entry', bin: 1 },
          { text: 'Vane’s Pascal loop reads the staff file one record per pass', bin: 1 },
          { text: 'A program that reads a record, tests it, prints it, then goes back for the next one', bin: 1 },
        ], explain: 'Relational operators act on whole relations, even two at once, in a single statement. Turning pages, or any loop that handles one record per pass, is record-at-a-time, the style of non-relational systems.' },
        { t: 'choice', who: 'grant', prompt: 'Vane’s Pascal loop and the algebra both find the staff earning over 10000. What is the **essential** difference?', options: [
          { text: 'The algebra manipulates all the qualifying tuples in one statement without looping; the Pascal program reads and tests one record per pass of its loop', correct: true, reply: 'That’s it: set-at-a-time versus record-at-a-time. Same answer, completely different unit of work.' },
          { text: 'The Pascal program is procedural and the algebra is not', reply: 'Careful: the algebra is procedural too, since it states the steps. The difference is the unit of work: whole relations versus single records.' },
          { text: 'The algebra deletes the low earners from Staff; the loop only reads them', reply: 'Algebra operations never change their operands. They define a new relation and leave Staff exactly as it was.' },
          { text: 'There is no real difference; both are set-at-a-time', reply: 'The loop handles one record per pass. That is the very definition of record-at-a-time.' },
        ] },
        { t: 'ra', who: 'juno', prompt: 'Beat the clerks. Replace Vane’s entire loop with **one statement** that lists the **staffNo** and **lName** (in that order) of every member of staff with **salary > 10000**. Nest a selection inside a projection, just as you did at the locks.',
          solution: 'π[staffNo, lName](σ[salary > 10000](Staff))',
          explain: 'SL21 White, SG37 Beech, SG14 Ford and SG5 Brand: the same answer as Vane’s program. No loop, no end-of-file test, no counter. One set-at-a-time statement manipulated the whole of Staff at once.' },
        { t: 'say', who: 'rook', text: 'Wait. Doesn’t the computer still look at every row somewhere?' },
        { t: 'say', who: 'grant', text: 'Physically, yes: the DBMS reads blocks of tuples from disk. That is the DBMS’s business, and we’ll study it later in the hunt. But you never write that loop: your one statement covers the whole relation.' },
        { t: 'choice', who: 'juno', timer: 15, prompt: 'The gallery door rumbles. Its final lock wants one statement that draws on two ledgers at once. Can a single set-at-a-time statement manipulate tuples from **more than one relation**?', options: [
          { text: 'Yes: all tuples, possibly from several relations, are manipulated in one statement, e.g. π city (Branch) ∪ π city (PropertyForRent)', correct: true, reply: 'Door’s opening! One statement, two relations, zero loops.' },
          { text: 'No: a statement may touch only one relation, so you need one loop per relation', reply: 'The lecture says all tuples, possibly from several relations, in one statement. A binary operation takes two relations at once.' },
          { text: 'Only if the second relation is read one record at a time', reply: 'That would make it record-at-a-time. The algebra handles both relations whole.' },
        ] },
        { t: 'narrate', text: 'The door grinds open. Behind you, Vane’s clerks are still on page three. Ahead lies a round chamber, and a ring of bronze seals catches your torchlight.' },
      ],
    },
    {
      id: 'r2-3-4', title: 'Eight Seals', goal: 'Name Codd’s eight operations: the five fundamental ones, the three built from them, the unary and binary ones, and the three most used', scene: 'venice',
      beats: [
        { t: 'scene', scene: 'venice', caption: 'THE LEDGER VAULT · THE SEAL CHAMBER · 12:48 AM' },
        { t: 'narrate', text: 'A round chamber under a dome of gold mosaic, like the domes of San Marco. On the great door, beneath the winged lion of Saint Mark, eight bronze seals are stamped σ, π, ×, ∪, −, ⋈, ∩ and ÷. Five glow. Three are dark.' },
        { t: 'say', who: 'archivist', text: 'Eight seals, Seeker, for the eight operations Codd first proposed. Five are the foundation. Three are built from those five. Tell them apart, and the door is yours.' },
        { t: 'journal', title: 'Codd’s eight operations', md: `
## Codd’s eight
There are many variations of the operations included in relational algebra. **Codd (1972a) originally proposed eight operations**, and several others have been developed since. The Relational Operators handout covers the eight: **Restrict (Select), Project, Join, Cartesian product, Union, Intersection, Difference and Division**.

## The five fundamental operations
**Selection, Projection, Cartesian product, Union and Set difference** perform **most retrieval tasks**.

| Operation | Notation | Works on | Produces |
|---|---|---|---|
| Selection (Restriction) | σ predicate (R) | One relation | The tuples of R that satisfy the predicate |
| Projection | π a1, …, an (R) | One relation | A vertical subset of R: the named attributes, duplicates eliminated |
| Cartesian product | R × S | Two relations | Every tuple of R concatenated with every tuple of S |
| Union | R ∪ S | Two relations | All tuples in R, in S, or in both, duplicates eliminated |
| Set difference | R − S | Two relations | The tuples that are in R but not in S |

## Three built from the five
**Join, Intersection and Division** can be expressed in terms of the five basic operations:

- **Intersection**: R ∩ S = R − (R − S)
- **Join**: R ⋈F S = σF (R × S), a selection over a Cartesian product
- **Division** (for “related to *every* …” questions) can be rebuilt from π, × and −

## Unary and binary
**Selection and Projection** are **unary** operations: they operate on **one relation**. The other operations work on **pairs of relations** and are therefore **binary**.

In the lecture’s definitions, **R** and **S** are two relations defined over the attributes **A = (a1, a2, …, aN)** and **B = (b1, b2, …, bM)**. Keep N and M in mind: they come back when you count the attributes of R × S.

:::key The three most commonly used
**Restrict (Select), Project and Join.** Join is one of the three most used, yet it is **not** one of the five fundamental operations.
:::

:::tip Watch the word “basic”
The Relational Operators handout says there are **eight basic operations** in the relational model: Codd’s original eight. The lecture uses “basic” for the **five fundamental** operations instead, when it says Join, Intersection and Division can be expressed in terms of “the five basic operations”. In an answer, say **eight** operations originally proposed and **five** fundamental ones.
:::

:::warn Select is not SQL’s SELECT
The algebra’s **Select** (σ, also called **Restrict**) keeps **rows**: a horizontal subset. In SQL, the SELECT list names the **columns** you want, which is closer to projection, and the WHERE clause does the restricting.
:::

:::exam
Name the **five fundamental** operations (σ, π, ×, ∪, −), say which are **unary** (σ and π) and which are **binary** (the rest), and state that **Join, Intersection and Division** can be expressed in terms of the five. Watch the trap: Join is among the three most commonly used, but it is not fundamental.
:::
` },
        { t: 'match', who: 'archivist', prompt: 'Five seals glow. Match each fundamental operation to what it produces.', pairs: [
          ['Selection (σ)', 'The tuples of one relation that satisfy a predicate'],
          ['Projection (π)', 'The named attributes of one relation, duplicates eliminated'],
          ['Cartesian product (×)', 'Every tuple of R paired with every tuple of S'],
          ['Union (∪)', 'Every tuple in R, in S, or in both'],
          ['Set difference (−)', 'The tuples in R that are not in S'],
        ], explain: 'Selection takes rows and projection takes columns, each from one relation. The three binary ones combine two relations: every pairing (×), everything from either (∪), or what R has that S lacks (−).' },
        { t: 'sort', who: 'grant', prompt: 'All eight seals. Sort each operation by **how many relations it works on** and **whether it is fundamental**.', bins: ['Unary · fundamental', 'Binary · fundamental', 'Binary · built from the five'], items: [
          { text: 'Selection, also called Restrict (σ)', bin: 0 },
          { text: 'Projection (π)', bin: 0 },
          { text: 'Cartesian product (×)', bin: 1 },
          { text: 'Union (∪)', bin: 1 },
          { text: 'Set difference (−)', bin: 1 },
          { text: 'Join (⋈)', bin: 2 },
          { text: 'Intersection (∩)', bin: 2 },
          { text: 'Division (÷)', bin: 2 },
        ], explain: 'σ and π each work on a single relation; the other six work on pairs of relations. Of Codd’s eight, five are fundamental, and Join, Intersection and Division can be expressed in terms of them.' },
        { t: 'relic', title: 'Codd’s relational completeness', year: '1972', text: 'In 1972 E. F. Codd published *Relational Completeness of Data Base Sublanguages*. Its algebra had **eight operators**: four traditional set operations (union, intersection, difference and Cartesian product) and four special relational ones (restriction, projection, join and division). Codd also defined a relational calculus and gave a **reduction algorithm** that turns any expression of the calculus into an equivalent expression of the algebra. And he proposed a yardstick textbooks still use: a query language is **relationally complete** if it can express every query the relational calculus can.' },
        { t: 'choice', who: 'archivist', prompt: 'Why are these five called the **fundamental** operations?', options: [
          { text: 'Together they perform most retrieval tasks, and Join, Intersection and Division can be expressed in terms of them', correct: true, reply: 'Yes, Seeker. The five are the foundation; the other three are built on top of them.' },
          { text: 'They were the only operations Codd proposed; the other three came later', reply: 'Codd (1972a) originally proposed eight, with Join, Intersection and Division among them. Fundamental means the others can be built from these five.' },
          { text: 'They are the cheapest operations for a DBMS to run', reply: 'Cost is not the test. A Cartesian product can be enormous, yet it is fundamental.' },
          { text: 'They are the only operations whose result is a relation', reply: 'Every relational operation outputs a relation: that is closure. Fundamental means the rest can be expressed in terms of these five.' },
        ] },
        { t: 'say', who: 'vane', text: 'A charming quiz. I prefer crowbars. Restrict, Project and Join are the three seals everyone uses most, so they must be the fundamental ones. Those are the ones I pry.' },
        { t: 'choice', who: 'grant', timer: 20, prompt: 'Vane jams his crowbar under the dark ⋈ seal. What has he got wrong?', options: [
          { text: 'Join is one of the three most commonly used, but it is not fundamental: it can be expressed as a selection over a Cartesian product', correct: true, reply: 'And there are five fundamental operations, not three. Popular and fundamental are different things. Step away from the seal, Silas.' },
          { text: 'Nothing: the three most commonly used operations are exactly the fundamental ones', reply: 'There are five fundamental operations, and Join is not one of them.' },
          { text: 'Restrict and Project are not fundamental either', reply: 'They are. Selection (Restrict) and Projection are two of the five fundamental operations, and the only unary ones.' },
          { text: 'The three most commonly used are really Union, Intersection and Difference', reply: 'The handout names Restrict, Project and Join as the three most commonly used.' },
        ] },
        { t: 'say', who: 'grant', text: 'Write that down, Rook: Join is popular, not fundamental. Now prove a dark seal is built from bright ones. Open ∩ without ever touching it.' },
        { t: 'ra', who: 'archivist', prompt: 'The dark ∩ seal opens only to its own definition. Using **projection and set difference only** (no ∩), list every **city** that has **both** a branch office and a property for rent. The seal reads **R ∩ S = R − (R − S)**, with R = π city (Branch) and S = π city (PropertyForRent).',
          starter: 'π[city](Branch) − ( )',
          solution: 'π[city](Branch) − (π[city](Branch) − π[city](PropertyForRent))',
          explain: 'R − S leaves Bristol, the only branch city with no property for rent. Taking Bristol away from R leaves Aberdeen, Glasgow and London, which is exactly R ∩ S. Intersection is derived: the fundamental operations were enough. Closure did the plumbing, since every − consumed relations produced by π.' },
        { t: 'journal', title: 'What the Ledger Vault taught you', md: `
- **Query languages**: part of any data model is a **manipulation mechanism**. Codd (1971) defined the **relational algebra** (procedural: *how*) and the **relational calculus** (non-procedural: *what*). They are **formally equivalent**.
- **Closure**: operations work on one or more relations and define a new relation **without changing the originals**, so the output of one can be the input to another, and expressions **nest** like arithmetic.
- **Set-at-a-time**: all tuples, possibly from several relations, are manipulated in **one statement without looping**. Non-relational systems are **record-at-a-time**, like a Pascal loop over a file.
- **Codd (1972a)** proposed **eight** operations. The **five fundamental**: Selection, Projection, Cartesian product, Union, Set difference. **Join, Intersection and Division** can be expressed in terms of the five.
- **Unary**: Selection and Projection. **Binary**: all the others. **Most commonly used**: Restrict (Select), Project and Join.
` },
        { t: 'narrate', text: 'The last seal turns. The great door opens onto the Ledger Vault itself: shelves of DreamHome ledgers and guild rosters, and two inner gates, stamped σ and π, burning brighter than the rest.' },
        { t: 'say', who: 'juno', text: 'σ and π: the two unary seals. I’m guessing those gates only open for someone who can slice a ledger by rows and by columns.' },
        { t: 'say', who: 'vane', text: 'Slice away, Rook. While you learn to cut ledgers into pieces, my people will be reading them.' },
      ],
    },
  ],
}
export default level
