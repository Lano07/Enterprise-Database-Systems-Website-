import type { Level } from '../../expedition/types'

const level: Level = {
  id: 'x-r8-sub', realm: 'r8', order: 6, lesson: 'r8-sub', topic: 'subqueries',
  title: 'Subqueries, EXISTS and top-N',
  summary: 'The four subquery shapes, ANY/ALL, EXISTS and correlation, the NOT IN null trap, and top-N with a tie policy (ROWNUM, FETCH FIRST, LIMIT).',
  sublevels: [
    {
      id: 'r8-6-1', title: 'Queries Within Queries', goal: 'Choose the right subquery shape and write it', scene: 'sunken', topic: 'subqueries',
      beats: [
        { t: 'scene', scene: 'sunken', caption: 'SQLANTIS, CARIBBEAN SEA. A STREET OF DOORS, 30 FATHOMS DOWN' },
        { t: 'narrate', text: 'Joins let you stitch tables side by side. Down here the doors want more: a question whose answer is itself the result of another question. Green water laps at the lintels.' },
        { t: 'say', who: 'grant', text: 'Legend says a city like this slid into the sea at Port Royal, Jamaica, in the earthquake of 1692. SQLantis is the Order’s version. Its doors only open for well-formed SQL.' },
        { t: 'say', who: 'juno', text: 'Sonar says every door here has a smaller door inside it. Nested questions, Rook. A query in the middle of a query.' },
        { t: 'say', who: 'rook', text: 'I joined tables to get here. How do I ask about a number I have not even computed yet?' },
        { t: 'say', who: 'grant', text: 'You let the database compute it for you, in brackets. That is a **subquery**. What matters is its **shape**.' },
        { t: 'journal', title: 'Subquery shapes', md: `
A **subquery** is a SELECT nested inside another statement. The shape of what it returns decides which operators you may use.

| Shape | Use with | Watch out |
|---|---|---|
| **One value** (one column, at most one row) | =, <, > … | More than one row is an **error**. Zero rows gives **NULL**, so the comparison is unknown |
| **One column, many rows** | IN, NOT IN, ANY, ALL | **NULLs** change the result |
| **Several columns** | tuple comparison / tuple IN | Positions and types must match |
| **Rows in FROM** | **inline view** | Acts as a named row source |

\`\`\`sql
-- One value: the highest-priced product(s); ties would all be returned
SELECT P_Code, P_Price FROM Product WHERE P_Price = (SELECT MAX(P_Price) FROM Product);

-- Many values: products from vendors in Port of Spain (14021 and 4068)
SELECT P_Descript FROM Product
WHERE V_Code IN (SELECT V_Code FROM Vendor WHERE V_Address LIKE '%Port of Spain%');
\`\`\`

:::key
The inner query runs first and hands its result to the outer query. An aggregate such as MAX or AVG always gives exactly one value, which makes it the classic single-value subquery.
:::
` },
        { t: 'match', who: 'grant', prompt: 'Match each situation to the subquery **shape** it needs.', pairs: [
          ['price > (SELECT AVG(price) ...)', 'One value'],
          ['V_Code IN (SELECT V_Code ...)', 'One column, many rows'],
          ['(a, b) IN (SELECT a, b ...)', 'Several columns'],
          ['FROM (SELECT ... GROUP BY ...) t', 'Rows in FROM (inline view)'],
        ], explain: 'A comparison operator needs one value, IN needs a list, a tuple compares several columns in matching positions, and a subquery in FROM acts as a named row source.' },
        { t: 'narrate', text: 'The first door swings open an inch. Behind it, a vault of priced goods from a Trinidadian trading house: the Vendor and Product tables.' },
        { t: 'show', who: 'juno', text: 'The vault ledger. Product has 8 rows, each pointing to a vendor by V_Code.', visual: { kind: 'table', table: { caption: 'Product (price columns)', head: ['P_Code', 'P_Descript', 'P_Price', 'V_Code'], rows: [['COM6', 'T-660 Notebook', 8000, 3061], ['COM8', 'T-800 Notebook', 10000, 3061], ['PRI/XL2', 'XL2-Printer', 2000, 14021], ['PRI/XG', 'XG-Printer', 1599, 14021], ['CDR-R', 'Rocket CD Recorder', 2999, 4516], ['2348', 'Surge Protect', 199, 14021], ['2450-6', 'Scan Master 6.1', 1500, 3061], ['NET-100', 'Net Kit -100', 650, 4068]] } } },
        { t: 'sql', who: 'grant', prompt: 'One-value subquery. List **P_Code and P_Descript** of every product priced **above the average** price of all products.', dataset: 'vendor',
          starter: 'SELECT P_Code, P_Descript\nFROM Product\nWHERE P_Price > ',
          solution: 'SELECT P_Code, P_Descript FROM Product WHERE P_Price > (SELECT AVG(P_Price) FROM Product);',
          hint: 'Put SELECT AVG(P_Price) FROM Product in brackets after the > sign.',
          explain: 'AVG returns exactly one value, so > can compare against it. The average is about 3368, so only the two notebooks qualify.' },
        { t: 'say', who: 'vane', text: 'Charming. But I flooded the next chamber. Only a fool nests a query inside a query. Everything inside will soon be NULL.' },
        { t: 'say', who: 'juno', text: 'Silas Vane, live on the open channel. He sounds smug, which usually means he is about to be wrong.' },
        { t: 'sql', who: 'archivist', prompt: 'Many-value subquery. List the **P_Descript** of every product supplied by a vendor whose address contains **Port of Spain**.', dataset: 'vendor',
          starter: "SELECT P_Descript\nFROM Product\nWHERE V_Code IN (",
          solution: "SELECT P_Descript FROM Product WHERE V_Code IN (SELECT V_Code FROM Vendor WHERE V_Address LIKE '%Port of Spain%');",
          hint: "The inner query selects V_Code from Vendor with V_Address LIKE '%Port of Spain%'.",
          explain: 'The inner query returns one column of many rows (14021 and 4068). IN keeps every product whose V_Code is in that list.' },
        { t: 'narrate', text: 'The water level in the corridor drops. Vane’s flood was bluster. A third door shows a plaque: the inner query may also stand in the FROM clause.' },
        { t: 'journal', title: 'Inline views and tuples', md: `
**Rows in FROM.** A subquery in the FROM clause is an **inline view**: its result is treated as a temporary table with a name, and you can filter it like any table. This is how you filter on an aggregate such as a count without HAVING.

\`\`\`sql
SELECT V_Code, cnt
FROM (SELECT V_Code, COUNT(*) AS cnt FROM Product GROUP BY V_Code) t
WHERE cnt >= 3;
\`\`\`

**Several columns.** A tuple can be compared against a subquery that returns the same number of columns, in the same order and with compatible types.

\`\`\`text
WHERE (V_Code, P_Reorder) IN (SELECT V_Code, 1 FROM Vendor)
\`\`\`

:::warn
A **one-value** subquery that returns two or more rows is an error. If it returns **zero** rows it yields NULL, and \`x = NULL\` is UNKNOWN, so the outer query returns nothing.
:::
` },
        { t: 'sql', who: 'juno', prompt: 'Inline view. Return **V_Code and cnt** (the number of products) for each vendor that supplies **3 or more** products. The inline view is half-written.', dataset: 'vendor',
          starter: 'SELECT V_Code, cnt\nFROM (SELECT V_Code, COUNT(*) AS cnt FROM Product GROUP BY V_Code) t\nWHERE ',
          solution: 'SELECT V_Code, cnt FROM (SELECT V_Code, COUNT(*) AS cnt FROM Product GROUP BY V_Code) t WHERE cnt >= 3;',
          hint: 'Finish with cnt >= 3. The alias cnt exists only because the inline view defined it.',
          explain: 'The inline view groups products per vendor and names the count cnt. The outer WHERE filters that named column. Vendors 14021 and 3061 each supply three products.' },
        { t: 'say', who: 'grant', text: 'Shapes decide operators. One value with =, a list with IN, several columns with a tuple, and rows in FROM. Mix them up and the door stays shut.' },
      ],
    },
    {
      id: 'r8-6-2', title: 'The Doors That Ask Whether', goal: 'Use ANY/ALL, EXISTS and avoid the NOT IN null trap', scene: 'vault', topic: 'subqueries',
      beats: [
        { t: 'scene', scene: 'vault', caption: 'THE INNER CHAMBERS. WATER SEEPS IN THROUGH CORAL-CRUSTED ARCHES' },
        { t: 'narrate', text: 'The corridor ends in a round chamber of brass doors. Each asks a different kind of question: bigger than all of them, does any exist, who is missing.' },
        { t: 'say', who: 'archivist', text: 'Welcome to the chambers of comparison, Seeker. Do not answer with a single value when the door expects many.' },
        { t: 'journal', title: 'ANY and ALL', md: `
When the subquery returns a **list**, quantifiers compare a value against the whole list:

- \`x > ALL (subquery)\` means greater than **every** value in the list (same as greater than the maximum).
- \`x > ANY (subquery)\` means greater than **at least one** value (same as greater than the minimum).

:::tip
SQLite has no ANY or ALL. Rewrite them with MAX and MIN: \`> ALL\` becomes \`> (SELECT MAX(...))\` and \`> ANY\` becomes \`> (SELECT MIN(...))\`. Oracle accepts both forms.
:::
` },
        { t: 'sql', who: 'grant', prompt: 'On the company data, list **ename and sal** of employees who earn **more than every employee in department 30** (that is, more than ALL of them). Use MAX.', dataset: 'company',
          starter: 'SELECT ename, sal\nFROM emp\nWHERE sal > ',
          solution: 'SELECT ename, sal FROM emp WHERE sal > (SELECT MAX(sal) FROM emp WHERE deptno = 30);',
          hint: 'Subquery: SELECT MAX(sal) FROM emp WHERE deptno = 30.',
          explain: 'The best-paid employee in department 30 is BLAKE on 2850. Greater than ALL means greater than that maximum, so KING, JONES, SCOTT and FORD qualify.' },
        { t: 'journal', title: 'EXISTS and correlation', md: `
\`\`\`sql
SELECT v.V_Code, v.V_Name FROM Vendor v
WHERE EXISTS (SELECT 1 FROM Product p WHERE p.V_Code = v.V_Code);
\`\`\`

:::def
**EXISTS** is true when the subquery returns **at least one row**. The select list is irrelevant, so \`SELECT 1\` is a convention.
:::

The subquery is **correlated** because it refers to the **outer row** \`v\`. Conceptually it is re-evaluated for each outer row. **NOT EXISTS** keeps the outer rows with **no** match.

:::warn
EXISTS tests for **matching rows**. It is **not** a NULL test, and a row of NULLs still counts as a row.
:::
` },
        { t: 'say', who: 'vane', text: 'EXISTS is how you check a value is NULL, of course. Every door in this city is mine.' },
        { t: 'choice', who: 'grant', prompt: 'Vane claims EXISTS checks whether a value is NULL. In `WHERE EXISTS (SELECT 1 FROM Product p WHERE p.V_Code = v.V_Code)`, what is **really** true?', options: [
          { text: 'It is correlated: it refers to the outer row v, and is true when at least one matching row exists', correct: true, reply: 'Correct, and Vane is wrong again. EXISTS is about the presence of rows, not NULL tests.' },
          { text: 'It is uncorrelated: the subquery is independent of the outer query', reply: 'Look at v.V_Code inside the brackets. It points at the outer row, so this subquery is correlated.' },
          { text: 'It is true when the subquery returns a NULL', reply: 'EXISTS only asks whether any row comes back. Use IS NULL to test for NULL.' },
          { text: 'It is an inline view', reply: 'An inline view sits in the FROM clause. This subquery is in WHERE.' },
        ] },
        { t: 'sql', who: 'juno', prompt: 'DreamHome. Use **EXISTS** to list **staffNo, fName and lName** of staff who are responsible for **at least one property** (PropertyForRent.staffNo).', dataset: 'dreamhome',
          starter: 'SELECT s.staffNo, s.fName, s.lName\nFROM Staff s\nWHERE EXISTS (',
          solution: 'SELECT s.staffNo, s.fName, s.lName FROM Staff s WHERE EXISTS (SELECT 1 FROM PropertyForRent p WHERE p.staffNo = s.staffNo);',
          hint: 'Inside the brackets: SELECT 1 FROM PropertyForRent p WHERE p.staffNo = s.staffNo.',
          explain: 'The correlation p.staffNo = s.staffNo ties the inner query to the outer staff row. SA9, SL41, SG37 and SG14 each have at least one property.' },
        { t: 'narrate', text: 'The brass door slides aside. Behind it, a skeleton of numbers: a vault door marked "who manages nobody?". The floor is slick with algae.' },
        { t: 'say', who: 'juno', text: 'Careful. I have seen this trap in the Order’s notes. A tiny NULL in the wrong list wipes out the whole answer.' },
        { t: 'journal', title: 'The NOT IN null trap', md: `
\`x NOT IN (a, b, NULL)\` means \`x <> a AND x <> b AND x <> NULL\`. NOT IN needs **every** inequality to be true, and \`x <> NULL\` is **UNKNOWN**.

:::warn
If the subquery returns a **NULL**, NOT IN **never** returns a row. A match gives FALSE and everything else gives UNKNOWN.
:::

\`\`\`sql
-- emp.mgr contains a NULL (KING has no manager), so this returns NOTHING:
SELECT ename FROM emp WHERE empno NOT IN (SELECT mgr FROM emp);

-- Filter the inner NULLs (or use NOT EXISTS): employees who manage nobody
SELECT ename FROM emp WHERE empno NOT IN (SELECT mgr FROM emp WHERE mgr IS NOT NULL);
\`\`\`

:::exam
When you see NOT IN, check whether the subquery column can be NULL. State the fix: **WHERE col IS NOT NULL** inside the subquery, or rewrite with **NOT EXISTS**.
:::
` },
        { t: 'choice', who: 'grant', prompt: '`SELECT ename FROM emp WHERE empno NOT IN (SELECT mgr FROM emp)` returns **no rows**. Why?', options: [
          { text: 'The subquery contains a NULL (KING has no manager), so NOT IN is FALSE for managers and UNKNOWN for everyone else, never TRUE', correct: true, reply: 'Exactly. One NULL in the list poisons the whole NOT IN.' },
          { text: 'Every employee is a manager', reply: 'Not so: SMITH, ALLEN and others manage nobody. The empty result comes from the NULL.' },
          { text: 'NOT IN is not valid SQL', reply: 'It is valid. The trap is a semantic one, not a syntax error.' },
          { text: 'empno is the primary key', reply: 'Being a primary key has nothing to do with it. The culprit is the NULL in mgr.' },
        ] },
        { t: 'num', who: 'archivist', prompt: 'DreamHome: `SELECT staffNo FROM Staff WHERE staffNo NOT IN (SELECT staffNo FROM PropertyForRent)`. The property PG4 has **no staff** assigned (NULL). How many rows does this query return?', answer: 0, explain: 'The subquery returns a NULL (from PG4), so NOT IN can never be TRUE and the result is empty, even though SL21 and SG5 manage no property.' },
        { t: 'sql', who: 'grant', prompt: 'Fix it the safe way. Using **NOT EXISTS**, list the **ename** of employees who **manage nobody** (no row has mgr equal to their empno).', dataset: 'company',
          starter: 'SELECT e.ename\nFROM emp e\nWHERE NOT EXISTS (',
          solution: 'SELECT e.ename FROM emp e WHERE NOT EXISTS (SELECT 1 FROM emp x WHERE x.mgr = e.empno);',
          hint: 'Inside: SELECT 1 FROM emp x WHERE x.mgr = e.empno.',
          explain: 'NOT EXISTS only asks whether a matching row exists, so NULLs in mgr never poison it. Eight clerks and salesmen come back.' },
        { t: 'say', who: 'vane', text: 'Impossible. I filled every list with NULL!' },
        { t: 'say', who: 'grant', text: 'You filled it with a fact, Vane: NOT IN breaks and NOT EXISTS does not. Choose the tool that survives.' },
      ],
    },
    {
      id: 'r8-6-3', title: 'The Top Three Doors', goal: 'Write top-N queries with a clear tie policy', scene: 'sunken', topic: 'subqueries',
      beats: [
        { t: 'scene', scene: 'sunken', caption: 'THE GREAT GATE OF SQLANTIS. A CRACKED CLOCK TOWER BREAKS THE SURFACE' },
        { t: 'narrate', text: 'Three stone doors carry a single inscription: "Only the top three may pass." A rusted trigger box on the wall sparks and hums. Vane has been here.' },
        { t: 'say', who: 'juno', text: 'He hijacked the gate’s trigger. Every time a door opens it tries to write NULL into the ledger. I can hold it for a few minutes. Answer fast.' },
        { t: 'say', who: 'grant', text: 'Lab 4 favourite: "top 3 salaries". Ask which top 3 you mean, because ties make that phrase ambiguous.' },
        { t: 'journal', title: 'Top-N needs a tie policy', md: `
"Top 3 salaries" can mean three different things:

1. **Exactly 3 rows**: add a deterministic **tie-breaker** to ORDER BY.
2. **Top 3 distinct values**: this may return **more** than 3 rows if people tie.
3. **First N with ties**: keep every row tied with the last place.

In **Oracle**, ORDER BY is applied *after* ROWNUM is assigned at the same level, so you **sort in an inline view** and filter with ROWNUM in the outer query (or use FETCH FIRST n ROWS):

\`\`\`sql
SELECT * FROM (SELECT course_id, fee FROM course ORDER BY fee DESC, course_id)
WHERE ROWNUM <= 3;
\`\`\`

\`\`\`sql
SELECT ename, sal FROM emp ORDER BY sal DESC, empno LIMIT 3;   -- SQLite equivalent
\`\`\`

:::warn
\`WHERE ROWNUM <= 3 ORDER BY sal DESC\` in one query picks 3 arbitrary rows **first** and sorts them afterwards. It does not give the top 3.
:::

:::exam
Always say your tie policy in the answer. Sort in the inner query, filter ROWNUM in the outer query, and add a tie-breaker column when exactly N rows are required.
:::
` },
        { t: 'order', who: 'grant', prompt: 'Assemble the Oracle top-3 query in the correct order, from the first line to the last.', items: [
          'SELECT * FROM (',
          'SELECT ename, sal FROM emp ORDER BY sal DESC, empno',
          ') WHERE ROWNUM <= 3',
        ], explain: 'The inner query sorts first, with empno as tie-breaker. The outer query then limits to three rows with ROWNUM.' },
        { t: 'choice', who: 'archivist', prompt: 'In Oracle, why must ORDER BY be in an **inline view** when filtering with ROWNUM <= 3?', options: [
          { text: 'ROWNUM is assigned before ORDER BY at the same level, so sort first in the inner query, then limit', correct: true, reply: 'Correct, Seeker. Sort first, then number the rows.' },
          { text: 'ROWNUM only works on views', reply: 'ROWNUM works on tables too. The inline view is there to order the rows before numbering.' },
          { text: 'ORDER BY is not allowed with WHERE', reply: 'They can sit in the same query. The problem is the order of evaluation.' },
          { text: 'It is optional', reply: 'Skip it and you get three arbitrary rows, not the top three.' },
        ] },
        { t: 'sql', who: 'juno', prompt: 'Exactly three rows. Return **ename and sal** of the **3 highest-paid employees**, highest first, breaking salary ties by **empno** ascending. Use LIMIT (the SQLite form).', dataset: 'company', ordered: true,
          starter: 'SELECT ename, sal\nFROM emp\nORDER BY ',
          solution: 'SELECT ename, sal FROM emp ORDER BY sal DESC, empno LIMIT 3;',
          hint: 'ORDER BY sal DESC, empno LIMIT 3.',
          explain: 'KING (5000) comes first. SCOTT and FORD both earn 3000, and empno 7788 versus 7902 breaks the tie, so exactly three rows come back.' },
        { t: 'narrate', text: 'The first stone door rumbles open. The trigger box spits an error and goes quiet. Juno exhales into the headset.' },
        { t: 'num', who: 'grant', prompt: 'Different policy. How many **rows** belong to the **top 3 distinct salary values** in emp (5000, 3000, 2975)?', answer: 4, explain: 'KING has 5000, SCOTT and FORD share 3000, and JONES has 2975. That is three values but four rows, which is why distinct top-N can return more than N.' },
        { t: 'sql', who: 'grant', prompt: 'Return **ename and sal** of every employee whose salary is one of the **3 highest distinct salaries**. Use a subquery with IN.', dataset: 'company',
          starter: 'SELECT ename, sal\nFROM emp\nWHERE sal IN (',
          solution: 'SELECT ename, sal FROM emp WHERE sal IN (SELECT DISTINCT sal FROM emp ORDER BY sal DESC LIMIT 3);',
          hint: 'The inner query: SELECT DISTINCT sal FROM emp ORDER BY sal DESC LIMIT 3.',
          explain: 'The inner query finds the three distinct top salaries, and IN keeps every employee who earns one of them, so ties are all included.' },
        { t: 'say', who: 'vane', text: 'My trigger! It rewrites the whole ledger with NULL the moment a door opens. You cannot stop it.' },
        { t: 'say', who: 'juno', text: 'Unplugged it. Silas, a trigger fires on an event. Yours fired into a gate that was already open.' },
        { t: 'sql', who: 'juno', prompt: 'DreamHome. Return **propertyNo and rent** of the **2 most expensive** properties, highest first, with propertyNo as tie-breaker.', dataset: 'dreamhome', ordered: true,
          starter: 'SELECT propertyNo, rent\nFROM PropertyForRent\nORDER BY ',
          solution: 'SELECT propertyNo, rent FROM PropertyForRent ORDER BY rent DESC, propertyNo LIMIT 2;',
          hint: 'ORDER BY rent DESC, propertyNo LIMIT 2.',
          explain: 'PA14 (650) and PG21 (600) are the two highest rents. No ties, but the propertyNo tie-breaker keeps the answer deterministic.' },
        { t: 'fill', who: 'archivist', prompt: 'Oracle 12c and later: finish the clause that replaces ROWNUM. `SELECT ename, sal FROM emp ORDER BY sal DESC FETCH FIRST 3 ____`', accept: ['rows only', 'ROWS ONLY', 'Rows Only', 'row only', 'ROW ONLY'], placeholder: 'two words', explain: 'FETCH FIRST n ROWS ONLY limits the rows after ORDER BY, so no inline view is needed.' },
        { t: 'say', who: 'grant', text: 'Nested questions, EXISTS, the NULL trap and top-N. You now have the key to the Great Gate. State your tie policy every time.' },
        { t: 'narrate', text: 'The three doors grind apart. Beyond them a long gallery of glass cases, each showing a stored question with a name but no data. Juno whistles.' },
        { t: 'say', who: 'juno', text: 'Those look like saved queries sitting in the walls. Views, Rook. A query that wears a table’s name. Ready for the next chamber?' },
      ],
    },
  ],
}
export default level
