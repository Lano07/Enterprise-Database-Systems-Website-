import type { Level, TableData } from '../../expedition/types'

const PRODUCT: TableData = {
  caption: 'Product (the Drowned Ledger)',
  head: ['P_Code', 'P_Onhand', 'P_Min', 'P_Reorder'],
  rows: [
    ['COM6', 4, 3, 0],
    ['PRI/XL2', 14, 10, 0],
    ['PRI/XG', 10, 10, 1],
    ['2450-6', 5, 5, 1],
  ],
}

const EVENTS: TableData = {
  caption: 'Events a trigger might hear',
  head: ['Statement', 'Event'],
  rows: [
    ['INSERT INTO Product ...', 'INSERT'],
    ['UPDATE Product SET P_Price = 1', 'UPDATE of P_Price'],
    ['UPDATE Product SET P_Min = 4', 'UPDATE of P_Min'],
    ['DELETE FROM Product', 'DELETE'],
  ],
}

const level: Level = {
  id: 'x-r8-plsql', realm: 'r8', order: 8, lesson: 'r8-plsql', topic: 'plsql',
  title: 'PL/SQL: blocks, procedures and triggers',
  summary: 'Procedural SQL: anonymous blocks, SELECT INTO, stored procedures with IN parameters, row and statement triggers, :OLD and :NEW, and the reorder rule.',
  sublevels: [
    {
      id: 'r8-8-1', title: 'The Block Door', goal: 'Read and write an anonymous PL/SQL block and predict SELECT INTO', scene: 'sunken', topic: 'plsql',
      beats: [
        { t: 'scene', scene: 'sunken', caption: 'THE DROWNED CITY OF SQLANTIS, CARIBBEAN SEA, ONE FATHOM DOWN' },
        { t: 'narrate', text: 'You have mastered views, so you can show data without moving it. Now the Order wants more: code that thinks, decides and loops. The last fragment lies below a city of doors.' },
        { t: 'say', who: 'grant', text: 'Port Royal, Jamaica, really did slide into the sea in the earthquake of 7 June 1692. Our SQLantis is its legend. Every door here answers only to well-formed code. Mind your syntax.' },
        { t: 'say', who: 'juno', text: 'Headset check. Rook, plain SQL says *what* you want. These doors want *how*: variables, decisions, loops. That is procedural SQL, and in Oracle it is called PL/SQL.' },
        { t: 'journal', title: 'Procedural SQL', md: `
## Procedural SQL
SQL describes *what*; procedural extensions add **variables, decisions and loops**. **PL/SQL** is Oracle’s procedural extension.

| Module | How it starts |
|---|---|
| **Trigger** | The DBMS invokes it **automatically** when its event occurs |
| **Stored procedure** | A client, application or program **calls it by name** |

:::exam
Distinguish the two in one line: a trigger is *fired by an event*; a procedure is *called by name*.
:::
` },
        { t: 'choice', who: 'grant', prompt: 'A flooded door must run its code **without anyone calling it**, the moment a row changes. Which module is that?', options: [
          { text: 'A trigger', correct: true, reply: 'Correct. The DBMS invokes a trigger automatically when its event occurs.' },
          { text: 'A stored procedure', reply: 'A procedure sleeps until a client, application or program calls it by name. Nothing calls this door.' },
          { text: 'An anonymous block', reply: 'An anonymous block runs once, when you submit it. It is not tied to any event.' },
          { text: 'A view', reply: 'A view is a stored query, not a procedural module. It runs no decisions and loops.' },
        ] },
        { t: 'scene', scene: 'vault', caption: 'INNER CHAMBER: THE DECLARE GATE' },
        { t: 'say', who: 'archivist', text: 'Seeker, a block has three rooms: DECLARE for what you keep, BEGIN for what you do, EXCEPTION for what goes wrong. Speak them in order.' },
        { t: 'journal', title: 'Anonymous blocks (Lab 5)', md: `
## Anonymous blocks
\`\`\`plsql
DECLARE
  v_capacity  NUMBER := 40;
  c_minimum   CONSTANT NUMBER := 20;          -- a constant cannot be reassigned
  v_building  room.building_code%TYPE;        -- same type as the column
BEGIN
  SELECT building_code INTO v_building FROM room WHERE room_id = 12;
  IF v_capacity < c_minimum THEN
    v_capacity := c_minimum;
  ELSIF v_capacity < 60 THEN                  -- ELSIF, not ELSEIF
    DBMS_OUTPUT.PUT_LINE('Medium room in ' || v_building);
  ELSE
    DBMS_OUTPUT.PUT_LINE('Large room');
  END IF;
EXCEPTION
  WHEN NO_DATA_FOUND THEN DBMS_OUTPUT.PUT_LINE('No such room');
END;
/
\`\`\`
- Assignment is **:=**; the **/** on its own line submits the block (a client instruction).
- **SET SERVEROUTPUT ON** (a client command) shows DBMS_OUTPUT text.
- **%TYPE** gives a variable the same type as a column, so the code survives a column change.

:::warn
It is **ELSIF**, not ELSEIF or ELSE IF. A **CONSTANT** cannot be reassigned after its declaration.
:::
` },
        { t: 'order', who: 'archivist', prompt: 'Put the parts of an anonymous block in the order the compiler expects.', items: ['DECLARE (variables and constants)', 'BEGIN (statements)', 'EXCEPTION (handlers)', 'END;', '/ (submit the block)'],
          explain: 'Declarations, then statements, then handlers, then END; and finally the / on its own line, which is a client instruction that submits the block.' },
        { t: 'fill', who: 'grant', prompt: 'Complete the decision: IF v_capacity < c_minimum THEN ... **____** v_capacity < 60 THEN ... ELSE ... END IF; (one word, the second branch keyword).', accept: ['ELSIF', 'elsif'], placeholder: 'keyword',
          explain: 'PL/SQL spells the extra branch ELSIF. ELSEIF and ELSE IF are common mistakes.' },
        { t: 'say', who: 'vane', text: 'Ah, Seeker. I flooded this chamber so every value drowns into NULL. Assign v_capacity = 60 with a single equals sign and the door will surely open.' },
        { t: 'say', who: 'grant', text: 'Wrong, Silas. Assignment is **:=**. A lone equals sign is a comparison. Some pirate.' },
        { t: 'journal', title: 'SELECT INTO is a contract', md: `
## SELECT INTO
A block fetches a value into a variable with **SELECT ... INTO**. It is a **contract for exactly one row**.

| Rows returned | Behaviour |
|---|---|
| Exactly one | Assigns the values to the variables |
| None | Raises **NO_DATA_FOUND** |
| More than one | Raises **TOO_MANY_ROWS** |

:::exam
Exceptions are caught in the EXCEPTION section: WHEN NO_DATA_FOUND THEN ...
:::
` },
        { t: 'match', who: 'juno', prompt: 'Match each query result to what SELECT ... INTO does.', pairs: [['Exactly one row', 'Assigns the values to the variables'], ['No rows', 'Raises NO_DATA_FOUND'], ['More than one row', 'Raises TOO_MANY_ROWS']],
          explain: 'SELECT INTO expects exactly one row. Zero and many are both exceptions, with different names.' },
        { t: 'say', who: 'juno', text: 'Door lock one is a plain query. Find the three staff who belong to branch B003 so the block has its row.' },
        { t: 'sql', who: 'juno', prompt: 'List **staffNo, fName and lName** of every member of staff at branch **B003**, ordered by staffNo.', dataset: 'dreamhome', ordered: true,
          starter: 'SELECT staffNo, fName, lName\nFROM Staff\nWHERE ',
          solution: "SELECT staffNo, fName, lName FROM Staff WHERE branchNo = 'B003' ORDER BY staffNo;",
          hint: "WHERE branchNo = 'B003' ORDER BY staffNo",
          explain: 'Three rows come back (SG14, SG37, SG5). Used in SELECT INTO, this would raise TOO_MANY_ROWS, so a block needs a query that returns exactly one.' },
        { t: 'say', who: 'archivist', text: 'The Declare Gate yields, Seeker. Beyond it, a bell tolls where a procedure waits to be called by name.' },
      ],
    },
    {
      id: 'r8-8-2', title: 'The Named Bell', goal: 'Write a stored procedure with IN parameters and know it does not commit', scene: 'vault', topic: 'plsql',
      beats: [
        { t: 'scene', scene: 'vault', caption: 'INNER CHAMBER: THE BELL OF PRODUCT SALES' },
        { t: 'narrate', text: 'A bronze bell hangs in the silt. It rings only when someone calls its name and hands it two arguments: a product code and a quantity.' },
        { t: 'say', who: 'grant', text: 'A stored procedure is a named block kept in the database. A client calls it, and it does the work. This bell reduces stock after a sale.' },
        { t: 'journal', title: 'Stored procedures', md: `
## Stored procedures
\`\`\`plsql
CREATE OR REPLACE PROCEDURE product_sale (
  p_prod_code IN VARCHAR2,      -- no length in parameter declarations
  p_qty_sold  IN NUMBER         -- IN is the default mode
) AS
BEGIN
  UPDATE Product SET P_Onhand = P_Onhand - p_qty_sold WHERE P_Code = p_prod_code;
END;
/
EXECUTE product_sale('PRI/XL2', 12);
\`\`\`
- Parameters are declared **without a length**: VARCHAR2, not VARCHAR2(8).
- **IN** is the default mode.
- Local variables go **after AS/IS and before BEGIN**.
- Calling a procedure **does not commit**; the caller decides with COMMIT or ROLLBACK.
- **Compilation and execution are separate stages**: CREATE compiles and stores it; EXECUTE runs it.
` },
        { t: 'choice', who: 'grant', prompt: 'Which is the correct parameter declaration inside CREATE PROCEDURE?', options: [
          { text: 'p_prod_code IN VARCHAR2', correct: true, reply: 'Right. Parameter types carry no length, and IN is the default mode anyway.' },
          { text: 'p_prod_code IN VARCHAR2(8)', reply: 'Parameter declarations do not allow a length. The caller’s value decides it.' },
          { text: 'p_prod_code := VARCHAR2', reply: ':= is assignment, not a declaration of a parameter and its type.' },
          { text: 'VARCHAR2 p_prod_code', reply: 'That is C-style. PL/SQL puts the name first, then the mode, then the type.' },
        ] },
        { t: 'say', who: 'juno', text: 'Before ringing the bell on real stock, preview the maths. If we sell 12 of PRI/XL2, what does the Product table become? Pure SELECT, no changes.' },
        { t: 'sql', who: 'juno', prompt: 'For product **PRI/XL2** return **P_Code** and the stock after selling 12, named **newOnhand**.', dataset: 'vendor',
          starter: 'SELECT P_Code, P_Onhand - 12 AS newOnhand\nFROM Product\nWHERE ',
          solution: "SELECT P_Code, P_Onhand - 12 AS newOnhand FROM Product WHERE P_Code = 'PRI/XL2';",
          hint: "WHERE P_Code = 'PRI/XL2'",
          explain: '14 - 12 = 2 on the table as it stands in this dataset. The lecture’s exam question starts from 19 on hand, which leaves 7. The procedure does the same subtraction with an UPDATE.' },
        { t: 'say', who: 'vane', text: 'Delightful. I will hijack your bell. When it rings, the sale is committed forever. Calling a procedure always commits, does it not?' },
        { t: 'choice', who: 'grant', prompt: 'Silas claims the call commits automatically. What actually happens after EXECUTE product_sale(...) finishes?', options: [
          { text: 'Nothing is committed; the caller decides to COMMIT or ROLLBACK', correct: true, reply: 'Correct. A procedure call does not commit. The caller owns the transaction.' },
          { text: 'The change is committed as soon as the procedure ends', reply: 'That is Silas’s mistake. Calling a procedure does not commit.' },
          { text: 'The change is rolled back automatically', reply: 'No automatic rollback either. The change stays pending in the caller’s transaction.' },
          { text: 'The procedure commits only if it has IN parameters', reply: 'The parameter mode has nothing to do with commits.' },
        ] },
        { t: 'say', who: 'grant', text: 'Wrong again, Silas. Exam tip, Rook: when the question says “explain what happens”, always mention that nothing is committed.' },
        { t: 'order', who: 'archivist', prompt: 'Arrange the stored procedure skeleton in the correct order.', items: ['CREATE OR REPLACE PROCEDURE product_sale (p_prod_code IN VARCHAR2, p_qty_sold IN NUMBER)', 'AS (local variables would go here)', 'BEGIN', 'UPDATE Product SET P_Onhand = P_Onhand - p_qty_sold WHERE P_Code = p_prod_code;', 'END;'],
          explain: 'Header with parameters, AS/IS for locals, BEGIN, the body, END. The / then submits it and EXECUTE later calls it.' },
        { t: 'sort', who: 'juno', prompt: 'Sort each item: is it **server** code that lives in the database, or a **client** instruction?', bins: ['PL/SQL code', 'Client instruction'], items: [
          { text: 'x := 5;', bin: 0 }, { text: 'SET SERVEROUTPUT ON', bin: 1 }, { text: '/ on its own line', bin: 1 }, { text: 'IF ... ELSIF ... END IF;', bin: 0 }, { text: 'DBMS_OUTPUT.PUT_LINE(...)', bin: 0 },
        ], explain: 'SET SERVEROUTPUT ON and the / belong to the client tool. Assignment, IF logic and the DBMS_OUTPUT call are PL/SQL statements.' },
        { t: 'say', who: 'juno', text: 'The bell is stuck, so I will hack a status board. Find which products are at or below their minimum stock. That is exactly what the next door cares about.' },
        { t: 'sql', who: 'juno', prompt: 'Return **P_Code, P_Onhand and P_Min** for products where **P_Onhand <= P_Min**, ordered by P_Code.', dataset: 'vendor', ordered: true,
          starter: 'SELECT P_Code, P_Onhand, P_Min\nFROM Product\nWHERE ',
          solution: 'SELECT P_Code, P_Onhand, P_Min FROM Product WHERE P_Onhand <= P_Min ORDER BY P_Code;',
          hint: 'WHERE P_Onhand <= P_Min ORDER BY P_Code',
          explain: 'PRI/XG (10 <= 10) and 2450-6 (5 <= 5) qualify. The reorder rule uses less-than-or-equal, so equal counts.' },
        { t: 'sql', who: 'grant', prompt: 'A deeper chamber lists departments. Return **dname and loc** for every department in the company database, ordered by deptno.', dataset: 'company', ordered: true,
          solution: 'SELECT dname, loc FROM dept ORDER BY deptno;',
          hint: 'SELECT dname, loc FROM dept ORDER BY deptno;',
          explain: 'A plain query, like the ones a procedure body or a block would embed. The doors of SQLantis all open with a clean SELECT.' },
        { t: 'say', who: 'archivist', text: 'The bell rings, Seeker, yet it forgets what it is told. A trigger needs no caller. Descend to the Hall of Echoes.' },
      ],
    },
    {
      id: 'r8-8-3', title: 'The Hall of Echoes', goal: 'Write and trace a row trigger using :OLD, :NEW and the reorder rule', scene: 'sunken', topic: 'plsql',
      beats: [
        { t: 'scene', scene: 'sunken', caption: 'THE HALL OF ECHOES, BENEATH THE COLLAPSED HARBOUR' },
        { t: 'narrate', text: 'Every wall in this hall answers any change to the ledger with an echo, with no one calling. The echoes keep the Reorder column honest.' },
        { t: 'journal', title: 'Triggers', md: `
## Triggers
- A **DML trigger** responds to INSERT, UPDATE or DELETE.
- **Statement trigger**: fires **once per statement**. **Row trigger** (**FOR EACH ROW**): fires **once per affected row**.
- **BEFORE / AFTER** timing. A trigger runs **in the same transaction**, so AFTER does not mean after COMMIT.
- **UPDATE OF col** limits the event to those columns; **OR** combines events.

| Event | :OLD | :NEW |
|---|---|---|
| INSERT | NULL | incoming value |
| UPDATE | before | after |
| DELETE | before | NULL |

A **BEFORE row trigger may assign to :NEW** (not :OLD).
` },
        { t: 'choice', who: 'grant', prompt: 'An UPDATE changes **5** product rows. How many times does a FOR EACH ROW trigger fire, and how many times a statement trigger?', options: [
          { text: 'Row trigger 5 times; statement trigger once', correct: true, reply: 'Yes. Row triggers fire per affected row, statement triggers once per triggering statement.' },
          { text: '5 and 5', reply: 'A statement trigger ignores how many rows changed. It fires once for the statement.' },
          { text: '1 and 5', reply: 'Reversed. The row trigger is the one that counts rows.' },
          { text: '1 and 1', reply: 'A row trigger fires once for each affected row, so five here.' },
        ] },
        { t: 'match', who: 'juno', prompt: 'In a row trigger, what do :OLD and :NEW hold? Match each event to the :OLD value.', pairs: [['INSERT', ':OLD is NULL'], ['UPDATE', ':OLD is the value before'], ['DELETE', ':OLD is the deleted row’s values']],
          explain: 'INSERT: OLD null, NEW incoming. UPDATE: OLD before, NEW after. DELETE: OLD before, NEW null.' },
        { t: 'multi', who: 'grant', prompt: 'Trigger header: **BEFORE INSERT OR UPDATE OF P_Onhand, P_Min ON Product**. Which events wake it? Select all.', visual: { kind: 'table', table: EVENTS },
          options: ['INSERT INTO Product ...', 'UPDATE Product SET P_Price = 1', 'UPDATE Product SET P_Min = 4', 'DELETE FROM Product', 'UPDATE Product SET P_Onhand = 3'], answer: [0, 2, 4],
          explain: 'OR combines INSERT with the UPDATE event. UPDATE OF limits it to P_Onhand and P_Min, so changing only P_Price or deleting does not fire it.' },
        { t: 'scene', scene: 'vault', caption: 'INNER CHAMBER: THE REORDER ALTAR' },
        { t: 'say', who: 'archivist', text: 'The altar demands the **reorder rule**, Seeker. P_Reorder is 1 when P_Onhand is at or below P_Min, otherwise 0.' },
        { t: 'journal', title: 'The reorder trigger', md: `
## The reorder rule
**P_Reorder = 1 when P_Onhand ≤ P_Min, else 0.**

\`\`\`plsql
CREATE OR REPLACE TRIGGER trg_product_reorder
BEFORE INSERT OR UPDATE OF P_Onhand, P_Min ON Product
FOR EACH ROW
BEGIN
  IF :NEW.P_Onhand <= :NEW.P_Min THEN :NEW.P_Reorder := 1;
  ELSE :NEW.P_Reorder := 0;
  END IF;
END;
/
\`\`\`
The lecture’s first version was a **statement** trigger (AFTER ... UPDATE Product SET P_Reorder = 1 WHERE P_Onhand <= P_Min), which only ever **sets** flags and never resets them. The row trigger handles both states.

**Run it.** SQLite’s trigger syntax drops the colons and only has row triggers, but the logic is the same:
\`\`\`sql
CREATE TRIGGER trg_product_reorder
AFTER UPDATE OF P_Onhand, P_Min ON Product
FOR EACH ROW
BEGIN
  UPDATE Product SET P_Reorder = CASE WHEN NEW.P_Onhand <= NEW.P_Min THEN 1 ELSE 0 END
  WHERE P_Code = NEW.P_Code;
END;
UPDATE Product SET P_Onhand = P_Onhand - 5 WHERE P_Code = 'PRI/XL2';   -- 14 to 9 (at most 10)
SELECT P_Code, P_Onhand, P_Min, P_Reorder FROM Product WHERE P_Code = 'PRI/XL2';
\`\`\`

**Procedure + trigger together:** product_sale('PRI/XL2', 12) on 19 items: the UPDATE gives 7; the row trigger sees 7 ≤ 10 and sets P_Reorder = 1; the caller commits or rolls back.

:::exam
For “write a trigger” questions score points for: FOR EACH ROW, BEFORE ... UPDATE OF columns, :NEW with :=, and both branches (set and reset). Always state the result (7 and flag 1) and that nothing is committed.
:::
` },
        { t: 'show', who: 'juno', text: 'The ledger as the altar sees it. PRI/XG and 2450-6 sit exactly at their minimum, so their flags are already 1.', visual: { kind: 'table', table: PRODUCT, hlRows: [2, 3] } },
        { t: 'say', who: 'vane', text: 'My trigger is simpler. AFTER UPDATE, FOR EACH ROW, and it assigns :NEW.P_Reorder := NULL for every product. Everything becomes NULL. Magnificent.' },
        { t: 'choice', who: 'grant', prompt: 'Why can Silas’s AFTER row trigger **not** change :NEW.P_Reorder, and what should the reorder trigger use?', options: [
          { text: 'Only a BEFORE row trigger may assign to :NEW, so the reorder trigger is BEFORE ... FOR EACH ROW', correct: true, reply: 'Exactly. The row is not written yet in a BEFORE trigger, so assigning :NEW changes what is stored.' },
          { text: 'AFTER triggers can assign :NEW but only after COMMIT', reply: 'AFTER does not mean after COMMIT. The trigger runs inside the same transaction, and :NEW is read-only there.' },
          { text: 'Only :OLD can be assigned in a row trigger', reply: 'The reverse: :OLD is never assignable, and :NEW only in a BEFORE row trigger.' },
          { text: 'Row triggers can never assign anything', reply: 'BEFORE row triggers can assign to :NEW. That is how the reorder flag is maintained.' },
        ] },
        { t: 'sql', who: 'juno', prompt: 'Compute the rule as a query. Return **P_Code** and a column **flag** (1 when P_Onhand <= P_Min, else 0) for every product, ordered by P_Code.', dataset: 'vendor', ordered: true,
          starter: 'SELECT P_Code,\n  CASE WHEN ____ THEN 1 ELSE 0 END AS flag\nFROM Product\nORDER BY P_Code;',
          solution: 'SELECT P_Code, CASE WHEN P_Onhand <= P_Min THEN 1 ELSE 0 END AS flag FROM Product ORDER BY P_Code;',
          hint: 'The condition is P_Onhand <= P_Min.',
          explain: 'This is the reorder rule as a pure query. The row trigger applies the same condition to :NEW in the row being written, and resets to 0 when stock recovers.' },
        { t: 'choice', who: 'grant', prompt: 'PRI/XL2 has 19 on hand, P_Min = 10, P_Reorder = 0, and the row trigger is installed. **EXECUTE product_sale(\'PRI/XL2\', 12)** runs. What is the result?', options: [
          { text: 'P_Onhand 7, P_Reorder 1, nothing committed yet', correct: true, reply: 'Correct. The procedure’s UPDATE leaves 7, the BEFORE row trigger sees 7 ≤ 10 and sets the flag, and the caller still owns COMMIT or ROLLBACK.' },
          { text: 'P_Onhand 7, P_Reorder 0', reply: 'That forgets the trigger. It fires on the procedure’s UPDATE and sets the flag.' },
          { text: 'P_Onhand 19, P_Reorder 1', reply: 'The procedure did subtract 12, so on hand is 7.' },
          { text: 'Error: procedures cannot fire triggers', reply: 'Any DML a procedure runs fires the relevant triggers.' },
        ] },
        { t: 'say', who: 'rook', text: 'Seven on hand, flag set to one. The echoes settle and the altar stone slides aside.' },
        { t: 'scene', scene: 'vault', caption: 'THE FRAGMENT CHAMBER' },
        { t: 'narrate', text: 'Under the altar, wrapped in kelp, lies a tablet etched with a tag-shaped glyph: the eighth fragment of the Relational Codex. Silas Vane’s flood recedes, grumbling.' },
        { t: 'say', who: 'vane', text: 'You may keep the tablet, Seeker. My triggers will outlive your procedures. Everything ends up NULL eventually.' },
        { t: 'say', who: 'grant', text: 'Fragment recovered. Next: Mesopotamia, a tower of nested chambers where every room is wrapped in angle-bracket tags. The Tower of Tags.' },
      ],
    },
  ],
}
export default level
