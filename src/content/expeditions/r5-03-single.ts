import type { Level, TableData } from '../../expedition/types'

const BOOK: TableData = {
  caption: 'Book: an unordered file, records in file order',
  head: ['BookId', 'BookName', 'Edition'],
  rows: [
    ['ROB7600', 'Database Systems: Design, Implementation, and Management', 5],
    ['ADM3713', 'Modern Database Management', 7],
    ['OSB14565', 'Oracle Database 10g: A Beginner’s Guide', 1],
    ['ELM1074', 'Fundamentals of Database Systems', 4],
    ['HMN8660', 'Building Electronic Commerce with Web Database Constructions', null],
  ],
}

const BOOK_INDEX: TableData = {
  caption: 'The BookId index (conceptual): entries kept in sorted order on BookId',
  head: ['BookId (key value)', 'Record pointer'],
  rows: [
    ['ADM3713', 'row 2'],
    ['ELM1074', 'row 4'],
    ['HMN8660', 'row 5'],
    ['OSB14565', 'row 3'],
    ['ROB7600', 'row 1'],
  ],
}

const level: Level = {
  id: 'x-r5-single', realm: 'r5', order: 3, lesson: 'r5-single', topic: 'single-access',
  title: 'Single-table access: linear search vs index search',
  summary: 'Why disk reads dominate query time, linear search on unique and non-unique fields, index search with SEEK through a B+ tree, and the price every index charges on INSERT, UPDATE and DELETE.',
  sublevels: [
    {
      id: 'r5-3-1', title: 'The Unsorted Shelves', goal: 'Explain why disk reads dominate query time and run a linear search on unique and non-unique fields', scene: 'observatory',
      beats: [
        { t: 'scene', scene: 'observatory', caption: 'THE CLEMENTINUM, BAROQUE LIBRARY HALL · 11:02 PM' },
        { t: 'narrate', text: 'The tunnel ends beneath the Clementinum, the old Jesuit college beside the Charles Bridge. Upstairs, the Baroque Library Hall, opened in 1722, glows with gilded shelves, a painted ceiling and a row of antique globes.' },
        { t: 'say', who: 'juno', text: 'The Order bricked a terminal into the end shelf. One table, five books, and a warning label: UNORDERED FILE. The records are not sorted on any field.' },
        { t: 'say', who: 'rook', text: 'Five books. I could read them all before Vane finishes a sentence.' },
        { t: 'say', who: 'grant', text: 'Five, yes. The Order’s real ledgers hold millions. Every SQL query is translated into low-level READ operations on disk, and disk reads are one of the major contributors to query time.' },
        { t: 'choice', who: 'grant', prompt: 'So why does the query processor bother choosing a **data access method** at all?', options: [
          { text: 'A query becomes low-level READs from disk, and read time is one of the major contributors to query time, so it picks the most efficient method', correct: true, reply: 'Exactly. Several access methods can fetch the same records; the query processor wants the one that needs the least reading.' },
          { text: 'Because SQL cannot run until the table has been sorted', reply: 'The Book file is unordered and SQL still runs on it. Sorting is not required; reading efficiently is the goal.' },
          { text: 'To decide which rows belong in the answer', reply: 'Every access method returns the same rows. The method changes the cost, not the result.' },
          { text: 'Because each access method understands a different query language', reply: 'All the methods serve the same SQL query. They differ in how many READs they need.' },
        ] },
        { t: 'journal', title: 'Single-table access and linear search', md: `
## Why access methods matter
A submitted SQL query is translated into **low-level READ operations** that retrieve data from disk. The time taken for these READs is **one of the major contributors** to query processing time, so the query processor selects the **most efficient data access method**. For a query on a **single table**, the two principal methods are:

1. **Linear search (file scan)**: read records sequentially from the beginning of the file until the matching records are found.
2. **Index search**: use an auxiliary index structure to locate the required record without scanning every row.

## Linear search on an unordered file
The Book file is stored as an **unordered file**: its records are not sorted on any field. Read each record from the start of the file and check the BookId column.

| BookId | BookName | Edition |
|---|---|---|
| ROB7600 | Database Systems: Design, Implementation, and Management | 5 |
| ADM3713 | Modern Database Management | 7 |
| OSB14565 | Oracle Database 10g: A Beginner’s Guide | 1 |
| ELM1074 | Fundamentals of Database Systems | 4 |
| HMN8660 | Building Electronic Commerce with Web Database Constructions | – |

\`\`\`text
WHILE NOT EOF(BookFile) DO
  Bookrec = READ(BookFile)
  IF Bookrec.BookId = 'ADM3713' THEN
    OUTPUT Bookrec.BookName
    STOP          // BookId is unique
  END IF
END WHILE
\`\`\`

- On a **unique** field such as BookId, **terminate the search once a match is found**. ADM3713 is the 2nd record, so the scan reads **2** records.
- On a **non-unique** field such as Edition, **continue through the file** to find every matching value.
` },
        { t: 'num', who: 'grant', prompt: 'Run the scan. Search the unordered Book file for BookId = **ADM3713**. BookId is unique. How many records are read?', visual: { kind: 'table', table: BOOK }, answer: 2, unit: 'records',
          explain: 'Record 1 is ROB7600: no match, read on. Record 2 is ADM3713: match. Output Modern Database Management and stop, because a unique BookId cannot appear twice. 2 reads.' },
        { t: 'num', who: 'juno', prompt: 'Now the Order wants every book with **Edition = 4**. How many records must the scan read?', visual: { kind: 'table', table: BOOK }, answer: 5, unit: 'records',
          explain: 'ELM1074, the 4th record, matches, but Edition is not unique, so another 4th edition could follow. The scan continues to the end of the file: all 5 records. A search that finds nothing reads the whole file too, even on a unique field.' },
        { t: 'say', who: 'vane', text: 'Wasteful. My scanner stops at the first match on any column. Look: every edition in that file appears exactly once.' },
        { t: 'choice', who: 'grant', prompt: 'Every edition in this sample does appear once. Why is stopping at the first Edition match still wrong?', options: [
          { text: 'Edition is not a unique field: other books with the same edition may come later in the file, and only a unique field lets the scan stop at the first match', correct: true, reply: 'Right. An instance cannot prove uniqueness: a second 5th edition could be shelved tomorrow. Only a field that is unique by meaning, like BookId, lets the scan stop early.' },
          { text: 'It is not wrong: the sample shows that editions never repeat', reply: 'A sample can disprove uniqueness, never prove it. Edition is not unique by meaning, so the scan must read the whole file.' },
          { text: 'Stopping early makes the scan read more records', reply: 'It reads fewer records, and that is the danger: it can stop before it reaches other matching rows.' },
          { text: 'Linear search only works on unique fields', reply: 'Linear search works on any field. On a non-unique one it simply has to read through the entire file.' },
        ] },
        { t: 'order', who: 'archivist', prompt: 'Rebuild the scan that found ADM3713, Seeker. Put its lines in order.', items: [
          'WHILE NOT EOF(BookFile) DO',
          'Bookrec = READ(BookFile)',
          "IF Bookrec.BookId = 'ADM3713' THEN",
          'OUTPUT Bookrec.BookName',
          'STOP, because BookId is unique',
          'END IF, then END WHILE',
        ], explain: 'Loop until end of file, read the next record, test its BookId, and on a match output the name and stop. The STOP is only allowed because BookId is unique; for a non-unique field, remove it and read on to the end.' },
        { t: 'relic', title: 'IBM’s RAMAC disk', year: '1956', text: 'In 1956 IBM introduced the **305 RAMAC** (Random Access Method of Accounting and Control). Its **IBM 350 disk unit** stacked fifty 24-inch platters holding about five million characters, and an access arm could reach any record directly instead of winding through a tape from the start. Every access method in this chamber assumes a disk like it.' },
        { t: 'say', who: 'archivist', text: 'Reading every record is honest, Seeker, but slow. The Jesuits kept a better way to find a book. Follow the catalogue.' },
      ],
    },
    {
      id: 'r5-3-2', title: 'The Catalogue', goal: 'Use an index: sorted key and pointer entries, a B+ tree searched from root to leaf, a primary index, and SEEK', scene: 'observatory',
      beats: [
        { t: 'scene', scene: 'observatory', caption: 'THE CLEMENTINUM, THE CATALOGUE CABINET · 11:09 PM' },
        { t: 'narrate', text: 'Behind the librarian’s desk stands a cabinet of tiny drawers. Each card holds just two things: a BookId, and the place on the shelf where that book lives. The cards are in alphabetical order.' },
        { t: 'say', who: 'grant', text: 'That cabinet is an index: a separate structure of key values and pointers to rows. To find a book, you search the index instead of reading every record on the shelves.' },
        { t: 'journal', title: 'Index search', md: `
:::def Index
An **index** is a data structure that provides **quick lookup** of data in **one or more columns** of a table.
:::

The Book table can have an index on **BookId**. It is a **separate structure** containing values and **pointers** to the rows of the Book file. Conceptually, each entry holds a **key value** and a **record pointer**, and the entries are kept in **sorted order** on the indexed column:

| BookId (key value) | Record pointer |
|---|---|
| ADM3713 | row 2 |
| ELM1074 | row 4 |
| HMN8660 | row 5 |
| OSB14565 | row 3 |
| ROB7600 | row 1 |

## Why large indexes are trees
Large indexes are **not** normally stored as simple sequential lists: a big list becomes expensive to search, and keeping it in sorted order as entries are inserted is expensive to maintain. **Most indexes are organised as tree structures**, so a lookup **branches from the root to a leaf**. A common one is the **B+ tree**, whose structural rules keep the tree **wide and relatively shallow**, reducing the number of levels visited during a lookup.

If the index is on a **unique** field such as BookId, it is referred to here as a **primary index**.

## SEEK
The index-search method uses a generic operation called **SEEK**, which needs three parameters: the **table name**, the **indexed column** and the **search value**.

\`\`\`text
Bookrec = SEEK(Book, BookId, 'ADM3713')
\`\`\`

SEEK searches the index for the required value and **returns a pointer** to the Book record. That record is then **read directly**.
` },
        { t: 'match', who: 'juno', prompt: "Juno chalks the call on the cabinet: SEEK(Book, BookId, 'ADM3713'). Match each part to its role.", pairs: [
          ['Book', 'The table name'],
          ['BookId', 'The indexed column'],
          ["'ADM3713'", 'The search value'],
          ['What SEEK returns', 'A pointer to the matching Book record'],
        ], explain: 'SEEK takes the table, the indexed column and the value to find. It searches the index, returns a pointer, and that record is read directly.' },
        { t: 'pick', who: 'juno', prompt: "SEEK(Book, BookId, 'OSB14565'). Click the index entry that SEEK lands on.", table: BOOK_INDEX, mode: 'rows', answer: [3],
          explain: 'The entries are sorted on BookId, so OSB14565 is quick to locate. Its pointer, row 3, sends the read straight to the 3rd record of the Book file: Oracle Database 10g: A Beginner’s Guide. No other Book record is read.' },
        { t: 'say', who: 'juno', text: 'The cabinet is the friendly version. The Order’s real index is a B+ tree of call numbers, one page per node. At each page, compare the key with the separators: smaller goes left, equal or greater goes right.' },
        { t: 'path', who: 'archivist', prompt: 'The Order’s call-number index is a B+ tree. Find call number **27**: click each page the search reads, from the root down to the leaf.', tree: { m: 4, preset: 'after8' }, key: 27,
          explain: 'Root [17]: 27 is at least 17, so go right. Page [24 | 30]: 24 ≤ 27 < 30, so take the middle pointer. Leaf [24 | 27 | 29] holds 27, and its pointer locates the record. Three page reads find one key among 17 spread over 6 leaves: wide and shallow.' },
        { t: 'choice', who: 'grant', prompt: 'Why are large indexes organised as trees such as B+ trees rather than as sequential lists?', options: [
          { text: 'A big sorted list is expensive to search and to keep sorted as it grows; a wide, shallow tree keeps each lookup to a few levels', correct: true, reply: 'Yes. The B+ tree’s rules keep it wide and not too deep, so a lookup visits only a few pages, and inserting does not mean recreating a sorted list.' },
          { text: 'Trees take less disk space than lists', reply: 'Space is not the reason. The point is fast searching and maintenance as the file grows.' },
          { text: 'Trees remove the need for a primary key', reply: 'Indexes and keys are separate ideas. The primary key still identifies each row.' },
          { text: 'SQL can only use tree-shaped indexes', reply: 'SQL says nothing about the shape of an index. Trees are chosen for search speed and maintenance.' },
        ] },
        { t: 'fill', who: 'archivist', prompt: 'An index on a **unique** field such as BookId is referred to as a ______ index.', accept: ['primary', 'primary index', 'a primary index'], placeholder: 'One word',
          explain: 'A primary index. BookId identifies exactly one book, so a SEEK on it finds at most one entry.' },
        { t: 'say', who: 'archivist', text: 'An index is a gift, Seeker. But every gift the Order ever gave carried a price. Climb the tower and read the bill.' },
      ],
    },
    {
      id: 'r5-3-3', title: 'Every Index Has a Price', goal: 'Weigh faster SELECTs against slower INSERT, UPDATE and DELETE, and see the indexes a DBMS keeps', scene: 'observatory', topic: 'indexes',
      beats: [
        { t: 'scene', scene: 'observatory', caption: 'THE CLEMENTINUM, ASTRONOMICAL TOWER · 11:18 PM' },
        { t: 'narrate', text: 'At the top of the Astronomical Tower, where Prague’s weather has been written down every day since 1775, Silas Vane is typing furiously into the Order’s ledger terminal.' },
        { t: 'say', who: 'vane', text: 'If one index makes a query fast, a hundred make every query fast. I have indexed every column in the Order’s ledger. You are welcome.' },
        { t: 'say', who: 'juno', text: 'Uh, Grant? That ledger takes a thousand new entries a minute, and every insert just slowed to a crawl.' },
        { t: 'say', who: 'grant', text: 'Of course it did. Every index is a separate structure the DBMS must keep up to date. Rook, here is the bill Silas forgot to read.' },
        { t: 'journal', title: 'The price of indexes', md: `
- Indexes are **created and maintained by the DBMS**, which **automatically creates an index on the primary key** of each table.
- Users can specify **additional indexes** with the SQL **CREATE INDEX** statement, for example:

\`\`\`sql
CREATE INDEX idx_book_name ON Book(BookName);
\`\`\`

- A table may have **several indexes**. In an extreme case, every column may be indexed: the Book table could have three separate indexes, on **BookId**, **BookName** and **Edition**.

## Indexes cost work on INSERT, UPDATE and DELETE
The DBMS must maintain index entries whenever indexed data changes:

- **INSERT** or **DELETE** a row: the system must insert or delete entries in **every index on the table**.
- **UPDATE** a column: the system must maintain **every index on the columns being updated**.

| Read benefit | Write cost |
|---|---|
| Fast lookup paths | More structures to maintain |
| Less table scanning | Additional I/O and CPU |
| Lower SELECT latency | Slower modifications |

:::key Index design
Many indexes can **speed up SELECT** statements but **slow down INSERT, UPDATE and DELETE**. Index design balances **read performance** against **write-maintenance cost**.
:::
` },
        { t: 'multi', who: 'grant', prompt: 'Which operations become **more expensive** as Vane piles indexes onto a table? Select all.', options: ['INSERT a new row', 'DELETE a row', 'UPDATE a column that has an index on it', 'UPDATE a column that has no index on it', 'SELECT with a WHERE condition on an indexed column'], answer: [0, 1, 2],
          explain: 'Inserts and deletes must change every index on the table, and updating an indexed column means maintaining that index. Updating an unindexed column touches no index, and SELECTs benefit from indexes rather than paying for them.' },
        { t: 'num', who: 'juno', prompt: 'Vane’s Book table now has three indexes: on BookId, BookName and Edition. One new book is inserted. How many index structures must be updated, on top of the table itself?', answer: 3, unit: 'indexes',
          explain: 'An INSERT must add an entry to every index on the table: BookId, BookName and Edition. One new row means four structures written in all.' },
        { t: 'say', who: 'juno', text: 'Hang on. If the DBMS builds the primary key index by itself, the archive’s optimizer should already be using one on Staff. SQLite shows its plan if you ask: EXPLAIN QUERY PLAN.' },
        { t: 'sql', who: 'juno', prompt: "Ask the archive’s optimizer how it will find staff member **SG14**: put **EXPLAIN QUERY PLAN** in front of the query and submit. Then read the **detail** column.", dataset: 'dreamhome',
          starter: "SELECT fName, lName FROM Staff WHERE staffNo = 'SG14';",
          solution: "EXPLAIN QUERY PLAN SELECT fName, lName FROM Staff WHERE staffNo = 'SG14';",
          hint: 'Type EXPLAIN QUERY PLAN, then the SELECT, as one statement.',
          explain: 'The detail says SEARCH Staff USING INDEX sqlite_autoindex_Staff_1 (staffNo=?). SEARCH means an index search; a SCAN would be a linear search. Nobody typed CREATE INDEX: the DBMS created that index automatically for the primary key, staffNo.' },
        { t: 'show', who: 'juno', text: 'The same question for position, a column with no index. The plan is a full scan: a linear search.', visual: { kind: 'code', lang: 'text', code: "EXPLAIN QUERY PLAN\nSELECT fName, lName FROM Staff WHERE position = 'Manager';\n\ndetail: SCAN Staff" } },
        { t: 'sql', who: 'grant', prompt: 'Add an index of your own. Create an index called **idx_staff_position** on **Staff(position)**, then list the **name** of every index on the Staff table from sqlite_master.', dataset: 'dreamhome',
          starter: "CREATE INDEX ___ ON Staff(position);\nSELECT name FROM sqlite_master WHERE type = 'index' AND tbl_name = 'Staff';",
          solution: "CREATE INDEX idx_staff_position ON Staff(position); SELECT name FROM sqlite_master WHERE type = 'index' AND tbl_name = 'Staff';",
          hint: 'Replace ___ with idx_staff_position and submit both statements.',
          explain: 'Two indexes: sqlite_autoindex_Staff_1, which the DBMS created for the primary key, and idx_staff_position, which you created. The Manager query can now SEARCH instead of SCAN, and every INSERT or DELETE on Staff must now maintain both.',
          after: { kind: 'code', lang: 'text', code: "EXPLAIN QUERY PLAN\nSELECT fName, lName FROM Staff WHERE position = 'Manager';\n\nbefore the index:  SCAN Staff\nafter the index:   SEARCH Staff USING INDEX idx_staff_position (position=?)" } },
        { t: 'choice', who: 'archivist', timer: 15, prompt: 'The Order’s ledger takes a thousand inserts a minute, and almost nobody searches it by Edition. What do you do with Vane’s index on Edition?', options: [
          { text: 'Drop it: it slows every insert and delete, and few SELECTs gain from it', correct: true, reply: 'Dropped, and the inserts speed up at once. An index earns its place only where the reads it speeds up outweigh the writes that maintain it.' },
          { text: 'Keep it: indexes only ever make things faster', reply: 'Only reads get faster. Every INSERT, DELETE and update of Edition pays to maintain that index.' },
          { text: 'Add an index on every remaining column to balance it out', reply: 'More indexes mean more structures to maintain on every insert. That makes the crawl worse.' },
          { text: 'Nothing: index maintenance is free, because the DBMS does it automatically', reply: 'Automatic is not free. The DBMS does the work, with additional I/O and CPU on every modification.' },
        ] },
        { t: 'say', who: 'archivist', text: 'One table, searched well. But the last door joins two ledgers, Seeker, and the great gear turns at midnight.' },
        { t: 'narrate', text: 'Vane pockets a brass key from the terminal and is gone down the tower stairs. Across the rooftops, the Old Town Hall tower glows. Half past eleven.' },
      ],
    },
  ],
}
export default level
