import type { Level, TableData } from '../../expedition/types'

const STAFF_KEYS: TableData = {
  caption: 'Staff (sample occurrences)',
  head: ['staffNo', 'NIN', 'fName', 'lName', 'position'],
  rows: [
    ['SG14', 'WL220658D', 'David', 'Ford', 'Supervisor'],
    ['SG37', 'PK451127B', 'Ann', 'Beech', 'Assistant'],
    ['SL21', 'TM093311C', 'John', 'White', 'Manager'],
    ['SG5', 'JR880214A', 'Susan', 'Brand', 'Manager'],
  ],
}

const ADVERT: TableData = {
  caption: 'Advert (sample occurrences)',
  head: ['propertyNo', 'newspaperName', 'dateAdvert', 'cost'],
  rows: [
    ['PG4', 'Glasgow Herald', '2025-05-01', 40],
    ['PG4', 'Evening Times', '2025-05-01', 25],
    ['PG4', 'Glasgow Herald', '2025-05-15', 40],
    ['PA14', 'Glasgow Herald', '2025-05-01', 40],
  ],
}

const level: Level = {
  id: 'x-r3-keys', realm: 'r3', order: 4, lesson: 'r3-keys', topic: 'er-keys',
  title: 'Keys in the ER model',
  summary: 'Candidate, primary, alternate and composite keys of an entity type; how to choose the primary key (Staff) and the composite key of Advert.',
  sublevels: [
    {
      id: 'r3-4-1', title: 'The Underlined Names', goal: 'Define candidate, primary, alternate and composite keys', scene: 'caves', topic: 'er-keys',
      beats: [
        { t: 'scene', scene: 'caves', caption: 'THE CARTOGRAPHERS’ CAVES, ATLAS MOUNTAINS, MOROCCO' },
        { t: 'narrate', text: 'Last cave, Rook learned the kinds of attribute painted inside every entity. Deeper in, the torchlight finds a new mark: on each painted entity, one attribute is underlined in red ochre.' },
        { t: 'say', who: 'juno', text: 'Mountain air, no signal, and I still found you. The Amazigh guides say these caves held Order mapmakers long before anyone drew a database. Every map here has one underlined name.' },
        { t: 'say', who: 'grant', text: 'That underline marks the key. Al-Idrisi drew his great world map in 1154 and every place on it had one unmistakable name. An entity occurrence needs the same.' },
        { t: 'journal', title: 'Keys of an entity type', md: `
## Four kinds of key
| Key | Meaning |
|---|---|
| **Candidate key** | The **minimal** set of attributes that uniquely identifies each occurrence of an entity type |
| **Primary key** | The candidate key **selected** to identify each occurrence |
| **Alternate key** | A candidate key that was **not selected** |
| **Composite key** | A candidate key made of **two or more** attributes |

:::def
A candidate key must be **unique for every occurrence**, so it **cannot contain a null**. Minimal means no attribute can be removed without losing uniqueness.
:::

:::key
Every entity type has at least one candidate key. One becomes the primary key; the rest are alternate keys.
:::

:::exam
Know all four definitions word for word. Watch for the traps: a candidate key is *minimal*, and it can never contain a null.
:::
` },
        { t: 'match', who: 'archivist', prompt: 'Seeker, the first door asks you to pair each name with its meaning.', pairs: [
          ['Candidate key', 'Minimal set of attributes that uniquely identifies each occurrence'],
          ['Primary key', 'The candidate key selected to identify each occurrence'],
          ['Alternate key', 'A candidate key that was not selected'],
          ['Composite key', 'A candidate key of two or more attributes'],
        ], explain: 'Candidate is the minimal unique set. One is selected as primary, the unselected ones are alternate, and any candidate key with two or more attributes is composite.' },
        { t: 'say', who: 'grant', text: 'Staff gets two identifiers. A company **staffNo** (max 5 characters, e.g. SG14) and a government National Insurance Number, **NIN** (max 9 characters, e.g. WL220658D).' },
        { t: 'pick', who: 'grant', prompt: 'Company rules say staffNo and NIN are each unique to one person, while names and positions repeat. Click every **candidate key** column.', table: STAFF_KEYS, mode: 'cols', answer: [0, 1],
          explain: 'staffNo and NIN each identify one member of staff on their own, and each has a single attribute so it is minimal. fName, lName and position can repeat.' },
        { t: 'say', who: 'vane', text: 'Charming murals. A new hire has no NIN yet, so leave it NULL and keep it as the key. Missing values are so much tidier, don’t you think?' },
        { t: 'choice', who: 'grant', prompt: 'Vane wants a key attribute left NULL for a new hire. What is wrong with that?', options: [
          { text: 'A candidate key must be unique for every occurrence, so it cannot contain a null', correct: true, reply: 'Exactly. A null identifies nothing, so a key containing one cannot tell occurrences apart.' },
          { text: 'Nothing: a key may be null as long as the other columns are filled', reply: 'No. If the key is null the occurrence cannot be identified, whatever the other columns hold.' },
          { text: 'Only the primary key must avoid nulls; candidate keys may contain them', reply: 'The lecture says a candidate key cannot contain a null. Uniqueness is what makes it a candidate.' },
          { text: 'A null is allowed because NULL equals NULL, so it still looks unique', reply: 'Even if it looked unique, it is unknown, not a value. Keys must identify every occurrence.' },
        ] },
        { t: 'say', who: 'vane', text: 'Pedants. Fine, I’ll admire the paintings instead.' },
        { t: 'say', who: 'juno', text: 'Idea for the headset: make a composite key out of {staffNo, NIN}. Two attributes, twice the security!' },
        { t: 'choice', who: 'grant', prompt: 'Is {staffNo, NIN} a candidate key (and so a composite key) of Staff?', options: [
          { text: 'No: staffNo alone is already unique, so the pair is not minimal', correct: true, reply: 'Right. Candidate keys are minimal. This pair is unique but redundant: drop either one and uniqueness remains.' },
          { text: 'Yes: it is unique, so it is a candidate key', reply: 'Unique is only half the test. A candidate key must also be minimal.' },
          { text: 'Yes, because any two attributes make a composite key', reply: 'A composite key is a candidate key with two or more attributes, so it must still be minimal.' },
          { text: 'No: composite keys are not allowed in an ER model', reply: 'They are allowed. You are about to meet one in the Advert entity.' },
        ] },
        { t: 'narrate', text: 'The red underline brightens. Beyond the arch, a rope bridge sways over a chasm, and the next painting shows an entity with *two* competing names.' },
      ],
    },
    {
      id: 'r3-4-2', title: 'Choosing and Combining', goal: 'Choose a primary key and build the Advert composite key', scene: 'caves', topic: 'er-keys',
      beats: [
        { t: 'say', who: 'grant', text: 'Staff has two candidate keys. Only one gets the underline. How do we decide?' },
        { t: 'journal', title: 'Choosing the primary key', md: `
## Three considerations
Choose the primary key from the candidate keys based on:
1. **Attribute length**: shorter is better.
2. **Minimal number of attributes**: fewer is better.
3. **Future certainty of uniqueness**: will it stay unique?

## Staff example
| Candidate key | Length | Verdict |
|---|---|---|
| **staffNo** (e.g. SG14) | max 5 characters | **Primary key** |
| **NIN** (e.g. WL220658D) | max 9 characters | **Alternate key** |

\`\`\`text
Staff (staffNo, NIN, fName, lName, position, ...)
        PK     AK
\`\`\`

:::exam
When asked why staffNo is chosen over NIN, answer with attribute length (5 versus 9 characters). Alphabetical order and whether an attribute is derived are not criteria.
:::
` },
        { t: 'multi', who: 'grant', prompt: 'Which considerations does the lecture list for choosing a primary key from several candidate keys? Select all.', options: ['Attribute length', 'Minimal number of attributes', 'Future certainty of uniqueness', 'Alphabetical order of the attribute name', 'Whether the attribute is derived'], answer: [0, 1, 2],
          explain: 'Length, minimal attributes and future certainty of uniqueness. Alphabetical order and derivation play no part, and that is why staffNo (5 characters) beats NIN (9).' },
        { t: 'sort', who: 'archivist', prompt: 'Seeker, label each Staff attribute after the selection: **Primary key**, **Alternate key**, or **Neither**.', bins: ['Primary key', 'Alternate key', 'Neither'], items: [
          { text: 'staffNo', bin: 0 }, { text: 'NIN', bin: 1 }, { text: 'lName', bin: 2 }, { text: 'position', bin: 2 },
        ], explain: 'staffNo was selected, so it is primary. NIN is the unselected candidate key, so it is alternate. lName and position are not unique and are not candidate keys.' },
        { t: 'say', who: 'juno', text: 'Over the bridge! Rope planks, a chasm, and another painted entity: **Advert**. Properties get advertised in newspapers, and one name will not do.' },
        { t: 'journal', title: 'A composite key: Advert', md: `
## Advert
Many properties are advertised in many newspapers on a given date. An **Advert** occurrence therefore needs three attributes together:

\`\`\`text
Advert (propertyNo, newspaperName, dateAdvert, cost)
        └─── composite primary key ───┘
\`\`\`

| Attribute | Why it is needed |
|---|---|
| propertyNo | which property |
| newspaperName | which newspaper |
| dateAdvert | which date |

:::key
**propertyNo + newspaperName + dateAdvert** is a **composite key**. It is the candidate key and is selected as the primary key. cost is an ordinary attribute.
:::

:::warn
Dropping any one of the three breaks uniqueness: the same property can run in the same paper on two dates, or in two papers on one date.
:::
` },
        { t: 'show', who: 'grant', text: 'Here are four adverts. Look for repeats.', visual: { kind: 'table', table: ADVERT } },
        { t: 'pick', who: 'grant', prompt: 'Show that {propertyNo, newspaperName} is **not** enough: click the two rows that share both propertyNo and newspaperName.', table: ADVERT, mode: 'rows', answer: [0, 2],
          explain: 'Both rows are PG4 in the Glasgow Herald, only the dates differ. So dateAdvert must join the key.' },
        { t: 'say', who: 'vane', text: 'My crew studied the map. Propertyno alone should do. One property, one advert. Obviously.' },
        { t: 'choice', who: 'grant', prompt: 'What is the primary key of Advert(propertyNo, newspaperName, dateAdvert, cost)?', options: [
          { text: '(propertyNo, newspaperName, dateAdvert)', correct: true, reply: 'Correct. Many properties in many newspapers on given dates need all three attributes for uniqueness.' },
          { text: 'propertyNo', reply: 'A property is advertised many times. PG4 appears in three rows above.' },
          { text: '(propertyNo, newspaperName)', reply: 'The same property can appear in the same paper on different dates, as rows 1 and 3 show.' },
          { text: 'cost', reply: 'Costs repeat (40 appears three times) and cost says nothing about which advert it is. Never choose a key by luck.' },
        ], after: { kind: 'md', md: '**Advert** PK = (propertyNo, newspaperName, dateAdvert), a composite key' } },
        { t: 'say', who: 'archivist', text: 'You read the names well, Seeker. The chasm holds. But beware: Vane’s crew is crossing the next bridge, and they read the numbers on its posts wrongly.' },
        { t: 'say', who: 'juno', text: 'Ha, they have the bridge marked 0..1 and think it means 1..*. That is the next cave: **multiplicity**. Grab the rope, Rook!' },
      ],
    },
  ],
}
export default level
