import type { Level, TableData } from '../../expedition/types'

const UNF: TableData = {
  caption: 'ClientRental (UNF): several values in one cell',
  head: ['clientNo', 'cName', 'propertyNo', 'pAddress', 'rentStart', 'rentFinish', 'rent', 'ownerNo', 'oName'],
  rows: [
    ['CR76', 'John Kay', 'PG4 / PG16', '6 Lawrence St, Glasgow / 5 Novar Dr, Glasgow', '1-Jul-12 / 1-Sep-13', '31-Aug-13 / 1-Sep-14', '350 / 450', 'CO40 / CO93', 'Tina Murphy / Tony Shaw'],
    ['CR56', 'Aline Stewart', 'PG4 / PG36 / PG16', '6 Lawrence St, Glasgow / 2 Manor Rd, Glasgow / 5 Novar Dr, Glasgow', '1-Jul-11 / 10-Oct-12 / 1-Nov-13', '10-Aug-12 / 1-Dec-13 / 10-Aug-14', '350 / 375 / 450', 'CO40 / CO93 / CO93', 'Tina Murphy / Tony Shaw / Tony Shaw'],
  ],
}

const FLAT: TableData = {
  caption: 'ClientRental (1NF, Approach 1: flattened)',
  head: ['clientNo', 'propertyNo', 'cName', 'pAddress', 'rentStart', 'rentFinish', 'rent', 'ownerNo', 'oName'],
  rows: [
    ['CR76', 'PG4', 'John Kay', '6 Lawrence St, Glasgow', '1-Jul-12', '31-Aug-13', 350, 'CO40', 'Tina Murphy'],
    ['CR76', 'PG16', 'John Kay', '5 Novar Dr, Glasgow', '1-Sep-13', '1-Sep-14', 450, 'CO93', 'Tony Shaw'],
    ['CR56', 'PG4', 'Aline Stewart', '6 Lawrence St, Glasgow', '1-Jul-11', '10-Aug-12', 350, 'CO40', 'Tina Murphy'],
    ['CR56', 'PG36', 'Aline Stewart', '2 Manor Rd, Glasgow', '10-Oct-12', '1-Dec-13', 375, 'CO93', 'Tony Shaw'],
    ['CR56', 'PG16', 'Aline Stewart', '5 Novar Dr, Glasgow', '1-Nov-13', '10-Aug-14', 450, 'CO93', 'Tony Shaw'],
  ],
}

const SCHOOL: TableData = {
  caption: 'SCHOOL BUILDING',
  head: ['code', 'name', 'address', 'classroom'],
  rows: [
    ['B01', 'Science Block', 'North Wing', 'Lab 1, Lab 2, Lab 3'],
    ['B02', 'Arts Block', 'East Wing', 'Studio A, Studio B'],
  ],
}

const MALL: TableData = {
  caption: 'SHOPPING MALL',
  head: ['mallCode', 'mallName', 'address', 'storeName', 'storeFloor'],
  rows: [
    ['M1', 'Harbour Mall', '1 Dock Rd', 'Bookworm; Shoe Hut', '1; 2'],
  ],
}

const VANE_TABLE: TableData = {
  caption: 'Vane’s Mega-Ledger (UNF)',
  head: ['orderNo', 'customer', 'phones', 'items'],
  rows: [
    ['O1', 'Silas Vane', '555-0101, 555-0102, 555-0103', 'Anvil, Tongs, Bellows'],
    ['O2', 'Null Syndicate', '555-0199', 'Crucible'],
  ],
}

