import type { Level, TableData } from '../../expedition/types'

const PRODUCT: TableData = {
  caption: 'Product (selected columns)',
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

const PAY: TableData = {
  caption: 'emp: what NULL does to arithmetic',
  head: ['ename', 'sal', 'comm', 'sal + comm', 'sal + NVL(comm, 0)'],
  rows: [
    ['SMITH', 800, null, null, 800],
    ['ALLEN', 1600, 300, 1900, 1900],
    ['TURNER', 1500, 0, 1500, 1500],
  ],
}

const level: Level = {
  id: 'x-r8-select', realm: 'r8', order: 3, lesson: 'r8-select', topic: 'select',
  title: 'SELECT, WHERE and functions',
  summary: 'The shape and processing order of a query, conditions (BETWEEN, IS NULL, LIKE, IN), DISTINCT, aliases, concatenation, DUAL and the single-row functions.',
  sublevels: [
    {
      id: 'r8-3-1', title: 'The Shape of a Query', goal: 'Write SELECT-FROM-WHERE-ORDER BY and know the order the database runs it', scene: 'sunken',
      beats: [
        { t: 'scene', scene: 'sunken', caption: 'SQLANTIS, CARIBBEAN SEA: ABOVE THE DROWNED STREETS' },
        { t: 'narrate', text: 'Off the Jamaican coast, Port Royal slid into the harbour in the earthquake of 1692. The Order built SQLantis in its shadow: a city whose every door answers only to a well-formed SQL statement.' },
        { t: 'say', who: 'grant', text: 'You can now build tables with DDL. A table nobody can question is a locked room. Today you learn to **ask**: the SELECT statement.' },
        { t: 'say', who: 'juno', text: 'Headset check. The gate terminal is humming. It wants a query against the Product table. Rook, you drive. I will heckle.' },
        { t: 'journal', title: 'The shape of a query', md: `
\`\`\`text
SELECT columns / expressions      -- projection (keeps duplicates unless DISTINCT)
FROM   table                      -- row source
WHERE  condition                  -- restriction (row by row)
ORDER BY columns [ASC|DESC]       -- result order (otherwise not guaranteed)
\`\`\`

- **SELECT** is *projection*: it chooses columns or expressions.
- **WHERE** is *restriction*: it keeps only the rows whose condition is true.
- **ORDER BY** sorts the result. **Without it the row order is not guaranteed.**

:::key
Logical processing order: **FROM → WHERE → SELECT → ORDER BY**. You write SELECT first, but the database reads it third.
:::

\`\`\`sql
SELECT P_Code, P_Price FROM Product WHERE V_Code = 3061 ORDER BY P_Price DESC;
\`\`\`

:::warn
Because WHERE runs *before* SELECT, a column alias defined in SELECT does not exist yet when WHERE is evaluated (in Oracle). ORDER BY runs last, so it may use aliases.
:::
` },
        { t: 'order', who: 'archivist', prompt: 'The gate asks the Seeker to recite the **logical processing order** of a query. Arrange the four steps.', items: [
          'FROM: find the row source (the table)',
          'WHERE: discard rows whose condition is not true',
          'SELECT: project the requested columns and expressions',
          'ORDER BY: sort the finished result',
        ], explain: 'FROM, then WHERE, then SELECT, then ORDER BY. That is why WHERE cannot see a SELECT alias, while ORDER BY can.' },
        { t: 'say', who: 'vane', text: 'Rook! A query is a list of wishes. I wish every price were NULL. Say the words, and the gate melts into the sea.' },
        { t: 'say', who: 'grant', text: 'Ignore him. Silas Vane believes databases obey ambition. They obey syntax. Let us see the Product table behind the gate.' },
        { t: 'sql', who: 'grant', prompt: 'Show **P_Code and P_Price** of every product supplied by vendor **14021**, **cheapest first**.', dataset: 'vendor',
          starter: 'SELECT P_Code, P_Price\nFROM Product\nWHERE \nORDER BY ',
          solution: 'SELECT P_Code, P_Price FROM Product WHERE V_Code = 14021 ORDER BY P_Price ASC;', ordered: true,
          hint: 'WHERE V_Code = 14021, then ORDER BY P_Price (ASC is the default).',
          explain: 'FROM Product, keep rows with V_Code = 14021, project the two columns, sort ascending by price: Surge Protect (199), XG-Printer (1599), XL2-Printer (2000).' },
        { t: 'journal', title: 'Conditions: comparisons, AND, OR, NOT, DISTINCT', md: `
| Operator | Example | Note |
|---|---|---|
| \`=\` \`<\` \`<=\` \`>\` \`>=\` \`<>\` (or \`!=\`) | \`V_Code > 4068\` | comparison |
| **AND** | \`V_Code = 14021 AND P_Price < 900\` | both must hold: gives *Surge Protect* only |
| **OR** | \`V_Code = 14021 OR P_Price < 900\` | at least one holds |
| **NOT** | \`NOT (V_Code = 14021)\` | negates a condition |

## DISTINCT
SELECT keeps duplicate rows. **DISTINCT** removes them from the result.

\`\`\`sql
SELECT DISTINCT V_Code FROM Product;   -- one row per vendor, not one per product
\`\`\`

:::tip
AND binds tighter than OR. When you mix them, add brackets so the intent is obvious.
:::
` },
        { t: 'pick', who: 'juno', prompt: 'The door reads: `WHERE V_Code = 14021 AND P_Price < 900`. Click the row(s) that pass.', table: PRODUCT, mode: 'rows', answer: [5],
          explain: 'Vendor 14021 supplies XL2-Printer (2000), XG-Printer (1599) and Surge Protect (199). Only Surge Protect is under 900. With OR instead of AND, NET-100 (650) would also pass, and so would all three 14021 products.' },
        { t: 'say', who: 'vane', text: 'Duplicates are just values being generous. Why should the Sports Club care which sports are played, only that they are played?' },
        { t: 'sql', who: 'grant', prompt: 'In the sports club database, list **each sport that at least one student plays**, with no repeats: a single column **sport** from Participation.', dataset: 'sports',
          solution: 'SELECT DISTINCT sport FROM Participation;',
          hint: 'SELECT DISTINCT sport FROM Participation;',
          explain: 'Participation has six rows but only three different sports: Football, Swimming and Tennis. Golf is never played, so it never appears. DISTINCT collapses the repeats.' },
        { t: 'say', who: 'archivist', text: 'The first door yields, Seeker. Beyond it lies the Hall of Patterns, where conditions grow subtler.' },
      ],
    },
    {
      id: 'r8-3-2', title: 'Hall of Patterns', goal: 'Use BETWEEN, IS NULL, LIKE and IN correctly', scene: 'vault',
      beats: [
        { t: 'scene', scene: 'vault', caption: 'THE HALL OF PATTERNS, INNER CHAMBER' },
        { t: 'narrate', text: 'Barnacled glyphs cover the walls. Each door opens for a *set* of rows, described not by name but by a pattern, a range or a list.' },
        { t: 'say', who: 'juno', text: 'Sea water is seeping in. Vane flooded the east wing. We have ninety seconds of dry corridor, so no second guesses.' },
        { t: 'journal', title: 'BETWEEN, IS NULL, LIKE, IN', md: `
| Operator | Example | Note |
|---|---|---|
| **BETWEEN** | \`P_Price BETWEEN 1000 AND 2000\` | **includes both ends**: PRI/XL2 (2000), PRI/XG, 2450-6 |
| **IS [NOT] NULL** | \`P_Min IS NULL\` | **never use \`= NULL\`** |
| **LIKE** | \`P_Descript LIKE 'X%'\` | \`%\` = any sequence (even empty), \`_\` = exactly one character |
| **IN** | \`V_Code IN (3061, 4068)\` | list membership, shorthand for OR |

\`\`\`sql
SELECT P_Code, P_Descript, P_Price FROM Product
WHERE P_Price BETWEEN 1000.00 AND 2000.00 OR P_Descript LIKE 'X_-Printer';
\`\`\`

:::def
**NULL** means *unknown or missing*. Any comparison with NULL (\`= NULL\`, \`<> NULL\`, \`> NULL\`) is neither true nor false but *unknown*, so WHERE discards the row. Only **IS NULL** and **IS NOT NULL** can test for it.
:::

:::exam
BETWEEN includes both boundaries. \`_\` is exactly one character, \`%\` is zero or more. A test for missing values is IS NULL, never \`= NULL\` and never \`= 0\`.
:::
` },
        { t: 'say', who: 'vane', text: 'BETWEEN 1000 AND 2000 stops *before* 2000. Everyone knows the end of a range is a cliff. Drop the XL2-Printer into the sea.' },
        { t: 'multi', who: 'grant', prompt: 'Vane is wrong, as usual. Which products satisfy `P_Price BETWEEN 1500 AND 2999`? Prices: COM6 8000, PRI/XL2 2000, PRI/XG 1599, CDR-R 2999, 2450-6 1500, NET-100 650.',
          options: ['COM6 (8000)', 'PRI/XL2 (2000)', 'PRI/XG (1599)', 'CDR-R (2999)', '2450-6 (1500)', 'NET-100 (650)'], answer: [1, 2, 3, 4],
          explain: 'BETWEEN includes both ends, so 2999 (CDR-R) and 1500 (2450-6) count, along with 2000 and 1599. COM6 is above the range and NET-100 below it.' },
        { t: 'choice', who: 'juno', prompt: 'A glyph reads `P_Descript LIKE \'T-_00 Notebook\'`. Which description does it match?', options: [
          { text: 'T-800 Notebook', correct: true, reply: 'Yes. T-, then exactly one character (8), then 00 Notebook. The wall slides open.' },
          { text: 'T-660 Notebook', reply: 'After T- comes 6, but the next two characters must be 00 and here they are 60. No match.' },
          { text: 'T-1000 Notebook', reply: 'The underscore stands for exactly ONE character. 1000 would need two characters before 00.' },
          { text: 'T-00 Notebook', reply: 'The underscore must match one character, not zero. Use % if you want zero or more.' },
        ] },
        { t: 'say', who: 'grant', text: 'Now nulls. DreamHome has a rental property with no member of staff assigned. A gap, not a zero. How do we ask for a gap?' },
        { t: 'sql', who: 'grant', prompt: 'DreamHome: list **propertyNo, city and rent** of every property that has **no staff member assigned** (staffNo missing).', dataset: 'dreamhome',
          starter: 'SELECT propertyNo, city, rent\nFROM PropertyForRent\nWHERE ',
          solution: 'SELECT propertyNo, city, rent FROM PropertyForRent WHERE staffNo IS NULL;',
          hint: 'staffNo IS NULL (not = NULL).',
          explain: 'Only PG4 in Glasgow has a NULL staffNo. Writing staffNo = NULL would return no rows at all, because the comparison is never true.' },
        { t: 'say', who: 'vane', text: 'Fine, fine. Then give me a *list*. Three vendors, no, two. My lawyers will adjust the numbers later.' },
        { t: 'sql', who: 'juno', prompt: 'Vendor/Product: list **P_Code, P_Descript and V_Code** for products from vendors **3061 or 4068** whose description does **not** start with `T-`. Use IN and NOT LIKE.', dataset: 'vendor',
          starter: 'SELECT P_Code, P_Descript, V_Code\nFROM Product\nWHERE V_Code IN (  )\n  AND ',
          solution: "SELECT P_Code, P_Descript, V_Code FROM Product WHERE V_Code IN (3061, 4068) AND P_Descript NOT LIKE 'T-%';",
          hint: "V_Code IN (3061, 4068) AND P_Descript NOT LIKE 'T-%'",
          explain: 'IN (3061, 4068) keeps four products (three from 3061, one from 4068); NOT LIKE \'T-%\' drops the two T- notebooks, leaving Scan Master 6.1 and Net Kit -100.' },
        { t: 'narrate', text: 'The water drains back through the floor grates. In the far wall, a bronze door shaped like a slate slides aside. Its lock shows a counter running down: a trigger, ticking.' },
        { t: 'say', who: 'juno', text: 'That is a trigger, and it is not the Order’s. Vane hijacked it. It is setting values to NULL one row at a time. I will track it while you read the next wall.' },
      ],
    },
    {
      id: 'r8-3-3', title: 'Functions in the Flooded Archive', goal: 'Format, transform and rescue data with aliases, ||, DUAL and single-row functions', scene: 'sunken',
      beats: [
        { t: 'scene', scene: 'sunken', caption: 'THE FLOODED ARCHIVE, LOWER LEVEL' },
        { t: 'narrate', text: 'Shelves of ledgers float in green water. Labels peel off and drift. Whoever reads them needs clean names, trimmed codes and safe arithmetic.' },
        { t: 'journal', title: 'Aliases, concatenation and DUAL', md: `
\`\`\`sql
SELECT V_Name || ' ' || V_Phone AS "Vendor Details" FROM Vendor;
SELECT 2 * 3 FROM dual;
\`\`\`

- Oracle concatenates strings with **\`||\`**.
- **AS alias** renames a result column. **Double quotes** keep spaces and letter case (\`"Vendor Details"\`).
- **DUAL** is Oracle's one-row dummy table. Use it to evaluate a standalone expression: \`SELECT 2 * 3 FROM dual\`.
` },
        { t: 'journal', title: 'Single-row functions', md: `
| Function | Example | Result |
|---|---|---|
| UPPER / LOWER / INITCAP | \`INITCAP('data ltd.')\` | Data Ltd. |
| LENGTH | \`LENGTH('NewTech')\` | 7 |
| SUBSTR(s, start, n) | \`SUBSTR('T-660 Notebook', 1, 5)\` | T-660 |
| ROUND / TRUNC | \`ROUND(1234.567, 1)\` / \`TRUNC(1234.567, 1)\` | 1234.6 / 1234.5 |
| NVL(x, y) | \`NVL(comm, 0)\` | replaces NULL (types must be compatible) |
| CASE | \`CASE WHEN P_Onhand <= P_Min THEN 'Reorder' ELSE 'OK' END\` | categories |
| Dates | \`SYSDATE\`, \`MONTHS_BETWEEN\`, \`ADD_MONTHS\`; date − date = days | compare dates as dates, not as formatted text |

:::warn
**NULL propagates** through arithmetic: \`sal + comm\` is NULL when comm is NULL. Use \`sal + NVL(comm, 0)\`. Note that **0 is not NULL**: Turner's commission is a real 0.
:::

\`\`\`sql
SELECT ename, sal, comm, sal + comm AS raw_total, sal + NVL(comm, 0) AS total_pay,
       CASE WHEN sal >= 3000 THEN 'High' WHEN sal >= 1500 THEN 'Mid' ELSE 'Entry' END AS band
FROM emp ORDER BY sal DESC;
\`\`\`

:::exam
Know that \`sal + comm\` is NULL when comm is NULL, and that NVL fixes it. Compare dates as dates (\`hiredate < DATE '1981-06-01'\`), never as formatted strings.
:::
` },
        { t: 'match', who: 'grant', prompt: 'Match each function call to the value it returns.', pairs: [
          ["INITCAP('data ltd.')", 'Data Ltd.'],
          ["LENGTH('NewTech')", '7'],
          ["SUBSTR('T-660 Notebook', 1, 5)", 'T-660'],
          ['ROUND(1234.567, 1)', '1234.6'],
          ['TRUNC(1234.567, 1)', '1234.5'],
        ], explain: 'INITCAP capitalises each word; LENGTH counts the 7 letters of NewTech; SUBSTR takes 5 characters from position 1; ROUND rounds 1234.567 up to 1234.6 while TRUNC just cuts it to 1234.5.' },
        { t: 'sql', who: 'juno', prompt: 'No table needed, so use **dual**. In one row return `INITCAP(\'data ltd.\')` as **name**, `LENGTH(\'NewTech\')` as **len**, and `SUBSTR(\'T-660 Notebook\', 1, 5)` as **code**.', dataset: 'vendor',
          starter: "SELECT INITCAP('data ltd.') AS name,\n       \nFROM dual;",
          solution: "SELECT INITCAP('data ltd.') AS name, LENGTH('NewTech') AS len, SUBSTR('T-660 Notebook', 1, 5) AS code FROM dual;",
          hint: "Add LENGTH('NewTech') AS len and SUBSTR('T-660 Notebook', 1, 5) AS code before FROM dual.",
          explain: 'DUAL is a one-row table, so the expressions are evaluated exactly once: Data Ltd., 7, T-660.' },
        { t: 'sql', who: 'grant', prompt: 'Vendor: return **V_Code** and one column aliased **Contact** that shows the vendor name, then the phone number in brackets, e.g. `NewTech (667-2156)`.', dataset: 'vendor',
          solution: "SELECT V_Code, V_Name || ' (' || V_Phone || ')' AS \"Contact\" FROM Vendor;",
          hint: "V_Name || ' (' || V_Phone || ')' AS \"Contact\"",
          explain: '|| glues strings together, including the literal spaces and brackets. The double-quoted alias keeps the exact spelling Contact.' },
        { t: 'say', who: 'vane', text: 'Behold: a ledger of pay. Smith has no commission, so Smith’s total pay is... nothing. NULL. Gloriously, universally NULL.' },
        { t: 'show', who: 'grant', text: 'He is half right. NULL spreads through arithmetic like ink in water. NVL turns the unknown into a value you choose. And Turner’s 0 is **not** NULL.', visual: { kind: 'table', table: PAY } },
        { t: 'sql', who: 'grant', prompt: 'Company database: for employees hired **before 1 June 1981**, return **ename**, **total_pay** (`sal + NVL(comm, 0)`) and **band** (`sal >= 3000` is High, `sal >= 1500` is Mid, otherwise Entry, using CASE). Compare hiredate as a DATE.', dataset: 'company',
          starter: "SELECT ename,\n       sal + NVL(comm, 0) AS total_pay,\n       CASE \n       END AS band\nFROM emp\nWHERE hiredate < ",
          solution: "SELECT ename, sal + NVL(comm, 0) AS total_pay, CASE WHEN sal >= 3000 THEN 'High' WHEN sal >= 1500 THEN 'Mid' ELSE 'Entry' END AS band FROM emp WHERE hiredate < DATE '1981-06-01';",
          hint: "WHEN sal >= 3000 THEN 'High' WHEN sal >= 1500 THEN 'Mid' ELSE 'Entry'; WHERE hiredate < DATE '1981-06-01'",
          explain: 'Five employees pass the date test: Smith, Allen, Ward, Jones and Blake. NVL makes Allen 1900 and Ward 1750; Smith, with a NULL commission, stays 800 instead of becoming NULL. CASE labels Smith Entry and the rest Mid.' },
        { t: 'say', who: 'juno', text: 'Got it! The hijacked trigger does not just read rows, it writes them: INSERT, UPDATE, DELETE. Reading tables is only half the power. We need the half that changes things.' },
        { t: 'say', who: 'archivist', text: 'You read the city’s ledgers well, Seeker. The deeper door answers only to those who can alter the record, and to **commit** or **roll back** what they alter.' },
      ],
    },
  ],
}
export default level
