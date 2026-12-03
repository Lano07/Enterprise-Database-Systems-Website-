import type { Level } from '../../expedition/types'

const level: Level = {
  id: 'x-r8-basics', realm: 'r8', order: 1, lesson: 'r8-basics', topic: 'sql-basics',
  title: 'SQL fundamentals and Oracle datatypes',
  summary: 'What SQL is, the four statement categories, notation rules, Oracle datatypes and how NUMBER(p, s) stores a value.',
  sublevels: [
    {
      id: 'r8-1-1', title: 'The Gate of Statements', goal: 'Explain what SQL is and sort statements into their categories', scene: 'sunken',
      beats: [
        { t: 'scene', scene: 'sunken', caption: 'THE DROWNED CITY OF SQLANTIS, CARIBBEAN SEA' },
        { t: 'narrate', text: 'The last ruin is behind you, its fragment humming in your pack. Now the boat noses over turquoise water. Far below, pale towers and streets lie under the waves.' },
        { t: 'say', who: 'grant', text: 'Port Royal in Jamaica was a pirate haven until the earthquake of 7 June 1692 dropped much of the town into the harbour. The Order built SQLantis in that same spirit: a city that sank, yet kept its records.' },
        { t: 'say', who: 'juno', text: 'Bad news, Rook. Every door down there is sealed. Sonar says each one answers only to a well-formed SQL statement. No statement, no entry.' },
        { t: 'say', who: 'vane', text: 'Delighted to meet you at last. SQL is simply a list of steps: open the table, loop over each row, and fetch what you need one at a time. Tedious. I prefer to make everything NULL.' },
        { t: 'say', who: 'grant', text: 'Wrong, Silas, as usual. Rook, write this down.' },
        { t: 'journal', title: 'Structured Query Language', md: `
## What SQL is
- SQL works on **sets of rows**: one statement can retrieve or change *many* rows.
- SQL is **declarative**: you describe the *result* you want and the DBMS chooses the execution plan.
- Standards: **SQL-86, SQL-92, SQL:1999, SQL:2003** and beyond. Vendors add extensions: Oracle adds **PL/SQL** for procedural programming.

## Execution modes
- **Interactive**: typed at a prompt such as SQL*Plus.
- **Application**: behind forms and reports.
- **Stored procedural code**: PL/SQL in the database.
- **Embedded SQL** or a database API in a host language. A colon commonly marks a **host variable**, e.g. \`:empNo\`.

:::exam
Know the keywords: *sets of rows*, *declarative*, *execution plan chosen by the DBMS*. The exam loves the contrast with step-by-step procedural code.
:::
` },
        { t: 'multi', who: 'grant', prompt: 'Select **every true** statement about SQL.', options: [
          'One statement can retrieve or change many rows at once',
          'SQL is declarative: you state the result and the DBMS picks the plan',
          'The programmer must write the loop that visits each row',
          'PL/SQL is Oracle’s procedural extension to SQL',
          'In embedded SQL a colon commonly marks a host variable',
          'SQL-92 was published after SQL:1999',
        ], answer: [0, 1, 3, 4],
          explain: 'SQL is set-based and declarative, so no row loop is written by you. PL/SQL is Oracle’s extension and a colon marks host variables. SQL-92 came before SQL:1999.' },
        { t: 'say', who: 'archivist', text: 'The first gate speaks, Seeker: “Name my four kinds of word, and I shall open.”' },
        { t: 'journal', title: 'Statement categories', md: `
| Category | Purpose | Examples |
|---|---|---|
| **Query & DML** | Retrieve or change table data | SELECT, INSERT, UPDATE, DELETE, MERGE |
| **DDL** | Define or change database objects | CREATE, ALTER, DROP, RENAME, TRUNCATE |
| **Transaction control** | Group and confirm or undo changes | COMMIT, ROLLBACK, SAVEPOINT, SET TRANSACTION |
| **Privilege control (DCL)** | Give or remove access rights | GRANT, REVOKE |

SELECT is often taught separately as **DQL**. Other commands: EXPLAIN PLAN, LOCK TABLE, COMMENT, AUDIT, ALTER SESSION, ALTER SYSTEM.

:::warn
Oracle itself classifies GRANT and REVOKE as DDL, but they are usually taught as DCL. Use DCL in this course.
:::
` },
        { t: 'match', who: 'archivist', prompt: 'Match each statement to its category.', pairs: [
          ['CREATE TABLE', 'DDL'], ['UPDATE', 'DML'], ['SAVEPOINT', 'Transaction control'], ['GRANT', 'Privilege control (DCL)'],
        ], explain: 'CREATE TABLE defines an object (DDL), UPDATE changes rows (DML), SAVEPOINT marks a point inside a transaction, and GRANT gives access rights (DCL).' },
        { t: 'say', who: 'vane', text: 'Water floods the corridor ahead. A valve opens for a statement that **changes** rows, nothing else. I do hope you guess wrong.' },
        { t: 'sort', who: 'juno', prompt: 'Quick, route each statement to its category before the water reaches us.', bins: ['Query & DML', 'DDL', 'Transaction control', 'Privilege control (DCL)'], items: [
          { text: 'MERGE', bin: 0 }, { text: 'INSERT', bin: 0 }, { text: 'TRUNCATE', bin: 1 }, { text: 'ALTER', bin: 1 },
          { text: 'ROLLBACK', bin: 2 }, { text: 'COMMIT', bin: 2 }, { text: 'REVOKE', bin: 3 }, { text: 'DELETE', bin: 0 },
        ], explain: 'MERGE, INSERT and DELETE change data (DML). TRUNCATE and ALTER change object structure (DDL). COMMIT and ROLLBACK end transactions. REVOKE removes privileges.' },
        { t: 'relic', title: 'SEQUEL', year: '1974', text: 'In 1974 **Donald Chamberlin** and **Raymond Boyce** at IBM published “SEQUEL: A Structured English Query Language”, the ancestor of SQL. It let users describe the data they wanted in near-English instead of navigating records one by one.' },
        { t: 'say', who: 'juno', text: 'Door one is a plain query. Type it and I will relay the statement down the line.' },
        { t: 'sql', who: 'grant', prompt: 'DreamHome staff records line the wall. Retrieve **staffNo, fName, lName and salary** for every member of staff who earns **more than 10000**.', dataset: 'dreamhome',
          starter: 'SELECT staffNo, fName, lName, salary\nFROM Staff\nWHERE ',
          solution: 'SELECT staffNo, fName, lName, salary FROM Staff WHERE salary > 10000;',
          hint: 'Finish with salary > 10000.',
          explain: 'One declarative statement returns every matching row at once. You never wrote a loop, and the DBMS chose how to find the rows.' },
        { t: 'say', who: 'grant', text: 'The gate swings open. Note that SELECT alone is a query, so some textbooks call it DQL.' },
      ],
    },
    {
      id: 'r8-1-2', title: 'Words, Quotes and Types', goal: 'Apply the notation rules and group Oracle datatypes by family', scene: 'vault', topic: 'datatypes',
      beats: [
        { t: 'scene', scene: 'vault', caption: 'THE FLOODED RECORD VAULT, BELOW THE HARBOUR' },
        { t: 'narrate', text: 'Air bells hang in the corridor. Beyond them stands a vault of stone drawers, each stamped with a strange label: CHAR, VARCHAR2, NUMBER, DATE.' },
        { t: 'say', who: 'vane', text: 'Quotes, quotes, quotes. Single, double, who can tell? I shall stuff a stray apostrophe in every lock.' },
        { t: 'journal', title: 'Notation rules', md: `
- Keywords and unquoted identifiers are **case-insensitive**: \`select\`, \`SELECT\` and \`Select\` are the same.
- Use **single quotes** for text values: \`'COM6'\`.
- Use **double quotes** for quoted identifiers or headings: \`"Product Code"\`.
- A **semicolon** ends a statement in SQL*Plus.

\`\`\`sql
SELECT ename AS "Employee Name"
FROM   emp
WHERE  job = 'CLERK';
\`\`\`

:::warn
Keywords are case-insensitive, but the *text values inside quotes are not*. \`'CLERK'\` and \`'clerk'\` are different strings.
:::
` },
        { t: 'sql', who: 'juno', prompt: 'The first drawer holds the company staff table **emp**. Return **ename, job and sal** for every employee whose job is **CLERK**. Mind your quotes.', dataset: 'company',
          starter: "SELECT ename, job, sal\nFROM emp\nWHERE ",
          solution: "SELECT ename, job, sal FROM emp WHERE job = 'CLERK';",
          hint: "Text goes in single quotes and the stored value is upper case: job = 'CLERK'.",
          explain: 'Single quotes mark the text value, and CLERK is stored in upper case, so the literal must match it.' },
        { t: 'say', who: 'grant', text: 'Now the drawers themselves. Every column needs a datatype, and Oracle sorts them into families.' },
        { t: 'journal', title: 'Oracle datatype families', md: `
| Family | Types |
|---|---|
| Character | **CHAR(n)** (fixed length, space-padded, up to 2,000 bytes), **VARCHAR2(n)** (variable length; size required; 4,000 bytes standard), NCHAR, NVARCHAR2, CLOB, NCLOB, LONG |
| Numeric | **NUMBER(p, s)**, FLOAT, BINARY_FLOAT, BINARY_DOUBLE |
| Date/time | **DATE** (year to second, 7 bytes, no fractions or time zone), TIMESTAMP [WITH (LOCAL) TIME ZONE], INTERVAL YEAR TO MONTH, INTERVAL DAY TO SECOND |
| Binary / LOB | RAW, LONG RAW, BLOB, BFILE (a locator for an external file) |
| Row identifiers | ROWID, UROWID |

:::def
**CHAR(n)** always occupies n characters, padding with spaces. **VARCHAR2(n)** stores only what you give it, and you *must* state the size.
:::
` },
        { t: 'sort', who: 'archivist', prompt: 'Place each type in its drawer, Seeker.', bins: ['Character', 'Numeric', 'Date/time', 'Binary / LOB'], items: [
          { text: 'VARCHAR2', bin: 0 }, { text: 'CHAR', bin: 0 }, { text: 'NUMBER', bin: 1 }, { text: 'BINARY_DOUBLE', bin: 1 },
          { text: 'TIMESTAMP', bin: 2 }, { text: 'INTERVAL DAY TO SECOND', bin: 2 }, { text: 'BLOB', bin: 3 }, { text: 'RAW', bin: 3 },
        ], explain: 'VARCHAR2 and CHAR hold text. NUMBER and BINARY_DOUBLE are numeric. TIMESTAMP and INTERVAL are date/time types. BLOB and RAW hold binary data.' },
        { t: 'choice', who: 'grant', prompt: 'The value **\'COM6\'** is stored in a column declared **CHAR(8)**. What is actually stored?', options: [
          { text: '\'COM6\' followed by four spaces, because CHAR is fixed length and space-padded', correct: true, reply: 'Correct. CHAR(n) always fills n characters with trailing spaces.' },
          { text: '\'COM6\' exactly, four characters', reply: 'That describes VARCHAR2. CHAR pads with spaces up to its declared length.' },
          { text: 'An error, because the value is shorter than 8', reply: 'Shorter values are fine. Only values that are too long are rejected.' },
          { text: '\'COM6\' padded with zeros', reply: 'CHAR pads with spaces, never zeros.' },
        ] },
        { t: 'say', who: 'juno', text: 'Vane keeps scribbling DECIMAL and VARCHAR on the vault doors. Oracle’s versions are different names, aren’t they?' },
        { t: 'journal', title: 'ANSI names in Oracle', md: `
ANSI type names map onto Oracle types:

| ANSI | Oracle |
|---|---|
| VARCHAR(n) | VARCHAR2(n) |
| DECIMAL(p, s) | NUMBER(p, s) |
| INTEGER | NUMBER(38, 0) |

:::tip
Oracle still accepts the ANSI names, but it stores them as its own types.
:::
` },
        { t: 'match', who: 'grant', prompt: 'Map each ANSI type to the Oracle type it becomes.', pairs: [
          ['VARCHAR(n)', 'VARCHAR2(n)'], ['DECIMAL(p,s)', 'NUMBER(p,s)'], ['INTEGER', 'NUMBER(38,0)'],
        ], explain: 'Oracle stores ANSI VARCHAR as VARCHAR2, DECIMAL as NUMBER(p,s), and INTEGER as NUMBER(38,0).' },
        { t: 'say', who: 'archivist', text: 'The drawers slide open. Within lies the vendor ledger, and a new door beyond.' },
      ],
    },
    {
      id: 'r8-1-3', title: 'Precision and Scale', goal: 'Predict how NUMBER(p, s) stores a value and choose types for phone numbers', scene: 'sunken', topic: 'datatypes',
      beats: [
        { t: 'scene', scene: 'sunken', caption: 'THE TIDE CHAMBER, SQLANTIS' },
        { t: 'narrate', text: 'A great brass dial rises from the floor. Numbers drift across it, snapping to fixed positions as they land. Water laps at your boots.' },
        { t: 'say', who: 'vane', text: 'A number is a number. Pour one into the dial and it stays exactly as it was. Surely.' },
        { t: 'journal', title: 'NUMBER(p, s)', md: `
**Precision p** is the count of significant digits (1 to 38). **Scale s** is the rounding position. \`NUMBER(p)\` means \`NUMBER(p, 0)\`.

| Input | Type | Stored |
|---|---|---|
| 1234.6789 | NUMBER(6,2) | **1234.68** |
| 12345.123 | NUMBER(6,2) | **Error** (more than 4 integer digits) |
| 1234.98 | NUMBER(6) | **1235** |
| 12345.345 | NUMBER(5,-2) | **12300** (negative scale rounds left of the point) |
| 0.0123457 | NUMBER(4,5) | **0.01235** |
| 0.1 | NUMBER(4,5) | **Error** |

:::key
With NUMBER(p, s) there are **p − s** digits allowed before the decimal point. Extra *decimals* are rounded; extra *integer digits* cause an error.
:::

:::exam
Typical question: “What is stored when 1234.6789 is inserted into NUMBER(6,2)?” Answer: 1234.68. Four integer digits plus two decimals fit precision 6.
:::
` },
        { t: 'match', who: 'grant', prompt: 'Predict what each dial stores.', pairs: [
          ['1234.6789 into NUMBER(6,2)', '1234.68'],
          ['1234.98 into NUMBER(6)', '1235'],
          ['12345.345 into NUMBER(5,-2)', '12300'],
          ['0.0123457 into NUMBER(4,5)', '0.01235'],
        ], explain: 'Scale 2 rounds to two decimals. NUMBER(6) is scale 0, so it rounds to a whole number. Scale -2 rounds to hundreds. Scale 5 keeps five decimals, rounding the sixth.' },
        { t: 'choice', who: 'juno', prompt: 'One insert slams the tide gate shut. Which of these **fails with an error**?', options: [
          { text: '12345.123 into NUMBER(6,2)', correct: true, reply: 'Yes. NUMBER(6,2) allows only 6 − 2 = 4 integer digits, and 12345 has five.' },
          { text: '1234.6789 into NUMBER(6,2)', reply: 'This fits. Four integer digits are allowed, and the extra decimals are rounded to 1234.68.' },
          { text: '1234.98 into NUMBER(6)', reply: 'This fits. Scale 0 rounds the value to 1235.' },
          { text: '12345.345 into NUMBER(5,-2)', reply: 'This fits. Negative scale rounds to the left of the point, giving 12300.' },
        ] },
        { t: 'say', who: 'vane', text: 'Then I will bury the vendor ledger under a nonsense type. Telephone numbers are numbers, so NUMBER(8) it is!' },
        { t: 'journal', title: 'Phone numbers are text', md: `
Vendor phone numbers look like \`628-4598\` or \`0141-339-2178\`. They contain **punctuation** and may begin with **leading zeros**, and nobody does arithmetic on them.

\`\`\`sql
V_Phone CHAR(8)      -- or VARCHAR2(n)
\`\`\`

A NUMBER would drop the dashes and the leading zero.
` },
        { t: 'choice', who: 'grant', prompt: 'Which type suits V_Phone values like **628-4598** or **0141-339-2178**?', options: [
          { text: 'CHAR or VARCHAR2', correct: true, reply: 'Right. Phone numbers are text: punctuation and leading zeros matter.' },
          { text: 'NUMBER(8)', reply: 'It would reject the dashes and drop the leading zero. Phone numbers are identifiers, not quantities.' },
          { text: 'DATE', reply: 'A DATE stores a year-to-second timestamp, not a telephone number.' },
          { text: 'FLOAT', reply: 'A floating-point approximation is the worst possible choice for an identifier.' },
        ] },
        { t: 'sql', who: 'juno', prompt: 'The ledger is text, so we can search it like text. Return **V_Name and V_Phone** for every vendor whose phone number **starts with 628**.', dataset: 'vendor',
          starter: "SELECT V_Name, V_Phone\nFROM Vendor\nWHERE V_Phone LIKE ",
          solution: "SELECT V_Name, V_Phone FROM Vendor WHERE V_Phone LIKE '628%';",
          hint: "LIKE '628%' matches any text that begins with 628.",
          explain: 'Because V_Phone is CHAR, a text pattern works. 1st Computers (628-4598) and Data Ltd. (628-3456) match.' },
        { t: 'say', who: 'archivist', text: 'The brass dial locks. Well done, Seeker. A fragment of the Codex rises from the silt.' },
        { t: 'say', who: 'grant', text: 'You can now speak to the city. But statements only read what exists. Someone has to build the tables first.' },
        { t: 'say', who: 'juno', text: 'Rook, heads up. Something is moving in the next chamber, and Vane just went quiet. Time to learn CREATE TABLE.' },
      ],
    },
  ],
}
export default level