const level: Level = {
  id: 'x-r4-1nf', realm: 'r4', order: 3, lesson: 'r4-1nf', topic: '1nf',
  title: 'UNF to 1NF',
  summary: 'The ladder of normal forms, repeating groups, and the two approaches (flatten or separate) that turn DreamHome’s ClientRental from UNF into 1NF.',
  sublevels: [
    {
      id: 'r4-3-1', title: 'The Ladder of Forms', goal: 'Name the normal forms, define UNF, 1NF and repeating groups', scene: 'forge', topic: '1nf',
      beats: [
        { t: 'scene', scene: 'forge', caption: 'THE SUNKEN FORGE OF NORMALIA, ICELAND. Hekla smoulders on the horizon.' },
        { t: 'narrate', text: 'Heat shimmers over black basalt. In the Westfjords the sea once swallowed a mountain of lava, and the Order hid a fragment inside the cooled core of that fire.' },
        { t: 'say', who: 'grant', text: 'You mapped the dependencies, Rook. Now we use them. Iceland’s farmers lived beside Laki, which erupted in 1783 and wrecked harvests for years. Bad structure hurts the same way.' },
        { t: 'say', who: 'juno', text: 'Translation: a messy table is a volcano waiting to blow. The forge door cracks whenever a table is redundant. Fun.' },
        { t: 'journal', title: 'The normal forms', md: `
## The normal forms

Each stage removes one kind of dependency problem:

| Stage | Condition |
|---|---|
| **UNF** | Contains one or more **repeating groups** |
| **1NF** | Atomic values: **one and only one value** at each row and column intersection |
| **2NF** | No **partial dependencies** |
| **3NF** | No **transitive dependencies** |

\`\`\`text
UNF  ->  1NF  ->  2NF  ->  3NF   (and on to 4NF, 5NF)
\`\`\`

Forms run from 1NF to 5NF. In practice **1NF-3NF are common, 4NF occasional, 5NF rare**.

:::key Which forms matter?
For the relational model **only 1NF is critical**. The rest are optional, but going to **at least 3NF** is recommended to avoid update anomalies.
:::

Normalization is **bottom-up**: take the attributes from sample forms, write them as an **unnormalized table (UNF)**, then apply each normal form in turn.
` },
        { t: 'order', who: 'grant', prompt: 'Hammer the table into shape. Put the stages in order, from rawest to most refined.', items: ['UNF', '1NF', '2NF', '3NF'],
          explain: 'UNF has repeating groups, 1NF makes values atomic, 2NF removes partial dependencies, 3NF removes transitive ones.' },
        { t: 'match', who: 'archivist', prompt: 'Seeker, match each stage to the condition it satisfies.', pairs: [
          ['UNF', 'Contains repeating groups'],
          ['1NF', 'One value at every row and column intersection'],
          ['2NF', 'No partial dependencies'],
          ['3NF', 'No transitive dependencies'],
        ], explain: 'Each form adds one rule on top of the previous one: repeating groups gone, then partial dependencies gone, then transitive dependencies gone.' },
        { t: 'say', who: 'vane', text: 'Charming ladder. But every database must climb all five rungs, surely. Perfection or nothing.' },
        { t: 'choice', who: 'grant', prompt: 'Correct Vane. Which statement about the normal forms is right?', options: [
          { text: 'Only 1NF is critical to the relational model; going to at least 3NF is recommended to avoid update anomalies', correct: true, reply: 'Exactly. 1NF is mandatory, 3NF is the sensible target, and 4NF and 5NF are occasional or rare.' },
          { text: 'Every database must reach 5NF', reply: 'Vane again. 5NF is rare in practice. Most designs stop at 3NF.' },
          { text: 'Only 3NF is critical; 1NF is optional', reply: 'Backwards. A relation must be in 1NF to be relational at all. 3NF is the recommended, not required, target.' },
          { text: 'Normalization is top-down: start with 3NF tables and merge them', reply: 'It is bottom-up: begin with attributes from sample forms, write the UNF table and refine it.' },
        ] },
        { t: 'say', who: 'archivist', text: 'The first rung is the lowest and the most sacred, Seeker. Learn what it forbids.' },
        { t: 'journal', title: 'UNF, 1NF and repeating groups', md: `
## Definitions

:::def Unnormalized form (UNF)
A table that contains one or more **repeating groups**.
:::

:::def First normal form (1NF)
A relation in which the intersection of each row and column contains **one and only one value**.
:::

:::def Repeating group
An attribute, or group of attributes, that occurs with **multiple values for a single occurrence of the nominated key**.
:::

:::key Multi-valued attribute vs repeating group
A **multi-valued attribute** is the conceptual property (a student has several phone numbers). A **repeating group** is how it shows up in an unnormalized table: Phone1/Phone2/Phone3 columns, Skill1/Skill2/Skill3, Author1/Author2, a comma-separated list, or nested arrays.
:::
` },
        { t: 'sort', who: 'juno', prompt: 'Scan the forge ledger. Is each column design a **repeating group** (breaks 1NF) or **single-valued** (fine)?', bins: ['Repeating group', 'Single-valued (fine)'], items: [
          { text: 'Phone1, Phone2, Phone3 for one student', bin: 0 },
          { text: 'SPORT_1/PRICE_1, SPORT_2/PRICE_2', bin: 0 },
          { text: 'A comma-separated list of allergies in one cell', bin: 0 },
          { text: 'Author1, Author2, Author3 in one book row', bin: 0 },
          { text: 'A single DOB column', bin: 1 },
          { text: 'One cName per client', bin: 1 },
        ], explain: 'Numbered columns and comma-separated cells all store several values of the same fact for one key occurrence. DOB and cName have exactly one value per row.' },
        { t: 'say', who: 'juno', text: 'Quick tip from the headset: the numbered column names (Phone1, Phone2) are the giveaway. Look for them first.' },
      ],
    },
    {
      id: 'r4-3-2', title: 'Flatten or Separate', goal: 'Remove the repeating group from ClientRental using both approaches', scene: 'forge', topic: '1nf',
      beats: [
        { t: 'scene', scene: 'forge', caption: 'THE BELLOWS HALL. Streams of molten rock glow beneath a glass floor.' },
        { t: 'narrate', text: 'On an anvil lies the DreamHome ClientRental sheet. Two clients, each with several rentals crammed into single cells. The forge hisses, waiting for someone to hammer it flat.' },
        { t: 'show', who: 'grant', text: 'ClientRental in UNF. The key is clientNo, and each client has many rentals.', visual: { kind: 'table', table: UNF } },
        { t: 'journal', title: 'DreamHome ClientRental', md: `
## ClientRental (UNF)

The key is **clientNo**. The **repeating group** is:

\`\`\`text
(propertyNo, pAddress, rentStart, rentFinish, rent, ownerNo, oName)
\`\`\`

- **John Kay** rented PG4 and PG16.
- **Aline Stewart** rented PG4, PG36 and PG16.

The non-repeating attributes are **clientNo** and **cName**: one value per client.
` },
        { t: 'pick', who: 'grant', prompt: 'Click every **column** that belongs to the repeating group (the ones holding several values per client).', table: UNF, mode: 'cols', answer: [2, 3, 4, 5, 6, 7, 8],
          explain: 'propertyNo through oName repeat for each rental. clientNo and cName hold one value per client.' },
        { t: 'journal', title: 'Two approaches', md: `
## Removing a repeating group

| | Approach 1: flatten | Approach 2: separate |
|---|---|---|
| How | Fill the blanks by **duplicating the non-repeating data** in each row; **extend the key** | Move the repeating data, **with a copy of the original key**, into a separate relation (repeat for nested groups) |
| Result | One 1NF relation, **more redundancy** | Two or more relations, **less redundancy**, further along the process |

:::key Same destination
Whichever approach you take, you reach **the same set of 3NF relations**.
:::

## Applied to ClientRental

- **Approach 1:** ClientRental(**clientNo, propertyNo**, cName, pAddress, rentStart, rentFinish, rent, ownerNo, oName). It is in 1NF but full of redundancy.
- **Approach 2:** Client(**clientNo**, cName) and PropertyRentalOwner(**clientNo, propertyNo**, pAddress, rentStart, rentFinish, rent, ownerNo, oName).
` },
        { t: 'show', who: 'juno', text: 'Approach 1: fill every blank by copying clientNo and cName down. Now the key is clientNo plus propertyNo.', visual: { kind: 'table', table: FLAT, hlCols: [0, 1] } },
        { t: 'pick', who: 'juno', prompt: 'Here is the redundancy. Click the **cells that were filled in by copying** clientNo and cName in each client’s second and later rows.', table: FLAT, mode: 'cells', answer: [[1, 0], [1, 2], [3, 0], [3, 2], [4, 0], [4, 2]],
          explain: 'Row 1 repeats CR76 and John Kay; rows 3 and 4 repeat CR56 and Aline Stewart. Those copies are the price of flattening.' },
        { t: 'say', who: 'vane', text: 'Duplicate data? Wonderful. Copy it everywhere and nobody will ever find the original.' },
        { t: 'say', who: 'grant', text: 'And when Aline changes her name you must update three rows, Silas. Miss one and the forge cracks.' },
        { t: 'key', who: 'archivist', prompt: 'After flattening, each row is one client renting one property. Select the attributes of the **candidate key** of ClientRental.', attrs: ['clientNo', 'propertyNo', 'cName', 'pAddress', 'rentStart', 'rentFinish', 'rent', 'ownerNo', 'oName'],
          fds: ['clientNo -> cName', 'propertyNo -> pAddress, rent, ownerNo, oName', 'clientNo, propertyNo -> rentStart, rentFinish'],
          explain: 'clientNo alone gives only cName, and propertyNo alone gives only the property facts. Together they determine everything, so the key is the composite {clientNo, propertyNo}: Approach 1 extends the key.' },
        { t: 'show', who: 'grant', text: 'Approach 2: take the repeating group out, carry a copy of clientNo with it, and leave the client facts behind.', visual: { kind: 'md', md: `
**Client** (clientNo, cName)

| clientNo | cName |
|---|---|
| CR76 | John Kay |
| CR56 | Aline Stewart |

**PropertyRentalOwner** (**clientNo, propertyNo**, pAddress, rentStart, rentFinish, rent, ownerNo, oName)

| clientNo | propertyNo | pAddress | rent | ownerNo | oName |
|---|---|---|---|---|---|
| CR76 | PG4 | 6 Lawrence St, Glasgow | 350 | CO40 | Tina Murphy |
| CR76 | PG16 | 5 Novar Dr, Glasgow | 450 | CO93 | Tony Shaw |
| CR56 | PG4 | 6 Lawrence St, Glasgow | 350 | CO40 | Tina Murphy |
| CR56 | PG36 | 2 Manor Rd, Glasgow | 375 | CO93 | Tony Shaw |
| CR56 | PG16 | 5 Novar Dr, Glasgow | 450 | CO93 | Tony Shaw |
` } },
        { t: 'choice', who: 'grant', prompt: 'Compare the two approaches. Which statement is correct?', options: [
          { text: 'Approach 2 stores each client name once and leaves less redundancy, but both approaches end at the same 3NF relations', correct: true, reply: 'Spot on. Approach 1 is a shortcut with more redundancy; Approach 2 is further along the process. The final 3NF design is identical.' },
          { text: 'The two approaches lead to different 3NF designs, so you must use the one taught in class', reply: 'False. Flattening just starts with more redundancy. Both reach the same 3NF relations.' },
          { text: 'Approach 1 moves the repeating group into a new relation with a copy of the key', reply: 'That describes Approach 2. Approach 1 duplicates the non-repeating data and extends the key.' },
          { text: 'Approach 2 leaves the repeating group in the original relation and adds columns', reply: 'No. Approach 2 moves the group out, with a copy of the original key, into a separate relation.' },
        ] },
      ],
    },
    {
      id: 'r4-3-3', title: 'Vane’s Mega-Ledger', goal: 'Apply the 1NF check to the lecture tasks and finish the exam answer', scene: 'forge', topic: '1nf',
      beats: [
        { t: 'scene', scene: 'forge', caption: 'THE CENTRAL CRUCIBLE. Iceland’s Althing met nearby at Thingvellir from 930, where a law-speaker recited the laws aloud from memory.' },
        { t: 'narrate', text: 'Vane drags a glowing slab to the crucible. On it he has forged one enormous ledger with every customer, phone and item stuffed into shared cells.' },
        { t: 'show', who: 'vane', text: 'Behold my Mega-Ledger. One table to rule them all. Not a single join required.', visual: { kind: 'table', table: VANE_TABLE } },
        { t: 'choice', who: 'grant', prompt: 'When you **check for 1NF**, what exactly are you doing? Apply it to Vane’s ledger.', options: [
          { text: 'Checking that every attribute holds a single value: no multi-valued attributes or repeating groups. Vane’s phones and items cells fail', correct: true, reply: 'Precisely. Three phone numbers in one cell and three items in one cell are repeating groups, so the ledger is UNF.' },
          { text: 'Checking that every table has a foreign key', reply: 'Foreign keys have nothing to do with 1NF. It is about single values at each row and column intersection.' },
          { text: 'Checking that no non-key attribute depends on another non-key attribute', reply: 'That is the transitive-dependency check for 3NF, not 1NF.' },
          { text: 'Checking that the table has no more than one row per key', reply: 'Having one row per key is fine. 1NF concerns the number of values in each cell.' },
        ] },
        { t: 'journal', title: 'Lecture tasks', md: `
## Checking for 1NF

*When checking for 1NF, what are you doing?* Checking that **every attribute holds a single value**: no multi-valued attributes or repeating groups.

## Lecture tasks

- **SCHOOL BUILDING (code, name, address, classroom): in 1NF?** **No.** A building has **many** classrooms, so classroom is multi-valued. Move it to a CLASSROOM entity.
- **STUDENT (..., subject):** a student takes many subjects, so **subject** is multi-valued.
- **SHOPPING MALL (..., store name, store floor):** a mall has many stores, so the **store attributes** are multi-valued.

:::tip Fix pattern
Pull the multi-valued attributes into their own entity or relation, together with a copy of the key of the original.
:::
` },
        { t: 'pick', who: 'juno', prompt: 'SCHOOL BUILDING (code, name, address, classroom). Click the **column** that breaks 1NF.', table: SCHOOL, mode: 'cols', answer: [3],
          explain: 'A building has many classrooms, so classroom holds several values per building. Move it to a CLASSROOM entity.' },
        { t: 'multi', who: 'grant', prompt: 'SHOPPING MALL (mallCode, mallName, address, storeName, storeFloor). Select **every attribute that is multi-valued** (and so breaks 1NF).', visual: { kind: 'table', table: MALL }, options: ['mallCode', 'mallName', 'address', 'storeName', 'storeFloor'], answer: [3, 4],
          explain: 'A mall has many stores, so storeName and storeFloor repeat for one mall. The mall code, name and address have one value each.' },
        { t: 'show', who: 'juno', text: 'Same sin in JSON. Nested arrays are repeating groups too.', visual: { kind: 'json', value: { clientNo: 'CR76', cName: 'John Kay', rentals: [{ propertyNo: 'PG4', rent: 350 }, { propertyNo: 'PG16', rent: 450 }] } } },
        { t: 'order', who: 'archivist', prompt: 'Seeker, perform Approach 2 in the right order.', items: [
          'Identify the key and the repeating group',
          'Create a new relation for the repeating group',
          'Copy the original key into the new relation as part of its key',
          'Repeat for any nested repeating group',
        ], explain: 'Find the group, move it into its own relation, carry the original key along so the rows still link back, and repeat if groups are nested.' },
        { t: 'journal', title: 'Exam answer outline', md: `
:::exam Define UNF, 1NF and repeating group; explain and compare the two approaches
Award yourself a mark for each of these points:

1. **UNF** defined: a table with one or more repeating groups.
2. **1NF** defined: one and only one value at each row and column intersection.
3. **Repeating group** defined: attributes with multiple values for a single occurrence of the nominated key.
4. **Approach 1** explained: flatten by duplicating non-repeating data in each row and extending the key.
5. **Approach 2** explained: move the repeating data, with a copy of the original key, into a separate relation.
6. **Comparison**: Approach 1 gives one relation with more redundancy; Approach 2 gives more relations with less redundancy; **both reach the same 3NF relations**.
:::

:::exam Only 1NF is critical
The relational model needs only 1NF, but aim for at least 3NF to avoid update anomalies.
:::
` },
        { t: 'say', who: 'vane', text: 'Hmm. If I merely stack everything in one giant table, the forge will never crack. Watch.' },
        { t: 'narrate', text: 'Vane drops the Mega-Ledger into the crucible. The cells split, the phone numbers spill, and a hairline crack races across the glass floor. The slab collapses into slag.' },
        { t: 'say', who: 'vane', text: 'A temporary setback. Tables are only structured until they are inconvenient.' },
        { t: 'say', who: 'juno', text: 'The door’s open! But look at your flattened ClientRental. Some columns depend on only part of the key.' },
        { t: 'say', who: 'grant', text: 'Quite right. pAddress follows propertyNo, not the whole key {clientNo, propertyNo}. That is a partial dependency, and the next chamber, 2NF, deals with exactly that. Onward.' },
      ],
    },
  ],
}
export default level
