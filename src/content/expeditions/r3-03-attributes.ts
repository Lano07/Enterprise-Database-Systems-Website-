import type { Level, TableData } from '../../expedition/types'

// Property tiles from the granary heap. Rows 1, 3 and 5 fall outside the domain of rooms
// (the integers 1 to 15); the 15 in row 6 sits on the boundary and is allowed.
const ROOMS: TableData = {
  caption: 'Property tiles from the heap · domain of rooms: the integers 1 to 15',
  head: ['propertyNo', 'type', 'rooms'],
  rows: [
    ['PA14', 'House', 6],
    ['PG99', 'Flat', 0],
    ['PG4', 'Flat', 3],
    ['PB12', 'House', 22],
    ['PG21', 'House', 5],
    ['PA77', 'Flat', 2.5],
    ['PG50', 'House', 15],
    ['PL94', 'Flat', 4],
  ],
}

// An illustrative Lease ledger (leases are not in the sample database). duration is derived from
// rentStart and rentFinish; deposit is twice the property's monthly rent in PropertyForRent.
const LEASES: TableData = {
  caption: 'The Order’s lease ledger (illustrative): duration and deposit are derived',
  head: ['leaseNo', 'propertyNo', 'rentStart', 'rentFinish', 'duration (months)', 'deposit'],
  rows: [
    ['L101', 'PG21', '2013-07-01', '2014-06-30', 12, 1200],
    ['L102', 'PG4', '2013-05-01', '2013-10-31', 6, 700],
    ['L103', 'PG16', '2013-09-01', '2014-02-28', '?', 900],
  ],
}

// Vane's careless Lease box: rows 2, 4 and 6 break the UML conventions.
const LEASE_BOX: TableData = {
  caption: 'The Lease box as Vane’s painters left it, top line first',
  head: ['painted line'],
  rows: [['Lease'], ['leaseNo {PK}'], ['RentStart'], ['rentFinish'], ['duration'], ['/deposit'], ['payment_method']],
}

const LEASE_FIXED = [
  '┌──────────────────┐',
  '│ Lease            │',
  '├──────────────────┤',
  '│ leaseNo {PK}     │',
  '│ rentStart        │',
  '│ rentFinish       │',
  '│ /duration        │',
  '│ /deposit         │',
  '│ paymentMethod    │',
  '└──────────────────┘',
].join('\n')

// The lecture's Staff and Branch boxes, as painted by the Order.
const MODEL_BOXES = [
  '┌──────────────────┐     ┌──────────────────┐',
  '│ Staff            │     │ Branch           │',
  '├──────────────────┤     ├──────────────────┤',
  '│ staffNo {PK}     │     │ branchNo {PK}    │',
  '│ name             │     │ address          │',
  '│ position         │     │    street        │',
  '│ salary           │     │    city          │',
  '│ /totalStaff      │     │    postcode      │',
  '└──────────────────┘     │ telNo [1..3]     │',
  '                         └──────────────────┘',
].join('\n')

// Four apprentices' attempts at Branch's composite address. Only A follows the convention.
const PAINTINGS = [
  'Painting A            Painting B',
  'address               street',
  '   street             city',
  '   city               postcode',
  '   postcode',
  '',
  'Painting C            Painting D',
  'address {street,      address',
  '  city, postcode}        /street',
  '                         /city',
  '                         /postcode',
].join('\n')

