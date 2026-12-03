import type { Level, TableData } from '../../expedition/types'

const PRODUCTS: TableData = {
  caption: 'Product (price after the lesson’s two UPDATEs is not yet applied)',
  head: ['P_Code', 'P_Descript', 'P_Price', 'V_Code'],
  rows: [
    ['COM6', 'T-660 Notebook', 8000, 3061],
    ['COM8', 'T-800 Notebook', 10000, 3061],
    ['PRI/XL2', 'XL2-Printer', 2000, 14021],
    ['PRI/XG', 'XG-Printer', 1599, 14021],
    ['CDR-R', 'Rocket CD Recorder', 2999, 4516],
    ['2348', 'Surge Protect', 199, 14021],
    ['2450-6', 'Scan Master 6.1', 1500, 3061],
    ['NET-100', 'Net Kit -100', 650, 4068],
  ],
}

const level: Level = {
  id: 'x-r8-dml', realm: 'r8', order: 4, lesson: 'r8-dml', topic: 'dml',
  title: 'INSERT, UPDATE, DELETE and transactions',
  summary: 'Add, change and remove rows safely: INSERT with a column list, UPDATE and DELETE with and without WHERE, then COMMIT, ROLLBACK and SAVEPOINT.',
  sublevels: [
    {
      id: 'r8-4-1', title: 'The Sealed Gate', goal: 'Write INSERT statements, parent before child', scene: 'sunken', topic: 'dml',
      beats: [
        { t: 'scene', scene: 'sunken', caption: 'SQLANTIS, CARIBBEAN SEA. A DROWNED CITY, SEVEN FATHOMS DOWN' },
        { t: 'narrate', text: 'Your tables are built, and the constraints guard them. But a table with no rows is an empty vault. Below the surf, a drowned city rises from the sand, its gates carved with statements.' },
        { t: 'say', who: 'grant', text: 'Last time we defined the structure with DDL. Now we change the **data** inside it. This is DML, and every door in SQLantis answers only to a well-formed statement.' },
        { t: 'say', who: 'juno', text: 'Headset is waterproof, mostly. Dive light is on. The first gate has a slot labelled Vendor and another labelled Product. Your move, Rook.' },
        { t: 'say', who: 'vane', text: 'Do not trouble yourself, Rook. I have flooded the lower chambers. Every value you insert down there will simply... become NULL. Lovely, isn’t it?' },
        { t: 'journal', title: 'INSERT: adding rows', md: `
## INSERT

\`\`\`sql
INSERT INTO Vendor (V_Code, V_Name, V_Address, V_Phone)
VALUES (5000, 'Island Tech', '7 Main Rd, San Fernando, Trinidad', '652-1111');

INSERT INTO Product (P_Code, P_Descript, P_Indate, P_Onhand, P_Min, P_Price, V_Code)
VALUES ('MOU-1', 'Wireless Mouse', DATE '2006-12-01', 40, 10, 99.00, 5000);

SELECT * FROM Product WHERE V_Code = 5000;
\`\`\`

- **List the target columns** so every value has an explicit destination.
- Text values go in **single quotes**; numbers do not. Dates use a date literal such as \`DATE '2006-12-01'\`.
- Columns you omit get their **DEFAULT** (or NULL if there is none). A NOT NULL column with no default cannot be omitted.
- The **parent must exist before the child**: Vendor 5000 must be inserted before a Product that points at it.

:::key
The column list and the VALUES list must match **in number and order**. Name the columns, so the statement still works if someone adds a column later.
:::
:::warn
Inserting a Product whose V_Code has no Vendor row breaks the foreign key. Parent first, then child.
:::
` },
        { t: 'sql', who: 'grant', prompt: 'Open the gate. In **one script**: insert Vendor 5000 (Island Tech, \'7 Main Rd, San Fernando, Trinidad\', \'652-1111\'), then Product \'MOU-1\' (Wireless Mouse, indate DATE \'2006-12-01\', onhand 40, min 10, price 99.00, vendor 5000). Finish with a SELECT returning **P_Code, P_Descript, P_Price, V_Code** of that vendor’s products.', dataset: 'vendor',
          starter: "INSERT INTO Vendor (V_Code, V_Name, V_Address, V_Phone)\nVALUES (\n\nINSERT INTO Product (P_Code, P_Descript, P_Indate, P_Onhand, P_Min, P_Price, V_Code)\nVALUES (\n\nSELECT ",
          solution: "INSERT INTO Vendor (V_Code, V_Name, V_Address, V_Phone) VALUES (5000, 'Island Tech', '7 Main Rd, San Fernando, Trinidad', '652-1111'); INSERT INTO Product (P_Code, P_Descript, P_Indate, P_Onhand, P_Min, P_Price, V_Code) VALUES ('MOU-1', 'Wireless Mouse', DATE '2006-12-01', 40, 10, 99.00, 5000); SELECT P_Code, P_Descript, P_Price, V_Code FROM Product WHERE V_Code = 5000;",
          hint: 'Vendor first, then Product. End each statement with a semicolon and finish with SELECT P_Code, P_Descript, P_Price, V_Code FROM Product WHERE V_Code = 5000;',
          explain: 'Two INSERTs with explicit column lists, parent before child, then a SELECT proves the new product exists.' },
        { t: 'say', who: 'archivist', text: 'The gate yields, Seeker. But the Order built a second gate to test whether you understand *order*, not merely syntax.' },
        { t: 'order', who: 'archivist', prompt: 'Put these steps in the order that keeps the foreign key satisfied.', items: ['INSERT the new Vendor row (V_Code 5000)', 'INSERT the Product row that has V_Code 5000', 'SELECT the product to confirm it was added'], explain: 'The parent row (Vendor) must exist before the child row (Product) that references it, and you verify last.' },
        { t: 'scene', scene: 'vault', caption: 'THE TIDE VAULT. A SECOND ROOM, WALLS CARVED WITH STUDENTS AND SPORTS' },
        { t: 'narrate', text: 'Inside, three tablets: Student, Sport and Participation. Someone has scratched a name over the Golf tablet. Dev has no sport but football.' },
        { t: 'say', who: 'juno', text: 'Dev, student 200, only plays Football. Participation is a link table, one row per student and sport. Give Dev a second sport. Golf, obviously. Why not.' },
        { t: 'sql', who: 'juno', prompt: 'Insert a Participation row for student **200** and sport **\'Golf\'**, then SELECT **sport** for student 200 ordered by sport.', dataset: 'sports', ordered: true,
          starter: "INSERT INTO Participation (studentId, sport)\nVALUES (\n\nSELECT sport FROM Participation WHERE ",
          solution: "INSERT INTO Participation (studentId, sport) VALUES (200, 'Golf'); SELECT sport FROM Participation WHERE studentId = 200 ORDER BY sport;",
          hint: "VALUES (200, 'Golf'); then SELECT sport FROM Participation WHERE studentId = 200 ORDER BY sport;",
          explain: 'Participation has a composite primary key (studentId, sport); the new pair is unique, and both parents (Student 200, Sport Golf) already exist.' },
        { t: 'choice', who: 'grant', prompt: 'Which INSERT is written the way the lecture recommends?', options: [
          { text: "INSERT INTO Participation (studentId, sport) VALUES (200, 'Golf');", correct: true, reply: 'Yes. Named columns, numbers bare, text in single quotes.' },
          { text: "INSERT INTO Participation VALUES ('Golf', 200);", reply: 'No column list, and the values are in the wrong order for the table. Positional inserts break silently when the table changes.' },
          { text: 'INSERT INTO Participation (studentId, sport) VALUES (200, Golf);', reply: 'Text must be in single quotes. Without them SQL reads Golf as a column name.' },
          { text: "INSERT INTO Participation (studentId, sport) VALUES ('200', 'Golf', 'Pro');", reply: 'Three values for two columns: the lists must match in number.' },
        ] },
        { t: 'say', who: 'vane', text: 'Insert, insert, insert. Fine. But an INSERT cannot undo a mistake, can it, Doctor? Then let me be careless with the next chamber.' },
        { t: 'say', who: 'grant', text: 'Silas is wrong again. We can *change* rows too. Next gate: UPDATE and DELETE, and the danger of forgetting WHERE.' },
      ],
    },
    {
      id: 'r8-4-2', title: 'Rising Water', goal: 'Use UPDATE and DELETE, and respect WHERE', scene: 'sunken', topic: 'dml',
      beats: [
        { t: 'scene', scene: 'sunken', caption: 'THE FLOODED MARKET. WATER IS RISING AROUND THE STALLS' },
        { t: 'narrate', text: 'A market of stone stalls, each with a price tablet. Water rises. Vane’s voice echoes through a crack in the wall.' },
        { t: 'say', who: 'vane', text: 'Prices up ten percent across the city! One little UPDATE and the whole market obeys me. No tedious conditions required.' },
        { t: 'journal', title: 'UPDATE and DELETE', md: `
## UPDATE

\`\`\`sql
UPDATE Product SET P_Price = 9500.00 WHERE P_Code = 'COM8';
UPDATE Product SET P_Price = P_Price * 1.10;    -- no WHERE: every row!
SELECT P_Code, P_Price FROM Product;
\`\`\`

- \`SET column = expression\` can use the column’s current value, as in \`P_Price * 1.10\`.
- **WHERE chooses the rows.** With no WHERE, UPDATE changes **every row**.

## DELETE

\`\`\`sql
DELETE FROM Product WHERE P_Price < 1000.00;
SELECT COUNT(*) AS remaining FROM Product;
\`\`\`

- DELETE removes **rows**, and keeps the table definition.
- Without WHERE, DELETE removes **every row**; the empty table still exists. (Removing the table itself is DDL: DROP TABLE.)

:::warn
UPDATE and DELETE with no WHERE are legal and run happily. Write the WHERE first, and SELECT with the same WHERE beforehand to preview the rows.
:::
:::exam
The classic trap: \`UPDATE Product SET P_Price = P_Price * 1.10;\` does not fail and does not touch one row. It raises **every** product’s price by 10%.
:::
` },
        { t: 'choice', who: 'grant', prompt: 'What does `UPDATE Product SET P_Price = P_Price * 1.10;` do?', options: [
          { text: 'Nothing, because there is no WHERE', reply: 'WHERE is optional. Without it, the statement simply applies to all rows.' },
          { text: 'Raises an error', reply: 'The statement is perfectly valid SQL. It just does something drastic.' },
          { text: 'Increases every product’s price by 10%', correct: true, reply: 'Exactly. No WHERE means every row. Vane’s plan works, but only because nobody added a condition.' },
          { text: 'Updates the first row only', reply: 'SQL has no “first row” rule. The WHERE clause, or its absence, decides.' },
        ] },
        { t: 'num', who: 'juno', prompt: 'Run the lesson’s two updates in order: COM8 is set to 9500.00, then **every** price is multiplied by 1.10. What is COM8’s final price?', answer: 10450, tol: 0.01, explain: '9500.00 × 1.10 = 10450.00. The first UPDATE targeted one row, the second hit them all, including that row.' },
        { t: 'scene', scene: 'vault', caption: 'THE LEDGER ROOM. A STONE ABACUS OF STAFF WAGES' },
        { t: 'say', who: 'juno', text: 'DreamHome’s Glasgow branch, B003, is on strike by candlelight. Give them a raise: **1000** more each. Only them, please.' },
        { t: 'sql', who: 'juno', prompt: 'Raise **salary by 1000** for staff at branch **B003** only. Then SELECT **staffNo, salary** for that branch, ordered by staffNo.', dataset: 'dreamhome', ordered: true,
          starter: "UPDATE Staff SET salary = \nWHERE \n;\nSELECT ",
          solution: "UPDATE Staff SET salary = salary + 1000 WHERE branchNo = 'B003'; SELECT staffNo, salary FROM Staff WHERE branchNo = 'B003' ORDER BY staffNo;",
          hint: "SET salary = salary + 1000 WHERE branchNo = 'B003'",
          explain: 'The WHERE keeps the raise inside branch B003. Without it, the whole company would be paid more.' },
        { t: 'sql', who: 'grant', prompt: 'In the Company database, give every **SALESMAN** a **100** raise in **sal**. Then SELECT **ename, sal** of all salesmen ordered by ename.', dataset: 'company', ordered: true,
          starter: "UPDATE emp SET \nWHERE \n;\nSELECT ",
          solution: "UPDATE emp SET sal = sal + 100 WHERE job = 'SALESMAN'; SELECT ename, sal FROM emp WHERE job = 'SALESMAN' ORDER BY ename;",
          hint: "job = 'SALESMAN' (upper case, as in the table)",
          explain: 'Same pattern: SET with an expression of the old value, WHERE to pick the rows, then SELECT to verify.' },
        { t: 'show', who: 'grant', text: 'Here is the Product table. We are about to delete everything cheaper than 1000.00.', visual: { kind: 'table', table: PRODUCTS } },
        { t: 'pick', who: 'grant', prompt: 'Click the rows that `DELETE FROM Product WHERE P_Price < 1000.00;` will remove (before any price rise).', table: PRODUCTS, mode: 'rows', answer: [5, 7], explain: 'Only Surge Protect (199) and Net Kit -100 (650) are below 1000. The table definition stays, whatever the rows.' },
        { t: 'sql', who: 'grant', prompt: 'Run that DELETE on the vendor data, then SELECT the count of the remaining rows as **remaining**.', dataset: 'vendor',
          starter: 'DELETE FROM Product WHERE \n;\nSELECT COUNT(*) AS remaining FROM Product;',
          solution: 'DELETE FROM Product WHERE P_Price < 1000.00; SELECT COUNT(*) AS remaining FROM Product;',
          hint: 'DELETE FROM Product WHERE P_Price < 1000.00;',
          explain: 'Eight products minus two cheap ones leaves six. And the Product table itself is untouched.' },
        { t: 'say', who: 'archivist', text: 'The water stops rising, Seeker. Beware: one chamber ahead is rigged. A mistake there must be *undone*, and only transactions can do that.' },
        { t: 'say', who: 'vane', text: 'Undone? Heh. I flooded the drains. Let us see if you can undo a deluge.' },
      ],
    },
    {
      id: 'r8-4-3', title: 'Undo the Deluge', goal: 'Control transactions with COMMIT, ROLLBACK and SAVEPOINT', scene: 'vault', topic: 'dml',
      beats: [
        { t: 'scene', scene: 'vault', caption: 'THE CHAMBER OF TIDES. A BRASS DIAL TURNS WITH THE CURRENT' },
        { t: 'narrate', text: 'A great brass dial carved with three words: COMMIT, ROLLBACK, SAVEPOINT. Beyond it the next room is already waist deep.' },
        { t: 'say', who: 'grant', text: 'Changes made inside a transaction are only **tentative** until you decide. That is your safety net against your own mistakes.' },
        { t: 'journal', title: 'COMMIT, ROLLBACK and SAVEPOINT', md: `
## Transaction control

| Statement | Effect |
|---|---|
| **COMMIT** | End the transaction; make its changes permanent |
| **ROLLBACK** | Undo uncommitted changes; end the transaction |
| **SAVEPOINT name** | Mark a position inside a transaction |
| **ROLLBACK TO name** | Undo changes after the savepoint *without* ending the transaction |

\`\`\`sql
BEGIN TRANSACTION;
UPDATE Product SET P_Price = 1.00 WHERE P_Code = 'COM6';
SAVEPOINT before_mass_change;
UPDATE Product SET P_Price = 0;
ROLLBACK TO before_mass_change;
COMMIT;
SELECT P_Code, P_Price FROM Product WHERE P_Code IN ('COM6', 'COM8');
\`\`\`

Reading it step by step: COM6 becomes 1.00. A savepoint marks that moment. The mass update zeroes **every** price. ROLLBACK TO the savepoint undoes the zeroing but keeps the COM6 change, and the transaction is still open. COMMIT then makes it permanent. COM6 shows **1.00**, COM8 is back to **10000.00**.

:::key
**ROLLBACK TO** a savepoint keeps the transaction open. A plain **ROLLBACK** ends it and undoes everything since the last COMMIT.
:::
:::exam
True or false: ROLLBACK TO a savepoint undoes the later changes **and also ends** the transaction. **False.** The transaction continues until COMMIT or a full ROLLBACK.
:::
:::tip
Before a risky UPDATE or DELETE, set a SAVEPOINT. If the row count looks wrong, ROLLBACK TO it, fix the WHERE and try again.
:::
` },
        { t: 'match', who: 'juno', prompt: 'Match each statement to its effect.', pairs: [['COMMIT', 'Ends the transaction and makes changes permanent'], ['ROLLBACK', 'Undoes uncommitted changes and ends the transaction'], ['SAVEPOINT name', 'Marks a position inside a transaction'], ['ROLLBACK TO name', 'Undoes changes after the mark but the transaction stays open']], explain: 'Only COMMIT and a full ROLLBACK end the transaction. SAVEPOINT and ROLLBACK TO work inside it.' },
        { t: 'choice', who: 'grant', prompt: 'True or false: ROLLBACK TO a savepoint undoes the changes made after it **and also ends** the transaction.', options: [
          { text: 'True', reply: 'Not quite. Only COMMIT or a full ROLLBACK ends the transaction.' },
          { text: 'False: the transaction stays open', correct: true, reply: 'Right. After ROLLBACK TO you can keep working and still COMMIT or ROLLBACK later.' },
        ] },
        { t: 'num', who: 'juno', prompt: 'Using the lesson’s script, what is COM6’s P_Price in the final SELECT (original 8000.00)?', answer: 1, tol: 0.001, explain: 'COM6 was set to 1.00 before the savepoint, so the rollback to the savepoint kept it and COMMIT made it permanent.' },
        { t: 'say', who: 'vane', text: 'I zeroed the sales team’s pay with a zero-UPDATE. Gone. NULL. ...Well, zero. Close enough, my shareholders will not know the difference.' },
        { t: 'say', who: 'juno', text: 'He is wrong, Silas. Zero is a value and NULL is a missing one. And we have a savepoint. Rook, redo it right.' },
        { t: 'sql', who: 'grant', prompt: 'In the Company database: BEGIN TRANSACTION; give every SALESMAN +100 sal; SAVEPOINT s1; set **all** sal to 0; ROLLBACK TO s1; COMMIT. Then SELECT **ename, sal** of salesmen ordered by ename.', dataset: 'company', ordered: true,
          starter: "BEGIN TRANSACTION;\nUPDATE emp SET sal = sal + 100 WHERE job = 'SALESMAN';\nSAVEPOINT s1;\n",
          solution: "BEGIN TRANSACTION; UPDATE emp SET sal = sal + 100 WHERE job = 'SALESMAN'; SAVEPOINT s1; UPDATE emp SET sal = 0; ROLLBACK TO s1; COMMIT; SELECT ename, sal FROM emp WHERE job = 'SALESMAN' ORDER BY ename;",
          hint: 'UPDATE emp SET sal = 0; ROLLBACK TO s1; COMMIT;',
          explain: 'The zero-update is undone by ROLLBACK TO s1, but the raise made before the savepoint survives and COMMIT makes it permanent.' },
        { t: 'order', who: 'archivist', prompt: 'Order the lesson’s transaction script.', items: ['BEGIN TRANSACTION', 'UPDATE one product price (COM6 = 1.00)', 'SAVEPOINT before_mass_change', 'UPDATE every price to 0', 'ROLLBACK TO before_mass_change', 'COMMIT'], explain: 'Work, mark, make the mistake, rewind to the mark, then make the surviving work permanent.' },
        { t: 'narrate', text: 'The dial clicks. The flood drains from the corridor with a long sigh. A gate rises, and behind it, a circuit of brass and glass hums on the wall.' },
        { t: 'say', who: 'archivist', text: 'You have mastered the commands that change data, Seeker. But Vane has found something older: a mechanism that fires *by itself* whenever the data changes.' },
        { t: 'say', who: 'vane', text: 'Rigged and ready, Rook. I need no statement to be typed. Every price change will now trigger... me.' },
        { t: 'say', who: 'grant', text: 'Triggers, then. Code stored in the database that reacts to DML on its own. Next, **PL/SQL, procedures and triggers**.' },
      ],
    },
  ],
}
export default level
