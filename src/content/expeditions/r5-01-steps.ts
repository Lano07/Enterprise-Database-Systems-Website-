import type { Level, TableData } from '../../expedition/types'

const PLANS: TableData = {
  caption: 'Candidate plans for the library query (estimated cost units)',
  head: ['Plan', 'Strategy', 'I/O', 'CPU', 'Communication'],
  rows: [
    ['P1', 'Join Loan with Book, then restrict on DateOut', 60, 12, 3],
    ['P2', 'Restrict Loan on DateOut, then join with Book', 25, 6, 3],
    ['P3', 'Ship both tables to a remote server and join there', 15, 6, 40],
  ],
}

const level: Level = {
  id: 'x-r5-steps', realm: 'r5', order: 1, lesson: 'r5-steps', topic: 'steps',
  title: 'The four steps in processing an SQL query',
  summary: 'Follow an SQL SELECT through the Query Manager: decomposition (scanning, parsing, validating), cost-based optimization, code generation and runtime database processing.',
  sublevels: [
    {
      id: 'r5-1-1', title: 'The Clock That Reads SQL', goal: 'Name the four steps that turn an SQL query into a result, in order', scene: 'observatory',
      beats: [
        { t: 'scene', scene: 'observatory', caption: 'OLD TOWN SQUARE, PRAGUE · 9:14 PM' },
        { t: 'narrate', text: 'Fresh from the Icelandic forge, the Fragment of Forms hums in your pack. Across the cobbles of Old Town Square, the astronomical clock glows on the tower of the Old Town Hall.' },
        { t: 'say', who: 'grant', text: 'The Prague orloj. Installed in 1410 by the clockmaker Mikuláš of Kadaň and the astronomer Jan Šindel, and the oldest astronomical clock still working. Try not to break it.' },
        { t: 'say', who: 'juno', text: 'Juno on comms. Fun fact: legend says the councillors blinded the clockmaker so no other city could have a clock like it. Less fun fact: the fragment’s glyphs match that dial exactly.' },
        { t: 'say', who: 'rook', text: 'So the Order hid a fragment inside a six-hundred-year-old clock. Of course they did.' },
        { t: 'say', who: 'juno', text: 'It gets weirder. I’m inside the tower’s maintenance network, and the clockwork behind the dial is reading SQL.' },
        { t: 'narrate', text: 'A panel slides back beneath the dial. Behind it rises a cathedral of brass: hundreds of gears, and at the top a slot engraved SUBMIT QUERY.' },
        { t: 'say', who: 'archivist', text: 'Seeker. You met this engine in Trinidad under another name. Name it, and the Order will let you pass.' },
        { t: 'choice', who: 'archivist', prompt: 'Which DBMS component receives every SQL statement first and coordinates its processing?', options: [
          { text: 'The Query Processor, also called the Query Manager', correct: true, reply: 'Yes. It parses and optimizes each request and turns it into a sequence of requests for stored data. Here it is made of brass.' },
          { text: 'The Buffer Manager', reply: 'The Buffer Manager keeps pages in main memory. It only sees requests after the Query Manager has planned them.' },
          { text: 'The Transaction Manager', reply: 'The Transaction Manager groups work into transactions and logs changes. The SQL text goes to the Query Manager first.' },
        ] },
        { t: 'say', who: 'archivist', text: 'At midnight the great gear turns. If the engine has not answered by the cheapest plan, this chamber seals for a century. Learn how it thinks, Seeker.' },
        { t: 'journal', title: 'From SQL text to result', md: `
When an SQL **SELECT** statement is submitted to the **Query Manager** of the DBMS, distinct steps are invoked to process it and return the required data to the user. The DBMS converts the high-level query into an **executable plan**, then evaluates that plan against the stored data.

1. **Submit query**: the SQL statement enters the Query Manager.
2. **Process query**: decompose, optimize, generate code, execute.
3. **Return result**: the required data is delivered to the user.

| Step | What happens |
|---|---|
| **1. Query decomposition** | The query is **scanned** (the scanner identifies the language components, the **tokens**), **parsed** (the syntax is checked and the statement is broken into component parts stored in a **query tree**) and **validated** (all attribute and relation names are checked as valid and semantically meaningful). |
| **2. Query optimization** | The DBMS devises an **execution strategy** for retrieving the result from the internal database files. A query typically has many; choosing a suitable one is **query optimization**. The **query optimizer** produces the **execution plan**. |
| **3. Query code generation** | The **code generator** generates the code to execute that plan: executed directly (**interpreted mode**) or stored and executed later whenever needed (**compiled mode**). |
| **4. Runtime database processing** | The **runtime database processor** runs the query code, compiled or interpreted, to produce the **query result**. If a runtime error results, it generates an **error message**. |

:::key Memory hook
**Decompose → Optimize → Generate code → Run.** The plan is chosen in step 2; the stored data is processed in step 4.
:::
` },
        { t: 'order', who: 'archivist', prompt: 'Four great gears, one correct order. Arrange the steps the Query Manager follows.', items: [
          'Query decomposition (scan, parse, validate)',
          'Query optimization',
          'Query code generation',
          'Runtime database processing',
        ], explain: 'Decompose, optimize, generate code, then the runtime database processor executes the code and returns the result, or an error message.' },
        { t: 'choice', who: 'grant', prompt: 'Which step decides **how** the data will be fetched, by choosing an execution plan?', options: [
          { text: 'Query decomposition', reply: 'Decomposition makes sure the query is well formed and meaningful, and builds the query tree. It does not pick a strategy.' },
          { text: 'Query optimization', correct: true, reply: 'Yes. A query typically has many possible execution strategies; the optimizer chooses a suitable one and produces the execution plan.' },
          { text: 'Query code generation', reply: 'The code generator writes code for a plan that has already been chosen.' },
          { text: 'Runtime database processing', reply: 'The runtime processor carries the plan out. By then the decision has been made.' },
        ] },
        { t: 'say', who: 'grant', text: 'The lecture draws this pipeline twice: once as steps, once as the components that do the work. Learn both views. Examiners love to swap them.' },
        { t: 'journal', title: 'The components behind the steps', md: `
| Step | Component (lecture diagram) | Hands on |
|---|---|---|
| Scanning, parsing and validating | **Parser and translator** | A **relational algebra expression**: the query tree |
| Query optimization | **Optimizer**, consulting the database **statistics** | The **execution plan** |
| Code generation and runtime processing | **Query evaluation engine**, reading the stored **data** | The **query result** |

Notice what feeds each component: the optimizer plans from **statistics**, facts *about* the data, while the evaluation engine works on the **data** itself.
` },
        { t: 'match', who: 'juno', prompt: 'Each gear hands something to the next. Match each step to what it produces.', pairs: [
          ['Query decomposition', 'A validated query tree'],
          ['Query optimization', 'The selected execution plan'],
          ['Query code generation', 'Code that executes the plan'],
          ['Runtime database processing', 'The query result, or a runtime error message'],
        ], explain: 'Text becomes a validated query tree, the tree becomes an execution plan, the plan becomes code, and the code runs against the stored data.' },
        { t: 'narrate', text: 'With a heavy clunk the first gear train engages. High above, three small gears begin to spin.' },
      ],
    },
    {
      id: 'r5-1-2', title: 'Scanner, Parser, Validator', goal: 'Explain scanning, parsing and validating, and say which one rejects which mistake', scene: 'observatory',
      beats: [
        { t: 'scene', scene: 'observatory', caption: 'THE CLOCK TOWER, UPPER WORKS · 9:37 PM' },
        { t: 'narrate', text: 'Three small gears turn side by side at the top of the machine, engraved SCANNER, PARSER and VALIDATOR. Juno feeds the first brass card into the slot.' },
        { t: 'show', who: 'juno', text: 'The card Juno submits: the lecture’s first example query', visual: { kind: 'code', lang: 'sql', code: "SELECT BookName\nFROM Book\nWHERE BookId = 'ADM3713';" } },
        { t: 'say', who: 'grant', text: 'Step one is **query decomposition**. The query arrives as text in a high-level language, so before anything else it must be **scanned**, **parsed** and **validated**.' },
        { t: 'journal', title: 'Query decomposition', md: `
## Scanning
The query, expressed in a high-level language such as SQL, must first be scanned. The **scanner** identifies the language components, called **tokens**, in the text of the query.

For the card above the tokens are: SELECT (keyword), BookName (identifier), FROM (keyword), Book (identifier), WHERE (keyword), BookId (identifier), = (operator) and 'ADM3713' (literal). The lecture slide abbreviates this stream to *SELECT, identifier, FROM, identifier, WHERE, literal*.

## Parsing
The **parser** has two functions:
1. It checks the incoming query for correct **syntax**: the rules of grammar of the query language.
2. It breaks the statement down into component parts that the RDBMS can understand, stored in an internal structure called a **query tree**.

## Validating
The query must also be **validated** by checking that all **attribute and relation names are valid and semantically meaningful**. The result is a validated intermediate query.

Query text → **scanner** → token stream → **parser** → query tree → **validator** → validated query
` },
        { t: 'sort', who: 'juno', prompt: 'Juno taps the scanner’s output. Sort each token of the card.', bins: ['Keyword', 'Identifier (a name)', 'Operator', 'Literal (a value)'], items: [
          { text: 'SELECT', bin: 0 },
          { text: 'BookName', bin: 1 },
          { text: 'FROM', bin: 0 },
          { text: 'Book', bin: 1 },
          { text: 'WHERE', bin: 0 },
          { text: 'BookId', bin: 1 },
          { text: '=', bin: 2 },
          { text: "'ADM3713'", bin: 3 },
        ], explain: "Keywords are the language’s reserved words; identifiers name relations and attributes; = is a comparison operator; and a quoted value such as 'ADM3713' is a literal." },
        { t: 'say', who: 'vane', text: 'How quaint. A machine that checks spelling. My Syndicate’s machines simply guess what you meant.' },
        { t: 'say', who: 'grant', text: 'Silas Vane. Of course. A DBMS never guesses, Silas. If a name does not exist, the validator rejects the query. That is the whole point.' },
        { t: 'match', who: 'grant', prompt: 'Match each part of query decomposition to its job.', pairs: [
          ['Scanning', 'Identifies the tokens in the query text'],
          ['Parsing', 'Checks syntax and breaks the statement into component parts'],
          ['Validating', 'Checks that attribute and relation names are valid and meaningful'],
          ['Query tree', 'The internal structure that stores the parsed statement'],
        ], explain: 'The scanner tokenizes, the parser checks the grammar and builds the query tree, and the validator checks that the names mean something.' },
        { t: 'say', who: 'vane', text: 'Then let us test your little gears.' },
        { t: 'sort', who: 'vane', prompt: 'Vane jams the slot with forged cards. Which gear throws each one out?', bins: ['Parser: breaks the grammar (syntax)', 'Validator: a name that is not valid or meaningful'], items: [
          { text: 'SELEC BookName FROM Book', bin: 0 },
          { text: "SELECT BookName FROM WHERE BookId = 'ADM3713'", bin: 0 },
          { text: 'SELECT BookName FROM Book WHERE', bin: 0 },
          { text: 'SELECT BookTitle FROM Book', bin: 1 },
          { text: 'SELECT BookName FROM Books', bin: 1 },
          { text: 'SELECT DateOut FROM Book', bin: 1 },
        ], explain: 'A misspelled keyword, a missing relation name and a WHERE with no condition break the grammar, so the parser rejects them. The other three are grammatical, but Book has no attribute BookTitle, there is no relation Books, and DateOut belongs to Loan, not Book: validation fails.' },
        { t: 'say', who: 'juno', text: 'He’s jammed a broken card into the DreamHome gear! Fix it before the whole train locks up.' },
        { t: 'sql', who: 'juno', prompt: 'Vane’s card should list the **fName** and **lName** of every **Manager** in Staff, but it carries two faults. Fix both and submit.', dataset: 'dreamhome',
          starter: "SELEC fName, lName\nFROM Staf\nWHERE position = 'Manager';",
          solution: "SELECT fName, lName FROM Staff WHERE position = 'Manager';",
          hint: 'One fault is a syntax error the parser rejects (look at the first keyword). The other is a relation name the validator rejects (the relation is called Staff).',
          explain: 'SELECT is the keyword the grammar expects, and Staff is a relation the validator can find. The gears turn: John White and Susan Brand.' },
        { t: 'choice', who: 'grant', prompt: 'Suppose you had fixed only the keyword. The machine would answer “no such table: Staf”. Which gear raises that complaint?', options: [
          { text: 'The validator: the card is now grammatical, but Staf is not a valid relation name', correct: true, reply: 'Exactly. Syntax first, then meaning. The parser accepts FROM followed by any name; only the validator can check that no relation called Staf exists.' },
          { text: 'The parser: Staf is a spelling mistake', reply: 'Misspelling a *name* does not break the grammar. FROM followed by an identifier is perfectly grammatical.' },
          { text: 'The runtime database processor', reply: 'Execution never starts. A query must pass decomposition before it is optimized, turned into code and run.' },
          { text: 'The optimizer', reply: 'The optimizer only receives validated queries. An invalid name never gets that far.' },
        ] },
        { t: 'say', who: 'archivist', text: 'The query is valid, Seeker. Now the engine must decide how to answer it. Climb.' },
      ],
    },
    {
      id: 'r5-1-3', title: 'The Cheapest Gear', goal: 'Explain cost-based optimization, interpreted and compiled code, and runtime errors', scene: 'observatory',
      beats: [
        { t: 'scene', scene: 'observatory', caption: 'THE OPTIMIZER’S CHAMBER · 10:02 PM' },
        { t: 'narrate', text: 'The validated card drops into a vast chamber where dozens of gear trains wait, each a different route to the same answer. Above them a brass drum engraved STATISTICS ticks quietly.' },
        { t: 'say', who: 'grant', text: 'Step two. A query typically has many possible **execution strategies**. Choosing a suitable one is **query optimization**, and the **query optimizer** produces the **execution plan**.' },
        { t: 'journal', title: 'The cost-based optimizer', md: `
The **query optimizer** tries to produce the best possible execution plan for an SQL statement.

- It compares the **candidate plans** and chooses the one with the **lowest estimated cost**.
- Cost computation uses available facts, the database **statistics** (such as how many rows each table holds), and considers **I/O, CPU and communication** costs in the current context.
- The estimates are only as good as the statistics. That is why the introduction lecture lists **updating statistics** as routine maintenance.

| Cost | What it covers |
|---|---|
| **I/O** | Reading data from disk and writing it back: one of the major contributors to query time |
| **CPU** | Processing work, such as comparing and combining rows |
| **Communication** | Sending data across a network |
` },
        { t: 'pick', who: 'archivist', prompt: 'Three gear trains can answer the library query. The Order’s optimizer estimates each plan’s total cost as **I/O + CPU + communication**. Click the plan it chooses.', table: PLANS, mode: 'rows', answer: [1],
          explain: 'P1 = 60 + 12 + 3 = 75, P2 = 25 + 6 + 3 = 34, P3 = 15 + 6 + 40 = 61. P2 has the lowest estimated cost. P3 reads least from disk, but shipping the data costs more than it saves. And P2 restricts before it joins: the next chamber explains why that wins.' },
        { t: 'narrate', text: 'The STATISTICS drum shudders, and a familiar silhouette steps out from behind it.' },
        { t: 'say', who: 'vane', text: 'I took the liberty of updating your statistics. The drum now swears the Loan ledger holds ten rows. It holds ten million. Your optimizer will adore a plan that is cheap only on paper.' },
        { t: 'choice', who: 'grant', prompt: 'What is the danger of Vane’s stale statistics?', options: [
          { text: 'The cost estimates will be wrong, so the optimizer may choose a plan that is far more expensive in reality', correct: true, reply: 'Exactly. The optimizer picks the lowest *estimated* cost. Feed it false facts and the estimate, and so the choice, goes wrong. That is why statistics are kept up to date.' },
          { text: 'The query will return the wrong rows', reply: 'Every candidate plan computes the same answer. Bad statistics waste time; they do not change the result.' },
          { text: 'The parser will reject the query', reply: 'Statistics play no part in parsing. They feed the optimizer’s cost estimates.' },
          { text: 'Nothing: the optimizer reads every table in full before choosing', reply: 'It relies on stored statistics precisely so that it does not have to read the data first.' },
        ] },
        { t: 'say', who: 'juno', text: 'Re-syncing the drum from the real ledger counts… done. Statistics updated. Nice try, Vane.' },
        { t: 'journal', title: 'Code generation and runtime processing', md: `
## Step 3: query code generation
The **code generator** generates the code needed to execute the selected plan. One plan can be delivered in two execution modes:

| Mode | Meaning |
|---|---|
| **Interpreted mode** | The generated code is **executed directly** |
| **Compiled mode** | The code is **stored and executed later** whenever needed |

## Step 4: runtime database processing
The **runtime database processor** runs the query code, compiled or interpreted, combining it with the stored data to produce the **query result**. **Runtime errors** are detected while the plan is being executed, and an **error message** is generated when execution cannot be completed correctly.

:::exam
“Describe the steps a DBMS uses to process an SQL SELECT statement.” Give all four steps in order and the job of each: scanning, parsing (syntax and query tree) and validating; cost-based optimization using statistics and I/O, CPU and communication costs; code generation in interpreted or compiled mode; and runtime processing that returns the result or an error message.
:::
` },
        { t: 'sort', who: 'juno', prompt: 'The code-generator gear can deliver the same plan two ways. Interpreted or compiled?', bins: ['Interpreted mode', 'Compiled mode'], items: [
          { text: 'The generated code is executed directly', bin: 0 },
          { text: 'The generated code is stored and executed later whenever needed', bin: 1 },
          { text: 'A one-off question typed at the console and answered straight away', bin: 0 },
          { text: 'A nightly report whose generated code is saved and rerun every night', bin: 1 },
        ], explain: 'Interpreted mode executes the generated code directly. Compiled mode stores it, to be executed later whenever it is needed, such as a report that runs every night.' },
        { t: 'relic', title: 'Selinger’s access path selection', year: '1979', text: 'In 1979 Patricia Selinger and colleagues at IBM’s San Jose research lab published **“Access Path Selection in a Relational Database Management System”**. The System R optimizer used stored **statistics** to estimate each candidate plan’s cost, weighing page fetches (I/O) against CPU work, and chose the cheapest. Most relational optimizers still follow its approach.' },
        { t: 'sort', who: 'archivist', prompt: 'Last trial of the first gear train. Which component reports each failure?', bins: ['Parser (syntax)', 'Validator (names)', 'Runtime database processor (during execution)'], items: [
          { text: 'SELECT FROM Staff (no attributes listed)', bin: 0 },
          { text: 'SELECT salary FROM Staff WHERE (nothing after WHERE)', bin: 0 },
          { text: 'SELECT salry FROM Staff (no attribute called salry)', bin: 1 },
          { text: 'SELECT fName FROM Branch (Branch has no fName)', bin: 1 },
          { text: 'In Oracle, price / quantity reaches a row whose quantity is 0 while the query runs', bin: 2 },
          { text: 'The disk holding Staff fails halfway through the scan', bin: 2 },
        ], explain: 'Grammar belongs to the parser and names to the validator. Problems that only appear while the plan runs against the real data are runtime errors, and the runtime database processor generates the error message.' },
        { t: 'say', who: 'archivist', text: 'The optimizer thinks in trees, Seeker. The Order carved them into the dial. Learn to read them before midnight.' },
        { t: 'narrate', text: 'Vane is gone, down a service ladder. Through the clock face, the great dial begins to glow.' },
      ],
    },
  ],
}
export default level
