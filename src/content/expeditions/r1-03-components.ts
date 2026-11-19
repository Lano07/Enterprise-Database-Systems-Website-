import type { Level } from '../../expedition/types'

const level: Level = {
  id: 'x-r1-components', realm: 'r1', order: 3, lesson: 'r1-components', topic: 'components',
  title: 'DBMS functions and components',
  summary: 'The seven DBMS functions, the architecture of managers and storage, and data vs metadata vs index.',
  sublevels: [
    {
      id: 'r1-3-1', title: 'Seven Duties of the Keeper', goal: 'Separate functions from components and name all seven functions', scene: 'vault',
      beats: [
        { t: 'scene', scene: 'vault', caption: 'THE KEEPER’S ENGINE ROOM' },
        { t: 'narrate', text: 'Seven brass dials ring the Keeper’s core, each engraved with a duty. Beneath them, three great engines turn in the dark.' },
        { t: 'say', who: 'grant', text: 'There are two ways to describe any DBMS. **Functions** are *responsibilities*: what it must do. **Components** are *parts*: which pieces actually do the work.' },
        { t: 'say', who: 'juno', text: 'And it is many-to-many: one function can depend on several components, and one component can support several functions.' },
        { t: 'journal', title: 'Functions vs components, and the seven functions', md: `
| View | Question it answers | Examples |
|---|---|---|
| **Functions** | What responsibilities must the DBMS fulfil? | Query processing, security management, backup and recovery |
| **Components** | Which parts of the system do the work? | Query Processor, Storage Manager, Transaction Manager |

1. **Data Dictionary Management**: stores the schema and other metadata; supports constraint validation and application views.
2. **Data Storage Management**: organises physical storage and files; creates and maintains indexes.
3. **Query Processing**: converts a high-level request into an access plan that retrieves the data.
4. **Multi-user Access Control**: coordinates simultaneous use so concurrent transactions don’t interfere.
5. **Back up and Recovery Management**: routine backups plus log-based recovery after failures.
6. **Security Management**: which users may access which data and perform which operations (read, add, delete, modify).
7. **Database Communication Interface**: accepts requests through network-facing interfaces: forms, browser access, HTML reports.
` },
        { t: 'sort', who: 'grant', prompt: 'Each dial or engine bears a name. Is it a **function** or a **component**? Watch the wording.', bins: ['Function (responsibility)', 'Component (part)'], items: [
          { text: 'Query Processing', bin: 0 },
          { text: 'Query Processor', bin: 1 },
          { text: 'Security Management', bin: 0 },
          { text: 'Storage Manager', bin: 1 },
          { text: 'Back up and Recovery Management', bin: 0 },
          { text: 'Transaction Manager', bin: 1 },
          { text: 'Multi-user Access Control', bin: 0 },
          { text: 'Buffer Manager', bin: 1 },
        ], explain: 'Responsibilities end in words like Management, Processing and Control. Parts are the Managers and the Processor. "Query Processing" is the function; the "Query Processor" is the component that performs it.' },
        { t: 'match', who: 'juno', prompt: 'Match each function to its duty.', pairs: [
          ['Data Dictionary Management', 'Stores the schema and other metadata'],
          ['Data Storage Management', 'Organises physical files and maintains indexes'],
          ['Query Processing', 'Turns a high-level request into an access plan'],
          ['Multi-user Access Control', 'Stops concurrent transactions interfering'],
          ['Back up and Recovery Management', 'Routine backups plus log-based recovery'],
          ['Security Management', 'Decides who may read, add, delete or modify which data'],
          ['Database Communication Interface', 'Accepts requests through forms, browsers and reports'],
        ], explain: 'Those are the seven functions from the DBMS Functions and Components lecture.' },
        { t: 'choice', who: 'grant', prompt: 'Two authorised tellers try to withdraw from the same account at the same instant. One is made to wait. Which function made them wait?', options: [
          { text: 'Security Management', reply: 'Both tellers are authorised, so security has already said yes. Security asks *whether* a user may perform an operation.' },
          { text: 'Multi-user Access Control', correct: true, reply: 'Yes. It decides *how* permitted concurrent operations proceed without interfering, using the Transaction Manager.' },
          { text: 'Database Communication Interface', reply: 'That accepts requests from forms and browsers. It does not coordinate concurrent work.' },
        ] },
      ],
    },
    {
      id: 'r1-3-2', title: 'The Engine Room', goal: 'Trace a request through the Query Processor, Storage Manager and Transaction Manager', scene: 'vault',
      beats: [
        { t: 'say', who: 'grant', text: 'Three kinds of request come in at the top: **schema modifications**, **queries** and **updates**. Every one of them goes to the same engine first: the **Query Processor**, also called the **Query Manager**.' },
        { t: 'say', who: 'juno', text: 'The Query Processor parses and optimizes, then turns the request into a sequence of requests for stored data, and hands those to the **Storage Manager**.' },
        { t: 'say', who: 'grant', text: 'The Storage Manager has two helpers. The **File Manager** tracks where files live on disk and obtains blocks. The **Buffer Manager** manages pages in main memory: it gets blocks through the File Manager and decides which stay resident and which are reused.' },
        { t: 'say', who: 'juno', text: 'Then the **Transaction Manager** groups queries and modifications into transactions. It coordinates concurrent work with the Query Manager, and works with the Storage Manager to log changes for recovery.' },
        { t: 'journal', title: 'The architecture', md: `
| Component | Role |
|---|---|
| **Query Processor / Query Manager** | Parses and optimizes; turns a high-level request into a sequence of requests for stored data. Handles retrieval **and** data/metadata changes. |
| **Storage Manager** | Obtains and modifies information in storage. Contains the **File Manager** (tracks file locations on disk, obtains blocks) and the **Buffer Manager** (manages main-memory pages: obtains blocks via the File Manager, decides residency and reuse). |
| **Transaction Manager** | Groups queries and modifications into transactions; coordinates concurrent work with the Query Manager; works with the Storage Manager to log changes for recovery. |
| **Storage** | Holds **data** and **metadata** (and indexes). |

Schema modifications, queries and updates → **Query Processor** → **Storage Manager** (Buffer Manager ↔ File Manager) → **Storage**.
` },
        { t: 'order', who: 'grant', prompt: 'A clerk asks for the balance of account 4411. Put the journey in order.', items: [
          'The query arrives at the Query Processor',
          'The Query Processor parses and optimizes it into requests for stored data',
          'The Storage Manager receives those requests',
          'The Buffer Manager checks main memory and, if the page is missing, asks the File Manager',
          'The File Manager locates the block on disk and obtains it',
          'The balance is returned to the clerk',
        ], explain: 'Request → Query Processor → Storage Manager → Buffer Manager → File Manager → disk, and the result flows back up.' },
        { t: 'match', who: 'juno', prompt: 'Match each part of the engine to its job.', pairs: [
          ['Query Processor', 'Parses, optimizes and plans the request'],
          ['Storage Manager', 'Obtains and modifies information in storage'],
          ['File Manager', 'Tracks file locations on disk and obtains blocks'],
          ['Buffer Manager', 'Decides which pages stay in main memory'],
          ['Transaction Manager', 'Groups work into transactions and logs changes for recovery'],
          ['Storage', 'Holds data, metadata and indexes'],
        ], explain: 'The Storage Manager contains the File Manager and the Buffer Manager; the Transaction Manager works alongside the Query and Storage Managers.' },
        { t: 'relic', title: 'IBM System R', year: '1974–1979', text: 'At IBM’s San Jose research lab, the **System R** project proved that Codd’s relational model could run fast. It introduced **SEQUEL**, the language that became **SQL**, and pioneered **cost-based query optimization**: the Query Processor choosing the cheapest plan for you.' },
      ],
    },
    {
      id: 'r1-3-3', title: 'Data, Metadata and the Index', goal: 'Tell data from metadata and classify every request', scene: 'vault',
      beats: [
        { t: 'say', who: 'grant', text: 'The Keeper’s drawers hold three different things, and examiners love to mix them up.' },
        { t: 'journal', title: 'Data, metadata, index and request types', md: `
In the account-number example:

- **Data**: the actual account numbers and balances.
- **Metadata**: describes the relation, the attribute types, and which attributes are indexed.
- **Index**: the stored lookup structure. Its *description* is metadata.

To classify a request, ask what it touches:

| Request | Does what? | Example |
|---|---|---|
| **Schema modification** | Changes the database *description* | ALTER TABLE … ADD a column |
| **Query** | *Retrieves* information | Find the balance of account 4411 |
| **Update** | *Changes stored values* (insert, delete, change) | Delete the row for account 9001 |
` },
        { t: 'sort', who: 'juno', prompt: 'Sort the contents of the drawer.', bins: ['Data', 'Metadata', 'Index'], items: [
          { text: 'The balance 1,250.00 for account 4411', bin: 0 },
          { text: 'The account number 4411', bin: 0 },
          { text: 'accountNo is of type CHAR(10)', bin: 1 },
          { text: 'accountNo has an index on it', bin: 1 },
          { text: 'The relation is named Account', bin: 1 },
          { text: 'The B+ tree pages that map account numbers to rows', bin: 2 },
        ], explain: 'Values are data; descriptions of the data (names, types, which attributes are indexed) are metadata; the lookup structure itself is the index.' },
        { t: 'sort', who: 'grant', prompt: 'Classify each request that reaches the Query Processor.', bins: ['Schema modification', 'Query', 'Update'], items: [
          { text: 'ALTER TABLE Account ADD email VARCHAR(50)', bin: 0 },
          { text: 'CREATE TABLE Branch (…)', bin: 0 },
          { text: 'Find the balance of account 4411', bin: 1 },
          { text: 'List every account opened in 2024', bin: 1 },
          { text: 'Delete the row for account 9001', bin: 2 },
          { text: 'Change the balance of account 4411 to 900', bin: 2 },
          { text: 'Insert a new account', bin: 2 },
        ], explain: 'Changing the description is a schema modification, retrieving is a query, and changing stored values (insert, delete, change) is an update.' },
        { t: 'say', who: 'juno', text: 'The introduction lecture also gives the full component line-up. You will meet every one of these again.' },
        { t: 'journal', title: 'The full component list', md: `
DDL, DML, Database Engine, Query Processor, Storage Manager, Transaction Manager (ACID), Concurrency Control, Security and Authorization, Backup and Recovery Manager, Query Optimizer, **Data Dictionary / Metadata Repository**, Logging and Monitoring, Utilities and Tools, and an API.
` },
        { t: 'choice', who: 'grant', prompt: 'Where does the DBMS keep the definition of every table, column type and constraint?', options: [
          { text: 'In the Data Dictionary / Metadata Repository', correct: true, reply: 'Yes. The data dictionary stores the schema and other metadata, which the DBMS uses to validate constraints and support views.' },
          { text: 'In the Buffer Manager', reply: 'The Buffer Manager manages pages in main memory. It does not own the schema.' },
          { text: 'In the transaction log', reply: 'The log records changes for recovery, not the definitions of tables.' },
          { text: 'Inside each index', reply: 'An index is a lookup structure over data values. Its description lives in the metadata.' },
        ] },
        { t: 'narrate', text: 'The seven dials click into place. A blue light flickers above the core and resolves into a robed, translucent figure.' },
        { t: 'say', who: 'archivist', text: 'You understand the Keeper. Few do. Then learn what it was built to hold, and the language it was built upon.' },
      ],
    },
  ],
}
export default level
