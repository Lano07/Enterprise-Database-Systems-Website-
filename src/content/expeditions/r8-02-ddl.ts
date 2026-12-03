import type { Level } from '../../expedition/types'

const level: Level = {
  id: 'x-r8-ddl', realm: 'r8', order: 2, lesson: 'r8-ddl', topic: 'ddl',
  title: 'DDL: tables, constraints, indexes, sequences',
  summary: 'CREATE TABLE for Vendor and Product, the six integrity constraints, ON DELETE actions, CTAS/ALTER/DROP, indexes and sequences.',
  sublevels: [
    {
      id: 'r8-2-1', title: 'Shields on the Doors', goal: 'Build Vendor and Product and predict what each constraint allows', scene: 'sunken', topic: 'ddl',
      beats: [
        { t: 'scene', scene: 'sunken', caption: 'THE DROWNED CITY OF SQLANTIS, CARIBBEAN SEA' },
        { t: 'narrate', text: 'The datatypes in Rook’s notes were only the letters. Here, seven fathoms down, a flooded gate waits for whole sentences: statements that build tables.' },
        { t: 'say', who: 'juno', text: 'Sonar says the city is a grid of sealed doors. Each door answers only to a well-formed SQL statement. Get one comma wrong and the sea wins.' },
        { t: 'say', who: 'grant', text: 'Legend has it Port Royal slid into the Caribbean in the 1692 earthquake. SQLantis sank for subtler reasons: someone dropped a table without a plan.' },
        { t: 'say', who: 'grant', text: 'The first doors are the lecture’s Vendor and Product tables. Parent first, child second. Read the journal, then we build.' },
        { t: 'journal', title: 'Vendor and Product', md: `
## Vendor and Product
- **Vendor.V_Code** is the primary key of Vendor.
- **Product.P_Code** is the primary key of Product.
- **Product.V_Code is a foreign key** to Vendor.V_Code.
- **Create Vendor first**, and insert a vendor before its products.

\`\`\`sql
CREATE TABLE Vendor (
  V_Code    NUMBER(5),
  V_Name    VARCHAR2(25 CHAR) NOT NULL,
  V_Address VARCHAR2(80 CHAR) NOT NULL,
  V_Phone   CHAR(8 CHAR),
  CONSTRAINT Vendor_PK PRIMARY KEY (V_Code)
);
CREATE TABLE Product (
  P_Code     VARCHAR2(8 CHAR),
  P_Descript VARCHAR2(35 CHAR) NOT NULL,
  P_Indate   DATE DEFAULT SYSDATE NOT NULL,
  P_Onhand   NUMBER(6) NOT NULL,
  P_Min      NUMBER(6) DEFAULT 0,
  P_Price    NUMBER(8,2) NOT NULL,
  V_Code     NUMBER(5),
  CONSTRAINT Product_PK PRIMARY KEY (P_Code),
  CONSTRAINT Product_Vendor_FK FOREIGN KEY (V_Code) REFERENCES Vendor(V_Code)
);
\`\`\`

:::tip
Name your constraints (Vendor_PK, Product_Vendor_FK). Error messages then say which shield fired.
:::
` },
        { t: 'show', who: 'juno', text: 'The relationship the foreign key encodes: one vendor supplies many products.', visual: { kind: 'erd', a: 'Vendor', b: 'Product', name: 'supplies', ma: '1', mb: 'N', attrsA: ['V_Code', 'V_Name', 'V_Address', 'V_Phone'], attrsB: ['P_Code', 'P_Descript', 'P_Price', 'V_Code'] } },
        { t: 'say', who: 'vane', text: 'Water is rising, Rook. Build them in whichever order you like. A table is a table, and I will null every column anyway.' },
        { t: 'order', who: 'archivist', prompt: 'Seeker, Silas Vane is wrong about the order. Arrange the steps so that no statement refers to something that does not exist yet.', items: [
          'CREATE TABLE Vendor (the parent)',
          'CREATE TABLE Product (with its FK to Vendor)',
          'INSERT a vendor row',
          'INSERT that vendor’s product rows',
        ], explain: 'The parent table must exist before a child can reference it, and the parent row must exist before a child row can point at it.' },
        { t: 'journal', title: 'Integrity constraints', md: `
## Integrity constraints
| Constraint | Effect |
|---|---|
| **NOT NULL** | A value is required |
| **UNIQUE** | No duplicate non-null values |
| **PRIMARY KEY** | Unique and non-null; one per table (may be composite: PRIMARY KEY (A, B)) |
| **FOREIGN KEY** | A non-null value must match a parent key |
| **CHECK** | Rejects values that make the condition false |
| **DEFAULT** | Supplies a value when an INSERT omits the column |

:::warn
DEFAULT is **not a constraint**, and it does not replace an *explicit* NULL: if you insert NULL on purpose, NULL is stored.
:::

:::exam
A foreign key only polices **non-null** values: a Product with V_Code NULL is legal. A primary key, by contrast, can never be null.
:::
` },
        { t: 'match', who: 'grant', prompt: 'Match each shield to its effect.', pairs: [
          ['NOT NULL', 'A value is required'],
          ['UNIQUE', 'No duplicate non-null values'],
          ['PRIMARY KEY', 'Unique and non-null, one per table'],
          ['FOREIGN KEY', 'A non-null value must match a parent key'],
          ['CHECK', 'Rejects values that make the condition false'],
          ['DEFAULT', 'Supplies a value when an INSERT omits the column'],
        ], explain: 'Six rules guard every row. Only DEFAULT is not strictly a constraint: it fills in, it does not reject.' },
        { t: 'multi', who: 'juno', prompt: 'The Vendor and Product tables from the journal are loaded. Select **every** INSERT into Product that Oracle would **reject**.', options: [
          'V_Code = 9999 (no such vendor exists)',
          'V_Code = NULL (product with no vendor yet)',
          'P_Descript = NULL',
          'P_Code = \'COM6\' again (it is already used)',
          'Omit P_Min entirely',
          'Omit P_Indate entirely',
        ], answer: [0, 2, 3],
          explain: '9999 breaks the FK (no parent), NULL P_Descript breaks NOT NULL, and a repeated P_Code breaks the primary key. A NULL foreign key is allowed, and omitting P_Min or P_Indate just uses the DEFAULT (0 and SYSDATE).' },
        { t: 'say', who: 'grant', text: 'Composite keys work the same way. Participation(studentId, sport) has a primary key made of both columns, and each of them is also a foreign key.' },
        { t: 'sql', who: 'juno', prompt: 'Hack the lock with a new table. Create **Fee(studentId, sport, paid)**: paid is CHAR(1) DEFAULT \'N\', PRIMARY KEY is (studentId, sport), and (studentId, sport) is a composite FOREIGN KEY to Participation. Then fill it from Participation (leaving paid out) and SELECT **studentId, sport, paid**.', dataset: 'sports',
          starter: 'CREATE TABLE Fee (\n  studentId INTEGER,\n  sport VARCHAR2(20),\n  paid CHAR(1) DEFAULT \'N\',\n  PRIMARY KEY (studentId, sport),\n  FOREIGN KEY (studentId, sport) REFERENCES Participation(studentId, sport)\n);\n-- fill it, leaving paid out, then SELECT\n',
          solution: "CREATE TABLE Fee (studentId INTEGER, sport VARCHAR2(20), paid CHAR(1) DEFAULT 'N', PRIMARY KEY (studentId, sport), FOREIGN KEY (studentId, sport) REFERENCES Participation(studentId, sport)); INSERT INTO Fee (studentId, sport) SELECT studentId, sport FROM Participation; SELECT studentId, sport, paid FROM Fee;",
          hint: 'INSERT INTO Fee (studentId, sport) SELECT studentId, sport FROM Participation; then SELECT studentId, sport, paid FROM Fee;',
          explain: 'Six rows appear, each with paid = N: the DEFAULT filled the omitted column. The composite PK stops duplicate pairs, and the composite FK only accepts pairs that exist in Participation.' },
        { t: 'say', who: 'archivist', text: 'The first door yields, Seeker. But deeper vaults hold the question of what happens when a parent is torn away.' },
      ],
    },
    {
      id: 'r8-2-2', title: 'Cascade, Copy, Drop', goal: 'Choose ON DELETE actions and use CTAS, ALTER and DROP safely', scene: 'vault', topic: 'ddl',
      beats: [
        { t: 'scene', scene: 'vault', caption: 'THE FLOODED RECORD VAULT' },
        { t: 'narrate', text: 'Rows of sealed copper drawers, half submerged. Each drawer holds child records. Silas Vane’s voice echoes from a hidden sluice gate: he has opened the water valves.' },
        { t: 'say', who: 'vane', text: 'Delete a vendor and its products simply vanish. Or they get nulled. Or both. I forget. It all ends in NULL, naturally.' },
        { t: 'journal', title: 'Referential actions (Oracle)', md: `
## What happens when you delete a referenced parent?
| FK definition | Deleting a vendor that still has products |
|---|---|
| **No ON DELETE clause** | The delete is **rejected** (the default restriction) |
| **ON DELETE CASCADE** | The vendor's products are **deleted too** |
| **ON DELETE SET NULL** | The products stay, with **V_Code = NULL** |

\`\`\`sql
CONSTRAINT Product_Vendor_FK FOREIGN KEY (V_Code)
  REFERENCES Vendor(V_Code) ON DELETE CASCADE
\`\`\`

:::warn
Oracle has **no ON UPDATE CASCADE**. You cannot change a parent key that children reference.
:::

Try the shields on the lecture data:
\`\`\`sql
-- Vendor 9999 does not exist: rejected by the FK
INSERT INTO Product (P_Code, P_Descript, P_Onhand, P_Price, V_Code)
VALUES ('NEW-1', 'Mystery Box', 1, 10.00, 9999);
-- Vendor 3061 still has products: the default restriction applies
DELETE FROM Vendor WHERE V_Code = 3061;
\`\`\`

:::exam
Written question: *Write the CREATE TABLEs for Vendor and Product, then explain the effect of adding ON DELETE CASCADE.* Marks go to: sensible types (NUMBER(8,2) price, DATE), both PK constraints, the FK referencing Vendor, NOT NULL, DEFAULT SYSDATE and DEFAULT 0, and contrasting **cascade** with the default **restriction**.
:::
` },
        { t: 'match', who: 'archivist', prompt: 'Product.V_Code references Vendor. Match each FK definition to what happens when a vendor with products is deleted.', pairs: [
          ['No ON DELETE clause', 'The delete is rejected'],
          ['ON DELETE CASCADE', 'The vendor’s products are deleted too'],
          ['ON DELETE SET NULL', 'Those products get V_Code = NULL'],
        ], explain: 'Oracle’s default is restriction. CASCADE removes the children; SET NULL orphans them with a null foreign key. There is no ON UPDATE CASCADE.' },
        { t: 'say', who: 'juno', text: 'Water is at our knees. The next drawer opens when we copy the Product catalogue into a Part table. That is CREATE TABLE AS SELECT, CTAS for short.' },
        { t: 'journal', title: 'CTAS, ALTER and DROP', md: `
## CREATE TABLE AS SELECT, ALTER, DROP
\`\`\`sql
CREATE TABLE Part AS
  SELECT P_Code AS Part_Code, P_Descript AS Part_Descript, P_Price AS Part_Price FROM Product;
ALTER TABLE Part ADD Part_Reorder CHAR(1) DEFAULT '0';
SELECT * FROM Part;
\`\`\`
- CTAS copies the data and the derived column definitions, but **not all constraints, indexes, triggers or privileges**.
- ALTER TABLE ... **MODIFY** changes an existing column; **ADD** adds columns or constraints (existing data must satisfy them).
- **DROP TABLE** removes the table and its data; **CASCADE CONSTRAINTS** also removes foreign keys that reference it.
- **Oracle DDL implicitly commits**, so ROLLBACK cannot undo a DROP.

:::key
DDL commits first and last. After a DROP TABLE there is nothing to roll back to. Check twice before you drop.
:::
` },
        { t: 'sql', who: 'grant', prompt: 'Copy the catalogue. CTAS **Part** from Product with columns Part_Code, Part_Descript and Part_Price, then ALTER it to ADD Part_Reorder CHAR(1) DEFAULT \'0\', and finally SELECT **Part_Code, Part_Descript, Part_Price, Part_Reorder** from Part.', dataset: 'vendor',
          starter: 'CREATE TABLE Part AS\n  SELECT P_Code AS Part_Code, P_Descript AS Part_Descript, P_Price AS Part_Price FROM Product;\n-- ALTER TABLE ...\n-- SELECT ...\n',
          solution: "CREATE TABLE Part AS SELECT P_Code AS Part_Code, P_Descript AS Part_Descript, P_Price AS Part_Price FROM Product; ALTER TABLE Part ADD Part_Reorder CHAR(1) DEFAULT '0'; SELECT Part_Code, Part_Descript, Part_Price, Part_Reorder FROM Part;",
          hint: "ALTER TABLE Part ADD Part_Reorder CHAR(1) DEFAULT '0'; then SELECT the four columns from Part.",
          explain: 'Eight rows, all with Part_Reorder = 0: existing rows receive the DEFAULT of the added column.' },
        { t: 'say', who: 'vane', text: 'A copy is a perfect clone, constraints and all! Unless it is not. Either way my water is still rising.' },
        { t: 'choice', who: 'archivist', prompt: 'Silas Vane claims CTAS gives a perfect clone. What does CREATE TABLE AS SELECT actually copy?', options: [
          { text: 'The data and column definitions, but not all constraints, indexes, triggers or privileges', correct: true, reply: 'Correct, Seeker. Re-create the keys and indexes you need on the new table.' },
          { text: 'Everything: data, primary and foreign keys, indexes, triggers and privileges', reply: 'A tempting lie from the Syndicate. A CTAS copy is only the data and derived column definitions.' },
          { text: 'Only the structure, never any rows', reply: 'CTAS fills the new table with the rows its SELECT returns. For an empty copy you would add a false WHERE condition.' },
          { text: 'Only the constraints, which are then filled by INSERT', reply: 'The reverse of the truth: rows and column definitions are copied; constraints mostly are not.' },
        ] },
        { t: 'sql', who: 'juno', prompt: 'Payroll drawer: CTAS a table **StaffPay** from Staff holding staffNo, fName and **salary * 1.1 AS newSalary** for branch **B003** only. Then SELECT **staffNo, newSalary** from StaffPay.', dataset: 'dreamhome',
          starter: 'CREATE TABLE StaffPay AS\n  SELECT staffNo, fName, salary * 1.1 AS newSalary\n  FROM Staff WHERE \n;\nSELECT ',
          solution: "CREATE TABLE StaffPay AS SELECT staffNo, fName, salary * 1.1 AS newSalary FROM Staff WHERE branchNo = 'B003'; SELECT staffNo, newSalary FROM StaffPay;",
          hint: "WHERE branchNo = 'B003' in the CTAS, then SELECT staffNo, newSalary FROM StaffPay.",
          explain: 'CTAS can store a derived column: newSalary is computed once and kept as data in the new table.' },
        { t: 'say', who: 'vane', text: 'Watch. DROP TABLE Part. Gone. Now I will ROLLBACK and bring it back, because I am generous.' },
        { t: 'choice', who: 'grant', prompt: 'Vane drops a table and then tries ROLLBACK. In Oracle, what happens?', options: [
          { text: 'The table stays dropped: Oracle DDL implicitly commits, so there is nothing to roll back', correct: true, reply: 'Yes. DDL issues an implicit commit, which is why DROP TABLE is permanent in your exam answers.' },
          { text: 'The table returns, because ROLLBACK undoes everything since the last COMMIT', reply: 'That works for DML (INSERT, UPDATE, DELETE), not DDL. The DROP already committed.' },
          { text: 'The table returns, but only with its constraints removed', reply: 'No half-restore exists. The table and its data are gone.' },
          { text: 'Oracle refuses the DROP unless it is inside a transaction', reply: 'DROP runs on its own and commits immediately; no explicit transaction is required.' },
        ] },
        { t: 'say', who: 'archivist', text: 'The drawers hold, Seeker. Beyond the water gate lies the Fountain Court, where numbers are born.' },
      ],
    },
    {
      id: 'r8-2-3', title: 'Indexes and the Number Fountain', goal: 'Create indexes sensibly and use sequences', scene: 'sunken', topic: 'ddl',
      beats: [
        { t: 'scene', scene: 'sunken', caption: 'THE FOUNTAIN COURT, SQLANTIS' },
        { t: 'narrate', text: 'A circular court, once a market. A stone fountain stands at its heart. Its nine carved channels are labelled by column names, and a brass sign reads INDEX.' },
        { t: 'say', who: 'grant', text: 'An index is a shortcut: like the one at the back of a textbook. You pay in storage and in slower writes. Realm 5 shows how it works inside.' },
        { t: 'journal', title: 'Indexes', md: `
## Indexes
\`\`\`sql
CREATE INDEX Product_Vendor_IX ON Product (V_Code);
CREATE UNIQUE INDEX ... -- also enforces uniqueness
\`\`\`
- Indexes help **frequent filters and joins** that touch a **small fraction** of a table.
- They **cost storage** and **slow down INSERT, UPDATE and DELETE**, because every index must be maintained too.

:::tip
Index the columns you filter and join on, not every column. A primary key is already indexed automatically.
:::
` },
        { t: 'sql', who: 'juno', prompt: 'Index the join column. CREATE INDEX **emp_dept_ix** ON emp (deptno), then list **ename and dname** of every employee in the **SALES** department, ordered by ename.', dataset: 'company', ordered: true,
          starter: 'CREATE INDEX emp_dept_ix ON emp (deptno);\nSELECT ',
          solution: "CREATE INDEX emp_dept_ix ON emp (deptno); SELECT e.ename, d.dname FROM emp e JOIN dept d ON e.deptno = d.deptno WHERE d.dname = 'SALES' ORDER BY e.ename;",
          hint: "Join emp e to dept d on deptno, filter d.dname = 'SALES', ORDER BY e.ename.",
          explain: 'The index on the foreign key deptno speeds up exactly this join. Six salespeople and clerks in department 30 come back, from ALLEN to WARD.' },
        { t: 'choice', who: 'grant', prompt: 'Which column is the **best** candidate for CREATE INDEX?', options: [
          { text: 'A column used constantly in WHERE and JOIN conditions that picks out a small fraction of a large table', correct: true, reply: 'Exactly: reads become much faster and the maintenance cost is worth it.' },
          { text: 'Every column of every table, to be safe', reply: 'Each index costs storage and slows every INSERT, UPDATE and DELETE. Index with purpose.' },
          { text: 'A column that is written to constantly but almost never searched', reply: 'All cost, no benefit: each write maintains the index and no query uses it.' },
          { text: 'A column whose filter returns almost every row of the table', reply: 'When a query reads nearly all rows, scanning the table is as cheap as using the index.' },
        ] },
        { t: 'journal', title: 'Sequences (Lab 1)', md: `
## Sequences
A **sequence** is a separate Oracle object that generates numbers. It is **not a table**, inserts nothing by itself, and is **not gap-free** (rollbacks and caching leave gaps).

\`\`\`sql
CREATE SEQUENCE booking_seq START WITH 100 INCREMENT BY 5;
INSERT INTO booking (booking_id) VALUES (booking_seq.NEXTVAL);  -- 100, then 105, ...
SELECT booking_seq.CURRVAL FROM dual;   -- last value this session obtained
\`\`\`

:::key
NEXTVAL allocates the next number; CURRVAL repeats the last one **your session** obtained. A rolled-back value is never handed out again, so gaps are normal.
:::
` },
        { t: 'say', who: 'juno', text: 'The fountain sprays numbers on request. The brass plate says: CREATE SEQUENCE booking_seq START WITH 100 INCREMENT BY 5.' },
        { t: 'num', who: 'juno', prompt: 'What does the **third** call to booking_seq.NEXTVAL return?', answer: 110, explain: '100, 105, 110. Each call adds the increment of 5 to the previous value.' },
        { t: 'choice', who: 'archivist', prompt: 'Which statement about a sequence is **true**?', options: [
          { text: 'CURRVAL returns the last value your session obtained from NEXTVAL', correct: true, reply: 'Correct. It is session-specific and only valid after NEXTVAL has been called.' },
          { text: 'A sequence is a table with a single column', reply: 'It is its own database object, not a table. You cannot INSERT into it.' },
          { text: 'A sequence never leaves gaps because it is transactional', reply: 'Sequences are not gap-free. A rollback does not return the numbers, and caching can skip some too.' },
          { text: 'Calling NEXTVAL inserts a row into the table that uses it', reply: 'NEXTVAL only generates a number. Your INSERT statement is what adds the row.' },
        ] },
        { t: 'say', who: 'vane', text: 'Charming fountain. I have just wired a trigger to its basin: every number it produces will become NULL. Poetic, no?' },
        { t: 'say', who: 'grant', text: 'A sequence feeding a null is exactly the sort of thing a NOT NULL primary key would stop. Remember that on the exam.' },
        { t: 'say', who: 'juno', text: 'Trigger confirmed. Vane has hijacked the city’s automation. To stop it, we need PL/SQL: procedures, triggers, the works. I am pulling up the next door now.' },
        { t: 'say', who: 'archivist', text: 'Tables you have built and shields you have raised, Seeker. Now learn the words that change what lives inside them.' },
      ],
    },
  ],
}
export default level
