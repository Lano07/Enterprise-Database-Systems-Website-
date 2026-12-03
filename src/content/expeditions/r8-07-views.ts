import type { Level, TableData } from '../../expedition/types'

const PRODUCT: TableData = {
  caption: 'Product (first columns)',
  head: ['P_Code', 'P_Descript', 'P_Onhand', 'P_Price', 'V_Code'],
  rows: [
    ['COM6', 'T-660 Notebook', 4, 8000.0, 3061],
    ['COM8', 'T-800 Notebook', 8, 10000.0, 3061],
    ['PRI/XL2', 'XL2-Printer', 14, 2000.0, 14021],
    ['PRI/XG', 'XG-Printer', 10, 1599.0, 14021],
    ['CDR-R', 'Rocket CD Recorder', 4, 2999.0, 4516],
    ['2348', 'Surge Protect', 35, 199.0, 14021],
    ['2450-6', 'Scan Master 6.1', 5, 1500.0, 3061],
    ['NET-100', 'Net Kit -100', 25, 650.0, 4068],
  ],
}

const VENDOR_TOTAL: TableData = {
  caption: 'VendorTotal (a view)',
  head: ['V_Code', 'TotalQty'],
  rows: [[3061, 17], [4068, 25], [4516, 4], [14021, 59]],
}

