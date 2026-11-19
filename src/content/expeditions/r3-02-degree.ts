import type { Level, TableData } from '../../expedition/types'

// Occurrences of a ternary relationship: shows why three binary pair lists cannot replace it.
const SELLS: TableData = {
  caption: 'The souk ledger: occurrences of the ternary Sells (Merchant, Spice, Souk)',
  head: ['merchant', 'spice', 'souk'],
  rows: [
    ['Hassan', 'Saffron', 'Marrakesh'],
    ['Hassan', 'Cumin', 'Fes'],
    ['Idris', 'Cumin', 'Marrakesh'],
  ],
}

// Eight rows of the company dataset's emp table; mgr is a foreign key to emp.empno (a recursive relationship).
const EMP: TableData = {
  caption: 'emp (8 of its 14 employees): mgr holds the empno of the employee’s manager',
  head: ['empno', 'ename', 'job', 'mgr'],
  rows: [
    [7839, 'KING', 'PRESIDENT', null],
    [7788, 'SCOTT', 'ANALYST', 7566],
    [7369, 'SMITH', 'CLERK', 7902],
    [7566, 'JONES', 'MANAGER', 7839],
    [7876, 'ADAMS', 'CLERK', 7788],
    [7499, 'ALLEN', 'SALESMAN', 7698],
    [7902, 'FORD', 'ANALYST', 7566],
    [7698, 'BLAKE', 'MANAGER', 7839],
  ],
}

const SELLS_DIAMOND = `                 +------+
                 | Souk |
                 +--+---+
                    |
                   / \\
                 /     \\
+----------+   /         \\   +-------+
| Merchant |-<    Sells    >-| Spice |
+----------+   \\         /   +-------+
                 \\     /
                   \\ /`

const LOOP = `+-------+ Supervisor
| Staff |------------+
+---+---+            |
    | Supervisee     | Supervises
    +----------------+`

const MASKS = `          +-------+
          | Staff |
          +-+---+-+
        [1] |   | [3]
            |   |
  Manages v |   | ^ Has
            |   |
        [2] |   | [4]
         +--+---+-+
         | Branch |
         +--------+`

