import type { Level, TableData } from '../../expedition/types'

const BRANCH: TableData = {
  caption: 'Branch',
  head: ['branchNo', 'street', 'city', 'postcode'],
  rows: [
    ['B005', '22 Deer Rd', 'London', 'SW1 4EH'],
    ['B007', '16 Argyll St', 'Aberdeen', 'AB2 3SU'],
    ['B003', '163 Main St', 'Glasgow', 'G11 9QX'],
    ['B004', '32 Manse Rd', 'Bristol', 'BS99 1NZ'],
    ['B002', '56 Clover Dr', 'London', 'NW10 6EU'],
  ],
}

const level: Level = {
  id: 'x-r1-relational', realm: 'r1', order: 5, lesson: 'r1-relational', topic: 'relational',
  title: 'The relational model',
  summary: 'Codd’s model and objectives, relations, attributes, domains, tuples, degree and cardinality, and the properties of a relation.',
  sublevels: [
    {
      id: 'r1-5-1', title: 'Codd’s Cipher', goal: 'State Codd’s objectives and the three components of the relational model', scene: 'vault',
      beats: [
        { t: 'scene', scene: 'vault', caption: 'THE KEEPER’S CORE' },
        { t: 'say', who: 'archivist', text: 'The Keeper was built on a single idea, written by a quiet mathematician in nineteen seventy. Speak its parts, Seeker, and the core will open.' },
        { t: 'say', who: 'grant', text: 'Edgar F. Codd. The **relational model**. Every RDBMS you will ever touch, Oracle, MySQL, PostgreSQL, comes from that one paper. It made relational systems the **second generation** of DBMSs.' },
        { t: 'relic', title: 'Codd’s 1970 paper', year: '1970', text: 'E. F. Codd of IBM published **“A Relational Model of Data for Large Shared Data Banks”** in *Communications of the ACM* in June 1970. Instead of programs following pointers from record to record, all data would sit in simple **relations** queried by their values. Codd received the **1981 Turing Award**.' },
        { t: 'journal', title: 'Codd’s relational model', md: `
All data is logically structured in **relations (tables)**. Each relation has a name and named **attributes (columns)**; each **tuple (row)** holds one value per attribute.

**Codd’s objectives**
1. A high degree of **data independence**: programs are not affected by changes to file organisation, record order or access paths.
2. A sound basis for dealing with **semantics, consistency and redundancy** (normalized relations).
3. Enabling **set-oriented** data manipulation languages.

**Three components of the model**
- A collection of **data object types**: the logical data structure.
- A collection of general **integrity rules**: data integrity.
- A collection of **operators**: data manipulation.
` },
        { t: 'multi', who: 'archivist', prompt: 'Which were Codd’s objectives for the relational model? Select all.', options: ['A high degree of data independence', 'A sound basis for semantics, consistency and redundancy (normalized relations)', 'Enabling set-oriented data manipulation languages', 'Storing data as pointer-linked chains of records', 'Making programmers specify record order and access paths'], answer: [0, 1, 2],
          explain: 'Codd wanted independence from storage details, a sound basis for consistency and redundancy, and set-oriented languages. Pointer chains and access paths are exactly what he moved away from.' },
        { t: 'match', who: 'grant', prompt: 'Match each component of the relational model to what it provides.', pairs: [
          ['Data object types', 'The logical data structure'],
          ['Integrity rules', 'Data integrity'],
          ['Operators', 'Data manipulation'],
        ], explain: 'Structure, integrity and manipulation: the three components.' },
        { t: 'narrate', text: 'The core shudders and slides open. Inside, a glowing table hangs in the air.' },
      ],
    },
    {
      id: 'r1-5-2', title: 'Reading the Ledger', goal: 'Name tuples, attributes and domains; measure degree and cardinality', scene: 'vault',
      beats: [
        { t: 'say', who: 'archivist', text: 'This is a relation from the DreamHome archive. Name what you see.' },
        { t: 'journal', title: 'Relational terminology', md: `
| Term | Meaning |
|---|---|
| **Relation** | A table with columns and rows |
| **Attribute** | A named column of a relation |
| **Domain** | The set of allowable values for one or more attributes |
| **Tuple** | A row of a relation |
| **Degree** | The number of attributes (property of the *intension*, the schema) |
| **Cardinality** | The number of tuples (property of the *extension*; changes as rows are added or deleted) |
| **Relational database** | A collection of normalized relations with distinct names |
| **Relation schema** | A named relation defined by a set of attribute–domain pairs |
| **Relational database schema** | A set of relation schemas, each with a distinct name |

Degree 1 is **unary**, 2 **binary**, 3 **ternary**, and beyond that **n-ary**.

| Formal | Alternative 1 | Alternative 2 |
|---|---|---|
| Relation | Table | File |
| Tuple | Row | Record |
| Attribute | Column | Field |
` },
        { t: 'pick', who: 'archivist', prompt: 'Click the **tuple** for the Aberdeen branch.', table: BRANCH, mode: 'rows', answer: [1], explain: 'A tuple is a whole row: B007, 16 Argyll St, Aberdeen, AB2 3SU.' },
        { t: 'pick', who: 'archivist', prompt: 'Now click the **attribute** that holds postcodes.', table: BRANCH, mode: 'cols', answer: [3], explain: 'An attribute is a named column: postcode.' },
        { t: 'num', who: 'grant', prompt: 'What is the **degree** of Branch?', visual: { kind: 'table', table: BRANCH }, answer: 4, explain: 'Degree = number of attributes: branchNo, street, city, postcode = 4.' },
        { t: 'num', who: 'grant', prompt: 'And its **cardinality**?', visual: { kind: 'table', table: BRANCH }, answer: 5, explain: 'Cardinality = number of tuples = 5.' },
        { t: 'fill', who: 'juno', prompt: 'The set of allowable values for one or more attributes is called a…', accept: ['domain', 'a domain', 'the domain', 'domains'], explain: 'A domain. For example, the domain of branchNo is “a B followed by three digits”.' },
        { t: 'choice', who: 'juno', prompt: 'I just added 300 new rows to the Viewing relation. What changed?', options: [
          { text: 'Only its cardinality', correct: true, reply: 'Right. Cardinality is a property of the extension, the current set of tuples. The schema did not change, so neither did the degree.' },
          { text: 'Only its degree', reply: 'Degree counts attributes, and you added rows, not columns.' },
          { text: 'Both its degree and cardinality', reply: 'Adding rows never changes the number of attributes.' },
        ] },
        { t: 'match', who: 'grant', prompt: 'Old archivists use different words. Match each formal term to its alternatives.', pairs: [
          ['Relation', 'Table / File'],
          ['Tuple', 'Row / Record'],
          ['Attribute', 'Column / Field'],
          ['A relation of degree 3', 'Ternary'],
          ['A relation of degree 2', 'Binary'],
        ], explain: 'Relation = table = file; tuple = row = record; attribute = column = field. Degree 1 unary, 2 binary, 3 ternary, more n-ary.' },
      ],
    },
    {
      id: 'r1-5-3', title: 'Seven Laws of the Table', goal: 'Apply the properties of a relation and the purpose of domains', scene: 'vault',
      beats: [
        { t: 'say', who: 'archivist', text: 'A true relation obeys seven laws. The Syndicate has slipped a forged ledger into my archive. Find where it breaks them.' },
        { t: 'journal', title: 'Properties of relations, and why domains matter', md: `
1. The relation name is distinct from all other relation names in the schema.
2. Each cell holds exactly **one atomic value**.
3. Each attribute has a distinct name.
4. All values of an attribute come from the **same domain**.
5. **No duplicate tuples**.
6. The order of attributes has no significance.
7. The order of tuples has no significance (in theory; in practice it can affect access efficiency).

**Domains** let the system catch semantically wrong operations: comparing a street name with a phone number is nonsense even though both are strings. But multiplying monthly rent (money) by a number of months (integer) is legal even though the domains differ.
` },
        { t: 'pick', who: 'archivist', prompt: 'Click every cell that breaks **each cell holds exactly one atomic value**.', table: { caption: 'Forged ledger', head: ['shipNo', 'captain', 'cargo', 'tonnes'], rows: [['S14', 'Morales', 'cocoa, sugar', 40], ['S15', 'Baptiste', 'nutmeg', 12], ['S16', 'Chen', 'rum, cocoa, coffee', 33], ['S15', 'Baptiste', 'nutmeg', 12]] }, mode: 'cells', answer: [[0, 2], [2, 2]],
          explain: 'A cell holding a list such as “cocoa, sugar” is not atomic. Each cargo item would need its own tuple, or its own relation.' },
        { t: 'pick', who: 'archivist', prompt: 'Now click the **two rows** that break **no duplicate tuples**.', table: { caption: 'Forged ledger', head: ['shipNo', 'captain', 'cargo', 'tonnes'], rows: [['S14', 'Morales', 'cocoa, sugar', 40], ['S15', 'Baptiste', 'nutmeg', 12], ['S16', 'Chen', 'rum, cocoa, coffee', 33], ['S15', 'Baptiste', 'nutmeg', 12]] }, mode: 'rows', answer: [1, 3],
          explain: 'The S15 rows are identical in every attribute. A relation is a *set* of tuples, so duplicates are not allowed.' },
        { t: 'multi', who: 'grant', prompt: 'Which of these are properties of a relation? Select all.', options: ['The order of attributes has no significance', 'Each attribute has a distinct name', 'All values of an attribute come from the same domain', 'Tuples must be kept sorted by primary key', 'Two attributes may share a name if they sit in different columns', 'The relation name is distinct from all other relation names in the schema'], answer: [0, 1, 2, 5],
          explain: 'Tuple order has no significance, so no sorting is required, and attribute names must be distinct within a relation.' },
        { t: 'choice', who: 'juno', prompt: 'Which operation should domains flag as semantically wrong?', options: [
          { text: 'Comparing a street name with a phone number', correct: true, reply: 'Yes. Both are strings, but they come from different domains, so the comparison is meaningless.' },
          { text: 'Multiplying monthly rent by a number of months', reply: 'The domains differ (money and integer), but the operation makes sense: it gives total rent. The lecture calls this legal.' },
          { text: 'Comparing two branch numbers', reply: 'Same domain, perfectly meaningful.' },
          { text: 'Adding two salaries together', reply: 'Same domain (money): a valid operation.' },
        ] },
        { t: 'say', who: 'archivist', text: 'The forgery is exposed. Go deeper, Seeker. The Vault of Keys awaits.' },
      ],
    },
  ],
}
export default level
