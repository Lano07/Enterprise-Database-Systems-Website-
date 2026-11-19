import type { Level, TableData } from '../../expedition/types'

const RULE_CARD: TableData = {
  caption: 'Draft rule card: SunStar rule 6',
  head: ['Checklist item', 'What the draft card records'],
  rows: [
    ['Name, statement, scope, owner', '“Type lock”: a member’s assigned membership type must not be changed after activation. Scope: all members. Owner: none recorded'],
    ['One principal idea, defined terms', 'One idea. “Activation” is defined in the glossary'],
    ['Quantities, conditions, exceptions, time limits', 'Time limit stated: after activation. No exceptions apply'],
    ['Examples and counterexamples', 'Should pass: a Gold member who never changes type. Should fail: none written'],
    ['Source, rationale, effective date, version', 'Source: the SunStar proposal. Rationale: stable fees. Effective 1 March. Version 1.2'],
    ['Enforcement location', 'A trigger that rejects type changes after activation'],
    ['No conflict with other approved rules', 'Clashes with approved rule R9: “A member may upgrade to Gold at any time”'],
  ],
}

const PG4: TableData = {
  caption: 'The counterexample: PG4 in PropertyForRent',
  head: ['propertyNo', 'street', 'city', 'postcode', 'type', 'rooms', 'rent', 'ownerNo', 'staffNo', 'branchNo'],
  rows: [['PG4', '6 Lawrence St', 'Glasgow', 'G11 9QX', 'Flat', 3, 350, 'CO40', null, 'B003']],
}

const SCHEMA = `-- A membership schema: business rules turned into database enforcement
CREATE TABLE MembershipType (
  membershipTypeId NUMBER PRIMARY KEY,
  typeName  VARCHAR2(20) NOT NULL UNIQUE,   -- a type must have a unique name
  fee       NUMBER(6,2)  NOT NULL
            CHECK (fee >= 0)                -- domain / value: never negative
);

CREATE TABLE Member (
  memberId         NUMBER PRIMARY KEY,
  name             VARCHAR2(40) NOT NULL,
  membershipTypeId NUMBER NOT NULL          -- cardinality: exactly one type
                   REFERENCES MembershipType,
  activated        CHAR(1) DEFAULT 'N' NOT NULL
                   CHECK (activated IN ('Y', 'N'))
);

-- Temporal / state: a trigger can compare the old row with the new one
CREATE OR REPLACE TRIGGER member_type_lock
BEFORE UPDATE OF membershipTypeId ON Member
FOR EACH ROW
WHEN (OLD.activated = 'Y')
BEGIN
  RAISE_APPLICATION_ERROR(-20001, 'Type cannot change after activation');
END;
/

-- Not in the database at all:
--   approving a new membership type     (workflow)
--   checking a new member's photo ID    (documented manual control)`

