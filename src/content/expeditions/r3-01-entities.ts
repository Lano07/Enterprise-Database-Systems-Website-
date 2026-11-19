import type { Level, TableData } from '../../expedition/types'

const STAFF: TableData = {
  caption: 'Staff (DreamHome)',
  head: ['staffNo', 'fName', 'lName', 'position', 'branchNo'],
  rows: [
    ['SL21', 'John', 'White', 'Manager', 'B005'],
    ['SG37', 'Ann', 'Beech', 'Assistant', 'B003'],
    ['SG14', 'David', 'Ford', 'Supervisor', 'B003'],
    ['SA9', 'Mary', 'Howe', 'Assistant', 'B007'],
    ['SG5', 'Susan', 'Brand', 'Manager', 'B003'],
    ['SL41', 'Julie', 'Lee', 'Assistant', 'B005'],
  ],
}

// Four lines of the great map, each read in the direction of its arrow.
const GREAT_MAP = [
  'Branch        ──── Has ▸ ─────────  Staff',
  'PrivateOwner  ──── POwns ▸ ───────  PropertyForRent',
  'Staff         ──── Oversees ▸ ────  PropertyForRent',
  'Newspaper     ──── Advertises ▸ ──  PropertyForRent',
].join('\n')

const level: Level = {
  id: 'x-r3-entities', realm: 'r3', order: 1, lesson: 'r3-entities', topic: 'er-concepts',
  title: 'ER modelling: entities, relationships and occurrences',
  summary: 'Why DreamHome is modelled before anyone writes CREATE TABLE: what an ERD is and does, top-down ER modelling and its four essential elements, entity types and occurrences, relationship types and occurrences in a semantic net, and drawing both in UML.',
  sublevels: [
    {
      id: 'r3-1-1', title: 'The Mapmakers’ Door', goal: 'Say why data is modelled first, what an ERD is and does, and name the four essential elements of top-down ER modelling', scene: 'caves',
      beats: [
        { t: 'scene', scene: 'caves', caption: 'HIGH ATLAS, MOROCCO · 7:10 AM' },
        { t: 'narrate', text: 'Three days after Venice, the Fragment of Rules rides in your pack. Its map led here: over the Tizi n’Tichka pass from Marrakesh, 2,260 metres up, to a cave mouth above a red-earth valley.' },
        { t: 'say', who: 'juno', text: 'Juno on comms. Map check: that snowy peak is Jbel Toubkal, 4,167 metres, the highest in North Africa. And somebody painted a rectangle beside the cave mouth, with one line running inside.' },
        { t: 'say', who: 'rook', text: 'A rectangle and a line. No X marks the spot?' },
        { t: 'say', who: 'grant', text: 'Map-makers prefer shapes. Fitting place for them: we call a book of maps an atlas because Mercator named his, published in 1595, after Atlas, a legendary king of Mauretania, the ancient kingdom of northwest Africa.' },
        { t: 'narrate', text: 'Inside, your lamp finds walls painted floor to ceiling: rectangles, lines, words, tiny triangles. The tunnel ends at a stone door carved with six questions. Only three of them belong.' },
        { t: 'say', who: 'archivist', text: 'Welcome, Seeker. The cartographers of the Order never laid a single stone before they had drawn the map. Press the questions they asked first, and only those.' },
        { t: 'journal', title: 'Why model first?', md: `
DreamHome needs a **conceptual model** before anyone writes CREATE TABLE. Database design from a **conceptual view** asks three questions:

1. How can we decide on a suitable **structure** for the data?
2. Which **base relations** (tables) should exist?
3. What **attributes** should those relations have?

:::def Entity Relationship Diagram (ERD)
A **graphical representation of an organisation’s data storage requirements**.
:::

ERDs are used to:

- identify the data that must be **captured, stored and retrieved** to support the business activities the organisation performs;
- identify the data required to derive and **report on the performance measures** the organisation should be monitoring;
- show the **relationships** that exist between the **entities** in a relational database.

:::exam
Asked “What is an ERD?”, give the definition word for word, then its three uses. Notice the words *data storage requirements*: an ERD describes **what** must be stored, not how it is stored.
:::
` },
        { t: 'multi', who: 'archivist', prompt: 'Six questions are carved into the door. Press the **three** that database design asks from a **conceptual** view.', options: [
          'How can we decide on a suitable structure for the data?',
          'Which base relations (tables) should exist?',
          'What attributes should those relations have?',
          'Which disk should each table be stored on?',
          'Which index will speed up the busiest query?',
          'Which programming language should the application use?',
        ], answer: [0, 1, 2],
          explain: 'Conceptual design decides the structure: which base relations should exist and what attributes they hold. Disks and indexes are storage decisions, and the programming language is an application decision. All of those come later, once the model exists.' },
        { t: 'match', who: 'juno', prompt: 'The door swings open. Juno is already sketching an ERD for DreamHome on her tablet. Match each of her questions to the job of an ERD that answers it.', pairs: [
          ['What must we record about each client who registers?', 'Identify the data that must be captured, stored and retrieved'],
          ['Which figures does head office need to compare branch performance?', 'Identify the data needed to report on performance measures'],
          ['How is each member of staff connected to a branch?', 'Show the relationships between entities'],
        ], explain: 'An ERD is a graphical representation of an organisation’s data storage requirements. It identifies the data the business must capture, store and retrieve, the data it needs to derive and report on its performance measures, and the relationships between its entities.' },
        { t: 'narrate', text: 'An engine growls below the cave mouth. Three black trucks pull up beside your jeep, and men in grey unload drills, cable and crates stencilled with one word: NULL. Their leader strolls up the slope.' },
        { t: 'say', who: 'vane', text: 'Still drawing pictures, Doctor? An ERD is a doodle of tables you have already built. My crew drills straight in, runs CREATE TABLE as we go, and lets the entities emerge from the values.' },
        { t: 'say', who: 'grant', text: 'That is how you build a database that answers nothing, Silas. DreamHome needed its blueprint before anyone typed CREATE TABLE. So does a cave.' },
        { t: 'journal', title: 'Top-down, in four elements', md: `
## ER modelling is top-down
ER modelling is a **top-down** approach to database design:

1. First identify the important data, called **entities**, and the **relationships** between them that must be represented in the model.
2. Then add more detail: the information to hold about the entities and relationships, called **attributes**, and any **constraints** on the entities, relationships and attributes.

## The four essential elements
| Element | What it is | Example |
|---|---|---|
| **Entities** | Things with the same structure and an independent existence in the enterprise | Staff, PropertyForRent |
| **Attributes of entities** | Properties that describe an entity | a member of staff’s salary; a property’s rooms |
| **Relationships** | Meaningful associations between entities | Branch *Has* Staff; Employee *services* Equipment |
| **Attributes of relationships** | Properties of the association itself | the date and status recorded when an employee services equipment; dateAdvert and cost when a newspaper advertises a property |

Attributes of a relationship are held in an **association** (or **bridge**) class. You will meet those deeper in the caves.

## The notation: UML
The course draws ERDs in the **Unified Modeling Language (UML)**, a widely accepted language used by analysts and software developers. One shared notation gives **easier communication** between team members.

:::exam
A favourite true/false: “ER modelling is a bottom-up approach that starts from individual attribute values.” **False.** It is **top-down**: entities and relationships first, then attributes and constraints.
:::
` },
        { t: 'choice', who: 'grant', prompt: 'Vane calls an ERD “a doodle of tables you have already built”. What does Grant tell him an ERD really is?', options: [
          { text: 'A graphical representation of an organisation’s data storage requirements, drawn to decide which tables should exist', correct: true, reply: 'Exactly. The diagram comes first and decides the structure. The tables are built from it, not the other way round.' },
          { text: 'A picture of the rows currently stored in each table', reply: 'Rows are individual occurrences. An ERD shows the kinds of data the organisation must store and how they relate.' },
          { text: 'The SQL script that creates the tables', reply: 'SQL comes later. An ERD is a diagram of requirements, drawn before any CREATE TABLE.' },
          { text: 'Something only needed once a database is too big to query', reply: 'Size has nothing to do with it. Design starts from the model, whatever the size.' },
        ] },
        { t: 'order', who: 'grant', prompt: 'Vane insists the entities will emerge from the values, bottom-up. Show him how the Order’s cartographers really worked: put the steps of ER modelling in order.', items: [
          'Identify the important data: the entities',
          'Identify the relationships between the entities',
          'Add the attributes of the entities and relationships',
          'Add the constraints on the entities, relationships and attributes',
        ], explain: 'ER modelling is top-down, not bottom-up: the big picture first, then the detail. Relationships connect entities, so the entities come first. Attributes describe entities and relationships, and constraints restrict entities, relationships and attributes, so they come last.' },
        { t: 'sort', who: 'juno', prompt: 'Juno decodes the first painted panel. Sort each mark into the **four essential elements** of ER modelling.', bins: ['Entity', 'Attribute of an entity', 'Relationship', 'Attribute of a relationship'], items: [
          { text: 'Staff', bin: 0 },
          { text: 'PropertyForRent', bin: 0 },
          { text: 'The salary of a member of staff', bin: 1 },
          { text: 'The number of rooms in a property', bin: 1 },
          { text: 'Branch Has Staff', bin: 2 },
          { text: 'Employee services Equipment', bin: 2 },
          { text: 'The date and status recorded when an employee services equipment', bin: 3 },
          { text: 'The dateAdvert and cost when a newspaper advertises a property', bin: 3 },
        ], explain: 'Entities are the things with an independent existence, and attributes describe them. Relationships are meaningful associations between entities, and some facts describe the association itself: a service date belongs to neither the employee nor the equipment alone, but to the servicing.' },
        { t: 'say', who: 'juno', text: 'Vane’s drills just bit into the east face. Rook, keep moving. Past the door the tunnel splits into galleries, and every one of them is painted.' },
      ],
    },
    {
      id: 'r3-1-2', title: 'The Gallery of Types', goal: 'Tell an entity type from its occurrences, physical from conceptual, and name an entity type the UML way', scene: 'caves',
      beats: [
        { t: 'scene', scene: 'caves', caption: 'THE CARTOGRAPHERS’ CAVES · GALLERY OF TYPES' },
        { t: 'narrate', text: 'A long gallery. High on the wall the cartographers painted a row of rectangles, a single word in each. Beneath every rectangle sits a niche heaped with river stones, each stone carved with a code.' },
        { t: 'say', who: 'rook', text: 'Branch. Staff. PropertyForRent. Each name is painted in three scripts. And the stones say B003, SG37, PG4… there must be hundreds.' },
        { t: 'say', who: 'juno', text: 'Arabic, Latin and Tifinagh, the Amazigh alphabet. You’ll see Tifinagh on Moroccan street signs today, but its roots go back more than two thousand years.' },
        { t: 'say', who: 'archivist', text: 'One shape for each kind of thing. One stone for each thing of that kind. Confuse the two, Seeker, and this gallery will never let you leave.' },
        { t: 'journal', title: 'Entity types and their occurrences', md: `
:::def Entity type
A group of objects with the **same properties**, which are identified by the enterprise as having an **independent existence**.
:::

The entity type is the basic concept of the ER model. It may have a **physical** (“real”) existence, such as Staff or PropertyForRent, or a **conceptual** (“abstract”) existence, such as a Viewing or an Inspection. The ER Modeling handout calls these **artifacts**: representations of physical artifacts, such as Product or Employee, or of a transaction between artifacts, such as Order or Delivery.

:::def Entity occurrence
Each **uniquely identifiable object** of an entity type, also called an **instance**.
:::

- We identify each entity type by a **name** and a **list of properties**.
- A database normally contains **many different entity types**: DreamHome has Staff, Branch, PropertyForRent, PrivateOwner and more.
- When we show individual occurrences, we label each one by its **primary key** value (branch B003, staff SG37), because primary key attributes uniquely identify each occurrence.

| Entity type (one shape) | Some of its occurrences (the stones) |
|---|---|
| Branch | B003, B005, B007 |
| Staff | SG37, SG5, SA9 |
| PropertyForRent | PA14, PG4, PG36 |

## Drawing an entity type in UML
- Each entity type is a **rectangle**, labelled with the name of the entity.
- The name is normally a **singular noun**: Staff, Branch, PropertyForRent.
- The **first letter of each word** is uppercase: PropertyForRent, PrivateOwner.

:::exam
Give both halves of the definition, **same properties** and **independent existence**, then one physical and one conceptual example. One uniquely identifiable object, such as staff SG37, is an **occurrence**, never the type.
:::
` },
        { t: 'choice', who: 'archivist', prompt: 'The plaque beneath the first rectangle has lost its words. Which inscription defines an **entity type**?', options: [
          { text: 'A group of objects with the same properties, identified by the enterprise as having an independent existence', correct: true, reply: 'Word for word. Same properties and independent existence: both halves matter.' },
          { text: 'One uniquely identifiable object, such as staff member SG37', reply: 'That is an entity occurrence: one stone, not the shape painted above it.' },
          { text: 'A set of meaningful associations among groups of objects', reply: 'That defines a relationship type. Entity types are the things being associated.' },
          { text: 'Any attribute that uniquely identifies a row', reply: 'That describes a key. A key identifies the occurrences of an entity type; it is not the type itself.' },
        ] },
        { t: 'sort', who: 'archivist', prompt: 'Shapes or stones? Sort each into **entity type** or **entity occurrence**.', bins: ['Entity type (a shape)', 'Entity occurrence (a stone)'], items: [
          { text: 'Staff', bin: 0 },
          { text: 'Branch', bin: 0 },
          { text: 'PropertyForRent', bin: 0 },
          { text: 'Viewing', bin: 0 },
          { text: 'Staff member SG37, Ann Beech', bin: 1 },
          { text: 'Branch B003 at 163 Main St, Glasgow', bin: 1 },
          { text: 'Property PG4 at 6 Lawrence St, Glasgow', bin: 1 },
          { text: 'Client CR56’s viewing of PA14 on 24 May 2013', bin: 1 },
        ], explain: 'A type is the whole group, painted once and drawn once on the ERD as a rectangle. An occurrence is one uniquely identifiable member of that group, such as SG37 or B003. Conceptual types work the same way: Viewing is the type, and CR56’s viewing of PA14 is one occurrence.' },
        { t: 'say', who: 'grant', text: 'Notice the cartographers painted each shape once and left the stones in heaps. An ERD does the same: it draws the types. The occurrences live in the database, sometimes millions of them.' },
        { t: 'sql', who: 'juno', prompt: 'I have DreamHome’s database open. Each row of **Branch** is one occurrence of the entity type Branch. List the **branchNo** and **city** of every occurrence.', dataset: 'dreamhome', starter: 'SELECT ', solution: 'SELECT branchNo, city FROM Branch;',
          hint: 'SELECT branchNo, city FROM Branch;',
          explain: 'Five rows: the entity type Branch has five occurrences, yet the ERD draws it as one rectangle. London appears twice (B005 and B002): two occurrences may share a city, but each one is uniquely identified by its branchNo.' },
        { t: 'multi', who: 'grant', prompt: 'Some rectangles are painted solid, others hollow. The hollow ones mark entity types with a **conceptual** (“abstract”) existence. Select every hollow one.', options: ['Staff', 'PropertyForRent', 'Viewing (a client viewing a property)', 'Inspection (a check on a property)', 'Product (an item in stock)', 'Order (a sales transaction)'], answer: [2, 3, 5],
          explain: 'A viewing, an inspection and an order are events or transactions: they exist conceptually, yet the enterprise identifies each as having an independent existence, so each is still an entity type. Staff, properties and products have a physical existence.' },
        { t: 'say', who: 'rook', text: 'The handout calls these artifacts: physical ones, or transactions between them. Finally, a database word an archaeologist already knows.' },
        { t: 'choice', who: 'juno', prompt: 'Juno adds a rectangle to her DreamHome sketch for the people who own the properties DreamHome rents out. Which label follows the UML convention?', options: [
          { text: 'PrivateOwner', correct: true, reply: 'A singular noun with the first letter of each word in uppercase. The cartographers would approve.' },
          { text: 'PrivateOwners', reply: 'Plural. One rectangle stands for the whole type, and its name is normally a singular noun.' },
          { text: 'private owner', reply: 'In UML the first letter of each word in an entity name is uppercase, written as one name: PrivateOwner.' },
          { text: 'Owns', reply: 'That is a verb, which is how relationships are named. Entity types are named with nouns.' },
        ] },
        { t: 'say', who: 'archivist', text: 'Shapes for types, stones for occurrences. You may pass, Seeker. But a heap of stones is not yet a map. What binds them together?' },
        { t: 'narrate', text: 'At the end of the gallery, threads of red wool run from stone to stone into the dark. On every thread hangs a small carved diamond.' },
      ],
    },
    {
      id: 'r3-1-3', title: 'Threads and Diamonds', goal: 'Tell relationship types from relationship occurrences, and read and build a semantic net', scene: 'caves',
      beats: [
        { t: 'scene', scene: 'caves', caption: 'THE CARTOGRAPHERS’ CAVES · HALL OF THREADS' },
        { t: 'narrate', text: 'The threads fill a domed hall like a spider’s web. Each runs from one stone, through a carved diamond, to a stone of a different kind. Juno patches into your helmet camera.' },
        { t: 'say', who: 'juno', text: 'Every diamond has a tag: r1, r2, r3… And every thread joins exactly one Branch stone to exactly one Staff stone. Never two of a kind. Never three stones on one thread.' },
        { t: 'say', who: 'archivist', text: 'Each thread is one association between particular things. Together they form a net of particulars. Name what you see, Seeker.' },
        { t: 'journal', title: 'Relationship types, occurrences and the semantic net', md: `
:::def Relationship type
A set of **meaningful associations** among entity types.
:::

Each relationship type is given a **name that describes its function**. **POwns** associates the PrivateOwner and PropertyForRent entity types: a private owner owns a property for rent. The lecture adds that the associations are between **one or more** participating entity types; the case of just one comes deeper in the caves.

:::def Relationship occurrence
A **uniquely identifiable association** that includes **one occurrence from each participating entity type**.
:::

A relationship occurrence indicates the **particular entity occurrences** that are related. In *Branch Has Staff*, each occurrence of Has associates **one** Branch occurrence with **one** Staff occurrence: **r1** associates branch **B003** with staff **SG37**.

:::warn Not every pair
Defining a relationship does **not** mean that every pair of entity occurrences is related. A relationship defines the associations that **can** occur; only the real associations become occurrences.
:::

## The semantic net
A **semantic net** is an **object-level** model of individual occurrences: **•** for each entity occurrence and **◆** for each relationship occurrence. Each entity occurrence is labelled with its primary key value.

A semantic net of a whole enterprise would be difficult to understand because of its level of detail. The **ER model** uses a **higher level of abstraction**: it combines sets of entity occurrences into **entity types**, and sets of relationship occurrences into **relationship types**.

| Level | What it shows | Branch Has Staff |
|---|---|---|
| **Semantic net** | Occurrences | • B003 — ◆ r1 — • SG37; • B003 — ◆ r2 — • SG5; • B007 — ◆ r3 — • SA9; … |
| **ER model** | Types | Branch —Has▸— Staff |

:::exam
In a semantic-net question, **r1** is a relationship **occurrence** and **Has** is the relationship **type**. **B003** and **SG37** are entity **occurrences**; **Branch** and **Staff** are entity **types**.
:::
` },
        { t: 'show', who: 'archivist', text: 'The first three threads, as the Order strung them: a semantic net of Branch *Has* Staff. Boxes are entity occurrences, the lecture’s •. r1, r2 and r3 are relationship occurrences, its ◆.', visual: { kind: 'graph', nodes: ['SG5', 'r2', 'B003', 'r1', 'SG37', 'SA9', 'r3', 'B007'], edges: [['B003', 'r1'], ['r1', 'SG37'], ['B003', 'r2'], ['r2', 'SG5'], ['B007', 'r3'], ['r3', 'SA9']], hl: ['r1'] } },
        { t: 'choice', who: 'archivist', prompt: 'In this net, **r1** joins branch **B003** to staff **SG37**. What is r1?', options: [
          { text: 'A relationship occurrence', correct: true, reply: 'Yes: a uniquely identifiable association that includes one occurrence from each participating entity type, here one Branch and one Staff.' },
          { text: 'A relationship type', reply: 'The type is Has: the whole set of such associations. r1 is one particular member of that set.' },
          { text: 'An entity type', reply: 'The entity types are Branch and Staff. r1 is an association between two of their occurrences.' },
          { text: 'An entity occurrence', reply: 'B003 and SG37 are the entity occurrences. r1 is the link between them.' },
        ] },
        { t: 'pick', who: 'juno', prompt: 'Not every thread has been strung yet. Each **Staff** row records the branch that member of staff works at, so each row gives one occurrence of *Has*. Click every row that gives an occurrence involving branch **B003**.', table: STAFF, mode: 'rows', answer: [1, 2, 4],
          explain: 'SG37, SG14 and SG5 all work at B003, so B003 takes part in three occurrences of Has, each pairing that one Branch occurrence with a different Staff occurrence. The net showed two of them, r1 and r2; SG14 adds a third.' },
        { t: 'sort', who: 'grant', prompt: 'Vane’s drilling has shaken the hall, and some threads have slipped onto the wrong stones. Check each one against the Staff table: is it a valid occurrence of Branch *Has* Staff?', bins: ['A valid occurrence of Has', 'Not a valid occurrence of Has'], items: [
          { text: 'B003 — SG37', bin: 0 },
          { text: 'B007 — SA9', bin: 0 },
          { text: 'B005 — SL41', bin: 0 },
          { text: 'SG37 — SG14', bin: 1 },
          { text: 'B003 — B005', bin: 1 },
          { text: 'B007 — SG37', bin: 1 },
          { text: 'B003 — SG37 — SG14', bin: 1 },
        ], explain: 'Every occurrence of Has includes exactly one Branch occurrence and one Staff occurrence: two staff, two branches or three stones on one thread will not do. It must also be a real association. Defining Has does not relate every pair: SG37 works at B003, so there is no B007 — SG37 thread.' },
        { t: 'say', who: 'grant', text: 'Now picture this net for all of DreamHome: every branch, member of staff, property, owner and client, with a thread for every association. Thousands of them.' },
        { t: 'say', who: 'rook', text: 'Nobody could read that.' },
        { t: 'match', who: 'grant', prompt: 'Which is why the ER model groups occurrences into types. Match each set of semantic-net occurrences to the single ER-model element that replaces it.', pairs: [
          ['• B003, • B005 and • B007', 'The entity type Branch'],
          ['• SG37, • SG14, • SG5 and • SA9', 'The entity type Staff'],
          ['◆ r1, ◆ r2, ◆ r3 and every other thread', 'The relationship type Has'],
        ], explain: 'The ER model works at a higher level of abstraction: sets of entity occurrences become entity types, and sets of relationship occurrences become relationship types. However many threads there are, the ER diagram draws one line labelled Has.' },
        { t: 'ra', who: 'juno', prompt: 'Same idea, different wall: **PrivateOwner POwns PropertyForRent**. Each PropertyForRent tuple names its owner, so each tuple records one occurrence of POwns. With the algebra from Venice, list every occurrence as **ownerNo, propertyNo** (in that order).',
          starter: 'π[ ](PropertyForRent)',
          solution: 'π[ownerNo, propertyNo](PropertyForRent)',
          explain: 'Six tuples, six occurrences of POwns, each pairing exactly one PrivateOwner occurrence with one PropertyForRent occurrence. CO87 and CO93 appear twice each: an owner can take part in several occurrences, but every single occurrence links one owner to one property.' },
        { t: 'say', who: 'archivist', text: 'Occurrences belong to the net; types belong to the map. One art remains, Seeker: how the cartographers drew a relationship type.' },
      ],
    },
    {
      id: 'r3-1-4', title: 'The Great Map', goal: 'Draw and read a relationship type in UML: a line, a verb name and a reading-direction arrow', scene: 'caves', topic: 'uml-notation',
      beats: [
        { t: 'scene', scene: 'caves', caption: 'THE CARTOGRAPHERS’ CAVES · THE GREAT MAP' },
        { t: 'narrate', text: 'The hall opens onto a vast cavern. Its far wall is one enormous painting: dozens of rectangles joined by lines, and beside every line a single word and a tiny painted triangle.' },
        { t: 'say', who: 'grant', text: 'There it is: the whole net, abstracted. No stones, no threads, only types. An ER diagram, painted centuries before anyone coined the term.' },
        { t: 'journal', title: 'Drawing a relationship type in UML', md: `
- Each relationship type is shown as a **line** connecting the associated entity types, labelled with the **name** of the relationship.
- The name is normally a **verb** (Supervises, Manages) or a **short phrase including a verb** (LeasedBy).
- The **first letter of each word** in the name is uppercase: Has, POwns, LeasedBy.
- Whenever possible, a relationship name should be **unique** for a given ER model.
- A relationship is labelled in **one direction** only, because the name normally makes sense only one way: *Branch Has Staff* makes more sense than *Staff Has Branch*. Once the name is chosen, a small **arrow** (a triangle) is placed beside it to show the reader the correct direction in which to read it.

\`\`\`text
┌──────────┐    Has ▸    ┌──────────┐
│ Branch   │─────────────│ Staff    │
└──────────┘             └──────────┘
\`\`\`

Read in the direction of the arrow: **Branch Has Staff**.

:::tip Read it aloud
Start at the entity the arrow points away from, say the name, and finish at the entity it points towards. If the sentence sounds wrong, the arrow is wrong.
:::

:::exam
In an ERD answer, every relationship line needs a **verb name** and a **reading-direction arrow**, exactly as the lecture’s diagrams show. Lines also carry multiplicities, which you will learn to read deeper in the caves.
:::
` },
        { t: 'show', who: 'grant', text: 'Al-Idrisi, born in Ceuta around 1100, drew his 1154 world map for King Roger II of Sicily with south at the top. A map only works if you know which way to read it. So does this line: follow the ▸.', visual: { kind: 'erd', a: 'Branch', b: 'Staff', name: 'Has', attrsA: ['branchNo {PK}'], attrsB: ['staffNo {PK}'] } },
        { t: 'choice', who: 'archivist', prompt: 'One line on the great map has lost its paint. It joins **PrivateOwner** and **PropertyForRent**, for “a private owner owns a property for rent”. How should it be repainted?', options: [
          { text: 'Name it POwns, with the arrow pointing from PrivateOwner towards PropertyForRent', correct: true, reply: 'Yes. POwns, the lecture’s own name, contains the verb owns, and the arrow makes the line read PrivateOwner POwns PropertyForRent.' },
          { text: 'Name it POwns, with the arrow pointing from PropertyForRent towards PrivateOwner', reply: 'Then the map reads “PropertyForRent POwns PrivateOwner”: properties owning their owners. The arrow must follow the sense of the name.' },
          { text: 'Name it Owner, with the arrow towards PropertyForRent', reply: 'Owner is a noun. Relationship names are verbs, or short phrases including a verb.' },
          { text: 'Leave it unnamed: the line already shows the two are related', reply: 'An unnamed line says nothing about what the association is. Every relationship type is given a name that describes its function.' },
        ], after: { kind: 'erd', a: 'PrivateOwner', b: 'PropertyForRent', name: 'POwns', attrsA: ['ownerNo {PK}'], attrsB: ['propertyNo {PK}'] } },
        { t: 'sort', who: 'juno', prompt: 'Juno reads the map aloud but keeps losing track of the triangles. Sort each reading: does it make sense as written, or should the arrow point the other way?', bins: ['Makes sense as written', 'Arrow should point the other way'], items: [
          { text: 'Branch Has Staff', bin: 0 },
          { text: 'Staff Has Branch', bin: 1 },
          { text: 'Staff Oversees PropertyForRent', bin: 0 },
          { text: 'PropertyForRent Oversees Staff', bin: 1 },
          { text: 'Newspaper Advertises PropertyForRent', bin: 0 },
          { text: 'PropertyForRent Advertises Newspaper', bin: 1 },
        ], explain: 'A relationship is labelled in one direction only, because its name normally makes sense only one way, and the arrow beside the name tells the reader which way. Here are the lines as the cartographers painted them.',
          after: { kind: 'code', lang: 'text', code: GREAT_MAP } },
        { t: 'multi', who: 'archivist', prompt: 'Beneath the map the Order carved its rules for drawing relationship types, mixed with false ones to trap the careless. Select every **true** rule.', options: [
          'A relationship type is drawn as a line connecting the associated entity types',
          'Its name is normally a verb, or a short phrase including a verb',
          'The first letter of each word in the name is uppercase',
          'Whenever possible, a relationship name is unique in the ER model',
          'A relationship is labelled in both directions, so it reads either way',
          'A small arrow beside the name shows the direction in which to read it',
          'A relationship between two entity types is drawn as a rectangle',
        ], answer: [0, 1, 2, 3, 5],
          explain: 'A line between the associated entity types; a verb name with each word capitalised, unique where possible; labelled in one direction only, with an arrow showing how to read it. Rectangles are for entity types.' },
        { t: 'say', who: 'juno', text: 'Rook, seismic spike right behind you! Vane’s drill just broke through. He’s in the cavern.' },
        { t: 'narrate', text: 'Rock dust pours from a fresh hole in the wall. Silas Vane steps through, brushing grit from his coat. Behind him come two men with drills and a bucket of grey paint.' },
        { t: 'say', who: 'vane', text: 'So this is the Order’s precious map. All those names, all those fussy little arrows. Scrape them off, gentlemen. A line is a line.' },
        { t: 'choice', who: 'archivist', timer: 15, prompt: 'Vane’s men start scraping the names and arrows off the lines. What would the map lose?', options: [
          { text: 'Its meaning: each name describes what the relationship does, and its arrow shows which way the name reads', correct: true, reply: 'Yes. Strip the names and Staff Manages Branch becomes just another line between the same two rectangles as Branch Has Staff.' },
          { text: 'Nothing: the lines alone show which entities are related, and that is all an ERD records', reply: 'Staff and Branch are joined by two different relationships, Has and Manages. Without names, nobody can tell them apart.' },
          { text: 'Only the multiplicities, because the arrow is where the numbers go', reply: 'Multiplicities are separate numbers, which you will meet deeper in the caves. The arrow only shows the reading direction of the name.' },
        ] },
        { t: 'say', who: 'archivist', text: 'The map endures, Seeker. A line without a name is a road without a destination, and the Order’s paint does not scrape so easily.' },
        { t: 'relic', title: 'Chen’s Entity-Relationship Model', year: '1976', text: 'In March 1976 Peter Chen, then at MIT, published “The Entity-Relationship Model: Toward a Unified View of Data” in the first issue of *ACM Transactions on Database Systems*. His diagrams drew entity sets as **rectangles** and relationship sets as **diamonds**, and the paper became one of the most cited in computer science. UML, the notation this course uses, keeps the rectangles but draws a relationship between two entity types as a named line.' },
        { t: 'journal', title: 'What the caves have taught so far', md: `
- **Why model first:** conceptual design decides which base relations should exist and what attributes they hold. An **ERD** is a graphical representation of an organisation’s data storage requirements.
- **Top-down:** entities and relationships first, then attributes and constraints. The four essential elements: **entities, attributes of entities, relationships, attributes of relationships**. Notation: **UML**.
- **Entity type:** a group of objects with the same properties and an independent existence, physical or conceptual. **Entity occurrence:** one uniquely identifiable object of that type. UML: a rectangle named with a singular noun.
- **Relationship type:** a set of meaningful associations among entity types, named for its function. **Relationship occurrence:** one uniquely identifiable association, with one occurrence from each participating entity type.
- **Semantic net:** individual occurrences (• and ◆). **ER model:** types, at a higher level of abstraction.
- **UML relationship:** a line named with a verb, each word capitalised, read in the direction of its arrow.

:::exam
Definitions are marks in the bank. Learn entity type, entity occurrence, relationship type and relationship occurrence word for word, each with a DreamHome example: Staff; SG37; Has; r1 linking B003 and SG37.
:::
` },
        { t: 'say', who: 'vane', text: 'Keep your arrows, Doctor. My men have found a passage marked with a diamond, three lines running into it. Whatever it guards is mine.' },
        { t: 'say', who: 'grant', text: 'Three lines into one diamond? Then that relationship has more than two participants. Rook, start counting, and quickly.' },
        { t: 'narrate', text: 'Beyond the great map a stair spirals down into the dark. Carved above it: a diamond where three lines meet, and a line that leaves a Staff rectangle only to curl back into the very same box.' },
      ],
    },
  ],
}
export default level
