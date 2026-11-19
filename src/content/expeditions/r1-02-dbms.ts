import type { Level } from '../../expedition/types'

const level: Level = {
  id: 'x-r1-dbms', realm: 'r1', order: 2, lesson: 'r1-dbms', topic: 'abstraction',
  title: 'Databases, abstraction and the DBMS',
  summary: 'What a database and a DBMS are, abstraction and data independence, storage units and the major database operations.',
  sublevels: [
    {
      id: 'r1-2-1', title: 'The Keeper Machine', goal: 'Distinguish a database from the DBMS that manages it', scene: 'vault',
      beats: [
        { t: 'scene', scene: 'vault', caption: 'SUB-BASEMENT · THE KEEPER MACHINE' },
        { t: 'narrate', text: 'Behind a rusted vault door stands a machine of brass drawers, punched cards and slowly turning gears. A plaque reads: ASK, AND THE KEEPER SHALL FETCH.' },
        { t: 'say', who: 'grant', text: 'The Order built a mechanical database. A **database** is a structured collection of data, organised and stored so it can be retrieved, managed and manipulated efficiently: easy to store, access, update and query.' },
        { t: 'say', who: 'rook', text: 'So the drawers are the database. What are all the gears for?' },
        { t: 'say', who: 'juno', text: 'The gears are the **DBMS**, the Database Management System. It is the *software* (well, brass) that manages storage, retrieval, organisation and manipulation. You never touch the drawers yourself. You ask the Keeper.' },
        { t: 'journal', title: 'Database vs DBMS', md: `
**Database**: a structured collection of data organised and stored in a computer system for efficient **retrieval, management and manipulation**.

**Database system / DBMS**: the *software* that manages the storage, retrieval, organisation and manipulation of that data.

- The DBMS is an **intermediary layer** between users/applications and the physical storage.
- It gives a structured, **controlled** environment: users never manipulate the files directly.
- Examples of DBMSs: Oracle, MySQL, PostgreSQL, SQL Server.
` },
        { t: 'sort', who: 'grant', prompt: 'Which is the **database**, and which is the **DBMS**?', bins: ['The database', 'The DBMS'], items: [
          { text: 'The organised collection of student records', bin: 0 },
          { text: 'The software that stores, retrieves and organises the records', bin: 1 },
          { text: 'The intermediary layer between applications and physical storage', bin: 1 },
          { text: 'The account numbers and balances themselves', bin: 0 },
          { text: 'Oracle, MySQL and PostgreSQL', bin: 1 },
          { text: 'The DreamHome tables and the rows inside them', bin: 0 },
        ], explain: 'The database is the structured collection of data. The DBMS is the software layer that manages it on everyone’s behalf.' },
        { t: 'choice', who: 'juno', prompt: 'Rook wants the 1897 shipping manifest from the Keeper. How does a database system expect Rook to get it?', options: [
          { text: 'Open the drawers and hunt for the card by hand', reply: 'That bypasses the DBMS entirely. In a database system, users and applications go through the controlled layer, not straight to storage.' },
          { text: 'Send a request to the Keeper (the DBMS), which works out where it is stored and fetches it', correct: true, reply: 'Exactly. You say *what* you want; the DBMS deals with *where* and *how* it is stored.' },
          { text: 'Copy the whole archive into a notebook first, then search the copy', reply: 'Private copies create redundancy and escape the DBMS’s control. Ask the Keeper instead.' },
        ] },
      ],
    },
    {
      id: 'r1-2-2', title: 'Behind the Curtain', goal: 'Explain abstraction, data independence and their benefits', scene: 'vault',
      beats: [
        { t: 'say', who: 'grant', text: 'Notice you never needed to know which drawer held the manifest. That is **abstraction**: a layer between how data is physically stored and how users interact with it.' },
        { t: 'say', who: 'juno', text: 'And the headline benefit is **data independence**. Change the physical storage structure and the logical structure, and the way users access data, stays the same.' },
        { t: 'narrate', text: 'With a grinding of gears, the Keeper reshuffles every drawer into a new order. Rook asks for the manifest again. It arrives exactly as before.' },
        { t: 'journal', title: 'Benefits of abstraction', md: `
| Benefit | What it means |
|---|---|
| **Data independence** | Changing the physical storage structure does not change the logical structure or how users access data |
| Simplified data access | Users write high-level queries (SQL) without knowing how data is stored or indexed |
| Flexibility | Designers can change the logical model without touching the physical implementation |
| Security and access control | Role-based permissions are set at the logical level |
| Portability | The same logical model (e.g. SQL) works across DBMSs |
| Query optimization | The optimizer picks efficient plans while hiding storage details |
| Aggregation and transformation | Complex operations without worrying about storage |
| Data integration | Different sources abstracted into one common model (data warehousing) |
| Ease of maintenance | Modular, incremental changes without breaking existing functionality |
` },
        { t: 'match', who: 'grant', prompt: 'Which benefit of abstraction is at work in each case?', pairs: [
          ['The DBA moves a table to a faster disk and every query still works', 'Data independence'],
          ['Analysts write SQL without knowing how rows are stored or indexed', 'Simplified data access'],
          ['The same SQL application runs on Oracle and on PostgreSQL', 'Portability'],
          ['Clerks may read balances but only managers may update them', 'Security and access control'],
          ['The DBMS chooses to use an index rather than scan every page, unasked', 'Query optimization'],
          ['Sales, HR and stock systems are combined into one warehouse model', 'Data integration'],
        ], explain: 'Each benefit comes from hiding the physical details behind a logical layer.' },
        { t: 'multi', who: 'juno', prompt: 'Thanks to data independence, which changes should **not** force application programs to be rewritten? Select all.', options: ['Moving the data files to a new disk', 'Changing the file organisation or adding an index', 'Changing the order in which records are stored', 'Deleting a column that the application reads'], answer: [0, 1, 2],
          explain: 'Codd’s goal was that programs are unaffected by changes to file organisation, record order and access paths. Dropping a column the program uses changes the logical structure the program depends on.' },
        { t: 'relic', title: 'Bachman’s Integrated Data Store', year: '1960s', text: 'At General Electric in the early 1960s, Charles Bachman built the **Integrated Data Store (IDS)**, one of the first database management systems: shared data managed by software rather than by each program. Bachman received the **1973 Turing Award**.' },
      ],
    },
    {
      id: 'r1-2-3', title: 'Bits, Bytes and Big Vaults', goal: 'Read storage units and name the major database operations', scene: 'vault',
      beats: [
        { t: 'say', who: 'juno', text: 'The Keeper’s drawers are labelled in units I have never seen. "Nibble"? Is that a snack?' },
        { t: 'say', who: 'grant', text: 'Storage units, Juno. A **bit** is 0 or 1. A **nibble** is 4 bits. A **byte** is 8 bits. After that, every step multiplies by **1,024**.' },
        { t: 'journal', title: 'Units of storage (powers of two)', md: `
| Unit | Size |
|---|---|
| bit | 0 or 1 |
| nibble | 4 bits |
| byte | 8 bits |
| kilobyte (KB) | 1,024 bytes = 2^10 |
| megabyte (MB) | 1,024 KB = 2^20 bytes |
| gigabyte (GB) | 2^30 bytes |
| terabyte (TB) | 2^40 bytes |
| petabyte (PB) | 2^50 bytes |
| exabyte (EB) | 2^60 bytes |
| zettabyte (ZB) | 2^70 bytes |

The binary-prefixed names (KiB, MiB, GiB…) make the 1,024 meaning explicit.
` },
        { t: 'order', who: 'grant', prompt: 'Order the drawers from smallest unit to largest.', items: ['bit', 'nibble', 'byte', 'kilobyte (KB)', 'megabyte (MB)', 'gigabyte (GB)', 'terabyte (TB)', 'petabyte (PB)'], explain: 'bit < nibble (4 bits) < byte (8 bits), then each step up multiplies by 1,024: KB, MB, GB, TB, PB, EB, ZB.' },
        { t: 'num', who: 'juno', prompt: 'Using the lecture’s powers of two, how many **bytes** are in **1 MB**?', answer: 1048576, explain: '1 MB = 1,024 × 1,024 bytes = 2^20 = 1,048,576 bytes.' },
        { t: 'say', who: 'grant', text: 'The Keeper understands requests. The lecture’s list of **major database operations** is long, and you will meet every one in this course.' },
        { t: 'journal', title: 'Major database operations', md: `
- Create database, create table
- **INSERT**, **UPDATE**, **DELETE**
- Query with **SELECT** (WHERE, JOIN, GROUP BY, ORDER BY)
- Indexing
- Transaction management: **BEGIN TRANSACTION, COMMIT, ROLLBACK**
- Integrity constraints: primary, unique, foreign and check
- Joins; aggregate functions (SUM, AVG, COUNT, MIN, MAX); grouping; sorting
- Backup and restore; security management
- Optimization; maintenance (updating statistics, monitoring health)
- Import and export
` },
        { t: 'sort', who: 'juno', prompt: 'Sort these requests by what they do.', bins: ['Changes data', 'Retrieves data', 'Transaction control'], items: [
          { text: 'INSERT a new branch', bin: 0 },
          { text: 'UPDATE a salary', bin: 0 },
          { text: 'DELETE a viewing', bin: 0 },
          { text: 'SELECT branches ORDER BY city', bin: 1 },
          { text: 'COUNT the properties per branch', bin: 1 },
          { text: 'BEGIN TRANSACTION', bin: 2 },
          { text: 'COMMIT', bin: 2 },
          { text: 'ROLLBACK', bin: 2 },
        ], explain: 'INSERT, UPDATE and DELETE change stored data; SELECT (with aggregates like COUNT) retrieves it; BEGIN, COMMIT and ROLLBACK control transactions.' },
        { t: 'say', who: 'grant', text: 'The Keeper speaks SQL. It is the DreamHome property archive in there, and it will only open the next door if you ask properly.' },
        { t: 'sql', who: 'juno', prompt: 'Ask the Keeper for every **branchNo** and **city** in the Branch table, sorted by city and then by branchNo.', dataset: 'dreamhome', starter: 'SELECT ', solution: 'SELECT branchNo, city FROM Branch ORDER BY city, branchNo;', ordered: true,
          hint: 'SELECT the two columns FROM Branch, then ORDER BY city, branchNo.',
          explain: 'The Keeper fetched it without you knowing a single thing about drawers, files or indexes. That is abstraction in action.' },
        { t: 'say', who: 'rook', text: 'The next door is opening. Doc, there is an engine room down here.' },
      ],
    },
  ],
}
export default level