const level: Level = {
  id: 'x-r3-degree', realm: 'r3', order: 2, lesson: 'r3-degree', topic: 'degree',
  title: 'Degree of a relationship, recursion and role names',
  summary: 'Down the spiral stair in the Cartographers’ Caves: count the participants of binary, ternary and quaternary relationships, draw complex ones as UML diamonds, trace the recursive Supervises loop through real rows, and hang the right role name on every end.',
  sublevels: [
    {
      id: 'r3-2-1', title: 'The Gallery of Diamonds', goal: 'Count the degree of any relationship and draw complex relationships as UML diamonds', scene: 'caves',
      beats: [
        { t: 'scene', scene: 'caves', caption: 'THE CARTOGRAPHERS’ CAVES · GALLERY OF DIAMONDS · 11:40 AM' },
        { t: 'narrate', text: 'At the foot of the spiral stair the air turns cold. The passage opens into a hall so tall your torch never finds the ceiling. Entity boxes cover every wall, but here three lines meet in a painted diamond, and one diamond takes four.' },
        { t: 'say', who: 'juno', text: 'Still with you, Rook. Signal’s thin this deep, and a goat by the jeep keeps licking my satellite dish. Your headcam says that wall is one giant ER diagram.' },
        { t: 'say', who: 'rook', text: 'Every thread upstairs joined exactly two stones. Why would a line need three, or four?' },
        { t: 'say', who: 'grant', text: 'Because some facts need more than two parties. The cartographers are counting participants, Rook, and that count has a name: the **degree** of the relationship.' },
        { t: 'journal', title: 'Degree of a relationship', md: `
:::def Degree
The **degree** of a relationship type is the number of participating entity types.
:::

The entity types involved in a relationship type are its **participants**, so the degree is simply the number of participants.

| Degree | Name | DreamHome example |
|---|---|---|
| 2 | **Binary** (the most common) | Branch *Has* Staff; PrivateOwner *POwns* PropertyForRent |
| 3 | **Ternary** | *Registers*: Staff registers a Client at a Branch |
| 4 | **Quaternary** | *Arranges*: a Solicitor arranges a Bid on behalf of a Buyer supported by a FinancialInstitution |

- *Registers* represents the registration of a client by a member of staff at a branch: three participants, Staff, Client and Branch.
- *Arranges* represents a buyer, advised by a solicitor and supported by a financial institution, placing a bid: four participants, Solicitor, Bid, Buyer and FinancialInstitution.

Relationships of degree **higher than two** are called **complex relationships**.

:::warn Count entity types, not occurrences
*Registers* gains a new occurrence every time a client is registered, but its degree is always **3**: exactly three entity **types** take part.
:::

:::warn Two different degrees
In the relational model (World 1), the **degree of a relation** is its number of **attributes**. In the ER model, the **degree of a relationship type** is its number of **participating entity types**. Same word, different thing, so say which one you mean.
:::
` },
        { t: 'multi', who: 'grant', prompt: 'Grant chalks seven claims on a flat rock. Select **every** true statement about degree.', options: [
          'Degree is the number of participating entity types in a relationship type',
          'Binary is the most common degree',
          'Relationships of degree higher than two are called complex relationships',
          'Registering another client increases the degree of *Registers*',
          'A ternary relationship has four participating entity types',
          '*Arranges* is quaternary: Solicitor, Bid, Buyer and FinancialInstitution all participate',
          'Like the degree of a relation, the degree of a relationship counts its attributes',
        ], answer: [0, 1, 2, 5],
          explain: 'Degree counts participating entity types: two is binary (the most common), three is ternary, four is quaternary, and anything above two is complex. A new client adds an occurrence of Registers, not a participant, so its degree stays 3. And do not borrow World 1’s meaning: the degree of a **relation** counts attributes, but the degree of a **relationship** counts the entity types taking part.' },
        { t: 'match', who: 'juno', prompt: 'Juno is labelling the hall on her map. Match each painted relationship to its **degree**.', pairs: [
          ['Branch *Has* Staff', 'Binary (2)'],
          ['PrivateOwner *POwns* PropertyForRent', 'Binary (2)'],
          ['*Registers*: Staff registers a Client at a Branch', 'Ternary (3)'],
          ['*Arranges*: a Solicitor arranges a Bid on behalf of a Buyer supported by a FinancialInstitution', 'Quaternary (4)'],
        ], explain: 'Has and POwns each join two entity types. Registers joins Staff, Client and Branch. Arranges joins Solicitor, Bid, Buyer and FinancialInstitution. The last two are complex relationships.' },
        { t: 'say', who: 'grant', text: 'Fes, north of here, has al-Qarawiyyin, founded in 859 by Fatima al-Fihri and often cited as the oldest university still operating. Different degree, though: a relationship’s degree counts entity types.' },
        { t: 'journal', title: 'Complex relationships and the UML diamond', md: `
A **binary** relationship is a **line** labelled with a verb, with a small arrow beside the name showing which way to read it:

\`\`\`text
              Has >
+--------+             +-------+
| Branch |-------------| Staff |
+--------+             +-------+
\`\`\`

A **complex relationship** (degree higher than two) is drawn as a **diamond**:

- the relationship **name** is displayed **inside** the diamond;
- one line joins the diamond to **each** participating entity type;
- the **directional arrow** normally placed beside the name is **omitted**.

**Ternary**: “Staff registers a client at a branch.”

\`\`\`text
                +--------+
                | Client |
                +---+----+
                    |
                   / \\
                 /     \\
+-------+      /         \\      +--------+
| Staff |----<  Registers  >----| Branch |
+-------+      \\         /      +--------+
                 \\     /
                   \\ /
\`\`\`

**Quaternary**: “A solicitor arranges a bid on behalf of a buyer supported by a financial institution.”

\`\`\`text
              +-----------+
              | Solicitor |
              +-----+-----+
                    |
                   / \\
                 /     \\
+-------+      /         \\      +-----+
| Buyer |----<  Arranges   >----| Bid |
+-------+      \\         /      +-----+
                 \\     /
                   \\ /
                    |
        +-----------+----------+
        | FinancialInstitution |
        +----------------------+
\`\`\`

:::key One relationship, not several
A complex relationship is **one** relationship. Each of its occurrences includes one occurrence from **every** participating entity type, so one *Registers* occurrence ties a particular member of staff, client and branch together in a single fact. Three separate binary lines record only pairs.
:::

:::exam
“How does UML draw a relationship of degree higher than two?” As a **diamond containing the relationship name**, joined to each participant, with the directional arrow **omitted**.
:::
` },
        { t: 'choice', who: 'archivist', prompt: 'A stone door blocks the far end, carved with three empty boxes. The Archivist’s voice fills the hall: “Seeker. Show me how the Order draws *Registers*.”', options: [
          { text: 'A diamond with Registers written inside, one line from it to each of Staff, Client and Branch, and no direction arrow', correct: true, reply: 'The door shudders and grinds open. A complex relationship is a diamond holding its name, joined to every participant, with the arrow omitted.' },
          { text: 'One line from Staff to Client labelled Registers with an arrow, and Branch written beside it in brackets', reply: 'Branch is a participant, not a footnote. Every participating entity type gets its own line to the diamond.' },
          { text: 'Three separate lines, Staff–Client, Client–Branch and Staff–Branch, each labelled Registers with an arrow', reply: 'Three lines are three binary relationships. Registers is one relationship of degree three: one diamond, no arrow.' },
          { text: 'A rectangle labelled Registers, linked to the three boxes', reply: 'A rectangle is an entity type. Registers is a relationship, and a complex one, so UML draws a diamond.' },
        ] },
        { t: 'sort', who: 'juno', prompt: 'Smaller paintings crowd the lower walls. Juno translates them with every entity type in **bold**. Sort each relationship by its **degree**.', bins: ['Binary (2)', 'Ternary (3)', 'Quaternary (4)'], items: [
          { text: 'a **Muleteer** loads a **Mule**', bin: 0 },
          { text: 'a **Village** owns a **Granary**', bin: 0 },
          { text: 'a **Guide** leads a **Trekker** up a **Peak**', bin: 1 },
          { text: 'a **Merchant** sells a **Spice** at a **Souk**', bin: 1 },
          { text: 'a **Scribe** copies a **Map** for a **Patron** onto a **Scroll**', bin: 2 },
          { text: 'a **Potter** fires a **Pot** for a **Customer** in a **Kiln**', bin: 2 },
        ], explain: 'Count the participating entity types: two is binary, three is ternary, four is quaternary. The ternary and quaternary paintings are complex relationships, so each one gets a diamond, like the Sells sketch Juno sends below.',
          after: { kind: 'code', lang: 'text', code: SELLS_DIAMOND } },
        { t: 'say', who: 'juno', text: 'Uh-oh. I’ve cracked the Null Syndicate’s radio. Vane is somewhere in these tunnels, explaining the walls to his crew. Badly.' },
        { t: 'say', who: 'vane', text: 'Three boxes around one diamond? Romantic nonsense. Draw ordinary lines between the pairs: binary, binary, binary. Same information, fewer shapes.' },
        { t: 'show', who: 'grant', text: 'Grant scratches a souk ledger into the dust. Each row is one occurrence of the ternary *Sells*: one merchant, one spice and one souk, together.', visual: { kind: 'table', table: SELLS } },
        { t: 'choice', who: 'grant', prompt: 'Vane keeps only three pair lists: who sells which spice, who trades in which souk, and which spice is sold in which souk. Which question can his pairs **no longer** answer?', options: [
          { text: 'Does Hassan sell cumin in Marrakesh?', correct: true, reply: 'Exactly. Hassan sells cumin, Hassan trades in Marrakesh, cumin is sold in Marrakesh: every pair says maybe. Only the ternary occurrences show he never sells cumin there. Vane’s pairs lose that fact.' },
          { text: 'Does Hassan sell saffron?', reply: 'The Merchant–Spice pairs answer that directly: Hassan–Saffron is on the list.' },
          { text: 'Does Idris trade in Marrakesh?', reply: 'The Merchant–Souk pairs include Idris–Marrakesh. Pairs are fine for questions about pairs.' },
          { text: 'Is cumin sold in Fes?', reply: 'The Spice–Souk pairs include Cumin–Fes. The trouble starts only when a question needs all three at once.' },
        ] },
        { t: 'sql', who: 'juno', prompt: 'DreamHome stores its ternary relationship as one fact per row: each row of **Registration**(clientNo, branchNo, staffNo, dateJoined) is one *Registers* occurrence. List the client’s **lName**, the staff member’s **lName** and the branch’s **city** for every registration, in that column order. Two participants are joined for you; add the third.', dataset: 'dreamhome',
          starter: 'SELECT c.lName AS client, s.lName AS staff, b.city AS branchCity\nFROM Registration r\nJOIN Client c ON r.clientNo = c.clientNo\nJOIN Staff s ON r.staffNo = s.staffNo\nJOIN Branch b ON ___;',
          solution: 'SELECT c.lName, s.lName, b.city FROM Registration r JOIN Client c ON r.clientNo = c.clientNo JOIN Staff s ON r.staffNo = s.staffNo JOIN Branch b ON r.branchNo = b.branchNo;',
          hint: 'Join the third participant the same way as the other two: r.branchNo = b.branchNo.',
          explain: 'Four occurrences, and every one needs all three participants: Ritchie was registered by Beech at the Glasgow branch. Leave out any one entity type and the fact is incomplete. That is what degree three means.' },
        { t: 'narrate', text: 'The far door rolls aside on stone hinges. In the next gallery a single painted box glows on the wall, with one line that seems to go nowhere at all.' },
      ],
    },
    {
      id: 'r3-2-2', title: 'The Serpent Loop', goal: 'Recognise a recursive (unary) relationship and trace its two roles through real rows', scene: 'caves',
      beats: [
        { t: 'scene', scene: 'caves', caption: 'THE CARTOGRAPHERS’ CAVES · THE LOOPING GALLERY · 12:25 PM' },
        { t: 'narrate', text: 'An icy stream runs beside the path: snowmelt from the Atlas, a range that stretches some 2,500 kilometres from Morocco to Tunisia. Above it the cartographers painted one box, Staff, with a line that loops out and comes straight back.' },
        { t: 'say', who: 'juno', text: 'That line has commitment issues. It left home and came right back.' },
        { t: 'say', who: 'grant', text: 'It came back on purpose. Read the words at its two ends: Supervisor and Supervisee. A supervisor is also a member of staff.' },
        { t: 'say', who: 'rook', text: 'So Staff takes part in the same relationship twice: once as the one supervising, once as the one being supervised.' },
        { t: 'journal', title: 'Recursive relationships', md: `
:::def Recursive relationship
A **recursive** relationship is one in which the **same entity type participates more than once in different roles**.
:::

*Staff (Supervisor) Supervises Staff (Supervisee).* *Supervises* associates a member of staff with a supervisor, where the supervisor is **also a member of staff**. So the Staff entity type participates **twice**: first as the **Supervisor**, and second as the member of staff who is supervised, the **Supervisee**.

\`\`\`text
+-------+ Supervisor
| Staff |------------+
+---+---+            |
    | Supervisee     | Supervises
    +----------------+
\`\`\`

Recursive relationships are sometimes called **unary** relationships: only **one** entity type takes part, in different roles. That is why the lecture defines a relationship type as a set of associations between **one or more** participating entity types: in a recursive relationship there is only one.

## At the occurrence level
Each *Supervises* occurrence links **two Staff occurrences**, one in each role. The same member of staff can be the Supervisor in one occurrence and the Supervisee in another.

:::tip How a table stores it
A recursive relationship becomes a foreign key that refers to **its own relation**, such as Staff.supervisorNo referring to Staff.staffNo. That is the “(possibly the same) relation” in World 1’s definition of a foreign key.
:::

:::exam
Define it in the lecture’s words (**same entity type**, **more than once**, **different roles**) and always give the example with both role names: Staff (Supervisor) *Supervises* Staff (Supervisee).
:::
` },
        { t: 'choice', who: 'grant', prompt: 'What makes *Supervises* a **recursive** relationship?', options: [
          { text: 'The same entity type, Staff, participates more than once, in different roles: Supervisor and Supervisee', correct: true, reply: 'Right. One entity type, two roles. A supervisor is a member of staff too, so both ends of the line attach to Staff.' },
          { text: 'It joins two different entity types', reply: 'That describes an ordinary binary relationship, such as Branch Has Staff. Both ends of Supervises attach to the same type.' },
          { text: 'Its degree is higher than two', reply: 'Degree higher than two makes a complex relationship, drawn as a diamond. Only one entity type takes part in Supervises.' },
          { text: 'Every member of staff must supervise someone', reply: 'Nothing says every member of staff supervises anyone. Recursion is about one entity type playing different roles.' },
        ] },
        { t: 'num', who: 'archivist', prompt: 'A ring of numbered stones is carved beneath the loop. The Archivist’s voice: “Seeker. How many **distinct entity types** participate in *Supervises*?”', visual: { kind: 'code', lang: 'text', code: LOOP }, answer: 1,
          explain: 'One: Staff. It takes part twice, in two different roles, but it is still a single entity type. That is why recursive relationships are sometimes called **unary**.' },
        { t: 'fill', who: 'archivist', prompt: 'The stones sink into the floor, revealing five letter-wheels. Complete the cartographers’ inscription: “Recursive relationships are sometimes called ____ relationships.”', accept: ['unary', 'unary relationship', 'unary relationships'], placeholder: 'One word',
          explain: '**Unary**: one entity type, taking part more than once in different roles. The wheels click into place.' },
        { t: 'say', who: 'juno', text: 'I know this pattern! My practice database has an emp table where mgr holds the empno of each employee’s manager. And the manager? Also an employee. Same loop, different century.' },
        { t: 'show', who: 'juno', text: 'Juno puts an occurrence-level picture of part of emp on your screen, like the semantic nets upstairs: each box is one employee occurrence, and each arrow is one *Manages* occurrence, drawn from the manager to the employee managed.', visual: { kind: 'graph', nodes: ['KING', 'JONES', 'SCOTT', 'ADAMS', 'SMITH', 'FORD'], edges: [['KING', 'JONES'], ['JONES', 'SCOTT'], ['SCOTT', 'ADAMS'], ['JONES', 'FORD'], ['FORD', 'SMITH']], directed: true } },
        { t: 'pick', who: 'grant', prompt: 'Now read the rows. Click every employee in this table who plays **both** roles: they have a manager here (the Supervisee role) **and** they manage someone here (the Supervisor role).', table: EMP, mode: 'rows', answer: [1, 3, 6, 7],
          explain: 'SCOTT, JONES, FORD and BLAKE have a manager and also manage someone: JONES reports to KING and manages SCOTT and FORD. KING has no manager, and SMITH, ADAMS and ALLEN manage nobody. One entity type, two roles, and one occurrence can play both.' },
        { t: 'sort', who: 'juno', prompt: 'Vane’s crew dropped a notebook of relationship sketches, and Juno reads them out. Which are **recursive**?', bins: ['Recursive: one entity type in different roles', 'Not recursive: different entity types'], items: [
          { text: 'Staff *Supervises* Staff', bin: 0 },
          { text: 'Person *Marries* Person', bin: 0 },
          { text: 'Course *IsPrerequisiteOf* Course', bin: 0 },
          { text: 'Employee *Manages* Employee, as in emp.mgr', bin: 0 },
          { text: 'Branch *Has* Staff', bin: 1 },
          { text: 'Staff *Manages* Branch', bin: 1 },
          { text: '*Registers*: Staff registers a Client at a Branch', bin: 1 },
        ], explain: 'Recursive means both ends attach to the same entity type: Supervises, Marries, IsPrerequisiteOf and emp’s Manages. Staff Manages Branch shares a verb with that last one but joins two different types, and Registers joins three. Look at the entity types, not the verb.' },
        { t: 'narrate', text: 'Torchlight swings around the bend. Silas Vane steps out of a side tunnel, grit still on his coat, two Syndicate diggers behind him with chisels raised.' },
        { t: 'say', who: 'vane', text: 'A box that points at itself? Sloppy work. My cartographers would paint a second box called Supervisor, draw a line between the two, and call it progress.' },
        { t: 'choice', who: 'grant', timer: 20, prompt: 'The diggers lift their chisels to the loop. Correct Vane before they strike: why does the Order paint only **one** Staff box?', options: [
          { text: 'A supervisor is also a member of staff, so one entity type participates twice, in different roles', correct: true, reply: 'Grant steps between the chisels and the wall: “Supervisors are staff. One type, two roles.” The diggers glance at each other and lower their tools.' },
          { text: 'UML forbids two boxes with similar names', reply: 'There is no such rule. The point is that a supervisor is a member of staff, not a different kind of thing.' },
          { text: 'A recursive relationship must be drawn as a diamond', reply: 'Diamonds are for complex relationships, of degree higher than two. A recursive relationship is a line from Staff back to Staff.' },
          { text: 'Vane is right: Supervisor deserves its own entity type', reply: 'A separate box would treat supervisors as a different kind of object, yet every supervisor is a member of staff. The loop records that directly.' },
        ] },
        { t: 'say', who: 'vane', text: 'Keep your little loop, Doctor. While you admire paintings, my crew is finding shortcuts. In these mountains, walls are only suggestions.' },
        { t: 'narrate', text: 'Vane slips back into the side tunnels. Where he stood, a crack in the rock breathes cold air, and through it you glimpse rows of carved wooden masks.' },
      ],
    },
    {
      id: 'r3-2-3', title: 'The Chamber of Masks', goal: 'Use role names where roles could be confused, and know when they are unnecessary', scene: 'caves',
      beats: [
        { t: 'scene', scene: 'caves', caption: 'THE CARTOGRAPHERS’ CAVES · CHAMBER OF MASKS · 1:10 PM' },
        { t: 'narrate', text: 'Masks carved from Atlas cedar hang around the chamber, each painted with a single word: Supervisor, Supervisee, Manager, Branch Office, Member of Staff. In the centre, a painting joins Staff and Branch with **two** lines.' },
        { t: 'say', who: 'grant', text: 'Role names. The cartographers hung a mask on each end of a line to say what part that entity plays there. Two lines between the same boxes? You need the masks to tell them apart.' },
        { t: 'journal', title: 'Role names', md: `
:::def Role names
**Role names** state the purpose each participant plays in a relationship.
:::

Relationships may be given role names to indicate the purpose that each participating entity type plays. They matter in two situations:

1. **Recursive relationships**, to determine the function of each participant. The first participation of Staff in *Supervises* has the role name **Supervisor**, and the second has the role name **Supervisee**.
2. **Two entities associated through more than one relationship.** Staff and Branch are linked by **Manages** and by **Has**, and role names clarify the purpose of each.

| Relationship | Role name at the Staff end | Role name at the Branch end | Read it as |
|---|---|---|---|
| Staff *Manages* Branch | **Manager** | **Branch Office** | Manager manages Branch Office |
| Branch *Has* Staff | **Member of Staff** | **Branch Office** | Branch Office has Member of Staff |

\`\`\`text
            +-------+
            | Staff |
            +-+---+-+
      Manager |   | Member of Staff
              |   |
    Manages v |   | ^ Has
              |   |
Branch Office |   | Branch Office
           +--+---+-+
           | Branch |
           +--------+
\`\`\`

The **v** and **^** show the reading direction: Staff *Manages* Branch reads downwards, Branch *Has* Staff reads upwards.

Role names are **usually unnecessary** when the function of the participating entities is **unambiguous**, as in PrivateOwner *POwns* PropertyForRent.

:::exam
Asked why role names matter? Give **both** situations with the lecture’s examples (Supervisor and Supervisee on *Supervises*; Manager and Branch Office on *Manages*; Branch Office and Member of Staff on *Has*), then say when they are **not** needed: when the roles are unambiguous.
:::
` },
        { t: 'match', who: 'archivist', prompt: 'The masks clatter from their pegs. The Archivist: “Seeker, return each mask to its place.” Numbers [1] to [4] mark the empty pegs on the painting.', visual: { kind: 'code', lang: 'text', code: MASKS }, pairs: [
          ['Mask [1]: Staff’s end of *Manages*', 'Manager'],
          ['Mask [2]: Branch’s end of *Manages*', 'Branch Office'],
          ['Mask [3]: Staff’s end of *Has*', 'Member of Staff'],
          ['Mask [4]: Branch’s end of *Has*', 'Branch Office'],
          ['In *Supervises*: the member of staff who supervises', 'Supervisor'],
          ['In *Supervises*: the member of staff who is supervised', 'Supervisee'],
        ], explain: 'Manager manages Branch Office, and Branch Office has Member of Staff. In the recursive Supervises, Staff takes part once as Supervisor and once as Supervisee.' },
        { t: 'say', who: 'juno', text: 'Masks for roles. Like Imilchil, in the eastern High Atlas: its twin lakes are Isli and Tislit, Tamazight for groom and bride. Legend says two lovers from feuding tribes wept them into being.' },
        { t: 'sort', who: 'grant', prompt: 'Two lakes, two roles, one entity type. Grant sweeps a torch across the chamber’s other paintings. For each one, are role names **needed**, or **usually unnecessary**?', bins: ['Role names needed', 'Usually unnecessary: roles are unambiguous'], items: [
          { text: 'Staff *Supervises* Staff', bin: 0 },
          { text: 'Person *Marries* Person, as in the legend of Isli and Tislit', bin: 0 },
          { text: 'Staff and Branch, linked by both *Manages* and *Has*', bin: 0 },
          { text: 'Course *IsPrerequisiteOf* Course', bin: 0 },
          { text: 'PrivateOwner *POwns* PropertyForRent, the only relationship between them', bin: 1 },
          { text: 'Client *States* Preference, the only relationship between them', bin: 1 },
          { text: 'Muleteer *Loads* Mule, the only relationship between them', bin: 1 },
        ], explain: 'Role names earn their place when roles could be confused: in recursive relationships (Supervises, Marries, IsPrerequisiteOf) and when two entities share more than one relationship (Manages and Has). A single relationship between two different entity types is unambiguous, so role names are usually unnecessary.' },
        { t: 'choice', who: 'grant', prompt: 'Grant switches to exam mode: “This one turns up on papers.” Why are role names **especially** important in Staff *Supervises* Staff?', options: [
          { text: 'The same entity type participates twice, so Supervisor and Supervisee distinguish the two roles', correct: true, reply: 'Full marks. Without role names both ends simply say Staff, and nobody can tell who supervises whom.' },
          { text: 'UML forbids recursive relationships unless they have role names', reply: 'UML allows recursive relationships; the lecture draws Supervises as a loop from Staff back to Staff. Role names make the loop readable.' },
          { text: 'Supervises is a ternary relationship', reply: 'Supervises has one entity type, not three. A ternary relationship joins three entity types around a diamond.' },
          { text: 'Role names replace the multiplicities on a recursive relationship', reply: 'They do different jobs. Role names say what part each end plays; multiplicities, which you will meet deeper in these caves, say how many.' },
        ] },
        { t: 'say', who: 'vane', text: 'Role names are decoration, Doctor! My drills will scrape them off your precious walls, and the lines will still connect.' },
        { t: 'say', who: 'juno', text: 'Rook, those are Syndicate drills right above you! And Vane’s wrong. In SQL a recursive relationship is a table joined to itself, and the aliases are the role names. Prove it on my emp table, fast.' },
        { t: 'sql', who: 'juno', prompt: 'emp(empno, ename, job, mgr, hiredate, sal, comm, deptno) records Employee *Manages* Employee: mgr holds the empno of each employee’s manager. Alias **w** plays the worker (Supervisee) role and **m** the manager (Supervisor) role. For every employee in **department 20**, list the worker’s **ename** then the manager’s **ename**.', dataset: 'company',
          starter: 'SELECT w.ename AS worker, m.ename AS manager\nFROM emp w JOIN emp m ON ___\nWHERE w.deptno = 20;',
          solution: 'SELECT w.ename, m.ename FROM emp w JOIN emp m ON w.mgr = m.empno WHERE w.deptno = 20;',
          hint: 'A worker’s mgr holds the manager’s empno, so the condition is w.mgr = m.empno.',
          explain: 'Vane is wrong. With one table used twice, only the aliases w and m tell the roles apart, just as Supervisor and Supervisee do on the diagram. JONES reports to KING, SCOTT and FORD to JONES, SMITH to FORD and ADAMS to SCOTT. Swap the roles (m.mgr = w.empno) and you would list subordinates instead.' },
        { t: 'choice', who: 'juno', timer: 15, prompt: 'The ceiling is coming down! One last painting blocks the exit: Newspaper *Advertises* PropertyForRent, the only line between those two boxes. Does it need role names?', options: [
          { text: 'No: the roles are unambiguous, so role names are usually unnecessary', correct: true, reply: 'The painting swings aside and you dive through as the chamber caves in behind you. One line between two different entity types: nothing to disambiguate.' },
          { text: 'Yes: every relationship must carry role names', reply: 'Not every relationship needs them. They are usually unnecessary when the roles are unambiguous.' },
          { text: 'Yes: Advertises is recursive', reply: 'Recursive means one entity type in two roles. Newspaper and PropertyForRent are two different entity types.' },
          { text: 'Yes: two different entity types always need role names', reply: 'One relationship between two different entity types is already clear. Role names matter for recursion, or when two entities share more than one relationship.' },
        ] },
        { t: 'match', who: 'archivist', prompt: 'You land in a narrow passage, coughing dust. One last carving glows above it: five relationships and five empty plaques. The Archivist: “A final reading, Seeker. Name the degree of each.”', pairs: [
          ['Branch *Has* Staff', 'Binary (2)'],
          ['Staff registers a Client at a Branch', 'Ternary (3)'],
          ['A Solicitor arranges a Bid for a Buyer with a FinancialInstitution', 'Quaternary (4)'],
          ['Staff *Supervises* Staff', 'Recursive (unary)'],
          ['Mapmaker *Trains* Mapmaker', 'Recursive (unary)'],
        ], explain: 'Count the participating entity types. Has joins two (binary), Registers three (ternary) and Arranges four (quaternary). Supervises and Trains each have one entity type taking part twice, in different roles: recursive, sometimes called unary. This is the classic exam matching question.' },
        { t: 'say', who: 'archivist', text: 'Seeker. You have counted the hands on every diamond, followed the loop home and returned each mask to its place. The cartographers would have welcomed you.' },
        { t: 'journal', title: 'Level recap: degree, recursion and role names', md: `
- **Degree** = the number of participating entity types: **binary** (2, the most common), **ternary** (3, *Registers*), **quaternary** (4, *Arranges*). Not to be confused with the degree of a relation, which counts attributes.
- Degree higher than two = a **complex relationship**, drawn in UML as a **diamond** holding the name, with **no direction arrow**. Each occurrence includes one occurrence from every participant.
- **Recursive** (sometimes called **unary**): the same entity type participates more than once in different roles, as in Staff (Supervisor) *Supervises* Staff (Supervisee). In a table it becomes a foreign key to its own relation (emp.mgr → emp.empno).
- **Role names** state the purpose each participant plays. Use them for recursive relationships and when two entities are linked by more than one relationship (Staff *Manages* Branch, Branch *Has* Staff). They are usually unnecessary when the roles are unambiguous.

:::exam
The classic matching question: Branch *Has* Staff → binary (2); Staff registers a Client at a Branch → ternary (3); a Solicitor arranges a Bid for a Buyer with a FinancialInstitution → quaternary (4); Staff *Supervises* Staff → recursive (unary). Count entity **types**, never occurrences, and remember that the diamond has no arrow.
:::
` },
        { t: 'relic', title: 'Recursive queries in SQL:1999', year: '1999', text: 'Recursive relationships are everywhere: chains of command, family trees, parts built from other parts. Before 1999, standard SQL could follow such a hierarchy only one level per self-join, so a query had to know the depth in advance. The **SQL:1999** standard added **recursive queries** (WITH RECURSIVE), so one query can follow a self-referencing key like emp.mgr from the president all the way down to the newest clerk. Oracle had long offered its own CONNECT BY clause for the same job.' },
        { t: 'narrate', text: 'The passage opens onto a fresh wall. Every box on it is divided into little cells, like an agadir, the fortified Amazigh granary where each family kept its own storeroom. One cell reads /totalStaff. Another, telNo [1..3].' },
        { t: 'say', who: 'grant', text: 'Attributes, Rook: what each entity actually holds. Simple, composite, multi-valued, derived. Drink some water first. That wall is next.' },
      ],
    },
  ],
}
export default level