const level: Level = {
  id: 'x-r3-attributes', realm: 'r3', order: 3, lesson: 'r3-attributes', topic: 'attributes',
  title: 'Attributes: simple, composite, multi-valued and derived',
  summary: 'In the granary halls of the Cartographers’ Caves: what an attribute and its domain are, simple and composite, single- and multi-valued and derived attributes, the UML way to paint each one, and the attributes that hang on relationships and give away a hidden entity.',
  sublevels: [
    {
      id: 'r3-3-1', title: 'The Granary Wall', goal: 'Define an attribute and its domain, spot shared and composed domains, and tell simple attributes from composite ones', scene: 'caves',
      beats: [
        { t: 'scene', scene: 'caves', caption: 'ATLAS MOUNTAINS, MOROCCO · THE CARTOGRAPHERS’ CAVES · THE GRANARY WALL · 11:40 AM' },
        { t: 'narrate', text: 'The Chamber of Masks lies sealed under rubble behind you, its role names safe in your notebook. Water first, as Grant ordered. Then the wall: dozens of painted boxes, each split into a name above and a stack of small cells below.' },
        { t: 'say', who: 'juno', text: 'Juno on comms. Goat update: he has eaten a cable tie and looks proud of it. Wall update: your headcam counts forty boxes. One cell says /totalStaff. Another says telNo [1..3]. Somebody had rules.' },
        { t: 'say', who: 'grant', text: 'It is built like an agadir, Rook: the fortified granary of the Amazigh villages. Each family had its own storeroom for barley, almonds, oil, even deeds and jewellery, and the village wrote down the rules of the place.' },
        { t: 'say', who: 'archivist', text: 'Seeker. A box names a kind of thing. Its cells name what we hold about each thing of that kind, and every cell has a law for what it may hold. Learn both.' },
        { t: 'journal', title: 'Attributes and their domains', md: `
:::def Attribute
A **property of an entity or a relationship type**.
:::

- The particular properties of entity types are called **attributes**. A Staff entity type may be described by the attributes **staffNo, name, position and salary**.
- Attributes hold the **values** that describe each entity occurrence, and they represent the **main part of the data** stored in the database.
- The ER Modeling handout puts it another way: the **structure** of an entity is defined with attributes.
- Relationships can have attributes too. You will meet them at the end of this level.

:::def Attribute domain
The **set of allowable values** for one or more attributes.
:::

- Each attribute is associated with a domain, which defines the potential values the attribute may hold. It is similar to the domain concept in the relational model.
- **Example:** a property has between 1 and 15 rooms, so the domain of the **rooms** attribute of PropertyForRent is the set of **integers between 1 and 15**.
- **Attributes may share a domain:** the address attributes of **Branch, PrivateOwner and BusinessOwner** share the domain of all possible addresses.
- **Domains can be composed of domains:** the domain of Branch’s address is made up of the sub-domains **street, city and postcode**.
- Some domains are hard to pin down. The domain of **name** consists of all possible names: certainly a character string, but it may contain hyphens or other special characters as well as letters.
- A fully developed data model includes the **domain of each attribute** in the ER model.

:::exam
Learn both definitions word for word: an attribute is a property of an entity **or a relationship** type; a domain is the set of allowable values for **one or more** attributes. Quote the lecture’s example: rooms, the integers between 1 and 15.
:::
` },
        { t: 'choice', who: 'archivist', prompt: 'The plaque beneath the wall has lost its first line. Which inscription defines an **attribute**?', options: [
          { text: 'A property of an entity or a relationship type', correct: true, reply: 'Word for word. Keep the second half in mind: relationships can carry attributes too, and you will meet them before you leave these halls.' },
          { text: 'A property of an entity type only; relationships never hold values', reply: 'Half a definition. An attribute is a property of an entity or a relationship type: Advertises, for one, records a date and a cost.' },
          { text: 'The set of allowable values for one or more attributes', reply: 'That is a domain: the law over the cell, not the cell itself.' },
          { text: 'One uniquely identifiable object, such as staff member SG37', reply: 'That is an entity occurrence. Attributes describe occurrences: SG37’s salary is one value of the salary attribute.' },
        ] },
        { t: 'narrate', text: 'Beneath the PropertyForRent box lies a heap of clay tiles, one per property, each stamped with its number of rooms. Several are freshly cut, and the grey dust on them smells of Syndicate drills.' },
        { t: 'pick', who: 'grant', prompt: 'The rooms cell carries its law: the **integers between 1 and 15**, both ends included. Vane’s crew has slipped forged tiles into the heap. Click every tile whose rooms value lies **outside the domain**.', table: ROOMS, mode: 'rows', answer: [1, 3, 5],
          explain: '0 is below the range, 22 is above it, and 2.5 is not an integer at all, so all three fall outside the domain of rooms. PG50’s 15 sits on the boundary and is allowed: a domain checks that a value is possible, not that it is true. In the finished database a domain constraint would bounce the other three.' },
        { t: 'multi', who: 'grant', prompt: 'Grant chalks six claims about domains on the cave floor. Select **every** true one.', options: [
          'The domain of rooms is the set of integers between 1 and 15',
          'The address attributes of Branch, PrivateOwner and BusinessOwner can share one domain: all possible addresses',
          'The domain of Branch’s address is composed of the sub-domains street, city and postcode',
          'A domain belongs to exactly one attribute and can never be shared',
          'The domain of name is easy to define: the letters A to Z',
          'A fully developed data model includes the domain of each attribute',
        ], answer: [0, 1, 2, 5],
          explain: 'A domain is the set of allowable values for one or more attributes, so it can be shared, as the three addresses show, and composed of sub-domains: street, city and postcode. Name is the awkward one: a character string that may hold hyphens or special characters, like the ï in Aït Benhaddou. A full model records every attribute’s domain.' },
        { t: 'say', who: 'grant', text: 'Look at the address cells. On Branch, one cell is split into three: street, city, postcode. On PrivateOwner, it is one whole cell. Same domain, two ways of holding it. That is our first pair of attribute kinds.' },
        { t: 'journal', title: 'Simple and composite attributes', md: `
:::def Simple attribute
An attribute composed of a **single component** with an independent existence.
:::

- Simple attributes **cannot be further subdivided** into smaller components: **position** and **salary** of Staff.
- Simple attributes are sometimes called **atomic** attributes.

:::def Composite attribute
An attribute composed of **multiple components**, each with an **independent existence**.
:::

Some attributes can be divided into smaller components with an independent existence of their own. The address of branch B003:

| Composite attribute | Its components |
|---|---|
| address = (163 Main St, Glasgow, G11 9QX) | street = 163 Main St · city = Glasgow · postcode = G11 9QX |

:::key It depends on the user view
Whether address is modelled as a **simple** attribute or subdivided into street, city and postcode depends on whether the **user view** of the data refers to the address as a **single unit** or as **individual components**.
:::

DreamHome’s own sample database does both. **Branch** stores street, city and postcode in separate columns. **PrivateOwner** keeps each owner’s whole address in one column, such as *2 Fergus Dr, Aberdeen AB2 7SX*.

:::exam
Define composite with the phrase **each with an independent existence**, then split B003’s address into its three components. Finish with the user-view rule: referred to as one unit means simple, referred to by its components means composite.
:::
` },
        { t: 'sort', who: 'archivist', prompt: 'Whole cells or split ones? Sort each attribute. Where a user view is given, let it decide.', bins: ['Simple (atomic)', 'Composite'], items: [
          { text: 'position of Staff', bin: 0 },
          { text: 'salary of Staff', bin: 0 },
          { text: 'rooms of PropertyForRent', bin: 0 },
          { text: 'address of Branch, used as street, city and postcode', bin: 1 },
          { text: 'a client’s name, when users refer to first name and last name separately', bin: 1 },
          { text: 'address of PrivateOwner, which users always treat as one unit', bin: 0 },
        ], explain: 'Position, salary and rooms are single components that cannot be subdivided. Branch’s address splits into street, city and postcode, each with an independent existence. The last two follow the user-view rule: a name that users refer to by its parts is composite, while an address that users always treat as one unit is modelled as simple.' },
        { t: 'say', who: 'rook', text: 'So DreamHome keeps addresses both ways: split for branches, whole for owners. Does it matter, as long as the address is in there somewhere?' },
        { t: 'sql', who: 'juno', prompt: 'Let’s find out. Head office wants every owner in **Glasgow**, but PrivateOwner stores address as **one unit**: there is no city to test. List the **ownerNo, fName and lName** of every owner whose address contains the word Glasgow.', dataset: 'dreamhome',
          starter: 'SELECT ownerNo, fName, lName\nFROM PrivateOwner\nWHERE address LIKE ___;',
          solution: "SELECT ownerNo, fName, lName FROM PrivateOwner WHERE address LIKE '%Glasgow%';",
          hint: "Search inside the single unit with a pattern: address LIKE '%Glasgow%'.",
          explain: 'Three owners: CO87, CO40 and CO93. It works, but only by hunting through a string, and an Aberdeen owner living on a Glasgow Road would match too. When users refer to the city on its own, the user view says address should be composite.' },
        { t: 'ra', who: 'grant', prompt: 'Now Branch, where address is composite. With the algebra from Venice, list the **branchNo and street** (in that order) of every branch whose **city** component is London.',
          starter: 'π[branchNo, street](σ[ ](Branch))',
          solution: "π[branchNo, street](σ[city = 'London'](Branch))",
          explain: 'B005 at 22 Deer Rd and B002 at 56 Clover Dr. Each component has an independent existence, so city can be tested on its own and street returned on its own, with no string hunting. That is what a composite attribute buys you when users refer to its parts.' },
        { t: 'say', who: 'archivist', text: 'Whole or split, as its users see it. The granary yields its first law, Seeker. Deeper in, some storerooms hold more than one jar.' },
      ],
    },
    {
      id: 'r3-3-2', title: 'Jars and Tallies', goal: 'Tell single-valued from multi-valued attributes, respect a range such as [1..3], and derive values from related attributes', scene: 'caves',
      beats: [
        { t: 'scene', scene: 'caves', caption: 'ATLAS MOUNTAINS, MOROCCO · THE CARTOGRAPHERS’ CAVES · THE HALL OF JARS · 1:15 PM' },
        { t: 'narrate', text: 'A hall of niches, each holding green-glazed jars like the pottery still fired at Tamegroute in the Draa valley. Most niches hold one jar. A few hold two or three, each painted with digits. Some stand empty, a slash scratched above them.' },
        { t: 'say', who: 'rook', text: 'B003’s niche holds two jars: 0141-339-2178 and 0141-339-4439. Both Glasgow numbers, both for one branch. Can one cell really hold two values?' },
        { t: 'journal', title: 'Single-valued and multi-valued attributes', md: `
:::def Single-valued attribute
An attribute that holds a **single value for each occurrence** of an entity type.
:::

The **majority** of attributes are single-valued. Each occurrence of Branch has one value for **branchNo**, for example **B003**, so branchNo is single-valued.

:::def Multi-valued attribute
An attribute that holds **multiple values for each occurrence** of an entity type.
:::

Each occurrence of Branch can have several values for **telNo**: branch **B003** has the telephone numbers **0141-339-2178** and **0141-339-4439**, so telNo is multi-valued.

A multi-valued attribute may have a set of values with **upper and lower limits**. The telNo attribute of Branch has **between one and three** values: a branch has a minimum of one telephone number and a maximum of three. In UML that range is written **telNo [1..3]**.

| A branch with… | Obeys telNo [1..3]? |
|---|---|
| no telephone number | No: below the minimum of one |
| one, two or three numbers | Yes |
| four numbers | No: above the maximum of three |

:::warn Count per occurrence
Multi-valued means several values for **one** occurrence. Five branches, each with a different branchNo, do not make branchNo multi-valued: each branch still has exactly one.
:::

:::tip Coming in World 4
Never cram several values into one cell as a list, or into telNo1, telNo2 and telNo3 columns. In the forge of World 4 you will see that those are **repeating groups**, and normalization removes them, typically into a relation of their own.
:::

:::exam
Quote B003’s two numbers as the example and state the limits: telNo holds between one and three values, written [1..3].
:::
` },
        { t: 'sort', who: 'grant', prompt: 'One jar or several? Sort each attribute by how many values it can hold **for a single occurrence**.', bins: ['Single-valued', 'Multi-valued'], items: [
          { text: 'branchNo of a branch', bin: 0 },
          { text: 'telNo of a branch, where B003 has two numbers', bin: 1 },
          { text: 'salary of a member of staff', bin: 0 },
          { text: 'DOB of a member of staff', bin: 0 },
          { text: 'rooms of a property', bin: 0 },
          { text: 'the languages spoken by a mountain guide in Imlil', bin: 1 },
          { text: 'the email addresses of a client who uses both a work and a home account', bin: 1 },
        ], explain: 'Most attributes are single-valued: one branchNo, one salary, one date of birth, one rooms value per occurrence. A branch’s telephone numbers, a guide’s languages and a client’s email addresses can each hold several values for one occurrence, so they are multi-valued. Imlil, by the way, is the trailhead village for Jbel Toubkal.' },
        { t: 'narrate', text: 'A brush scrapes on stone. Two of Vane’s painters are slopping grey over the jars in B003’s niche, while Silas Vane supervises from a folding chair, a glass of mint tea in his hand.' },
        { t: 'say', who: 'vane', text: 'One branch, one telephone. Paint over the spare numbers, gentlemen. And where a branch has no number at all, leave the niche empty. A cell is a cell.' },
        { t: 'sort', who: 'archivist', prompt: 'The Order carved the law of the niche above it: **telNo [1..3]**. Which branches obey it?', bins: ['Obeys telNo [1..3]', 'Breaks telNo [1..3]'], items: [
          { text: 'B003, with 0141-339-2178 and 0141-339-4439', bin: 0 },
          { text: 'A branch with exactly one telephone number', bin: 0 },
          { text: 'A branch with three telephone numbers', bin: 0 },
          { text: 'A branch with no telephone number at all', bin: 1 },
          { text: 'A branch with four telephone numbers', bin: 1 },
        ], explain: '[1..3] sets a lower limit of one value and an upper limit of three for each branch. One, two or three numbers obey it. No number breaks the minimum, and a fourth breaks the maximum. So Vane’s empty niche breaks the law outright.' },
        { t: 'say', who: 'grant', text: 'And painting over B003’s second number tidies nothing, Silas. The branch really has two telephones. A multi-valued attribute records every one; erase one and you have simply lost a fact.' },
        { t: 'relic', title: 'Pick’s MultiValue database', year: '1965', text: 'In **1965**, at the American firm TRW, Don Nelson and Dick Pick began building a database to track the US Army’s stock of Cheyenne helicopter parts. Their design let a single field hold a whole list of values. Released commercially in **1973** as Microdata’s Reality, the system came to be called **Pick**, after Dick Pick, and it founded the family of **MultiValue** databases still in use today. The relational model took the other road: one value per cell, so a multi-valued attribute such as telNo eventually gets rows of its own.' },
        { t: 'say', who: 'archivist', text: 'Now the empty niches, Seeker, each with its slash. Nothing is stored in them, yet nothing is missing: every value can be worked out from other cells whenever it is wanted.' },
        { t: 'journal', title: 'Derived attributes', md: `
:::def Derived attribute
An attribute that represents a value that is **derivable from the value of a related attribute or set of attributes**, not necessarily in the same entity type.
:::

The lecture’s three examples each take their value from a different kind of source:

| Derived attribute | Worked out from | Where the source lives |
|---|---|---|
| **duration** of Lease | **rentStart** and **rentFinish** | Other attributes of the **same entity** (Lease) |
| **totalStaff** of Staff | **Counting** the Staff entity occurrences | The **occurrences** of the same entity type |
| **deposit** of Lease | **Twice the monthly rent** of the property | An attribute of a **different entity type**: rent, in PropertyForRent |

:::key Why derive instead of store?
A derived value is **calculated from other recorded facts rather than independently maintained**. A stored copy would need synchronised updates every time its sources changed; a derived value cannot fall out of step with them.
:::

:::warn Derived does not mean unimportant
The value is still information the users need, so it stays on the diagram. It is simply worked out, rather than kept as a second, independent copy.
:::

:::exam
Use the phrase **not necessarily in the same entity type**, then give all three examples: duration (same entity), totalStaff (counting occurrences) and deposit (rent from PropertyForRent).
:::
` },
        { t: 'sql', who: 'juno', prompt: 'Beside the empty /totalStaff niche, Vane’s crew has chalked **7**: they counted the Staff stones once and stored the total. A derived value should be worked out, not trusted. Count the **Staff** occurrences and return that **one number**.', dataset: 'dreamhome', starter: 'SELECT ',
          solution: 'SELECT COUNT(*) AS totalStaff FROM Staff;',
          hint: 'COUNT(*) counts the rows of a table: SELECT COUNT(*) FROM Staff;',
          explain: 'Six, not seven. totalStaff is derived by counting the Staff occurrences, so it can be worked out whenever it is needed. The Syndicate’s hand-kept copy had already drifted out of step with the data, which is exactly why a derived value is calculated rather than independently maintained.' },
        { t: 'sql', who: 'grant', prompt: 'A lease’s **deposit** is **twice the monthly rent** of the property, so its source lives in another entity type. For every property, list **propertyNo, rent and the deposit** a new lease would need.', dataset: 'dreamhome',
          starter: 'SELECT propertyNo, rent, ___ AS deposit\nFROM PropertyForRent;',
          solution: 'SELECT propertyNo, rent, rent * 2 AS deposit FROM PropertyForRent;',
          hint: 'Multiply the rent by two: rent * 2.',
          explain: 'Six properties, six deposits: PA14’s rent of 650 gives a deposit of 1300, and PG4’s 350 gives 700. deposit belongs to Lease, yet its value comes from the rent attribute of PropertyForRent: derived, and not from the same entity type.' },
        { t: 'num', who: 'archivist', prompt: 'One last niche. In the Order’s lease ledger, **duration** and **deposit** are derived. Lease **L103** runs from rentStart **1 September 2013** to rentFinish **28 February 2014**. Derive its duration in whole months, counting the months from rentStart to rentFinish inclusive.', visual: { kind: 'table', table: LEASES }, answer: 6, unit: 'months',
          explain: 'September, October, November, December, January, February: six months. duration is derived from two attributes of the same entity, rentStart and rentFinish, so nobody types it in and nobody has to keep it up to date. The deposit of 900 is twice PG16’s rent of 450, as your last query showed.' },
        { t: 'match', who: 'grant', prompt: 'Grant’s exam drill, straight out of the question bank. Each attribute comes with the question to ask about it. Classify it.', pairs: [
          ['salary of Staff: how many components?', 'Simple'],
          ['address = street + city + postcode: how many components?', 'Composite'],
          ['branchNo of Branch: how many values per branch?', 'Single-valued'],
          ['telNo of Branch, one to three numbers: how many values per branch?', 'Multi-valued'],
          ['duration of Lease: stored, or worked out from rentStart and rentFinish?', 'Derived'],
        ], explain: 'Simple or composite asks how many components; single- or multi-valued asks how many values per occurrence; derived asks whether the value is worked out from related attributes. One attribute answers all three questions at once: telNo is simple, multi-valued and stored.' },
        { t: 'say', who: 'archivist', text: 'One jar or many, stored or worked out: you read every cell as the Order meant it. Now learn to paint them as the Order’s own hands did, Seeker.' },
      ],
    },
    {
      id: 'r3-3-3', title: 'The Painters’ Workshop', goal: 'Paint attributes the UML way: the split box, keys first with their tags, lowercase names, indented components, ranges and the / prefix', scene: 'caves', topic: 'uml-notation',
      beats: [
        { t: 'scene', scene: 'caves', caption: 'ATLAS MOUNTAINS, MOROCCO · THE CARTOGRAPHERS’ CAVES · THE PAINTERS’ WORKSHOP · 3:30 PM' },
        { t: 'narrate', text: 'A low chamber that smells of soot and cedar resin. Pots of red ochre crowd a ledge. On the wall two boxes are painted to perfection, Staff and Branch, and below them a row of half-finished boxes waits for a careful hand.' },
        { t: 'say', who: 'grant', text: 'House style, Rook. North Africa took its scribes seriously: in Fez, the al-Qarawiyyin was founded in 859 by Fatima al-Fihri, and its library still keeps their manuscripts. Paint like them and any examiner can read you.' },
        { t: 'show', who: 'archivist', text: 'The two model boxes, exactly as the Order painted them. Study every line before you lift a brush, Seeker.', visual: { kind: 'code', lang: 'text', code: MODEL_BOXES } },
        { t: 'journal', title: 'Painting attributes in UML', md: `
## The split box
If an entity type is shown with its attributes, its rectangle is **divided in two**: the **upper part** displays the name of the entity, and the **lower part** lists the names of its attributes.

## Keys first, with tags
- The first attribute(s) listed is the **primary key** of the entity type, if known, labelled with the tag **{PK}**.
- **{PPK}**, partial primary key: the attribute forms **part of a composite primary key**.
- **{AK}**: an **alternate key**.
- **{FK}**: a **foreign key**. The ER Modeling handout calls this tag optional, because not every entity has a foreign key.

## Naming
An attribute name starts with a **lowercase** letter. If it has more than one word, each **later word starts with an uppercase** letter: **address**, **telNo**, **rentStart**.

## The kinds of attribute
| Kind | How UML writes it | Example |
|---|---|---|
| Simple, single-valued | Just the name: **no tag is needed** | position, salary |
| Composite | The composite name, then the names of its components **below it, indented to the right** | address, then street, city, postcode |
| Multi-valued | The name labelled with the **range** of values | telNo [1..3] |
| Derived | The name **prefixed with /** | /totalStaff |

For a multi-valued attribute, **[1..*]** means one or more values. If the precise maximum is known, label the exact range: **[1..3]** for one to three telephone numbers.

\`\`\`text
┌──────────────────┐
│ Branch           │  ◂ name of the entity
├──────────────────┤
│ branchNo {PK}    │  ◂ primary key, listed first
│ address          │  ◂ composite attribute…
│    street        │  ◂ …with its components indented
│    city          │
│    postcode      │
│ telNo [1..3]     │  ◂ multi-valued: one to three values
└──────────────────┘
\`\`\`

:::tip Other notations you may meet
- The ERD Practice Scenarios solution sheet tags a derived value **{D}**. The lecture’s UML uses the **/** prefix, so write /totalStaff.
- The later ERD slides and worksheet solutions mark every part of a composite primary key **{PK}**, reading all the {PK} attributes in one box together as the key, and write **{PK, FK}** for a part that is also a foreign key. The Database Design slides, which this level follows, tag each part **{PPK}**.
:::

:::exam
A classic written question: define simple, composite, multi-valued and derived attributes, give a DreamHome example of each, and show how each is written in UML. The notation points are the indented components, a range such as [1..3], and the / prefix.
:::
` },
        { t: 'match', who: 'archivist', prompt: 'The Archivist sets six painted tiles before you. Match each line to what it tells the reader.', pairs: [
          ['/totalStaff', 'Derived attribute'],
          ['telNo [1..3]', 'Multi-valued: one to three values'],
          ['telNo [1..*]', 'Multi-valued: one or more values'],
          ['staffNo {PK}', 'Primary key'],
          ['propertyNo {PPK}', 'Part of a composite primary key'],
          ['salary, with no tag', 'Simple, single-valued attribute'],
        ], explain: 'A / prefix marks a derived value. A range in square brackets marks a multi-valued attribute, with * meaning no fixed maximum. Braces hold key tags: {PK} for the primary key, {PPK} for one part of a composite primary key. A plain name with no tag is a simple, single-valued attribute.' },
        { t: 'choice', who: 'grant', prompt: 'The first half-finished box is another Branch, and four apprentices have each tried its address. Which painting follows the UML convention for a **composite** attribute?', visual: { kind: 'code', lang: 'text', code: PAINTINGS }, options: [
          { text: 'Painting A: address, with street, city and postcode indented beneath it', correct: true, reply: 'Yes. List the composite name, then its simple components below it, indented to the right.' },
          { text: 'Painting B: street, city and postcode, with no address line', reply: 'The components are there, but the composite name has gone: nobody reading the box can tell that these three together form one address.' },
          { text: 'Painting C: the components in braces after address', reply: 'Braces hold tags such as {PK} and {AK}. Components go beneath the composite name, indented.' },
          { text: 'Painting D: address, with /street, /city and /postcode beneath it', reply: 'The / prefix marks a derived attribute. Street, city and postcode are recorded facts, not calculations.' },
        ] },
        { t: 'fill', who: 'juno', prompt: 'My turn to paint, by proxy: your hand, my words. A client may give **one or more** email addresses, and nobody knows the maximum. Write the attribute line exactly as UML paints it, for an attribute named **eMail**.', accept: ['eMail [1..*]', 'eMail[1..*]'], placeholder: 'name [range]',
          explain: 'eMail [1..*]. The range marks a multi-valued attribute, and * says there is no fixed maximum. If the business capped it at three, the exact range would go on the wall instead: eMail [1..3].' },
        { t: 'narrate', text: 'Further along the ledge, one box is finished in grey paint, every stroke fast and careless. Silas Vane admires it, head tilted, while his painters rinse their brushes in a trickle of snowmelt.' },
        { t: 'say', who: 'vane', text: 'Slashes, brackets, braces, fussy little capitals. Pedantry, Doctor. My painters write every name the way it sounds and paint whatever they like.' },
        { t: 'pick', who: 'grant', prompt: 'Vane’s Lease box. In this box **duration and deposit are both derived**. Click every painted line that **breaks** the Order’s rules.', table: LEASE_BOX, mode: 'rows', answer: [2, 4, 6],
          explain: 'RentStart must begin with a lowercase letter. duration is derived from rentStart and rentFinish, so it needs the / prefix. payment_method should be paymentMethod, each later word starting with a capital. The name on top, leaseNo {PK} listed first, rentFinish and /deposit are all painted correctly.',
          after: { kind: 'code', lang: 'text', code: LEASE_FIXED } },
        { t: 'say', who: 'grant', text: 'Pedantry is what lets a stranger read your map, Silas. A slash tells the reader: work me out. No slash says: store me and keep me up to date. Leave it off and someone types every duration in by hand.' },
        { t: 'sort', who: 'juno', prompt: 'Last box. Juno reads out each attribute and its situation over the headset. Which tag does each one need, in the Database Design lecture’s notation?', bins: ['{PK}', '{PPK}', '{AK}', '{FK}', 'No tag'], items: [
          { text: 'branchNo in Branch: the identifier chosen for each branch', bin: 0 },
          { text: 'roomNumber in Room, where a room is identified by buildingID and roomNumber together', bin: 1 },
          { text: 'NIN in Staff: unique too, but not the identifier chosen', bin: 2 },
          { text: 'branchNo in Staff: it matches the primary key of Branch', bin: 3 },
          { text: 'position in Staff', bin: 4 },
          { text: 'rooms in PropertyForRent', bin: 4 },
        ], explain: '{PK} marks the chosen identifier, and {PPK} one part of a composite primary key, as roomNumber is: room numbers repeat from hall to hall. {AK} marks a candidate key that was not chosen, such as NIN, the National Insurance Number. {FK} marks a foreign key, which is why branchNo is {PK} in Branch but {FK} in Staff. Simple, single-valued attributes need no tag.' },
        { t: 'say', who: 'archivist', text: 'Your brush is true, Seeker. But the Order painted cells on more than boxes. Follow the caravans on the far wall.' },
      ],
    },
    {
      id: 'r3-3-4', title: 'The Dashed Line', goal: 'Hang attributes on relationships, draw them with a dashed line, and spot the entity a relationship conceals', scene: 'caves',
      beats: [
        { t: 'scene', scene: 'caves', caption: 'ATLAS MOUNTAINS, MOROCCO · THE CARTOGRAPHERS’ CAVES · THE CARAVAN HALL · 6:05 PM' },
        { t: 'narrate', text: 'The tunnel opens into a long hall painted with camel trains crossing dunes of ochre. Between two boxes, Newspaper and PropertyForRent, runs a single line. From its middle, a dashed thread drops to a small box of its own.' },
        { t: 'say', who: 'juno', text: 'Caravans! For centuries gold came north across the Sahara and salt went south. Sijilmasa, in the Tafilalt oasis, was a great caravan town, and the earthen ksar of Aït Benhaddou still stands on the old route to Marrakesh.' },
        { t: 'say', who: 'rook', text: 'Every caravan deal had a date and a price. So whose facts are those: the merchant’s, or the camel’s?' },
        { t: 'journal', title: 'Attributes on relationships', md: `
Attributes can also be assigned to **relationships**.

| Relationship | Its attributes | What they record |
|---|---|---|
| Newspaper *Advertises* PropertyForRent | **dateAdvert**, **cost** | The date the property was advertised, and the cost |
| Staff *Manages* Branch | **mgrStartDate**, **bonus** | When the manager started managing, and the manager’s bonus |
| Employee *services* Equipment (ER Modeling handout) | **date**, **status** | The date of the service, and the equipment’s status after it |

To record when a property was advertised and at what cost, the lecture attaches dateAdvert and cost to the **Advertises relationship**, rather than to the Newspaper or PropertyForRent entities. Neither entity alone owns those facts: they belong to the association.

## Drawing them in UML
- The attributes are drawn with the **same symbol as an entity type**: a rectangle.
- To tell a relationship with attributes apart from an entity, that rectangle is joined to the **relationship line** by a **dashed line**.
- The box is called an **association** (or **bridge**) **class**.

\`\`\`text
┌────────────────────┐   Advertises ▸   ┌───────────────────┐
│ Newspaper          │────────┬─────────│ PropertyForRent   │
├────────────────────┤        ╎         ├───────────────────┤
│ newspaperName {PK} │        ╎         │ propertyNo {PK}   │
└────────────────────┘        ╎         └───────────────────┘
                       ┌──────┴──────┐
                       │ dateAdvert  │  ◂ association (bridge) class
                       │ cost        │
                       └─────────────┘
\`\`\`

:::key A relationship may hide an entity
The presence of one or more attributes on a relationship **may indicate that the relationship conceals an unidentified entity type**. dateAdvert and cost on Advertises point to an entity called **Advert**.
:::

:::exam
“The Advertises relationship carries dateAdvert and cost. What does this suggest?” The relationship may conceal an unidentified entity type, **Advert**, which becomes the bridge entity when the many-to-many relationship is resolved, deeper in these caves.
:::
` },
        { t: 'sort', who: 'grant', prompt: 'Grant holds up eight cell labels. Does each belong **inside an entity box**, or in the **box on a relationship’s dashed line**?', bins: ['Attribute of an entity', 'Attribute of a relationship'], items: [
          { text: 'newspaperName of a newspaper', bin: 0 },
          { text: 'rooms of a property for rent', bin: 0 },
          { text: 'salary of a member of staff', bin: 0 },
          { text: 'dateAdvert: the day one property appeared in one newspaper', bin: 1 },
          { text: 'cost of one property’s advert in one newspaper', bin: 1 },
          { text: 'mgrStartDate: when one member of staff began managing one branch', bin: 1 },
          { text: 'bonus for managing one branch', bin: 1 },
          { text: 'status of one piece of equipment after one employee serviced it', bin: 1 },
        ], explain: 'Entities keep their own facts: a newspaper’s name, a property’s rooms, a salary. The other five each describe an association between two occurrences: dateAdvert and cost belong to Advertises, mgrStartDate and bonus to Manages, and the status after a service to the services relationship between Employee and Equipment.' },
        { t: 'narrate', text: 'Boots on stone. Silas Vane strolls into the caravan hall with two painters, their brushes dripping grey.' },
        { t: 'say', who: 'vane', text: 'Another little box dangling from a string? Untidy. Paint dateAdvert and cost into Newspaper, gentlemen. Newspapers sell the adverts, so the dates and prices are theirs.' },
        { t: 'choice', who: 'grant', timer: 20, prompt: 'The painters raise their brushes over the Newspaper box. Stop them: why can’t dateAdvert and cost live in **Newspaper**?', options: [
          { text: 'One newspaper advertises many properties on different dates at different costs: the facts belong to each property–newspaper pairing, the relationship', correct: true, reply: 'The brushes freeze. One date and one cost per newspaper could never hold the Glasgow Daily’s adverts for both PG21 and PG36.' },
          { text: 'Because Newspaper already has a primary key', reply: 'A key never stops an entity holding more attributes. These facts are wrong for Newspaper because they describe a pairing of a property with a newspaper.' },
          { text: 'Because attributes can only belong to entities, never to relationships', reply: 'The opposite. An attribute is a property of an entity or a relationship type.' },
          { text: 'Because dateAdvert is derived from cost', reply: 'Neither is worked out from the other. Both are recorded facts about each advert.' },
        ] },
        { t: 'say', who: 'vane', text: 'Then the string is decoration. Dashed, solid: who could possibly tell the difference?' },
        { t: 'choice', who: 'archivist', prompt: 'Vane’s painters smear the dashed thread into a **solid** line that runs from the little box straight to PropertyForRent. What has the map lost?', options: [
          { text: 'The dashed line said the box holds a relationship’s attributes; drawn solid, the box reads as just another entity type', correct: true, reply: 'Exactly. A relationship’s attributes use the same rectangle as an entity, so only the dashed line to the relationship tells them apart.' },
          { text: 'Nothing: dashed and solid lines mean the same thing in UML', reply: 'Not here. A solid line between two rectangles reads as a relationship between two entity types.' },
          { text: 'The multiplicities of Advertises', reply: 'Multiplicities are numbers at the ends of relationship lines, and you will meet them deeper in these caves. The dashed line marks an association class.' },
          { text: 'The primary key of PropertyForRent', reply: 'Keys are tagged {PK} inside their boxes. What the dashed line marked was the relationship’s attribute box.' },
        ] },
        { t: 'fill', who: 'archivist', prompt: 'The Archivist’s voice rolls through the hall: “A relationship that carries attributes may conceal an **unidentified entity type**. Name the entity hiding inside Advertises, Seeker.”', accept: ['Advert', 'an Advert', 'the Advert', 'Adverts', 'Advertisement', 'an Advertisement'], placeholder: 'One entity name',
          explain: 'Advert. One advert is one property in one newspaper on one date, at a cost: a thing in its own right, with attributes of its own. When these caves teach you to resolve many-to-many relationships, Advert becomes the bridge entity.' },
        { t: 'sql', who: 'juno', prompt: 'DreamHome already unmasked one. A client views a property, and each viewing has a **viewDate** and a **comment**: facts about the pairing, not about the client or the property alone. The database keeps them in **Viewing**. List the **clientNo, viewDate and comment** of every viewing of property **PG4**.', dataset: 'dreamhome', starter: 'SELECT ',
          solution: "SELECT clientNo, viewDate, comment FROM Viewing WHERE propertyNo = 'PG4';",
          hint: "Filter Viewing with WHERE propertyNo = 'PG4'.",
          explain: 'Two viewings of PG4: CR76 on 20 April 2013 (“too remote”) and CR56 on 26 May 2013, with no comment. Neither fact belongs to the client alone (CR56 viewed three properties) or to PG4 alone (two clients viewed it). A relationship with attributes concealed an entity, and DreamHome named it: Viewing.' },
        { t: 'say', who: 'vane', text: 'Keep your hidden entities, Doctor. My crew is already at the next door: a wall of iron locks, one for every box. We will find the right key long before your rookie does.' },
        { t: 'journal', title: 'Level recap: attributes', md: `
- **Attribute:** a property of an entity or a relationship type. Its values describe each occurrence and make up the main part of the data in the database.
- **Domain:** the set of allowable values for one or more attributes (rooms: the integers 1 to 15). Domains may be **shared** (the addresses of Branch, PrivateOwner and BusinessOwner) and **composed** of sub-domains (street, city, postcode).
- **Simple** (atomic): one component that cannot be subdivided (position, salary). **Composite:** several components, each with an independent existence (address). Which one depends on whether the user view treats the value as one unit or by its components.
- **Single-valued:** one value per occurrence, the majority (branchNo). **Multi-valued:** several values per occurrence, possibly with limits (B003’s two telephone numbers; telNo [1..3]).
- **Derived:** worked out from related attributes, not necessarily in the same entity type: duration (from rentStart and rentFinish), totalStaff (counting Staff occurrences), deposit (twice PropertyForRent’s rent).
- **UML:** name above, attributes below; primary key first with **{PK}**, plus **{PPK}**, **{AK}** and **{FK}**; lowercase names (telNo); components indented; ranges such as **[1..3]** or **[1..*]**; derived names prefixed **/**.
- **Attributes on relationships:** dateAdvert and cost on Advertises, mgrStartDate and bonus on Manages, in a box joined to the relationship by a **dashed line** (an association or bridge class). They may reveal a hidden entity: **Advert**.

:::exam
The six-mark written question in the bank: define simple, composite, multi-valued and derived attributes, give a DreamHome example of each, and show the UML. Salary; address with street, city and postcode indented; telNo [1..3]; /totalStaff.
:::
` },
        { t: 'say', who: 'archivist', text: 'Simple and composite, single and many, stored and derived, and the facts that hang between. You have read every cell in the granary, Seeker.' },
        { t: 'say', who: 'grant', text: 'Now that Advert is an entity, it needs an identity. Not propertyNo alone: one property runs in many newspapers. Not newspaperName alone either. Keys, Rook. That door is next.' },
        { t: 'narrate', text: 'At the end of the hall stands a cedar door studded with iron locks. Above it, in ochre, a box named Advert holds three empty cells, each tagged {PPK}.' },
      ],
    },
  ],
}
export default level
