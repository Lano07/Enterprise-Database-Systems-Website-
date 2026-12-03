import type { Level, TableData } from '../../expedition/types'

const PROPERTY_STAFF: TableData = {
  caption: 'PropertyForRent (propertyNo, staffNo)',
  head: ['propertyNo', 'staffNo'],
  rows: [
    ['PA14', 'SA9'],
    ['PL94', 'SL41'],
    ['PG4', null],
    ['PG36', 'SG37'],
    ['PG21', 'SG37'],
    ['PG16', 'SG14'],
  ],
}

const PRODUCT_SMALL: TableData = {
  caption: 'Product (8 rows)',
  head: ['P_Code', 'P_Onhand', 'P_Price', 'V_Code'],
  rows: [
    ['COM6', 4, 8000, 3061],
    ['COM8', 8, 10000, 3061],
    ['PRI/XL2', 14, 2000, 14021],
    ['PRI/XG', 10, 1599, 14021],
    ['CDR-R', 4, 2999, 4516],
    ['2348', 35, 199, 14021],
    ['2450-6', 5, 1500, 3061],
    ['NET-100', 25, 650, 4068],
  ],
}

const level: Level = {
  id: 'x-r8-agg', realm: 'r8', order: 5, lesson: 'r8-agg', topic: 'aggregation',
  title: 'Aggregates, GROUP BY, HAVING and joins',
  summary: 'MIN, MAX, SUM, AVG and the two COUNTs, GROUP BY with HAVING, and joins: predicates, aliases, self-joins and outer-join traps.',
  sublevels: [
    {
      id: 'r8-5-1', title: 'The Counting Door', goal: 'Use MIN, MAX, SUM, AVG and COUNT, and know how they treat NULL', scene: 'sunken',
      beats: [
        { t: 'scene', scene: 'sunken', caption: 'THE DROWNED CITY OF SQLANTIS, CARIBBEAN SEA' },
        { t: 'narrate', text: 'Legend says Port Royal slid into the harbour in the earthquake of 1692. SQLantis is its older, stranger cousin: a whole city under the waves, every door answering only to a well-formed statement.' },
        { t: 'say', who: 'grant', text: 'So far you have asked for single rows. These doors want a **summary**: one answer drawn from many rows. That is the job of aggregate functions.' },
        { t: 'say', who: 'juno', text: 'The first door has a plaque: “How much stock sits in the vault, and what is it worth?” Water is already at my ankles, Rook. No pressure.' },
        { t: 'journal', title: 'Aggregate functions', md: `
| Function | Meaning |
|---|---|
| MIN / MAX | Smallest / largest **non-null** value |
| SUM / AVG | Total / mean of **non-null** values |
| COUNT(expr) | Number of **non-null** values |
| COUNT(*) | Number of **rows** |

An aggregate collapses many rows into one value. On the Vendor/Product tables:

\`\`\`sql
SELECT MAX(P_Price) AS Highest, MIN(P_Price) AS Lowest, SUM(P_Onhand) AS Total_Units,
       SUM(P_Onhand * P_Price) AS Inventory_Value, AVG(P_Price) AS Average_Price
FROM Product;
\`\`\`

Result (lecture): **10,000 · 199 · 105 · 198,701 · 3,368.375**.

- **Inventory_Value** weights each price by its quantity on hand.
- **Average_Price** gives every product *equal* weight, so the two numbers tell different stories.
` },
        { t: 'show', who: 'grant', text: 'Here is the Product table the door is reading. Eight rows, four vendors.', visual: { kind: 'table', table: PRODUCT_SMALL } },
        { t: 'sql', who: 'grant', prompt: 'Open the door. Return **Inventory_Value** (SUM of P_Onhand times P_Price) and **Average_Price** (AVG of P_Price) from Product, in that order.', dataset: 'vendor',
          starter: 'SELECT SUM(...) AS Inventory_Value, AVG(...) AS Average_Price\nFROM Product;',
          solution: 'SELECT SUM(P_Onhand * P_Price) AS Inventory_Value, AVG(P_Price) AS Average_Price FROM Product;',
          hint: 'SUM(P_Onhand * P_Price) multiplies row by row before adding.',
          explain: 'Inventory value is 198,701 because each price is weighted by its stock. The plain average of the eight prices is 3,368.375.' },
        { t: 'say', who: 'archivist', text: 'The first door yields, Seeker. Beware: the second asks about counting, and counting has two faces.' },
        { t: 'journal', title: 'Two kinds of COUNT, and NULL', md: `
- **COUNT(*)** counts rows, whatever they contain.
- **COUNT(expr)** counts rows where *expr is not NULL*.
- **COUNT(DISTINCT expr)** counts distinct non-null values.

\`\`\`sql
SELECT COUNT(*) AS rows_, COUNT(DISTINCT V_Code) AS vendors,
       (SELECT COUNT(DISTINCT V_Code) FROM Product WHERE P_Price > 2500) AS vendors_over_2500
FROM Product;
\`\`\`

Result: **8, 4, 2**. Eight products, four vendors, and two vendors with a product over 2,500 (3061 and 4516).

NULL rule: every aggregate except COUNT(*) **ignores NULLs**. In DreamHome, PropertyForRent has 6 rows but only 5 non-null staffNo values (PG4 has no staff). In the company data, COUNT(comm) is smaller than COUNT(*) because only some staff earn commission, and a commission of **0** still counts as a value.

:::warn
Never put an aggregate in WHERE. WHERE runs before any aggregate exists.
:::
` },
        { t: 'match', who: 'grant', prompt: 'Product has 8 rows from 4 vendors; 2 vendors have a product over 2,500. Match each query to its result.', pairs: [
          ['SELECT COUNT(*) FROM Product', '8'],
          ['SELECT COUNT(DISTINCT V_Code) FROM Product', '4'],
          ['COUNT(DISTINCT V_Code) with WHERE P_Price > 2500', '2'],
        ], explain: 'COUNT(*) counts rows (8). COUNT(DISTINCT V_Code) counts distinct vendors (4). With the price filter only vendors 3061 and 4516 remain, giving 2.' },
        { t: 'num', who: 'juno', prompt: 'DreamHome wants the number of properties that have a staff member assigned: SELECT COUNT(staffNo) FROM PropertyForRent. What does it return?', visual: { kind: 'table', table: PROPERTY_STAFF }, answer: 5,
          explain: 'COUNT(staffNo) skips the NULL for PG4, so it returns 5. COUNT(*) would return 6.' },
        { t: 'say', who: 'vane', text: 'Charming. Now watch me turn every P_Price into NULL. Then COUNT(*) reports zero products, and the Order has nothing left to protect.' },
        { t: 'choice', who: 'grant', prompt: 'Vane has set every P_Price to NULL. What do COUNT(*) and COUNT(P_Price) return now?', options: [
          { text: 'COUNT(*) = 8 and COUNT(P_Price) = 0', correct: true, reply: 'Correct. The rows still exist, so COUNT(*) is 8. No price is non-null, so COUNT(P_Price) is 0, and SUM, AVG, MAX and MIN all return NULL.' },
          { text: 'Both return 0', reply: 'COUNT(*) counts rows, not values. The eight rows are all still there.' },
          { text: 'Both return 8', reply: 'COUNT(P_Price) skips NULLs, and every price is now NULL, so it gives 0.' },
          { text: 'COUNT(*) = 0 and COUNT(P_Price) = 8', reply: 'Backwards. COUNT(*) never looks inside the row; COUNT(column) does, and ignores NULLs.' },
        ] },
        { t: 'say', who: 'vane', text: 'Hm. So NULL erases the values but not the rows. A flaw in my plan. A temporary one.' },
        { t: 'say', who: 'juno', text: 'Counting door open. Water is at my knees and Vane just learned something. Go, go.' },
      ],
    },
    {
      id: 'r8-5-2', title: 'The Grouping Chamber', goal: 'Group rows, then filter groups with HAVING', scene: 'vault', topic: 'aggregation',
      beats: [
        { t: 'scene', scene: 'vault', caption: 'AN INNER CHAMBER, FLOODED KNEE-DEEP' },
        { t: 'narrate', text: 'Vane has flooded the chamber with a lever of his own. Four alcoves line the wall, one for each vendor, with Trinidad addresses carved beneath: Port of Spain, Barataria, Arima.' },
        { t: 'say', who: 'grant', text: 'A single total is a start. Real questions say “for **each** vendor”. For that you need GROUP BY, and to filter the groups you need HAVING.' },
        { t: 'journal', title: 'GROUP BY and HAVING', md: `
\`\`\`sql
SELECT V_Code, COUNT(P_Code) AS Products, MIN(P_Price) AS Min_Price
FROM Product
GROUP BY V_Code
HAVING MIN(P_Price) < 1000.00;
\`\`\`

This returns one row per vendor with a product under 1,000: vendor **14021** (3 products, min 199) and vendor **4068** (1 product, min 650).

| Clause | Filters | When |
|---|---|---|
| **WHERE** | individual rows | **before** grouping |
| **HAVING** | groups | **after** aggregates are computed |

:::key
WHERE cannot use aggregates; HAVING can. Use WHERE to cut rows early, HAVING to cut groups.
:::
` },
        { t: 'multi', who: 'grant', prompt: 'Select every statement that is **valid** SQL on Product.', options: [
          'SELECT V_Code FROM Product WHERE MIN(P_Price) < 1000',
          'SELECT V_Code FROM Product GROUP BY V_Code HAVING MIN(P_Price) < 1000',
          'SELECT V_Code, P_Descript, COUNT(*) FROM Product GROUP BY V_Code',
          'SELECT V_Code, COUNT(*) FROM Product GROUP BY V_Code',
        ], answer: [1, 3], explain: 'The first puts an aggregate in WHERE, which is illegal. The third selects P_Descript, a non-aggregate column that is not in GROUP BY. The other two are valid.' },
        { t: 'say', who: 'juno', text: 'Alcove door says: “Which vendors have a product cheaper than 1,000? Show how many products each supplies, and the cheapest price.” Type it in before the water reaches the keyboard.' },
        { t: 'sql', who: 'juno', prompt: 'Return **V_Code**, **Products** (COUNT of P_Code) and **Min_Price** (MIN of P_Price) for each vendor whose cheapest product costs under 1000.', dataset: 'vendor',
          starter: 'SELECT V_Code, COUNT(P_Code) AS Products, MIN(P_Price) AS Min_Price\nFROM Product\nGROUP BY V_Code\n',
          solution: 'SELECT V_Code, COUNT(P_Code) AS Products, MIN(P_Price) AS Min_Price FROM Product GROUP BY V_Code HAVING MIN(P_Price) < 1000.00;',
          hint: 'The condition is on an aggregate, so it belongs in HAVING, after GROUP BY.',
          explain: 'HAVING MIN(P_Price) < 1000 filters whole groups after MIN is computed. Vendors 14021 and 4068 survive.',
          after: { kind: 'table', table: { caption: 'Result', head: ['V_Code', 'Products', 'Min_Price'], rows: [[14021, 3, 199], [4068, 1, 650]] } } },
        { t: 'journal', title: 'The order the database thinks in', md: `
Every non-aggregate column in the SELECT list must also appear in GROUP BY.

SQL is written SELECT first but **processed** in this order:

1. FROM / WHERE: choose and filter rows
2. GROUP BY: form groups
3. HAVING: filter groups
4. SELECT: compute the output columns
5. ORDER BY: sort the result

That is why a column alias is visible in ORDER BY but an aggregate is not allowed in WHERE.

:::exam
Typical written question: list each vendor code with its number of products and minimum price, only for vendors with a product below 1,000, then explain WHERE versus HAVING. Marks go to GROUP BY V_Code, COUNT and MIN, HAVING MIN(P_Price) < 1000, and both explanations.
:::
` },
        { t: 'order', who: 'archivist', prompt: 'The chamber door opens only when the clauses are spoken in the order the database **processes** them. Arrange them.', items: [
          'FROM / WHERE: pick and filter rows',
          'GROUP BY: form the groups',
          'HAVING: filter the groups',
          'SELECT: compute the output columns',
          'ORDER BY: sort the result',
        ], explain: 'Rows are filtered first, then grouped, then groups are filtered, then the select list is evaluated, and finally the result is sorted.' },
        { t: 'say', who: 'vane', text: 'Another trick, then: a WHERE with AVG in it. Surely the door cannot refuse an average.' },
        { t: 'say', who: 'grant', text: 'It can, and it does. WHERE runs before groups exist, so no average exists to test. Vane, sit down.' },
        { t: 'sql', who: 'grant', prompt: 'In the company data, list **job** and **avg_sal** (AVG of sal) per job, ignoring the PRESIDENT row, and keep only jobs whose average salary is above 2000. You need both WHERE and HAVING.', dataset: 'company',
          starter: 'SELECT job, AVG(sal) AS avg_sal\nFROM emp\nWHERE \nGROUP BY job\nHAVING ',
          solution: "SELECT job, AVG(sal) AS avg_sal FROM emp WHERE job <> 'PRESIDENT' GROUP BY job HAVING AVG(sal) > 2000;",
          hint: "WHERE removes the PRESIDENT row before grouping; HAVING AVG(sal) > 2000 removes weak groups.",
          explain: 'WHERE job <> PRESIDENT cuts a row early. After grouping, HAVING keeps ANALYST (3000) and MANAGER (about 2758). CLERK and SALESMAN average under 2000.' },
        { t: 'say', who: 'juno', text: 'The alcoves slide apart. Beyond them: a long corridor of doors, each with two names carved side by side. That looks like joins.' },
      ],
    },
    {
      id: 'r8-5-3', title: 'Doors That Join', goal: 'Join tables correctly and avoid the Cartesian and outer-join traps', scene: 'sunken', topic: 'joins',
      beats: [
        { t: 'scene', scene: 'sunken', caption: 'THE CORRIDOR OF TWIN DOORS, LOWER SQLANTIS' },
        { t: 'narrate', text: 'Each door is carved with two table names. Open it with the wrong link and the corridor floods with every possible pairing of rows.' },
        { t: 'journal', title: 'Joins and the Cartesian trap', md: `
\`\`\`sql
SELECT p.P_Descript, v.V_Name
FROM Product p JOIN Vendor v ON p.V_Code = v.V_Code;
\`\`\`

- The **join predicate is not optional**. The comma form \`FROM Product, Vendor\` with no WHERE p.V_Code = v.V_Code produces a **Cartesian product**: 8 × 4 = **32 rows**.
- **Table aliases** (p, v) resolve ambiguous column names. In Oracle, table aliases omit AS.
- **NATURAL JOIN** builds equality conditions from **all** columns with shared names. PropertyForRent and Branch share street, city, postcode and branchNo, so a natural join demands all four match at once.

:::warn
Forget the join condition and the database does not complain. It just returns far too many rows.
:::
` },
        { t: 'say', who: 'juno', text: 'Someone wrote this door’s query with a comma and no condition. It is dumping every staff member against every branch. Fix it.' },
        { t: 'sql', who: 'juno', prompt: 'Return **fName**, **lName** and **city** (the city of the branch where each staff member works), joining Staff and Branch on branchNo. Six rows, not thirty.', dataset: 'dreamhome',
          starter: 'SELECT s.fName, s.lName, b.city\nFROM Staff s, Branch b\n',
          solution: 'SELECT s.fName, s.lName, b.city FROM Staff s JOIN Branch b ON s.branchNo = b.branchNo;',
          hint: 'Add WHERE s.branchNo = b.branchNo, or rewrite with JOIN ... ON.',
          explain: 'Without the predicate, 6 staff times 5 branches gives 30 rows. The condition matches each member of staff to exactly their own branch.' },
        { t: 'say', who: 'vane', text: 'While you tinker, I have hijacked the door’s trigger. Every time anyone touches the lock, it will reset the water level to the ceiling.' },
        { t: 'say', who: 'grant', text: 'A trigger is code that fires on an event, Vane, and Juno can disable it. First, the next door: it wants a table joined to **itself**.' },
        { t: 'journal', title: 'Self-joins and outer joins', md: `
**Self-join**: one table in two roles, such as employee and manager.

\`\`\`sql
SELECT e.ename AS employee, m.ename AS manager
FROM emp e LEFT JOIN emp m ON e.mgr = m.empno
ORDER BY m.ename;
\`\`\`

The LEFT JOIN keeps KING, whose mgr is NULL, with a NULL manager.

**Left outer join**: keep every left row, so departments with no employees still appear.

\`\`\`sql
SELECT d.dname, COUNT(e.empno) AS staff
FROM dept d LEFT JOIN emp e ON e.deptno = d.deptno
GROUP BY d.deptno, d.dname;
\`\`\`

:::warn Two outer-join traps
1. **Count children, not placeholders.** COUNT(e.empno) gives 0 for OPERATIONS; COUNT(*) would wrongly give 1, because the null-padded row is still a row.
2. **A misplaced filter undoes an outer join.** WHERE e.job = 'CLERK' after a LEFT JOIN removes the null-padded rows. Put the condition in the ON clause instead.
:::
` },
        { t: 'sql', who: 'grant', prompt: 'Self-join emp. Return **employee** (ename) and **manager** (the manager’s ename) for all 14 employees. KING has no manager, so he must still appear with a NULL manager.', dataset: 'company',
          starter: 'SELECT e.ename AS employee, m.ename AS manager\nFROM emp e \n',
          solution: 'SELECT e.ename AS employee, m.ename AS manager FROM emp e LEFT JOIN emp m ON e.mgr = m.empno;',
          hint: 'Join emp to itself with LEFT JOIN emp m ON e.mgr = m.empno. A plain inner join would drop KING.',
          explain: 'The alias e is the employee, m the manager. LEFT JOIN keeps KING, whose mgr is NULL, so all 14 rows come back.' },
        { t: 'say', who: 'juno', text: 'Disabled Vane’s trigger from the headset. He is not happy. Next door: the sports pool, carved with every sport, even the ones nobody plays.' },
        { t: 'sql', who: 'juno', prompt: 'Using the sports club data, return **sport** and **players** (the number of participations) for **every** sport, so Golf still appears with 0. Count the child column, not the placeholder.', dataset: 'sports',
          starter: 'SELECT s.sport, COUNT(...) AS players\nFROM Sport s LEFT JOIN Participation p ON p.sport = s.sport\nGROUP BY s.sport;',
          solution: 'SELECT s.sport, COUNT(p.studentId) AS players FROM Sport s LEFT JOIN Participation p ON p.sport = s.sport GROUP BY s.sport;',
          hint: 'COUNT(p.studentId) ignores the NULL placeholder row that Golf gets.',
          explain: 'Golf matches no Participation row, so it is null-padded. COUNT(p.studentId) skips the NULL and returns 0; COUNT(*) would wrongly return 1. The other sports show 2 each.' },
        { t: 'multi', who: 'archivist', prompt: 'The final seal asks for the truth about joins. Select **every** true statement.', options: [
          'SELECT * FROM Product, Vendor with no WHERE returns 32 rows',
          'COUNT(*) on dept LEFT JOIN emp, grouped by department, gives 0 for OPERATIONS',
          'COUNT(e.empno) on dept LEFT JOIN emp, grouped by department, gives 0 for OPERATIONS',
          'WHERE e.job = \'CLERK\' after a LEFT JOIN still keeps OPERATIONS with a count of 0',
          'Moving the condition into the ON clause keeps the unmatched left rows',
          'NATURAL JOIN joins on only the first shared column name',
        ], answer: [0, 2, 4], explain: 'The Cartesian product is 8 × 4 = 32. COUNT(e.empno) skips the placeholder NULL and gives 0, while COUNT(*) gives 1. A WHERE on the right table deletes the null-padded rows, so the condition belongs in ON. NATURAL JOIN uses all shared column names.' },
        { t: 'say', who: 'archivist', text: 'The seal breaks, Seeker. Yet the next door bears a single riddle: a question that lives inside another question.' },
        { t: 'say', who: 'grant', text: 'A query inside a query. That is where we go next. Bring your best exam face.' },
      ],
    },
  ],
}
export default level
