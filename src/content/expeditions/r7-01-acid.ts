import type { Level, TableData } from '../../expedition/types'

const TRANSFER: TableData = {
  caption: 'Transfer $500 from C12 to S26 (credit first, as in the lecture)',
  head: ['Stage', 'C12', 'S26', 'Total'],
  rows: [
    ['Before the transfer', 2000, 1000, 3000],
    ['After the credit to S26', 2000, 1500, 3500],
    ['After the debit from C12', 1500, 1500, 3000],
    ['After COMMIT', 1500, 1500, 3000],
  ],
}

const SALE: TableData = {
  caption: 'Credit sale T2: sell 100 units of product X to customer Y for $3,000',
  head: ['Stage', 'Product X qty', 'Customer Y balance'],
  rows: [
    ['Before T2', 300, 1000],
    ['After the product update', 200, 1000],
    ['After both updates', 200, 4000],
    ['After COMMIT', 200, 4000],
  ],
}

const level: Level = {
  id: 'x-r7-acid', realm: 'r7', order: 1, lesson: 'r7-acid', topic: 'acid',
  title: 'Transactions and the ACID properties',
  summary: 'One logical unit of work, all or nothing: the $500 transfer and the credit sale, the four ACID checks, the transaction states, and where a transaction begins and ends (COMMIT, ROLLBACK, autocommit, savepoints and the PL/SQL trap).',
  sublevels: [
    {
      id: 'r7-1-1', title: 'Money From Thin Air', goal: 'Define a transaction and spot the intermediate states that must never become the final result', scene: 'andes',
      beats: [
        { t: 'scene', scene: 'andes', caption: 'CUSCO, PERU · 3,400 M · 6:10 AM' },
        { t: 'narrate', text: 'The Fragment of Indexes hums in your pack as the plane from Cambodia drops between brown mountains. Cusco fills the valley below: red tile roofs, church towers, and air so thin that every step feels like two.' },
        { t: 'say', who: 'grant', text: 'Cusco, capital of the Inca empire. The Spanish built their churches on Inca walls, and when the 1950 earthquake struck, much of the colonial work cracked while the Inca stonework beneath it held. Drink your coca tea, Rook.' },
        { t: 'say', who: 'juno', text: 'Juno on comms. The fragment’s map points to two rope bridges over the Apurímac gorge, south of here. But the Order left us a warm-up first. Our expedition bank account just broke.' },
        { t: 'say', who: 'rook', text: 'Broke how? We were only paying the porters.' },
        { t: 'say', who: 'juno', text: 'I sent $500 from our account C12 to the porters’ account S26. The bank credited S26, then its server crashed before debiting C12. Both accounts together now hold $3,500. They held $3,000.' },
        { t: 'say', who: 'grant', text: 'Congratulations. The bank has just created money. That is not luck, Rook. That is a broken **transaction**.' },
        { t: 'journal', title: 'A transaction is one logical unit of work', md: `
:::def Transaction
A **transaction** is one **logical unit of work**: **either all of its intended effects commit, or none do**. It may contain one SQL statement or several related statements.
:::

- An updating transaction must take the database **from one consistent state to another**.
- **Intermediate states** exist while it runs (its operations still execute one after another), but a partial result must **never be accepted** as the completed transaction.
- A read-only transaction can also group related queries into one unit.
- The unit to protect is the **business operation**, even when it needs several SQL statements.

## The lecture’s transfer: $500 from C12 to S26

| Stage | C12 | S26 | Total |
|---|---|---|---|
| Starting state | $2,000 | $1,000 | $3,000 |
| Credit S26: an **intermediate state** | $2,000 | $1,500 | **$3,500** |
| Debit C12 | $1,500 | $1,500 | $3,000 |
| COMMIT | $1,500 | $1,500 | $3,000 |

If the debit fails, **ROLLBACK** undoes the credit and both balances return to their starting values. A complete transfer changes *where* the money is held, never the total.

\`\`\`sql
BEGIN TRANSACTION;
UPDATE Account SET AcctBalance = AcctBalance + 500 WHERE AcctNum = 'S26';
UPDATE Account SET AcctBalance = AcctBalance - 500 WHERE AcctNum = 'C12';
COMMIT;
\`\`\`
` },
        { t: 'pick', who: 'grant', prompt: 'The crash froze the bank in one of these stages. Click the stage that breaks the **total-balance rule**: the inconsistent intermediate state.', table: TRANSFER, mode: 'rows', answer: [1],
          explain: 'Only the credit had happened. S26 had its $500 but C12 had not paid it, so the total read $3,500. A transaction may pass through that state while it runs, but it must never be kept as the result.' },
        { t: 'num', who: 'juno', prompt: 'The illustrated notes write the same transfer the other way round: **debit C12 first**, then credit S26. If the crash had struck straight after that first update, what total would the two accounts show?', answer: 2500, unit: 'dollars',
          explain: 'C12 would hold $1,500 and S26 still $1,000: a total of $2,500. Keeping only the debit loses $500 (c + s − 500); keeping only the credit adds $500. Either partial result breaks the rule, which is why both updates belong to one transaction.' },
        { t: 'say', who: 'grant', text: 'Same idea, different business. The porters’ cooperative also sells supplies on credit, and one sale touches two tables: the stock goes down and the customer’s debt goes up.' },
        { t: 'choice', who: 'grant', prompt: 'In the lecture’s credit sale, Product X has already dropped from 300 to 200 when the customer update fails a credit-limit check. Which (qty, balance) pair must the database be left holding?', visual: { kind: 'table', table: SALE, hlRows: [1] }, options: [
          { text: '(300, 1,000): abort the whole sale and restore the opening pair', correct: true, reply: 'Yes. A failed sale must leave no lasting effect, so ROLLBACK puts the stock back to 300 and customer Y still owes $1,000.' },
          { text: '(200, 1,000): keep the stock update, because it succeeded', reply: 'That is the intermediate pair: the stock left the shelf but nobody was charged. It must not be kept as a completed sale.' },
          { text: '(200, 4,000): finish the sale anyway', reply: 'That is the result of a *successful* sale, which needs both updates to succeed and then a COMMIT. The customer update failed.' },
          { text: '(300, 4,000): charge the customer but keep the stock', reply: 'That records a debt for goods that never left. It is a different broken state, not a rollback.' },
        ] },
        { t: 'sql', who: 'juno', prompt: 'Rebuild the porters’ payment the right way. The starter creates Account with the lecture’s balances. Write the $500 transfer from **C12** to **S26** as **one transaction** (BEGIN TRANSACTION … COMMIT) and keep the final SELECT, which returns **AcctNum** and **AcctBalance** for both accounts.', dataset: 'empty',
          starter: "DROP TABLE IF EXISTS Account;\nCREATE TABLE Account (AcctNum CHAR(3) PRIMARY KEY, AcctBalance NUMERIC CHECK (AcctBalance >= 0));\nINSERT INTO Account VALUES ('C12', 2000), ('S26', 1000);\n-- your transaction here\n\nSELECT AcctNum, AcctBalance FROM Account;",
          solution: "DROP TABLE IF EXISTS Account;\nCREATE TABLE Account (AcctNum CHAR(3) PRIMARY KEY, AcctBalance NUMERIC CHECK (AcctBalance >= 0));\nINSERT INTO Account VALUES ('C12', 2000), ('S26', 1000);\nBEGIN TRANSACTION;\nUPDATE Account SET AcctBalance = AcctBalance + 500 WHERE AcctNum = 'S26';\nUPDATE Account SET AcctBalance = AcctBalance - 500 WHERE AcctNum = 'C12';\nCOMMIT;\nSELECT AcctNum, AcctBalance FROM Account;",
          hint: "BEGIN TRANSACTION; then UPDATE Account SET AcctBalance = AcctBalance + 500 WHERE AcctNum = 'S26'; then the matching debit of C12; then COMMIT;. Every Submit runs on a fresh database, so ignore a “transaction already open” message after repeated Runs.",
          explain: 'Both updates now succeed or fail together: C12 = 1,500 and S26 = 1,500, total 3,000. Had the debit failed, ROLLBACK would have undone the credit. That is atomicity, and you will meet the other three letters at the gate.' },
        { t: 'say', who: 'grant', text: 'The books balance, the porters are paid, and nobody invented money. Load the van. We drive south within the hour.' },
      ],
    },
    {
      id: 'r7-1-2', title: 'Four Seals at the Gate', goal: 'Apply the four ACID checks to one business operation and tell atomicity from consistency', scene: 'andes',
      beats: [
        { t: 'scene', scene: 'andes', caption: 'THE ROAD TO THE APURÍMAC GORGE · 11:30 AM' },
        { t: 'narrate', text: 'The van crawls along a mountain road above terraced fields. Far below, the Apurímac roars through its canyon. Its Quechua name is often translated as “great speaker”.' },
        { t: 'say', who: 'juno', text: 'Fun fact: four Quechua communities on this river still weave the Q’eswachaka rope bridge anew every year, from grass. UNESCO recognised that tradition in 2013. The Order built its Twin Bridges the same way.' },
        { t: 'narrate', text: 'The road ends at a stone gate cut into the cliff. Four bronze seals are set into it, marked A, C, I and D. A blue light gathers between them.' },
        { t: 'say', who: 'archivist', text: 'Seeker. Every crossing must pass four seals. Each asks a different question of the same crossing. Answer all four, or turn back.' },
        { t: 'journal', title: 'ACID: four checks on one unit of work', md: `
| Property | Question | Example check | Who looks after it |
|---|---|---|---|
| **Atomicity** | Did the complete unit happen? All effects or none | Both account updates commit together | Rollback and recovery information |
| **Consistency** | Were the rules preserved? | The transfer preserves the total balance | Correct application logic and constraints |
| **Isolation** | Is concurrent interference controlled? | A concurrent reader gets a permitted view | The concurrency-control subsystem |
| **Durability** | Do committed effects survive failure? | Committed work survives a system crash | The recovery subsystem |

## Isolation
- The **strongest goal** is an outcome **equivalent to a serial execution**, even though transactions overlap in time.
- **Locks** and **multiversion concurrency control (MVCC)** are two *mechanisms* for controlling interference. **Isolation levels** give different *guarantees*: Read Committed is weaker than Serializable.
- A DBMS may let a reader use an **earlier committed version** while a writer changes the current row.

## Durability
- Under durable commit settings, the DBMS **persists the required recovery information before acknowledging success**.
- A system crash can lose memory while the **durable log** survives.
- Destruction of storage needs separate protection, such as **backups and replication**.

:::warn Consistency needs correct logic
You can commit an **incorrect** calculation **atomically**. Atomicity asks whether all the intended changes happened together. Consistency asks whether those changes take the database to an acceptable state, and that depends on correct application logic and constraints.
:::
` },
        { t: 'match', who: 'archivist', prompt: 'Set each seal to the check it performs on the $500 transfer.', pairs: [
          ['Atomicity', 'Both transfer updates commit together, or neither does'],
          ['Consistency', 'The transfer preserves the total balance'],
          ['Isolation', 'A concurrent reader gets a permitted view'],
          ['Durability', 'Committed work survives a system crash'],
        ], explain: 'Four separate checks on the same business operation: complete, correct, protected from interference, and permanent once committed.' },
        { t: 'sort', who: 'juno', prompt: 'The gate fires requirements at you. Which ACID property does each one illustrate **most directly**?', bins: ['Atomicity', 'Consistency', 'Isolation', 'Durability'], items: [
          { text: 'Both sale updates are kept, or neither is', bin: 0 },
          { text: 'A failed debit undoes the credit that was already made', bin: 0 },
          { text: 'A transfer leaves the combined balance of the two accounts unchanged', bin: 1 },
          { text: 'No committed transaction may leave stock below zero', bin: 1 },
          { text: 'T2 must not use T1’s incomplete result', bin: 2 },
          { text: 'A report running at the same time never sees the half-finished transfer', bin: 2 },
          { text: 'A committed sale survives a power failure', bin: 3 },
          { text: 'After a restart, the acknowledged transfer is still there', bin: 3 },
        ], explain: 'All or nothing is atomicity. Rules such as a conserved total or non-negative stock are consistency. What concurrent work may observe is isolation. Surviving failures after commit is durability. These are the illustrated notes’ own review answers.' },
        { t: 'say', who: 'vane', text: 'Dr. Grant. Still counting to four? Atomicity is all anyone needs. If everything commits together, the result is correct by definition.' },
        { t: 'say', who: 'vane', text: 'Watch. My clerk sells your porters 100 units for $3,000. Both updates, one transaction, committed together. Flawless.' },
        { t: 'choice', who: 'grant', prompt: 'Vane’s code reduced the stock by 100 but added **$300**, not $3,000, to the customer’s balance, and both updates committed together. Which property failed?', options: [
          { text: 'Consistency: the committed state no longer describes the same sale', correct: true, reply: 'Exactly. The unit was complete, so atomicity held, but the result breaks the business rule. You can commit an incorrect calculation atomically; consistency also needs correct logic and constraints.' },
          { text: 'Atomicity', reply: 'Both updates committed together, so the unit was complete. Atomicity did its job. The logic was wrong.' },
          { text: 'Isolation', reply: 'No other transaction interfered. The error is in Vane’s own calculation.' },
          { text: 'Durability', reply: 'Durability worked all too well: the wrong value survives. The failure is that the value was wrong in the first place.' },
        ] },
        { t: 'say', who: 'grant', text: 'Atomic and wrong is still wrong, Silas. Atomicity asks whether it all happened. Consistency asks whether what happened was acceptable.' },
        { t: 'multi', who: 'juno', prompt: 'The I seal asks how a DBMS can **control interference** between concurrent transactions. Which of these are mechanisms for isolation?', options: ['Locks', 'Multiversion concurrency control (MVCC)', 'Write-ahead logging', 'Restoring a backup'], answer: [0, 1],
          explain: 'Locks and MVCC are the lecture’s two isolation mechanisms. Write-ahead logging supports atomicity and durability, and backups protect against media failure.' },
        { t: 'choice', who: 'juno', timer: 15, prompt: 'The gate’s generator dies one second after the bank acknowledged Juno’s COMMIT. When the lights return, which property promises the $500 is still in S26?', options: [
          { text: 'Durability', correct: true, reply: 'Yes. A committed result must survive failures, and the recovery subsystem preserves it from the durable log.' },
          { text: 'Atomicity', reply: 'Atomicity made both updates commit together. Surviving the power cut afterwards is durability.' },
          { text: 'Isolation', reply: 'Isolation is about concurrent transactions seeing each other. Nothing concurrent happened here.' },
          { text: 'Consistency', reply: 'The total was already correct when it committed. Keeping it after a failure is durability.' },
        ] },
        { t: 'narrate', text: 'The four seals glow one after another, and the gate grinds open onto a narrow path down to the bridges. Vane has already gone ahead.' },
      ],
    },
    {
      id: 'r7-1-3', title: 'Where a Crossing Ends', goal: 'Trace the transaction states and control boundaries with COMMIT, ROLLBACK, autocommit and savepoints', scene: 'andes',
      beats: [
        { t: 'scene', scene: 'andes', caption: 'THE WEST BRIDGEHEAD · APURÍMAC GORGE · 4:45 PM' },
        { t: 'narrate', text: 'Two rope bridges hang side by side across the gorge, each cable as thick as an arm, swaying above the river. Beside the first stands a bronze dial carved with five marks.' },
        { t: 'say', who: 'archivist', text: 'Every crossing passes these marks. Reaching the last plank does not make you safe, Seeker. Only the final mark is safe.' },
        { t: 'journal', title: 'Transaction states and boundaries', md: `
## Transaction states
1. **Active**: the transaction is running.
2. **Partially committed**: the **last statement has finished**, but the commit protocol is not yet complete.
3. **Committed**: the commit is complete and durable.

A failure leads to **Failed**, then **Aborted**, where the effects are **rolled back**. A failure *before durable commit* can still force an abort, even from Partially committed. Finishing the last statement is **not** the same as completing the commit.

## Boundaries
| Control | Meaning |
|---|---|
| **BEGIN TRANSACTION** | Marks the start of the unit (conceptual SQL; the syntax varies by DBMS) |
| **COMMIT** | Ends the transaction and makes its successful work durable |
| **ROLLBACK** | Ends the transaction and undoes its uncommitted changes |
| **Autocommit** | A client or DBMS setting that makes **each statement its own transaction** |
| **Program or block end** | Do not assume it commits: behaviour depends on the environment |

:::warn The PL/SQL trap
Oracle starts transactions **implicitly**. A PL/SQL **BEGIN … END** is a **block**, not BEGIN TRANSACTION, so reaching END does not necessarily commit anything.
:::

The illustrated notes’ introductory model lists four ending events: a COMMIT statement (commit), a ROLLBACK statement (rollback), the program reaching its successful end (commit) and the program terminating abnormally (rollback). The last two are a convention assumed by that model, not a rule of every DBMS or client, so always write explicit boundaries.
` },
        { t: 'order', who: 'archivist', prompt: 'A crossing finishes its last statement, then the storm cuts the power before its commit is durable. Put the states it passes through in order.', items: ['Active', 'Partially committed', 'Failed', 'Aborted'],
          explain: 'Partially committed means the last statement finished but the commit protocol had not completed. A failure before durable commit forces an abort and the effects are rolled back. A successful crossing goes Active → Partially committed → Committed.' },
        { t: 'say', who: 'juno', text: 'Vane’s clerk just ran this on the bridge database and walked off whistling.' },
        { t: 'show', who: 'juno', text: 'Vane’s PL/SQL block for the credit sale', visual: { kind: 'code', lang: 'sql', code: "BEGIN\n  UPDATE Product SET qty = qty - 100 WHERE ProdId = 'X';\n  UPDATE Customer SET balance = balance + 3000 WHERE custId = 'Y';\nEND;" } },
        { t: 'choice', who: 'grant', prompt: 'The block reached END without an error. Has the sale been committed?', options: [
          { text: 'Not necessarily: BEGIN … END is a PL/SQL block, not BEGIN TRANSACTION, so its end is not a transaction boundary', correct: true, reply: 'Right. Oracle started the transaction implicitly, and it stays open until a COMMIT or ROLLBACK (or whatever the client does next). Never assume the end of a block commits.' },
          { text: 'Yes: END always commits the block’s work', reply: 'That is the trap. A block boundary is not necessarily a transaction boundary.' },
          { text: 'No: END always rolls the work back', reply: 'END does neither. The transaction simply continues until it is explicitly committed or rolled back.' },
          { text: 'Yes, because Oracle runs every statement in autocommit mode', reply: 'Autocommit is a client or DBMS setting, not a law. Oracle starts transactions implicitly and waits for COMMIT or ROLLBACK.' },
        ] },
        { t: 'journal', title: 'Savepoints and honest error checks', md: `
A **savepoint** marks an **undo boundary inside an active transaction**. It is not a commit.

| Purpose | Oracle and standard SQL | SQL Server (T-SQL), as in the practical |
|---|---|---|
| Mark a position | \`SAVEPOINT s;\` | \`SAVE TRANSACTION s;\` |
| Undo the work after s, stay in the transaction | \`ROLLBACK TO SAVEPOINT s;\` | \`ROLLBACK TRANSACTION s;\` |
| Undo the whole transaction | \`ROLLBACK;\` | \`ROLLBACK TRANSACTION;\` |
| Keep everything that is left | \`COMMIT;\` | \`COMMIT TRANSACTION;\` |

**The order example:** an order header (1, 789, 2023-10-12) and two detail rows, (1, 101, 3) and (1, 102, 2). To keep the header while undoing the details, the savepoint must come **after** the header insert. After the partial rollback the header is still **pending**: only the final COMMIT makes it permanent.

:::tip Trace before you trust
Never infer success just because a listing ends in COMMIT. An UPDATE that matches **zero rows** need not raise an error, and SQL Server’s \`@@ERROR\` only tests the **immediately preceding** statement. Check affected rows and the business rules (stock available, credit limit) inside the transaction.
:::
` },
        { t: 'match', who: 'juno', prompt: 'Match each control to what it does.', pairs: [
          ['COMMIT', 'Ends the transaction and makes its work durable'],
          ['ROLLBACK', 'Ends the transaction and undoes its uncommitted changes'],
          ['Autocommit', 'Makes each statement its own transaction'],
          ['SAVEPOINT s', 'Marks an undo boundary inside the transaction'],
          ['ROLLBACK TO SAVEPOINT s', 'Undoes only the work after s; the transaction stays active'],
        ], explain: 'COMMIT and ROLLBACK are alternative *outcomes*: one keeps the complete unit, the other returns the rows to their opening values. A savepoint only marks a place to roll back to; it commits nothing.' },
        { t: 'sql', who: 'grant', prompt: 'Record the porters’ order, but the detail lines were keyed wrongly. Keep the **header** and undo **both detail rows** with a savepoint called **AfterHeader**, then COMMIT. Use the Oracle and standard syntax (SAVEPOINT …, ROLLBACK TO SAVEPOINT …); SQL Server’s SAVE TRANSACTION will not run here. Keep the final SELECT, which returns the number of **headers** and **details**.', dataset: 'empty',
          starter: "DROP TABLE IF EXISTS OrderDetails;\nDROP TABLE IF EXISTS Orders;\nCREATE TABLE Orders (OrderID INT PRIMARY KEY, CustomerID INT, OrderDate DATE);\nCREATE TABLE OrderDetails (OrderID INT REFERENCES Orders(OrderID), ProductID INT, Quantity INT);\nBEGIN TRANSACTION;\nINSERT INTO Orders VALUES (1, 789, '2023-10-12');\n-- (1) create the savepoint here\n\nINSERT INTO OrderDetails VALUES (1, 101, 3);\nINSERT INTO OrderDetails VALUES (1, 102, 2);\n-- (2) roll back to the savepoint, then commit\n\nSELECT (SELECT COUNT(*) FROM Orders) AS headers, (SELECT COUNT(*) FROM OrderDetails) AS details;",
          solution: "DROP TABLE IF EXISTS OrderDetails;\nDROP TABLE IF EXISTS Orders;\nCREATE TABLE Orders (OrderID INT PRIMARY KEY, CustomerID INT, OrderDate DATE);\nCREATE TABLE OrderDetails (OrderID INT REFERENCES Orders(OrderID), ProductID INT, Quantity INT);\nBEGIN TRANSACTION;\nINSERT INTO Orders VALUES (1, 789, '2023-10-12');\nSAVEPOINT AfterHeader;\nINSERT INTO OrderDetails VALUES (1, 101, 3);\nINSERT INTO OrderDetails VALUES (1, 102, 2);\nROLLBACK TO SAVEPOINT AfterHeader;\nCOMMIT;\nSELECT (SELECT COUNT(*) FROM Orders) AS headers, (SELECT COUNT(*) FROM OrderDetails) AS details;",
          hint: 'Put SAVEPOINT AfterHeader; straight after the header INSERT, then ROLLBACK TO SAVEPOINT AfterHeader; and COMMIT; after the two details. A savepoint placed before the header would undo the header too.',
          explain: 'One header, zero details. The rollback to AfterHeader undid only the work after the savepoint, the transaction stayed active, and COMMIT made the header permanent.' },
        { t: 'choice', who: 'archivist', prompt: 'Suppose you had rolled back to AfterHeader but **not yet** issued COMMIT. What is the state of the header row at that moment?', options: [
          { text: 'Still pending: it survived the partial undo, but nothing is committed until COMMIT', correct: true, reply: 'Correct, Seeker. A savepoint is an undo boundary, not a commit. Surviving a partial rollback does not make work permanent.' },
          { text: 'Committed, because the savepoint saved it', reply: 'Despite the name, a savepoint saves nothing permanently. It only marks a place to roll back to.' },
          { text: 'Gone, because any ROLLBACK undoes the whole transaction', reply: 'A plain ROLLBACK would. ROLLBACK TO SAVEPOINT undoes only the work after the savepoint.' },
          { text: 'Durable, while the detail rows are still pending', reply: 'The detail rows were undone, and the header is not durable until the transaction commits.' },
        ] },
        { t: 'relic', title: 'The ACID acronym', year: '1983', text: 'In 1981 Jim Gray’s paper **“The Transaction Concept: Virtues and Limitations”** described the transaction as an all-or-nothing unit of work. In **1983 Theo Härder and Andreas Reuter**, in “Principles of Transaction-Oriented Database Recovery”, coined the acronym **ACID**: atomicity, consistency, isolation and durability.' },
        { t: 'say', who: 'grant', text: 'We sleep at the bridgehead tonight. Tomorrow we cross, and if a crossing fails halfway, something has to remember how to bring us back.' },
        { t: 'say', who: 'juno', text: 'The Order’s notes say these bridges keep a record of every crossing. In knots.' },
      ],
    },
  ],
}
export default level