const level: Level = {
  id: 'x-r2-rules', realm: 'r2', order: 2, lesson: 'r2-rules', topic: 'rules',
  title: 'Business rules: sources, types and how to write them',
  summary: 'The guild’s charter is written in riddles. Rewrite them as business rules: why rules matter and their five sources, what a business rule is, rule versus assumption versus problem, the six rule types and where each is enforced, the seven writing guidelines and the subject–modal–verb–object pattern in both directions, the SunStar and LibBook cases, and the review checklist.',
  sublevels: [
    {
      id: 'r2-2-1', title: 'The Mother Rule', goal: 'Explain why business rules matter, name their five sources, define a business rule, and tell rules from assumptions and problems', scene: 'venice',
      beats: [
        { t: 'scene', scene: 'venice', caption: 'CA’ DEI REGISTRI · THE CHARTER ROOM · 9:40 AM' },
        { t: 'narrate', text: 'The flood has drained from the squares. In the charter room, this morning’s chalk still reads: statements → atomic, testable rules → model → schema. Beside it, Juno projects her scans of the stolen statute book. Every page is a riddle.' },
        { t: 'say', who: 'grant', text: 'Step two on that board is today’s work. The name mariegola is often explained as “mother rule”, and a state magistracy, the Giustizia Vecchia, oversaw the guilds and approved their statutes.' },
        { t: 'say', who: 'juno', text: 'Riddle one: “Let each brother keep his trades as is fitting, and pay what is right, when it is right.” Doctor, you said riddles are badly written business rules. This one is a horoscope.' },
        { t: 'say', who: 'archivist', text: 'Seeker. The Order hid the way forward behind these riddles. A rule that cannot be read cannot be followed, and a rule that cannot be followed protects nothing.' },
        { t: 'journal', title: 'Why rules matter, and where they come from', md: `
## Why business rules matter
It is important to **identify and document business rules** when designing a database. Business rules:

- let the developer or architect understand the **relationships and constraints** among the participating entities;
- explain the **standard procedures** the organisation uses when handling its data.

Rules should be **simple**, **easy to understand**, **approved by the business** and **kept up to date**.

:::key Why this matters
**Unclear rules** become **ambiguous requirements**, and ambiguous requirements become **inconsistent data and software behaviour**.
:::

Riddle one says each brother pays “what is right, when it is right”. Every clerk guessed differently, and that is how three clerks came to quote one merchant three different amounts.

## Where rules come from
Business rules are generally provided or discovered through five sources:

| Source | What it gives you |
|---|---|
| **Managers and policy makers** | The policies the business has decided on |
| **End-user interviews** | How the people who handle the data really work |
| **Documentation, procedures, standards and operation manuals** | Rules that are already written down |
| **Laws and regulations** | What the law requires of the business |
| **Existing forms, reports and systems** | Rules hidden in the boxes, columns and checks already in use |

:::exam
**Importance:** rules reveal the relationships and constraints among entities and the standard procedures for handling data; they should be simple, easy to understand, approved by the business and kept up to date; unclear rules lead to ambiguous requirements, and those lead to inconsistent data and software behaviour. **Sources:** name all five.
:::
` },
        { t: 'choice', who: 'grant', prompt: 'Riddle one made three clerks quote one merchant three different amounts. Which chain explains how a single sentence did that?', options: [
          { text: 'Unclear rules became ambiguous requirements, and ambiguous requirements became inconsistent data and behaviour', correct: true, reply: 'Exactly. Nobody could say which amount or which date was required, so each clerk guessed, and the ledgers drifted apart.' },
          { text: 'The inconsistent ledgers came first and made the rule unclear', reply: 'Backwards. The vague rule came first; the contradictory ledgers are its result.' },
          { text: 'The rule is fine; the real trouble is that the ledgers are on paper', reply: 'A database would only store the clerks’ guesses faster. No system can enforce a rule that nobody can state precisely.' },
          { text: 'The clerks are careless; more careful clerks would all agree', reply: 'Even perfect clerks cannot agree on what “what is right” means. The ambiguity is in the rule, not in the people.' },
        ] },
        { t: 'multi', who: 'juno', prompt: 'Juno is drafting a memo to the guild master: why the charter must spell out its rules, and what every rule should be like. Which statements belong in the memo? Select all.', options: ['Documented rules reveal the relationships and constraints among the guild’s entities', 'Documented rules explain the standard procedures the guild uses when handling its data', 'Every rule should be simple and easy to understand', 'Every rule should be approved by the business and kept up to date', 'Rules should be written in SQL so the database can run them', 'A rule known only to the head clerk is good enough', 'Once written, a rule should never change', 'The longer and more elaborate a rule, the better'], answer: [0, 1, 2, 3],
          explain: 'Documented rules let a designer see the relationships and constraints among entities and the standard procedures for handling data, and every rule should be simple, easy to understand, approved by the business and kept up to date. SQL is one way to enforce some rules, not the language rules are written in; a rule only one clerk knows guides nobody else; a rule that is never updated drifts away from the business; and length breeds ambiguity.' },
        { t: 'match', who: 'grant', prompt: 'Grant spreads the guild’s papers across the table. Match each find to the **source** of business rules it represents.', pairs: [
          ['The guild master’s order that dues fall due on the feast of Saint Mark', 'Managers and policy makers'],
          ['What the dues clerk told Juno when she asked how a payment gets recorded', 'End-user interviews'],
          ['The guild’s handbook of procedures for admitting an apprentice', 'Documentation, procedures, standards and operation manuals'],
          ['A decree of the Giustizia Vecchia on honest weights and measures', 'Laws and regulations'],
          ['The old admission form, with a box for exactly one sponsor', 'Existing forms, reports and systems'],
        ], explain: 'Policy comes from the people who set it, practice from the people who do the work, written procedure from manuals and standards, obligations from laws and regulations, and hidden rules from the forms and systems already in use: a form with one box for one sponsor is itself a rule.' },
        { t: 'say', who: 'rook', text: 'Five sources, got it. But what does a proper rule actually look like?' },
        { t: 'journal', title: 'What is a business rule?', md: `
:::def Business rule
A **business rule** is a **precise, declarative** statement that **defines or constrains** an aspect of the business.
:::

- It describes what **must**, **may**, or **must not** be true.
- It is **independent of any particular software implementation**.
- It should be **atomic** (one idea), **unambiguous** (one possible reading), **testable** (data or activity can pass or fail it), and **owned by an identifiable business authority**.

| | Statement | Why |
|---|---|---|
| **Good** | *Each member must be assigned to exactly one membership type.* | An explicit modal (must), a precise quantity (exactly one), and every member record can be checked against it |
| **Weak** | *The membership screen should be user-friendly.* | A **quality goal**, not a precise data rule: no record can pass or fail it |

:::warn Declarative, not procedural
A rule says **what** must be true, never **how** or **in what order** to do the work. “Open the ledger, find the page, then write the payment” is a procedure. “Each payment must be recorded against exactly one member” is a rule.
:::

:::exam
Define a business rule using the key words: **precise**, **declarative**, **defines or constrains**, **must / may / must not**, **implementation-independent**, **atomic, unambiguous, testable** and **owned**. Then contrast the good example with the weak one.
:::
` },
        { t: 'choice', who: 'archivist', prompt: 'The charter’s first lock wants a true business rule. Which statement qualifies?', options: [
          { text: 'Each member must be assigned to exactly one membership type.', correct: true, reply: 'The lock turns. Precise and declarative: an explicit modal, an exact quantity, and every member record can be tested against it.' },
          { text: 'The membership screen should be user-friendly.', reply: 'A quality goal, not a precise data rule. No record in any ledger could pass or fail it.' },
          { text: 'Members should probably pay something every year.', reply: '“Should probably” is no modal and “something” is no quantity. Nobody could test it, and the guild could not approve it as written.' },
          { text: 'The MEMBER table must have a NOT NULL column called TYPE_ID.', reply: 'That is an implementation detail. A business rule must be independent of any particular software implementation.' },
        ] },
        { t: 'sort', who: 'grant', prompt: 'The clerks have scribbled their own drafts in the margins. Which pass the definition of a business rule, and which fail it?', bins: ['Passes: a business rule', 'Fails the definition'], items: [
          { text: 'A member must not practise more than three trades.', bin: 0 },
          { text: 'An apprentice may attend the guild’s assemblies.', bin: 0 },
          { text: 'Each ledger must be kept by exactly one clerk.', bin: 0 },
          { text: 'The ledgers should look more professional.', bin: 1 },
          { text: 'First open the ledger, then find the member’s page, then write the payment.', bin: 1 },
          { text: 'Merchants are generally honest.', bin: 1 },
          { text: 'The dues table needs an index on memberNo.', bin: 1 },
          { text: 'Each member must pay annual dues and must attend every assembly.', bin: 1 },
        ], explain: 'The first three state what must, may or must not be true, precisely enough to test. The rest fail: a quality goal nobody can test, a procedure (step-by-step how, not declarative), an opinion, an implementation detail, and two ideas glued together with “and”, which is not atomic. Split that one into two rules.' },
        { t: 'say', who: 'archivist', text: 'Not every sentence in a charter is a rule, Seeker. The back pages hold the clerks’ beliefs and complaints too. Separate what must be true from what is merely believed, and from what is broken.' },
        { t: 'journal', title: 'Rule, assumption or problem?', md: `
| Business rule | Assumption | Problem |
|---|---|---|
| A statement that defines or constrains the business and can be **validated against business activity or data** | A fact or statement **taken for granted until it is verified**; it should be **recorded and assigned for confirmation** | A **situation that requires attention** and a possible solution to alleviate it |

:::key The practical distinction
A **problem** explains **why change is needed**. A **rule** states **what must be true**. An **assumption** records **what is currently believed but not yet confirmed**.
:::

| Statement | It is a… | Evidence |
|---|---|---|
| *New book arrivals must occur on the 21st of every month.* | Business rule | It prescribes required business behaviour |
| *The librarian cannot easily identify DVDs that are more than two weeks overdue.* | Problem | It describes a deficiency that needs a solution |
| *The current system probably uses Oracle Database 10g and runs on UNIX.* | Assumption | “Probably”: it is uncertain and must be verified |

:::warn Read the meaning, not one word
“A membership type **cannot be changed** after activation” is a **rule**: it prescribes. “The librarian **cannot easily identify** overdue DVDs” is a **problem**: it describes a difficulty.
:::
` },
        { t: 'sort', who: 'archivist', prompt: 'The charter’s back pages mix rules with the clerks’ beliefs and complaints. Place each statement in its slot.', bins: ['Business rule', 'Assumption', 'Problem'], items: [
          { text: 'New book arrivals must occur on the 21st of every month.', bin: 0 },
          { text: 'A membership type cannot be changed after activation.', bin: 0 },
          { text: 'Each guild member must pay dues before the feast of Saint Mark.', bin: 0 },
          { text: 'The current system probably uses Oracle Database 10g and runs on UNIX.', bin: 1 },
          { text: 'The dues clerk believes the oldest ledger survived the Rialto fire of 1514, but nobody has checked.', bin: 1 },
          { text: 'The librarian cannot easily identify DVDs that are more than two weeks overdue.', bin: 2 },
          { text: 'Three clerks quote the same merchant three different amounts.', bin: 2 },
          { text: 'The guild cannot produce a yearly report that anyone trusts.', bin: 2 },
        ], explain: 'Rules prescribe what must be true and can be validated against business activity or data. Assumptions are believed but unconfirmed (“probably”, “believes… nobody has checked”), so they are recorded and assigned for confirmation. Problems describe a situation that needs attention and a solution. The trap: “cannot be changed after activation” prescribes behaviour, so it is a rule.' },
        { t: 'narrate', text: 'As the last statement settles into its slot, Juno flicks her scanner to infrared. Beneath riddle one, a line of hidden ink glows on the wall: SECONDO SIGILLO · RIALTO.' },
        { t: 'say', who: 'juno', text: '“Second seal: Rialto.” The market is a two-minute walk. Bring your coat, Rook. Possibly a fish-proof one.' },
      ],
    },
    {
      id: 'r2-2-2', title: 'Six Seals at the Rialto', goal: 'Classify rules into the six database-relevant types and choose where each one is enforced', scene: 'venice', topic: 'rule-types',
      beats: [
        { t: 'scene', scene: 'venice', caption: 'THE RIALTO MARKET · 11:20 AM' },
        { t: 'narrate', text: 'The Rialto market is in full cry: fishmongers shouting under the Pescheria’s arches, gulls wheeling overhead. Venice has traded on this spot for more than nine centuries, and rebuilt the market after a great fire in 1514.' },
        { t: 'say', who: 'grant', text: 'And there is the Gobbo di Rialto: a crouching stone figure holding up a little stair. For centuries the Republic’s new laws were proclaimed from the column at the top. Laws and regulations, Rook: source number four, in stone.' },
        { t: 'say', who: 'juno', text: 'Six bronze seals are set into his steps, each stamped with a word: STRUCTURE, CARDINALITY, DOMAIN, DERIVATION, TIME. The sixth shows a crowned hand. I’m guessing that one means “who’s allowed”.' },
        { t: 'say', who: 'archivist', text: 'The Order sorted the rules a database cares about into six kinds, Seeker. Name the kind, and the seal will turn.' },
        { t: 'journal', title: 'Six types of rule', md: `
## Common database-relevant rule types
| Rule type | What it specifies | Example |
|---|---|---|
| **Structural fact** | Entities and relationships | A member belongs to a membership type |
| **Cardinality / participation** | Minimum and maximum participation | Each member must have exactly one membership type |
| **Domain / value constraint** | Allowed values, ranges or formats | Membership type must be Bronze, Silver or Gold |
| **Derivation** | How a value is calculated | Total fee equals base fee plus applicable charges |
| **Temporal / state** | When change is allowed | A membership type cannot be changed after activation |
| **Process / authorization** | Who may perform an action | Only a manager may approve a fee waiver |

:::tip Telling them apart
- Names the entities and how they relate, with no numbers: **structural fact**.
- Adds *how many* (exactly one, at least one, zero or more): **cardinality / participation**.
- Lists allowed values, a range or a format: **domain / value constraint**.
- Gives a formula: **derivation**.
- Says *when* a change is allowed: **temporal / state**.
- Says *who* may act: **process / authorization**.
:::

:::exam
Name all six types, say what each one specifies, and give an example of each. The membership examples in the table are the lecture’s own.
:::
` },
        { t: 'match', who: 'archivist', prompt: 'Six seals, six kinds. Match each rule type to what it specifies.', pairs: [
          ['Structural fact', 'Entities and relationships'],
          ['Cardinality / participation', 'Minimum and maximum participation'],
          ['Domain / value constraint', 'Allowed values, ranges or formats'],
          ['Derivation', 'How a value is calculated'],
          ['Temporal / state', 'When change is allowed'],
          ['Process / authorization', 'Who may perform an action'],
        ], explain: 'What exists and how it relates; how many; which values are allowed; how a value is calculated; when change is allowed; and who may act. Six kinds, six seals.' },
        { t: 'sort', who: 'juno', prompt: 'Juno has copied rules from the stall licences, and from an old stone plaque at the fish market that sets the smallest size at which each kind of fish may be sold. Turn the seals: which **type** is each rule?', bins: ['Structural fact', 'Cardinality / participation', 'Domain / value constraint', 'Derivation', 'Temporal / state', 'Process / authorization'], items: [
          { text: 'A merchant rents a stall at the market.', bin: 0 },
          { text: 'Each stall must be rented to exactly one merchant.', bin: 1 },
          { text: 'Each merchant may rent zero or more stalls.', bin: 1 },
          { text: 'A fish offered for sale must be at least the length carved on the plaque for its kind.', bin: 2 },
          { text: 'A stall’s grade must be A, B or C.', bin: 2 },
          { text: 'A merchant’s annual dues equal the stall fee plus any fines.', bin: 3 },
          { text: 'A sale must not be cancelled after its receipt is stamped.', bin: 4 },
          { text: 'Only the market inspector may approve a stall transfer.', bin: 5 },
        ], explain: 'A merchant renting a stall is a structural fact. Add “exactly one” or “zero or more” and it becomes cardinality. A minimum fish length and a list of grades are allowed values: domain. Dues worked out from a fee plus fines are a derivation. No cancelling after the stamp says when change is allowed: temporal / state. Only the inspector may approve: process / authorization.' },
        { t: 'narrate', text: 'The sixth seal clicks. From behind a crate of moeche, the soft-shell crabs Venetian fishermen catch only in spring and autumn, steps a man in an immaculate grey coat: Silas Vane, the original charter under his arm.' },
        { t: 'say', who: 'vane', text: 'Six seals, Doctor? Spare me the taxonomy. Put every rule in the database as a CHECK constraint and let the machine sort it out.' },
        { t: 'say', who: 'rook', text: 'Can a database really enforce every rule we write?' },
        { t: 'journal', title: 'Where is a rule enforced?', md: `
A rule may be enforced using:

| Enforcement | How it works | Example |
|---|---|---|
| **Database constraint** | Declared in the schema; the DBMS rejects violating data, whichever program sends it | A membership type must have a unique name |
| **Trigger** | Code the DBMS runs automatically when data changes; it can compare the old row with the new one | Reject a change to an activated member’s type |
| **Application logic** | Code in the programs that use the database | The checkout program adds the charges to the base fee |
| **Workflow** | An approval step in a business process | A new membership type goes through an approved business process |
| **Documented manual control** | A written procedure that people carry out and record | A clerk checks a new member’s photo ID before activation |

:::key Not every rule belongs inside the database
Some rules are enforced by **workflow**, **policy** or **application logic**, and some only by people following a documented procedure.
:::

## Rules and the conceptual model
Business rules feed a **conceptual model** of what the business means. A conceptual model is important because it:

- describes the **information needs** of the business;
- **facilitates discussion** and **prevents misunderstandings**;
- forms important **system documentation** and a sound basis for **logical and physical design**;
- documents **business processes** and considers relevant **laws and regulations**.

\`\`\`text
Business rules → Conceptual model        → Logical model              → Physical design
                 what the business means   tables, keys, constraints    storage and access
\`\`\`
` },
        { t: 'show', who: 'juno', text: 'Juno pulls up a schema she built for a book-rental client last year. The comments name the kind of rule each part enforces. You’ll write SQL like this in World 8; for now, just read which rule each line guards.', visual: { kind: 'code', lang: 'sql', code: SCHEMA } },
        { t: 'match', who: 'juno', prompt: 'Five ways to enforce a rule. Match each market rule to where it is best enforced.', pairs: [
          ['No two stalls may share a stall number', 'Database constraint'],
          ['Any update that changes a stall’s rent after the season has opened must be rejected', 'Trigger'],
          ['The billing program adds any fines to the stall fee when it prints a merchant’s dues', 'Application logic'],
          ['A stall transfer takes effect only after the market inspector signs an approval', 'Workflow'],
          ['Each evening an inspector checks every scale against the official weights and signs a logbook', 'Documented manual control'],
        ], explain: 'Uniqueness is a classic database constraint. A rule about changes over time, checked whenever an update arrives, is a trigger’s job. A calculation done by the program that prints the bill is application logic. An approval step is workflow. A person checking scales by hand and recording it is a documented manual control: no database can do that part.' },
        { t: 'choice', who: 'grant', timer: 15, prompt: 'Vane turns to leave, still insisting every rule belongs in a CHECK constraint. Correct him, fast: what has he got wrong?', options: [
          { text: 'Not every rule belongs inside the database: an inspector checking scales can only be a documented manual control, and an approval belongs to a workflow', correct: true, reply: 'Exactly. A rule may be enforced by a database constraint, a trigger, application logic, workflow or a documented manual control. Pick the one that fits the rule.' },
          { text: 'Nothing: a CHECK constraint can enforce any business rule', reply: 'A CHECK tests the values in a single row. It cannot sign an approval, weigh a fish or walk the market inspecting scales.' },
          { text: 'Rules should never be enforced inside the database at all', reply: 'Too far the other way. Unique stall numbers and allowed grades are exactly what database constraints are for.' },
          { text: 'He is right, as long as every CHECK is backed by a trigger', reply: 'Triggers handle rules about changes, but approvals and hands-on inspections still live outside the database.' },
        ] },
        { t: 'multi', who: 'grant', prompt: 'Grant sketches the journey on the back of a fishmonger’s receipt: business rules → conceptual model → logical model → physical design. Why is the **conceptual model** important? Select all.', options: ['It describes the information needs of the business', 'It facilitates discussion and prevents misunderstandings', 'It forms system documentation and a sound basis for logical and physical design', 'It documents business processes and considers relevant laws and regulations', 'It fixes the tables, keys and constraints', 'It fixes the storage and access paths on disk'], answer: [0, 1, 2, 3],
          explain: 'The conceptual model captures what the business means, in terms everyone can discuss, document and check against the law. Tables, keys and constraints come next, in the logical model; storage and access come last, in the physical design.' },
        { t: 'sql', who: 'juno', prompt: 'Derivation rules need not be stored at all. Juno reloads a clean copy of this morning’s sports database, which holds one: **a student’s total fee equals the sum of the prices of the sports they take**. Replace the blank so the query returns each **studentId** and **totalFee**.', dataset: 'sports',
          starter: 'SELECT p.studentId, ___ AS totalFee\nFROM Participation p JOIN Sport s ON p.sport = s.sport\nGROUP BY p.studentId;',
          solution: 'SELECT p.studentId, SUM(s.price) AS totalFee FROM Participation p JOIN Sport s ON p.sport = s.sport GROUP BY p.studentId;',
          hint: 'Add up the prices: replace ___ with SUM(s.price).',
          explain: 'Ann (100) owes 250, Bill (150) 150, Cara (175) 200 and Dev (200) 200. A derivation rule states how a value is calculated, so the total can be worked out whenever it is needed instead of being copied into a ledger where it goes stale, which is exactly how the guild’s ledgers drifted apart.' },
        { t: 'narrate', text: 'Vane has melted into the crowd. As your query returns, the six seals sink into the stone and a slot opens beneath the Gobbo’s stair. Inside: a brass tube holding a page of flawed, half-finished rules, and one line of verse.' },
      ],
    },
    {
      id: 'r2-2-3', title: 'The Unrefusable Gift', goal: 'Write rules with the seven guidelines and the subject–modal–verb–object pattern in both directions, and turn SunStar’s vague proposal into a precise rule set', scene: 'venice',
      beats: [
        { t: 'scene', scene: 'venice', caption: 'SCUOLA GRANDE DI SAN ROCCO · SALA DELL’ALBERGO · 2:30 PM' },
        { t: 'narrate', text: 'The page’s line of verse read: “Seek the hall where the saint received a gift none could refuse.” It led you past the brick bulk of the Frari to the Scuola Grande di San Rocco, its walls and ceilings ablaze with Tintoretto’s canvases.' },
        { t: 'say', who: 'grant', text: 'In 1564 the brothers held a competition for this ceiling. The story goes that rivals brought sketches, but Tintoretto installed a finished painting and offered it as a gift to the saint. Their rules did not let them refuse it.' },
        { t: 'say', who: 'rook', text: 'So the rules never said “sketches only”, and never said “no gifts”. Unstated conditions. A loophole you could row a gondola through.' },
        { t: 'journal', title: 'Seven guidelines for writing clear rules', md: `
1. Write **one rule per statement**.
2. Use **business vocabulary consistently** and **define important terms**.
3. Use explicit **modal words**: **must**, **must not** or **may**.
4. State **quantities precisely**: **exactly one**, **at least one**, **at most three**, **zero or more**.
5. State **conditions, exceptions and effective dates** explicitly.
6. **Avoid implementation details** unless the rule is genuinely technical.
7. Confirm that the rule can be **tested with examples and counterexamples**.

:::tip The Tintoretto test
The brothers asked for designs but never wrote down the condition (sketches only) or the exception (no gifts in place of entries). Guideline 5 exists because unstated conditions become loopholes.
:::

:::warn Vague words to hunt down
*should*, *ideally*, *usually*, *some*, *a few*, *as appropriate*, *what is right*: each one hides a missing modal, a missing quantity or a missing condition.
:::
` },
        { t: 'match', who: 'archivist', prompt: 'Seeker. The Order left seven flawed drafts on this page, and each breaks exactly one of the seven guidelines. Match each draft to the guideline it breaks.', pairs: [
          ['Each member must hold exactly one grade and must pay dues before the feast of Saint Mark.', 'One rule per statement'],
          ['Each brother must hold exactly one rank. (The guild’s glossary defines only Member and Grade.)', 'Consistent, defined business vocabulary'],
          ['Members should ideally pay their dues before the feast of Saint Mark.', 'Explicit modal words: must, must not, may'],
          ['Each master must sponsor a few apprentices.', 'Precise quantities'],
          ['Annual dues must be 60 ducats. (In fact apprentices pay nothing, and the new rate starts next year.)', 'Explicit conditions, exceptions and effective dates'],
          ['The MEMBER table must have a NOT NULL GRADE_ID column with an index.', 'No implementation details'],
          ['Members must take pride in the guild.', 'Testable with examples and counterexamples'],
        ], explain: 'Two rules glued together with “and”; undefined words (brother, rank); “should ideally” instead of must; “a few” instead of a number; a missing exception and start date; table-and-index talk; and a feeling nobody can test. Each draft is one guideline away from a rule.' },
        { t: 'relic', title: 'The Business Rules Manifesto', year: '2003', text: 'In 2003 the Business Rules Group, which began in 1989 as a project of GUIDE, an IBM users’ group, published the **Business Rules Manifesto**. Its ten articles call rules “a first-class citizen of the requirements world”, keep them separate from processes, and ask for them to be expressed declaratively, in natural-language sentences for the business audience. It even treats a rule and its enforcement as separate concerns. The group’s 1995 report gave the definition textbooks still echo: a statement that defines or constrains some aspect of the business.' },
        { t: 'journal', title: 'The sentence pattern, in both directions', md: `
## A useful sentence pattern
| Subject | Modal | Verb | Object + quantity |
|---|---|---|---|
| Each Member | must / may | belong to | exactly one type |

Add **conditions, exceptions and time limits** explicitly when they apply.

## Write both directions
Every relationship has two ends, so write a rule for each:

- **Forward:** Each Member **must** belong to **exactly one** MembershipType.
- **Reverse:** Each MembershipType **may** classify **zero or more** Members.

| Modal + quantity | Minimum | Maximum | Multiplicity |
|---|---|---|---|
| must … exactly one | 1 | 1 | \`1..1\` |
| must … at least one | 1 | many | \`1..*\` |
| may … zero or one | 0 | 1 | \`0..1\` |
| may … zero or more | 0 | many | \`0..*\` |

**must** makes participation **mandatory** (minimum 1); **may** makes it **optional** (minimum 0). In World 3 these become the multiplicities on an entity–relationship diagram.

:::exam
For a relationship, write **both** directions, each with a subject, an explicit modal, a verb and a precise quantity, and justify every “may … zero or more” (for example, a new membership type exists before anyone holds it).
:::
` },
        { t: 'sort', who: 'archivist', prompt: 'The page also holds two sentences about clerks and ledgers, cut into fragments. Sort each fragment into its slot in the pattern.', bins: ['Subject', 'Modal', 'Verb', 'Object + quantity'], items: [
          { text: 'Each Ledger', bin: 0 },
          { text: 'Each Clerk', bin: 0 },
          { text: 'must', bin: 1 },
          { text: 'may', bin: 1 },
          { text: 'be kept by', bin: 2 },
          { text: 'keep', bin: 2 },
          { text: 'exactly one Clerk', bin: 3 },
          { text: 'zero or more Ledgers', bin: 3 },
        ], explain: 'Forward: Each Ledger must be kept by exactly one Clerk. Reverse: Each Clerk may keep zero or more Ledgers. One relationship, two rules: mandatory with exactly one on one side, optional with zero or more on the other, since a newly sworn clerk keeps no ledgers yet.',
          after: { kind: 'md', md: '**Forward:** Each Ledger **must** be kept by **exactly one** Clerk.\n\n**Reverse:** Each Clerk **may** keep **zero or more** Ledgers.' } },
        { t: 'say', who: 'juno', text: 'Hang on. That schema I showed you at the market? I built it for SunStar Online Book Rentals. They had this exact fight: one vague sentence that had to become seven precise rules.' },
        { t: 'journal', title: 'Case: SunStar Online Book Rentals', md: `
## The situation
SunStar Online Book Rentals is a successful company that rents books. As the business grows, SunStar needs to enhance its information system to support proposed changes.

- The company **attracts new customers easily**.
- The number of rentals is **growing rapidly**.
- The customer base is **not stable**, which is a cause for concern.

**The lecture’s analysis question:** which statements describe **facts**, **problems**, **assumptions** or **enforceable business rules**?

:::tip How to classify a statement
- A **fact** simply describes the situation: nothing to fix, nothing uncertain, nothing prescribed.
- A **problem** is a situation that needs attention and a possible solution.
- An **assumption** is taken for granted until it is verified (watch for words like *probably*).
- A **business rule** prescribes what must, may or must not be true.
:::

## The proposed change
| Bronze | Silver | Gold |
|---|---|---|
| Free membership | Incurs a fee and provides privileges | Incurs a fee and provides privileges |

Additional membership types may be introduced later. Once a member is assigned a type, the type cannot be changed.

:::warn Important clarification
The vague statement “members will pay membership fees” is **not accurate**, because **Bronze membership is free**. The rule must distinguish the membership types.
:::
` },
        { t: 'sort', who: 'juno', prompt: 'Juno pastes SunStar’s brief into a shared note. Answer the lecture’s analysis question: place each statement.', bins: ['Fact: describes the situation', 'Problem: needs attention and a solution', 'Business rule: prescribes what must be true'], items: [
          { text: 'SunStar attracts new customers easily.', bin: 0 },
          { text: 'The number of rentals is growing rapidly.', bin: 0 },
          { text: 'The customer base is not stable, which is a cause for concern.', bin: 1 },
          { text: 'Bronze membership is free.', bin: 2 },
          { text: 'Silver and Gold memberships incur a fee and provide privileges.', bin: 2 },
          { text: 'Once a member is assigned a type, the type cannot be changed.', bin: 2 },
        ], explain: 'The first two describe the business as it is: nothing to fix, nothing uncertain, nothing prescribed. The unstable customer base is a cause for concern that needs a solution: a problem, and the reason SunStar wants memberships at all. The membership statements prescribe what must be true, so they are rules. None of the statements is an assumption: nothing is marked as uncertain.' },
        { t: 'choice', who: 'juno', prompt: 'SunStar’s first draft read “members will pay membership fees”. Why did Juno send it back?', options: [
          { text: 'It is not accurate: Bronze membership is free, so the rule must distinguish the membership types', correct: true, reply: 'That’s what I told them. It had no explicit modal or quantity either: “will pay” is a forecast, not a must.' },
          { text: 'It is too short: a rule needs at least two sentences', reply: 'Length is not the test. One precise sentence per rule is exactly what you want.' },
          { text: 'Fees are an implementation detail and do not belong in rules', reply: 'Fees are business facts, not implementation. The trouble is that the statement is false for every Bronze member.' },
          { text: 'Nothing: every membership type charges a fee', reply: 'Bronze is free. A rule that is false for one whole type of member can never be approved.' },
        ] },
        { t: 'journal', title: 'SunStar: the precise rule set and its model', md: `
## The precise rule set
1. Each member must be assigned to exactly one membership type.
2. A membership type must have a unique name.
3. Initially, the permitted types are Bronze, Silver and Gold.
4. Bronze membership has a fee of zero.
5. Silver and Gold memberships incur a fee and provide defined privileges.
6. A member’s assigned membership type must not be changed after activation.
7. New membership types may be introduced through an approved business process.

## The conceptual model the rules imply
- a **Member** entity and a **MembershipType** entity;
- a **many-to-one** relationship from Member to MembershipType: one type per member (\`1..1\`) and zero or more members per type (\`0..*\`);
- **value and state constraints** on the type and the fee.

:::warn Rule timing to confirm
The proposal says the type cannot change after **assignment**; the precise rule says after **activation**. A good analyst flags the difference and confirms when the type becomes unchangeable.
:::

:::exam
A SunStar answer plan: (a) “members will pay membership fees” is inaccurate because Bronze is free, and it has no explicit modal or quantity; (b) write the seven precise rules with must/may and exact quantities; (c) name Member and MembershipType, the many-to-one relationship read in both directions (\`1..1\` and \`0..*\`), and the value and state constraints on type and fee.
:::
` },
        { t: 'match', who: 'grant', prompt: 'Here is the model SunStar’s rules imply. Start at an entity and read the multiplicity at the far end: each Member belongs to `1..1` MembershipType, and each MembershipType classifies `0..*` Members. Now match each rule to what it becomes in the model.', visual: { kind: 'erd', a: 'Member', b: 'MembershipType', name: 'belongs to', ma: '0..*', mb: '1..1', attrsA: ['memberId {PK}', 'name', 'contactDetails', 'membershipTypeId {FK}'], attrsB: ['membershipTypeId {PK}', 'typeName', 'fee', 'privileges'] }, pairs: [
          ['Rule 1: each member must be assigned to exactly one membership type', '1..1 beside MembershipType on “belongs to”'],
          ['Rule 2: a membership type must have a unique name', 'typeName is unique within MembershipType'],
          ['Rules 3 and 4: the permitted types, and Bronze’s fee of zero', 'Value constraints on typeName and fee'],
          ['Rule 5: Silver and Gold incur a fee and provide privileges', 'The fee and privileges attributes of MembershipType'],
          ['Rule 6: no change of type after activation', 'A state constraint on each member’s type'],
        ], explain: 'A participation rule becomes a multiplicity, uniqueness becomes a key, permitted values become value constraints, described facts become attributes, and a timing rule becomes a state constraint. Rule 7 stays outside the schema: an approved business process. Examiners love asking for both directions of the relationship.' },
        { t: 'fill', who: 'archivist', prompt: 'Rule 7 lets SunStar introduce a new membership type before anyone holds it. The forward rule is “Each Member must belong to exactly one MembershipType.” Complete the **reverse** rule: “Each MembershipType may classify ___ Members.”', accept: ['zero or more', '0 or more', 'zero or many', '0 or many', '0..*', 'zero or more members'], placeholder: 'the quantity',
          explain: 'Each MembershipType may classify zero or more Members. A brand-new type has no members yet, so the reverse direction is optional (may) with a minimum of zero: the 0..* beside Member on the diagram.' },
        { t: 'choice', who: 'grant', prompt: 'The SunStar proposal says a type cannot change after **assignment**. The precise rule says after **activation**. What should the analyst do?', options: [
          { text: 'Flag the difference and confirm with the business owner when the type becomes unchangeable', correct: true, reply: 'Yes. Assignment and activation may be different moments, and the rule must name the right one. Ask the owner, then record the answer.' },
          { text: 'Choose activation quietly, because it sounds more precise', reply: 'Sounding precise is not the same as being confirmed. The business decides, and the decision is recorded.' },
          { text: 'Keep both words, since they mean the same thing', reply: 'They may not. A member could be assigned a type today and activated next week. Can the type change in between? Only the business can say.' },
          { text: 'Drop the rule, because timing rules cannot be enforced', reply: 'A trigger enforces it easily once the timing is confirmed. Dropping an approved requirement is never the fix.' },
        ] },
        { t: 'narrate', text: 'As the last blank fills, Juno’s scanner catches a watermark on the page: the guild’s own seal over a Roman numeral, XX. Twenty hundred hours. Eight in the evening, back at Ca’ dei Registri.' },
      ],
    },
    {
      id: 'r2-2-4', title: 'The Last Page', goal: 'Audit a rule with the review checklist, test a rule against data, and turn the LibBook proposal into precise, enforceable rules', scene: 'venice',
      beats: [
        { t: 'scene', scene: 'venice', caption: 'CA’ DEI REGISTRI · THE WATER HALL · 7:55 PM' },
        { t: 'narrate', text: 'Dusk. The guild hall is empty, and the canal laps at the steps of the androne, the ground-floor hall where merchants once unloaded cargo straight from their boats. On the charter’s last page, someone has pasted a typed sheet.' },
        { t: 'say', who: 'archivist', text: 'Seeker. The Order approved no rule without examining it first. Examine this one. Then face the final trial.' },
        { t: 'journal', title: 'Before you approve a rule', md: `
Before approving a rule, confirm that it has:

1. a clear **name**, **statement**, **scope** and **business owner**;
2. **one principal idea** and **defined terminology**;
3. explicit **quantities, conditions, exceptions and time limits**;
4. **examples that should pass** and **counterexamples that should fail**;
5. a **source**, **rationale**, **effective date** and **version history**;
6. an identified **enforcement location**: database, application, workflow or manual control;
7. **no conflict** with another approved rule.

Item 4 is where a rule meets the data. A business rule **can be validated against business activity or data**, so try to break it before you approve it.

:::exam
“Define business rule, assumption and problem, give an example of each, and list four checklist items.” A **rule** defines or constrains the business and can be validated against activity or data (new book arrivals must occur on the 21st of every month). An **assumption** is taken for granted until verified, and is recorded and assigned for confirmation (the current system probably uses Oracle Database 10g on UNIX). A **problem** is a situation that needs attention and a solution (the librarian cannot easily identify DVDs more than two weeks overdue). Then list any four checklist items.
:::
` },
        { t: 'pick', who: 'archivist', prompt: 'The draft card for SunStar’s rule 6. Click every row where the card **fails** the review checklist.', table: RULE_CARD, mode: 'rows', answer: [0, 3, 6],
          explain: 'Three failures: no business owner, no counterexample that should fail (for example, an activated Silver member switching to Gold), and a clash with approved rule R9. Everything else is in place. All three must be fixed before the rule is approved.' },
        { t: 'say', who: 'juno', text: 'Item four is my favourite. I still have the DreamHome archive from Trinidad on my laptop. Let’s hunt for a counterexample in real data.' },
        { t: 'sql', who: 'juno', prompt: 'Draft rule: “Each property for rent **must** be managed by **exactly one** member of staff.” Test it against the DreamHome archive: list the **propertyNo** of every property in PropertyForRent that has **no** member of staff assigned.', dataset: 'dreamhome',
          starter: 'SELECT propertyNo\nFROM PropertyForRent\nWHERE ',
          solution: 'SELECT propertyNo FROM PropertyForRent WHERE staffNo IS NULL;',
          hint: 'No staff assigned means staffNo IS NULL. Never write = NULL: a comparison with null is never true.',
          explain: 'PG4 has no member of staff, so the draft fails on real data. Either PG4 needs someone assigned, or the rule needs a truer quantity: “Each property for rent may be managed by at most one member of staff.” One counterexample, found in seconds: checklist item 4 at work.',
          after: { kind: 'table', table: PG4, hlCols: [8] } },
        { t: 'narrate', text: 'An engine idles outside. Silas Vane steps in from the water steps, rain on his shoulders, the original charter in one gloved hand.' },
        { t: 'say', who: 'vane', text: 'Checklists. Counterexamples. How quaint. I assume the vault opens for whoever holds the original charter, and I hold it.' },
        { t: 'choice', who: 'juno', prompt: 'Vane just stated an assumption as if it were a rule. What does a good analyst do with an assumption?', options: [
          { text: 'Record it and assign someone to confirm it: it is taken for granted until it is verified', correct: true, reply: 'Logged: “Vane assumes the original charter opens the vault.” Assigned for confirmation. My money says the Order cared about understanding, not paperwork.' },
          { text: 'Treat it as a business rule, since he stated it with confidence', reply: 'Confidence is not verification. A rule defines or constrains the business; an assumption is only believed until someone checks it.' },
          { text: 'Ignore it: assumptions never matter', reply: 'Unchecked assumptions sink projects. That is exactly why they are recorded and assigned for confirmation.' },
          { text: 'Classify it as a problem', reply: 'A problem is a situation that needs attention and a solution. This is a belief nobody has verified: an assumption.' },
        ] },
        { t: 'journal', title: 'The final trial: LibBook', md: `
The typed sheet is a proposal from **LibBook**, pasted in by the Order’s last keeper in Venice as a final trial.

:::story The LibBook proposal
LibBook is a successful digital library that rents CDs and provides access to the Internet for browsing its repository of articles and magazines. With the growing business, LibBook needs to enhance its information system to support proposed changes. LibBook attracts new members easily and the number of members is growing rapidly. The membership base is not stable, however, which is a cause for concern. The main idea is to introduce the concept of membership at LibBook. Members will pay a membership fee and initially, there will be three types of membership (corporate, student, individual), although more may be introduced later. Student membership is free. Corporate and Faculty memberships incur a fee but entitle the member to privileges. The type of membership can be changed only if sufficient justification is provided.
:::

**The task:** identify the business rules and the associated constraints. Write each rule in the **subject–modal–verb–object** pattern, write **both directions** of the membership relationship, and name the **enforcement location** of each rule.

:::tip Read it like an analyst
Flag first, write second. SunStar taught you to catch a statement that is false for one membership type, and two words that disagree (assignment and activation).
:::
` },
        { t: 'multi', who: 'grant', prompt: 'Flag the proposal before writing a single rule; examiners reward the analyst who spots the traps. Which statements are **inaccurate as written**, or use a membership type the proposal **never introduces**? Select all.', options: ['“Members will pay a membership fee”', '“Corporate and Faculty memberships incur a fee”', '“Initially, there will be three types of membership (corporate, student, individual)”', '“More may be introduced later”', '“Student membership is free”'], answer: [0, 1],
          explain: '“Members will pay a membership fee” is false for students: SunStar’s Bronze mistake again. “Faculty” is not one of the three types the proposal names (corporate, student, individual), so confirm whether it is a fourth type or a slip for individual. The rest are sound: three initial types, room for new ones, and a student fee of zero, which is a value, not a missing one.' },
        { t: 'choice', who: 'archivist', prompt: 'Now the vaguest sentence: “The type of membership can be changed only if sufficient justification is provided.” Which rewrite is a precise, testable business rule?', options: [
          { text: 'A member’s membership type may be changed only when a justification is recorded and approved.', correct: true, reply: 'Precise and testable, Seeker: any change of type without a recorded, approved justification is a counterexample. “Sufficient” has become something a clerk can check.' },
          { text: 'Membership types should rarely change.', reply: '“Should rarely” is neither a modal nor a quantity. Nobody could test it.' },
          { text: 'Members may change their membership type.', reply: 'The condition has vanished. Guideline 5: state conditions and exceptions explicitly.' },
          { text: 'UPDATE Member SET typeId = :newType WHERE justification IS NOT NULL;', reply: 'That is code, not a rule: procedural and tied to one implementation. Write the rule first; choose its enforcement afterwards.' },
        ] },
        { t: 'choice', who: 'grant', timer: 20, prompt: 'Vane, dripping on the flagstones, suggests a CHECK constraint on the fee column. Where is LibBook’s “change only with an approved justification” rule most naturally enforced?', options: [
          { text: 'By a workflow approval step, backed by a trigger that rejects type changes without an approved justification', correct: true, reply: 'It is a temporal / state rule with a process step. The approval lives in the workflow, and the trigger makes sure nobody slips a change past it.' },
          { text: 'By a CHECK constraint on the fee column, as Vane says', reply: 'The fee has nothing to do with it. A CHECK looks at one row’s values; it cannot see an approval or compare the old type with the new one.' },
          { text: 'By the primary key of Member', reply: 'A primary key identifies members. It says nothing about when their type may change.' },
          { text: 'It cannot be enforced at all', reply: 'It can. Rules may be enforced by constraints, triggers, application logic, workflow or a documented manual control. This one needs workflow plus a trigger.' },
        ] },
        { t: 'journal', title: 'The Merchant’s Rulebook: recap', md: `
## One model answer for LibBook
| Rule | Type | Enforced by |
|---|---|---|
| Each member must hold exactly one membership type. | Cardinality / participation | A NOT NULL foreign key from Member to MembershipType |
| Each membership type may classify zero or more members. | Cardinality / participation | Nothing extra: a new type may have no members yet |
| Initially, the membership types are corporate, student and individual. | Domain / value | The MembershipType rows; new types only through an approved process (workflow) |
| A student membership must have a fee of zero. | Domain / value | A CHECK constraint on the fee |
| A corporate membership must incur a fee and provide defined privileges. | Domain / value | A CHECK constraint on the fee, with privileges recorded per type |
| A member’s membership type may be changed only when a justification is recorded and approved. | Temporal / state, with a process step | A workflow approval, backed by a trigger that rejects changes without an approval |

Flag before approval: “Faculty” is not one of the named types, and the individual membership fee is never stated.

## What this level taught
- Rules reveal **relationships, constraints** and **standard procedures**; keep them **simple, easy to understand, approved and up to date**. Unclear rules → ambiguous requirements → inconsistent data and software behaviour.
- **Five sources**: managers and policy makers; end-user interviews; documentation, procedures, standards and manuals; laws and regulations; existing forms, reports and systems.
- A **business rule** is precise and declarative, defines or constrains the business, uses **must / may / must not**, is implementation-independent, atomic, unambiguous, testable and owned.
- **Rule** (what must be true) versus **assumption** (believed, not yet confirmed) versus **problem** (why change is needed).
- **Six types**: structural fact, cardinality / participation, domain / value, derivation, temporal / state, process / authorization. Enforce with a **database constraint, trigger, application logic, workflow or documented manual control**; not every rule belongs inside the database.
- Rules feed the **conceptual model** (what the business means), then the **logical model** (tables, keys, constraints) and the **physical design** (storage and access).
- **Seven guidelines** and the **subject + modal + verb + object/quantity** pattern, written in **both directions**.
- The **review checklist**: name, statement, scope, owner; one idea and defined terms; quantities, conditions, exceptions, time limits; examples and counterexamples; source, rationale, effective date, version; enforcement location; no conflicts.
` },
        { t: 'narrate', text: 'The charter’s binding gives a dry click. The typed sheet peels away, and beneath it, in the Order’s ink, is a plan of this very palazzo: a stair below the water hall, an iron gate, and a single hour. Midnight.' },
        { t: 'say', who: 'vane', text: 'A gate at midnight. Splendid. Enjoy your rulebook, Rook. Down there, I hear, the ledgers answer only to those who know how to ask.' },
        { t: 'say', who: 'grant', text: 'For once he is right. Rules tell us what must be true; to ask the vault what is true, we need a language built for asking. Rest while you can, Rook. Midnight.' },
      ],
    },
  ],
}
export default level