const level: Level = {
  id: 'x-r8-views', realm: 'r8', order: 7, lesson: 'r8-views', topic: 'views',
  title: 'Views and access control',
  summary: 'A view as a named query that stores no data, views on views, which views are updatable, WITH CHECK OPTION, WITH READ ONLY, and GRANT/REVOKE for controlled access.',
  sublevels: [
    {
      id: 'r8-7-1', title: 'The Flooded Gallery', goal: 'Create views, including summary views and views on views', scene: 'sunken', topic: 'views',
      beats: [
        { t: 'scene', scene: 'sunken', caption: 'SQLANTIS, CARIBBEAN SEA: THE GALLERY OF WINDOWS' },
        { t: 'narrate', text: 'The subquery tunnels end in a hall of glass panes under green water. Each pane shows a slice of the city. Behind them, nothing is stored. Rook swims closer.' },
        { t: 'say', who: 'grant', text: 'Good work with nested queries. Now give a query a **name**. Port Royal sank in the 1692 earthquake, yet its streets are still mapped. Maps are not the city.' },
        { t: 'say', who: 'juno', text: 'Translation: the glass shows live water, not a photo. Hold that thought, Rook. It is the whole lesson.' },
        { t: 'journal', title: 'A view is a virtual table', md: `
## A view is a virtual table
A **view** is a **named query** over tables or other views. An ordinary view stores only its **definition**, not a copy of the result. Each time you query it, the database runs the stored query against the **current base data**.

Views are used to:
- expose only selected **rows and columns**
- **simplify joins** (hide them behind a name)
- provide **summaries**
- support **access control**

\`\`\`sql
CREATE VIEW Product_3 AS
  SELECT P_Descript, P_Onhand, P_Price FROM Product WHERE P_Price > 1000.00;
SELECT P_Descript, P_Price FROM Product_3;   -- six products
\`\`\`

:::key
A view stores a **query**, not **rows**. Change the base table and the view changes with it.
:::
` },
        { t: 'choice', who: 'archivist', prompt: 'Seeker, a pane shows a view’s result. Is the result stored beside the definition?', options: [
          { text: 'No. Only the definition is stored; querying reads the current base data', correct: true, reply: 'Correct, Seeker. The pane is a window, not a painting. Ordinary views keep the question, never a copy of the answer.' },
          { text: 'Yes. A view keeps a separate copy of its result, refreshed on demand', reply: 'That is the common error. An ordinary view stores only its definition.' },
          { text: 'Yes, but only for views that contain a WHERE clause', reply: 'The WHERE clause changes which rows qualify, not whether anything is stored.' },
          { text: 'Only when the view is created with a column list', reply: 'A column list only renames the output columns. Nothing is copied.' },
        ] },
        { t: 'show', who: 'juno', text: 'Here is the Product table from the vendor dataset. The first door wants every product costing **more than 1000.00**.', visual: { kind: 'table', table: PRODUCT, hlCols: [3] } },
        { t: 'sql', who: 'juno', prompt: 'Create the view **Product_3** (P_Descript, P_Onhand, P_Price of products with P_Price above 1000.00), then query it to return **P_Descript and P_Price**.', dataset: 'vendor',
          starter: 'CREATE VIEW Product_3 AS\n  SELECT P_Descript, P_Onhand, P_Price FROM Product WHERE \n;\nSELECT P_Descript, P_Price FROM Product_3;',
          solution: 'CREATE VIEW Product_3 AS SELECT P_Descript, P_Onhand, P_Price FROM Product WHERE P_Price > 1000.00; SELECT P_Descript, P_Price FROM Product_3;',
          hint: 'The WHERE clause is P_Price > 1000.00. Run the CREATE VIEW first, then the SELECT.',
          explain: 'The view stores the query. Selecting from it returns six products, the ones priced above 1000.00.' },
        { t: 'say', who: 'vane', text: 'Charming. A window onto a table. Why not simply pour water over it, and every value drowns into NULL? Nobody could read a thing.' },
        { t: 'say', who: 'grant', text: 'Silas, water rises. Tables stay. The view would simply read what is left. Rook, the next door wants a **summary**.' },
        { t: 'journal', title: 'Summary views and views on views', md: `
## Naming columns and stacking views
A view may list its own **column names** in parentheses. A view can also be built on **another view**.

\`\`\`sql
CREATE VIEW VendorTotal (V_Code, TotalQty) AS
  SELECT V_Code, SUM(P_Onhand) FROM Product GROUP BY V_Code;
SELECT * FROM VendorTotal;   -- 3061:17  4068:25  4516:4  14021:59
\`\`\`

\`\`\`sql
CREATE VIEW Product_3 AS
  SELECT P_Descript, P_Onhand, P_Price FROM Product WHERE P_Price > 1000.00;
CREATE VIEW HighProduct AS
  SELECT P_Descript, P_Price FROM Product_3 WHERE P_Price > 2000.00;
SELECT * FROM HighProduct;   -- a view built on a view
\`\`\`

:::tip
An aggregate expression such as SUM(P_Onhand) has no name of its own. Give it an alias or a column list so the view has proper column names.
:::
` },
        { t: 'sql', who: 'grant', prompt: 'Create the summary view **VendorTotal** with column names **V_Code** and **TotalQty** (total P_Onhand per vendor), then return **all columns** of it.', dataset: 'vendor',
          starter: 'CREATE VIEW VendorTotal (V_Code, TotalQty) AS\n  SELECT \n;\nSELECT * FROM VendorTotal;',
          solution: 'CREATE VIEW VendorTotal (V_Code, TotalQty) AS SELECT V_Code, SUM(P_Onhand) FROM Product GROUP BY V_Code; SELECT * FROM VendorTotal;',
          hint: 'SELECT V_Code, SUM(P_Onhand) FROM Product GROUP BY V_Code',
          explain: 'GROUP BY gives one row per vendor: 3061 holds 17, 4068 holds 25, 4516 holds 4 and 14021 holds 59.' },
        { t: 'show', who: 'grant', text: 'The summary pane, ready to read.', visual: { kind: 'table', table: VENDOR_TOTAL } },
        { t: 'narrate', text: 'A second hall opens. Product_3 glows on one pane, and a smaller pane above it feeds from the first. Vane’s flood gauge ticks upward.' },
        { t: 'sql', who: 'juno', prompt: 'Build a **view on a view**. Create Product_3 (as before), then **HighProduct** selecting **P_Descript and P_Price** from Product_3 where P_Price > 2000.00. Return all columns of HighProduct.', dataset: 'vendor',
          starter: 'CREATE VIEW Product_3 AS\n  SELECT P_Descript, P_Onhand, P_Price FROM Product WHERE P_Price > 1000.00;\nCREATE VIEW HighProduct AS\n  SELECT P_Descript, P_Price FROM \n;\nSELECT * FROM HighProduct;',
          solution: 'CREATE VIEW Product_3 AS SELECT P_Descript, P_Onhand, P_Price FROM Product WHERE P_Price > 1000.00; CREATE VIEW HighProduct AS SELECT P_Descript, P_Price FROM Product_3 WHERE P_Price > 2000.00; SELECT * FROM HighProduct;',
          hint: 'HighProduct reads FROM Product_3, not from Product.',
          explain: 'HighProduct reads Product_3, which reads Product. Three products qualify: both notebooks and the CD recorder.' },
        { t: 'say', who: 'juno', text: 'Three panes lit, door open. Vane just sloshed ahead, so let us move. The inner chambers are sealed, and I think we have to talk to the locks about **changing** things.' },
      ],
    },
    {
      id: 'r8-7-2', title: 'Doors That Change the Past', goal: 'Know which views are updatable and what CHECK OPTION and READ ONLY do', scene: 'vault', topic: 'views',
      beats: [
        { t: 'scene', scene: 'vault', caption: 'SQLANTIS: THE INNER CHAMBER OF EDITS' },
        { t: 'narrate', text: 'Rook slips through a gate into a dry vault. The walls here are carved with levers. Pull one and a line of text on the far wall changes. The Archivist drifts out of the stone.' },
        { t: 'say', who: 'archivist', text: 'Seeker, a lever may alter a pane. Whether the alteration reaches the **real** city depends on the pane.' },
        { t: 'journal', title: 'Updating through views', md: `
## Updating through views
- Some simple views are **updatable**: an UPDATE through the view changes the **base table**.
- **Aggregate views** (such as VendorTotal) are **not inherently updatable**. One row summarises many base rows, so there is no single row to change.
- **WITH CHECK OPTION** rejects changes that would make a row **disappear from the view**.
- **WITH READ ONLY** prohibits **any** change through the view.

\`\`\`sql
-- Without CHECK OPTION this succeeds and the row leaves the view:
UPDATE Product_3 SET P_Price = 500.00 WHERE P_Descript = 'XG-Printer';

-- Product_3 defined WITH CHECK OPTION: the same UPDATE is rejected.
CREATE VIEW Product_3 AS
  SELECT P_Descript, P_Onhand, P_Price FROM Product WHERE P_Price > 1000.00
  WITH CHECK OPTION;
\`\`\`

| Clause | Effect |
|---|---|
| WITH CHECK OPTION | Rejects changes that would move a row out of the view |
| WITH READ ONLY | Prohibits changes through the view |

:::exam
Exams love the pair **CHECK OPTION** (changes allowed, but rows may not escape the view) versus **READ ONLY** (no changes at all). Also remember that an ordinary view stores no data.
:::
` },
        { t: 'sort', who: 'grant', prompt: 'Sort each view by whether an UPDATE through it can simply change the base table.', bins: ['Simple, updatable view', 'Aggregate view, not inherently updatable'], items: [
          { text: 'Product_3: P_Descript, P_Onhand, P_Price of Product where P_Price > 1000.00', bin: 0 },
          { text: 'VendorTotal: V_Code with SUM(P_Onhand) GROUP BY V_Code', bin: 1 },
          { text: 'A view of staffNo, fName, lName from Staff', bin: 0 },
          { text: 'A view of branchNo with AVG(salary) per branch', bin: 1 },
        ], explain: 'Simple views over one table map each view row to one base row, so updates pass through. Aggregate views summarise many rows into one, so there is nothing definite to update.' },
        { t: 'say', who: 'vane', text: 'Watch. I pull the lever on Product_3 and set the XG-Printer to 500.00. Every cheap row falls out of the window, and you cannot stop me. I am quite sure.' },
        { t: 'say', who: 'juno', text: 'You are always quite sure, Silas. Rook, is he right? Depends how the view was created.' },
        { t: 'choice', who: 'grant', prompt: 'Product_3 (price above 1000.00) is created **WITH CHECK OPTION**. Vane runs UPDATE Product_3 SET P_Price = 500.00 on an item. What happens?', options: [
          { text: 'The update is rejected, because it would make the row disappear from the view', correct: true, reply: 'Exactly. CHECK OPTION guards the view’s own condition. A row may change, but not leave.' },
          { text: 'The update succeeds and the row quietly leaves the view', reply: 'That is what happens **without** CHECK OPTION. With it the change is refused.' },
          { text: 'Every change through the view is blocked', reply: 'That is WITH READ ONLY. CHECK OPTION still allows changes that keep rows inside the view.' },
          { text: 'The base table is copied and the copy is updated', reply: 'Nothing is copied. A view stores only its definition.' },
        ] },
        { t: 'match', who: 'archivist', prompt: 'Match each clause to its effect, Seeker.', pairs: [
          ['WITH CHECK OPTION', 'Rejects changes that would move a row out of the view'],
          ['WITH READ ONLY', 'Prohibits changes through the view'],
          ['GRANT SELECT ON view', 'Lets a user query the view'],
        ], explain: 'CHECK OPTION protects the view’s condition. READ ONLY forbids changes. GRANT SELECT gives permission to query, a privilege rather than a view clause.' },
        { t: 'narrate', text: 'Vane’s lever grinds and the far wall sprays seawater. The vault floods to the knee. A door marked DEPARTMENT TOTALS rises out of the surf.' },
        { t: 'say', who: 'juno', text: 'Vane flooded the chamber. His plan: hide the department payroll behind a wall of water. Build the view that surfaces the totals.' },
        { t: 'sql', who: 'juno', prompt: 'Using the company dataset, create view **DeptPay** with **dname** and **total** (SUM of sal per department name, joining emp and dept), then return **dname and total** for departments whose total exceeds 9000.', dataset: 'company',
          starter: 'CREATE VIEW DeptPay AS\n  SELECT d.dname, SUM(e.sal) AS total\n  FROM emp e JOIN dept d ON e.deptno = d.deptno\n  GROUP BY d.dname;\nSELECT dname, total FROM DeptPay WHERE ',
          solution: 'CREATE VIEW DeptPay AS SELECT d.dname, SUM(e.sal) AS total FROM emp e JOIN dept d ON e.deptno = d.deptno GROUP BY d.dname; SELECT dname, total FROM DeptPay WHERE total > 9000;',
          hint: 'The view hides the join and the grouping. Filter its summary column: total > 9000.',
          explain: 'RESEARCH pays 10875 and SALES pays 9400 in total. ACCOUNTING pays 8750, so it is filtered out. The view hid the join and GROUP BY behind one name.' },
        { t: 'say', who: 'vane', text: 'A name for a query. Hardly a miracle.' },
        { t: 'say', who: 'grant', text: 'And yet it let a clerk read payroll totals without ever touching the join. Which brings us to who gets to open which door.' },
      ],
    },
    {
      id: 'r8-7-3', title: 'The Warden’s Ledger', goal: 'Use views with GRANT and REVOKE for controlled access', scene: 'vault', topic: 'views',
      beats: [
        { t: 'scene', scene: 'vault', caption: 'SQLANTIS: THE WARDEN’S LEDGER' },
        { t: 'narrate', text: 'At the bottom of the city stands a stone desk. A ledger floats above it, each line naming a user and a pane they may open. A sealed lock hums beneath it.' },
        { t: 'say', who: 'archivist', text: 'Seeker, the Warden never hands out the whole city. She hands out **windows**. This is the old way of **controlled access**.' },
        { t: 'journal', title: 'Privileges and controlled access', md: `
## Privileges
Views plus privileges give **controlled access**. Grant a user the right to query a view and they see only what the view exposes. Views can also **isolate applications** from some changes to the underlying tables.

\`\`\`sql
CREATE VIEW Product_ReadOnly AS
  SELECT P_Code, P_Descript, P_Price FROM Product WITH READ ONLY;
GRANT SELECT ON Product_ReadOnly TO Reporting_User;
REVOKE SELECT ON Product_ReadOnly FROM Reporting_User;
\`\`\`

| Statement | Meaning |
|---|---|
| \`GRANT SELECT ON view TO user\` | The user may query the view |
| \`REVOKE SELECT ON view FROM user\` | The permission is taken back |
| \`WITH READ ONLY\` | No changes may be made through the view |

:::warn
Note the prepositions: **GRANT ... TO** a user, **REVOKE ... FROM** a user. The user is given access to the view, not to the base table, so hidden columns stay hidden.
:::

:::key
View + READ ONLY + GRANT SELECT = a reporting user who can look but never touch, and never see the columns you left out.
:::
` },
        { t: 'say', who: 'juno', text: 'At DreamHome Glasgow, front-desk staff need names and positions, but **never salary**. A view is the perfect shield.' },
        { t: 'sql', who: 'juno', prompt: 'Using DreamHome, create view **StaffPublic** (staffNo, fName, lName, position, branchNo from Staff, no salary), then return **staffNo, fName and lName** of staff in branch **B003**.', dataset: 'dreamhome',
          starter: 'CREATE VIEW StaffPublic AS\n  SELECT staffNo, fName, lName, position, branchNo FROM Staff;\nSELECT staffNo, fName, lName FROM StaffPublic WHERE ',
          solution: "CREATE VIEW StaffPublic AS SELECT staffNo, fName, lName, position, branchNo FROM Staff; SELECT staffNo, fName, lName FROM StaffPublic WHERE branchNo = 'B003';",
          hint: "Filter with branchNo = 'B003'.",
          explain: 'StaffPublic exposes selected columns only, so salary can never be queried through it. B003 has three staff: SG37, SG14 and SG5.' },
        { t: 'say', who: 'grant', text: 'Another small view, this time over the sports club. Views can hide joins as well. A bursar wants each student’s total fee without learning three tables.' },
        { t: 'sql', who: 'grant', prompt: 'Using the sports dataset, create view **StudentFees** (studentName and SUM of price as **fee**, joining Student, Participation and Sport), then return **studentName and fee** for students whose fee is at least 200.', dataset: 'sports',
          starter: 'CREATE VIEW StudentFees AS\n  SELECT st.studentName, SUM(sp.price) AS fee\n  FROM Student st\n  JOIN Participation p ON st.studentId = p.studentId\n  JOIN Sport sp ON p.sport = sp.sport\n  GROUP BY st.studentName;\nSELECT studentName, fee FROM StudentFees WHERE ',
          solution: 'CREATE VIEW StudentFees AS SELECT st.studentName, SUM(sp.price) AS fee FROM Student st JOIN Participation p ON st.studentId = p.studentId JOIN Sport sp ON p.sport = sp.sport GROUP BY st.studentName; SELECT studentName, fee FROM StudentFees WHERE fee >= 200;',
          hint: 'Filter the view with fee >= 200.',
          explain: 'Ann pays 250 (Football and Swimming). Cara pays 200 (Swimming and Tennis). Dev pays 200 (Football). Bill pays 150 and is excluded.' },
        { t: 'narrate', text: 'The ledger glows. A chime sounds, and the lock beneath it begins to turn. Vane has been silent for a suspiciously long time.' },
        { t: 'order', who: 'archivist', prompt: 'Complete the Warden’s ritual for Reporting_User, in the correct order.', items: [
          'CREATE VIEW Product_ReadOnly AS SELECT P_Code, P_Descript, P_Price FROM Product WITH READ ONLY',
          'GRANT SELECT ON Product_ReadOnly TO Reporting_User',
          'Reporting_User queries Product_ReadOnly',
          'REVOKE SELECT ON Product_ReadOnly FROM Reporting_User',
        ], explain: 'The view must exist before it can be granted. The grant must exist before the user can query. REVOKE then takes the permission away again.' },
        { t: 'multi', who: 'grant', prompt: 'Which statements about **views and privileges** are correct? Select all.', options: [
          'A view plus GRANT SELECT lets a user see only the rows and columns the view exposes',
          'Views can isolate applications from some changes to the underlying tables',
          'WITH READ ONLY prohibits changes made through the view',
          'An ordinary view stores a copy of its result for fast access',
          'REVOKE SELECT ON view FROM user takes the query permission back',
        ], answer: [0, 1, 2, 4], explain: 'Views plus privileges give controlled access, isolation from some table changes, and READ ONLY stops edits. The one false statement is that an ordinary view stores a copy: it only stores its definition.' },
        { t: 'say', who: 'grant', text: 'Exam tip: for any "why a view?" question list four ideas. Selected rows or columns, simpler joins, summaries, and access control.' },
        { t: 'narrate', text: 'The lock opens. Behind it hangs a switch labelled AFTER UPDATE, wired into the city’s walls. A thin hand is already on it.' },
        { t: 'say', who: 'vane', text: 'I wrote a rule that fires whenever anything is changed. Every row you save will turn to NULL by itself. You cannot out-query a **trigger**, Rook.' },
        { t: 'say', who: 'juno', text: 'He hijacked a trigger. A block of code that runs on its own when data changes. Time to learn PL/SQL, procedures and triggers, before the city goes dark.' },
      ],
    },
  ],
}
export default level
