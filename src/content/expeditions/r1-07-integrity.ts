import type { Level } from '../../expedition/types'

const level: Level = {
  id: 'x-r1-integrity', realm: 'r1', order: 7, lesson: 'r1-integrity', topic: 'integrity',
  title: 'Nulls, entity integrity and referential integrity',
  summary: 'What a null really is, domain constraints, and the two integrity rules that protect every relational database.',
  sublevels: [
    {
      id: 'r1-7-1', title: 'The Empty Box', goal: 'Explain what a null is and is not', scene: 'vault',
      beats: [
        { t: 'scene', scene: 'vault', caption: 'THE LAST DOOR' },
        { t: 'narrate', text: 'A stone pedestal holds three boxes. One contains a zero. One contains a slip of paper with nothing but spaces typed on it. The third is simply empty.' },
        { t: 'say', who: 'archivist', text: 'The Syndicate worships one of these. Which box holds nothing at all?' },
        { t: 'journal', title: 'Null', md: `
A **null** represents a value that is currently **unknown** or **not applicable** for a tuple.

- It is **not zero**: zero is a value.
- It is **not a string of spaces**: that is a value too.
- Null is the *absence* of a value, so the DBMS must treat it differently from every real value.
` },
        { t: 'choice', who: 'archivist', prompt: 'Which box represents a **null**?', options: [
          { text: 'The box holding a zero', reply: 'Zero is a value: you know exactly what it is.' },
          { text: 'The box holding a slip of spaces', reply: 'A string of spaces is still a value, just an invisible one.' },
          { text: 'The empty box: there is no value, because it is unknown or not applicable', correct: true, reply: 'Yes. Null is the absence of a value, not a special value.' },
        ] },
        { t: 'sort', who: 'grant', prompt: 'Which of these are real **values**, and which should be **null**?', bins: ['A value', 'Null'], items: [
          { text: 'Salary 0 for an unpaid volunteer', bin: 0 },
          { text: 'A middle name stored as three spaces', bin: 0 },
          { text: 'The comment “none”', bin: 0 },
          { text: 'A phone number that has not been collected yet', bin: 1 },
          { text: 'A spouse’s name for someone who is not married', bin: 1 },
          { text: 'A monthly rent of 350', bin: 0 },
        ], explain: 'Zero, spaces and the word “none” are all values. Unknown (phone not collected yet) and not applicable (no spouse) are what null is for.' },
        { t: 'choice', who: 'juno', prompt: 'In PropertyForRent, property PG4 has **staffNo = NULL**. What does that most likely mean?', options: [
          { text: 'No member of staff is currently assigned to manage PG4', correct: true, reply: 'Right. The value is unknown or not applicable for now, and that is allowed because staffNo is a foreign key, not part of the primary key.' },
          { text: 'PG4 is managed by staff member number 0', reply: 'Null is not zero. There is no staff member being referenced at all.' },
          { text: 'The row is corrupt and must be deleted', reply: 'Nulls are legitimate. They record that a value is unknown or not applicable.' },
        ] },
      ],
    },
    {
      id: 'r1-7-2', title: 'Two Laws of the Order', goal: 'Apply entity integrity and referential integrity', scene: 'vault',
      beats: [
        { t: 'say', who: 'archivist', text: 'Two laws protect every relational database. Break either one and the Codex rejects you.' },
        { t: 'journal', title: 'Integrity constraints', md: `
Every attribute has a domain, and **domain constraints** restrict its allowed values. On top of that, two principal rules apply to *every* instance of the database:

:::def Entity integrity
In a base relation, **no attribute of a primary key can be null**.
:::

Why? A primary key is a *minimal* identifier. A null in part of it would imply that not all of its attributes are needed for uniqueness, which contradicts minimality. In Viewing(clientNo, propertyNo, …), neither clientNo nor propertyNo nor both may be null.

:::def Referential integrity
If a foreign key exists in a relation, either the foreign key value must **match a candidate key value** of some tuple in its home relation, or the foreign key value must be **wholly null**.
:::

You can’t create a staff record with branchNo **B025** unless branch B025 exists. A new member of staff not yet assigned to a branch may have a **null** branchNo.
` },
        { t: 'choice', who: 'archivist', prompt: 'Why may **no** attribute of a primary key be null?', options: [
          { text: 'A primary key is a minimal identifier; a null in part of it would imply not all its attributes are needed for uniqueness, contradicting minimality', correct: true, reply: 'That is the lecture’s argument exactly. Minimality and nulls cannot coexist in a key.' },
          { text: 'Because nulls take up too much storage', reply: 'Storage has nothing to do with it. The reason is logical: minimality.' },
          { text: 'Because foreign keys can never be null either', reply: 'Foreign keys *can* be null, as long as they are wholly null. Primary keys cannot.' },
        ] },
        { t: 'sort', who: 'juno', prompt: 'The Syndicate is hammering the DreamHome archive with inserts. Which get through?', bins: ['Accepted', 'Rejected: entity integrity', 'Rejected: referential integrity'], items: [
          { text: 'A Staff row with branchNo NULL (not yet assigned to a branch)', bin: 0 },
          { text: 'A PropertyForRent row with ownerNo CO46, an owner who exists', bin: 0 },
          { text: 'A Staff row with staffNo NULL', bin: 1 },
          { text: 'A Viewing row with propertyNo NULL', bin: 1 },
          { text: 'A Staff row with branchNo B025, a branch that does not exist', bin: 2 },
          { text: 'A Registration row with branchNo B099, a branch that does not exist', bin: 2 },
        ], explain: 'Null primary key attributes (staffNo in Staff; propertyNo, part of Viewing’s composite key) break entity integrity. Foreign keys pointing at nothing break referential integrity. A wholly null foreign key, or one that matches, is fine.' },
        { t: 'multi', who: 'grant', prompt: 'A composite foreign key **(clientNo, propertyNo)** in some relation refers to Viewing. Which values obey referential integrity? Select all.', options: ['(CR56, PA14), which matches a tuple in Viewing', '(NULL, NULL)', '(CR56, NULL)', '(CR99, PA14), where no such viewing exists'], answer: [0, 1],
          explain: 'The foreign key must match a candidate key value of Viewing or be **wholly** null. (CR56, NULL) is only partly null, and (CR99, PA14) matches nothing.' },
      ],
    },
    {
      id: 'r1-7-3', title: 'The Fragment of Foundations', goal: 'Defend the archive with keys and integrity rules', scene: 'vault',
      beats: [
        { t: 'scene', scene: 'vault', caption: 'THE FRAGMENT CHAMBER' },
        { t: 'narrate', text: 'The final door grinds open onto a chamber of light. On a stone plinth rests a slab of glass etched with tables: the first fragment of the Relational Codex.' },
        { t: 'say', who: 'vane', text: 'I will take that, thank you.' },
        { t: 'say', who: 'vane', text: 'My Syndicate will rewrite the Codex our way. No keys. No rules. Every value NULL.' },
        { t: 'say', who: 'juno', text: 'Rook! He is forcing writes into the archive database to corrupt the fragment. If the integrity rules hold, his inserts bounce.' },
        { t: 'choice', who: 'juno', timer: 15, prompt: 'Vane’s first insert: a Branch with **branchNo NULL**. What does the DBMS do?', options: [
          { text: 'Rejects it: entity integrity says no primary key attribute can be null', correct: true, reply: 'Bounced! branchNo is Branch’s primary key.' },
          { text: 'Accepts it: nulls are allowed in any attribute', reply: 'Not in a primary key. That is precisely what entity integrity forbids.' },
          { text: 'Accepts it, as long as the city is filled in', reply: 'Other attributes cannot rescue a null primary key.' },
        ] },
        { t: 'choice', who: 'juno', timer: 15, prompt: 'His second insert: a Staff member with **branchNo B666**, a branch that does not exist.', options: [
          { text: 'Rejected: referential integrity, the foreign key must match a Branch tuple or be wholly null', correct: true, reply: 'Bounced again! There is no branch B666 for it to match.' },
          { text: 'Accepted, because branchNo is not part of Staff’s primary key', reply: 'Entity integrity only covers primary keys, but referential integrity covers foreign keys, and this one points at nothing.' },
          { text: 'Accepted: the DBMS creates branch B666 automatically', reply: 'The DBMS never invents parent rows. It rejects the insert.' },
        ] },
        { t: 'sql', who: 'juno', prompt: 'Prove the archive is clean. List every **branchNo** and **postcode** in Branch: the two candidate keys Vane can never fake.', dataset: 'dreamhome', starter: 'SELECT ', solution: 'SELECT branchNo, postcode FROM Branch;',
          hint: 'SELECT branchNo, postcode FROM Branch;',
          explain: 'Five branches, five unique branch numbers, five unique postcodes. The keys held, so the fragment is safe.' },
        { t: 'journal', title: 'World 1 recap: the Foundations', md: `
- **Data** is raw; **information** is processed data with meaning. Data **utility** depends on accessibility, relevance, accuracy, timeliness, completeness, consistency, context, security and privacy, interoperability, scalability, presentation and governance.
- A **DBMS** is the software layer between users and storage. **Abstraction** gives **data independence**.
- Seven **functions** (responsibilities) vs the **components** that do the work: Query Processor, Storage Manager (File + Buffer Manager), Transaction Manager, Storage (data + metadata).
- **Relation** = table, **tuple** = row, **attribute** = column, **domain** = allowed values; **degree** = number of attributes, **cardinality** = number of tuples.
- **Superkey** ⊇ **candidate key** (unique + irreducible) → one becomes the **primary key**, the rest are **alternate keys**; a **foreign key** matches a candidate key of some (possibly the same) relation.
- **Null** = unknown or not applicable. **Entity integrity**: no primary key attribute may be null. **Referential integrity**: a foreign key matches a candidate key value in its home relation or is wholly null.
` },
        { t: 'say', who: 'archivist', text: 'Keys that identify. Laws that protect. You have proven the Foundations, Seeker. The fragment is yours.' },
        { t: 'relic', title: 'SQL becomes a standard', year: '1986', text: 'By the mid-1980s every relational vendor spoke a dialect of SQL. In **1986 ANSI**, and in **1987 ISO**, adopted SQL as an official standard, which is why the queries you learn here work, with small differences, on Oracle, MySQL, PostgreSQL and SQL Server.' },
        { t: 'narrate', text: 'The fragment flares. A map unfolds across the chamber wall: canals, bridges, a city built on water.' },
        { t: 'say', who: 'vane', text: 'Enjoy your little rules. In Venice, the merchants wrote theirs in riddles.' },
        { t: 'say', who: 'grant', text: 'Pack the fragment, Rook. Next stop: Venice.' },
      ],
    },
  ],
}
export default level
