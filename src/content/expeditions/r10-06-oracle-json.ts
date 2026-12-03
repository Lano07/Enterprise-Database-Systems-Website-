import type { Level } from '../../expedition/types'

const ASSET = {
  label: 'Tripod', cost: 90, units: 6,
  features: { colour: 'black' },
  labels: ['loan', 'studio'],
  feedback: [{ person: 'Ana', score: 4 }, { person: 'Raj', score: 5 }],
}

const ISLANDS: Record<string, unknown>[] = [
  { name: 'Motu Iti', pop: 120, reef: true, harbour: { depth: 4 } },
  { name: 'Tavua', pop: 2400, reef: true, harbour: { depth: 12 }, ferry: true },
  { name: 'Ahu Rei', pop: 800, reef: false, harbour: { depth: 15 } },
  { name: 'Rangi Atoll', pop: 60, reef: true, harbour: { depth: 3 } },
  { name: 'Koro Vai', pop: 3100, reef: false, harbour: { depth: 9 }, ferry: true },
]

const level: Level = {
  id: 'x-r10-oracle-json', realm: 'r10', order: 6, lesson: 'r10-oracle-json', topic: 'oraclejson',
  title: 'Native JSON in Oracle',
  summary: 'The three meanings of JSON, the JSON data type and OSON, SQL/JSON paths, JSON_VALUE, JSON_QUERY, JSON_EXISTS, JSON_TABLE, JSON_SERIALIZE and JSON_TRANSFORM, NULL policies, and the final choice of model for each job.',
  sublevels: [
    {
      id: 'r10-6-1', title: 'Three Kinds of JSON', goal: 'Separate JSON values, the JSON data type and serialized text, and store a document safely', scene: 'islands',
      beats: [
        { t: 'scene', scene: 'islands', caption: 'THE SHIFTING ARCHIPELAGO, SOUTH PACIFIC. LOW TIDE, DAWN' },
        { t: 'narrate', text: 'Graphs, wide columns and CAP are behind Rook. Ahead, islands rise and sink with the tide, and the last Codex fragment sits where the sand keeps changing shape.' },
        { t: 'say', who: 'grant', text: 'Long before satellites, Polynesian navigators crossed this ocean by reading swells and stars. Today you read documents whose shape is never quite fixed. Same skill.' },
        { t: 'say', who: 'juno', text: 'The last fragment is behind a lock that speaks Oracle. It wants native JSON. Not text in a column. The real thing.' },
        { t: 'journal', title: 'Three things called JSON', md: `
## Three things called “JSON”
| Term | Meaning |
|---|---|
| JSON document/value | Structured content: objects, arrays, scalars |
| SQL **JSON data type** | Oracle’s native typed representation (stored as **OSON**) |
| Serialized JSON text | Characters for display or exchange |

:::key
Do not mix them up. The *value* is the content, the *data type* is how Oracle stores it (binary **OSON**), and *serialized text* is what you read or send.
:::

## Storing a document
\`\`\`sql
CREATE TABLE asset_catalog (
  asset_id    NUMBER PRIMARY KEY,
  supplier_id NUMBER,
  doc         JSON
);
INSERT INTO asset_catalog (asset_id, supplier_id, doc)
VALUES (701, 8, JSON(q'~{"label":"Tripod","cost":90,"units":6,
  "features":{"colour":"black"},"labels":["loan","studio"],
  "feedback":[{"person":"Ana","score":4},{"person":"Raj","score":5}]}~'));
SELECT asset_id, JSON_SERIALIZE(doc RETURNING CLOB PRETTY) AS readable_doc
FROM asset_catalog;
\`\`\`
- Column type **JSON** stores the document in OSON.
- **JSON(...)** parses text into the JSON type on insert.
- **JSON_SERIALIZE** turns the stored value back into readable text.

:::warn
Parsing is only the **first** validation layer. It proves the text is well-formed JSON, not that cost is a positive number. Add **CHECK constraints** for business rules (type **and** range).
:::
` },
        { t: 'sort', who: 'grant', prompt: 'Sort each statement under the kind of “JSON” it describes.', bins: ['JSON value', 'SQL JSON data type', 'Serialized text'],
          items: [
            { text: 'Objects, arrays and scalars', bin: 0 },
            { text: 'doc JSON declared on a column, stored as OSON', bin: 1 },
            { text: 'Characters for display or exchange', bin: 2 },
            { text: 'What JSON_SERIALIZE returns', bin: 2 },
            { text: 'Oracle’s native typed representation', bin: 1 },
            { text: '{"label":"Tripod"} as a structured value', bin: 0 },
          ],
          explain: 'Value = structured content. JSON data type = Oracle’s typed (OSON) storage. Serialized JSON = text for display or exchange, which is what JSON_SERIALIZE produces.' },
        { t: 'say', who: 'vane', text: 'Silas Vane here, on your frequency. A JSON column is just a VARCHAR with curly braces, surely. Store text, trust the text, and let NULL do the rest.' },
        { t: 'choice', who: 'grant', prompt: 'Vane claims the JSON type is “just text with braces”. What is the correct view?', options: [
          { text: 'JSON is a native type stored as OSON; text is only what you send in or display out', correct: true, reply: 'Right. Vane is wrong again. The type is Oracle’s typed representation, and serialized text is a separate thing.' },
          { text: 'JSON text and the JSON data type are identical', reply: 'Vane’s mistake, repeated. Serialized text is characters; the data type is OSON storage.' },
          { text: 'A JSON value can only be stored as OSON, never as text', reply: 'Text is still a legitimate way to exchange JSON. It is a different thing from the stored type.' },
          { text: 'The JSON type is a kind of XML', reply: 'No relation. Lab 6 was XML; Lab 7 is JSON, with its own paths and functions.' },
        ] },
        { t: 'fill', who: 'juno', prompt: 'Which function returns **character text for display** from a JSON column? Type its name.', accept: ['JSON_SERIALIZE', 'json_serialize'], placeholder: 'JSON_...',
          explain: 'JSON_SERIALIZE(doc RETURNING CLOB PRETTY) gives readable text. The JSON data type itself is never displayed raw.' },
        { t: 'order', who: 'grant', prompt: 'Put the lab’s workflow for the Tripod document in order.', items: [
          'CREATE TABLE asset_catalog with a doc JSON column',
          'INSERT the document using JSON(q\'~{...}~\')',
          'SELECT with JSON_SERIALIZE to read it as text',
        ], explain: 'Create the table, insert and parse the document into the JSON type, then serialize it back to readable text.' },
        { t: 'choice', who: 'grant', prompt: 'A supplier submits {"label":"Lamp","cost":-40}. It is valid JSON, so the insert succeeds. What would have stopped it?', options: [
          { text: 'A CHECK constraint on the cost value (type and range), since parsing only checks well-formedness', correct: true, reply: 'Yes. Parsing is the first layer. Business rules such as cost > 0 need a CHECK constraint.' },
          { text: 'Nothing can: JSON content is never constrained', reply: 'It can. CHECK constraints add type and range rules on top of parsing.' },
          { text: 'JSON_SERIALIZE, run after the insert', reply: 'JSON_SERIALIZE only converts to text. It validates nothing.' },
          { text: 'Declaring the column NUMBER', reply: 'Then it could not hold a document at all.' },
        ] },
        { t: 'say', who: 'archivist', text: 'The tide turns, Seeker. Learn how to point at one piece of a document, and the first island will hold.' },
      ],
    },
    {
      id: 'r10-6-2', title: 'Paths and Functions', goal: 'Write SQL/JSON paths and choose the right function by the result you need', scene: 'islands',
      beats: [
        { t: 'scene', scene: 'islands', caption: 'A CORAL SHELF, MID-TIDE' },
        { t: 'narrate', text: 'Stone markers rise from the reef, each carved with a dollar sign. Wayfinders once memorised routes this way: start at a known point and name every turn.' },
        { t: 'journal', title: 'SQL/JSON paths start at $', md: `
## SQL/JSON paths start at $
| Path | Meaning |
|---|---|
| $ | the whole value |
| $.label | root member label |
| $.features.colour | nested member |
| $.labels[0] | **first** array item (**JSON arrays are 0-based**; XML positions are 1-based!) |
| $.feedback[*] | every array item |
| $.labels[*]?(@ == "loan") | filter: items equal to "loan" |

Member names are **case-sensitive** ($.label is not $.Label).

:::exam
Frequent trap between Labs 6 and 7: **$.labels[0]** is the *first* label (JSON is 0-based), but XPath **PHONE[1]** is the first element (XML is 1-based).
:::
` },
        { t: 'show', who: 'juno', text: 'This is the Tripod document. Every path in this level runs against it.', visual: { kind: 'json', value: ASSET } },
        { t: 'jsonpath', who: 'juno', prompt: 'Select the nested **colour** value of the Tripod.', doc: ASSET, solution: '$.features.colour', starter: '$.', explain: '$.features.colour walks root, then features, then colour, returning "black".' },
        { t: 'jsonpath', who: 'grant', prompt: 'Select the **first** label of the Tripod. Remember the indexing rule.', doc: ASSET, solution: '$.labels[0]', starter: '$.labels', explain: 'JSON arrays are 0-based, so [0] is "loan". XPath would have used [1].' },
        { t: 'jsonpath', who: 'juno', prompt: 'Select the **person** of every feedback entry.', doc: ASSET, solution: '$.feedback[*].person', starter: '$.feedback', explain: '[*] visits every array item, then .person picks that member from each: Ana and Raj.' },
        { t: 'choice', who: 'grant', prompt: 'You write $.Label against the Tripod document. What do you get?', options: [
          { text: 'Nothing: member names are case-sensitive and the member is label', correct: true, reply: 'Correct. $.Label is not $.label. Always match the exact spelling.' },
          { text: '"Tripod", because paths ignore case', reply: 'They do not. Names are case-sensitive.' },
          { text: 'The whole document', reply: 'Only $ alone selects the whole value.' },
          { text: 'An array of every member', reply: 'There is no such shortcut with a wrong member name.' },
        ] },
        { t: 'say', who: 'vane', text: 'One function for everything, then. JSON_VALUE for all of it. Scalars, arrays, tables. I admire a simple plan.' },
        { t: 'journal', title: 'Choose the function by the result', md: `
## Choose the function by the result
| Need | Function |
|---|---|
| One scalar as an SQL value | **JSON_VALUE** |
| A complete object/array fragment | **JSON_QUERY** |
| A path/filter match test | **JSON_EXISTS** |
| Relational rows and columns | **JSON_TABLE** |
| Character text for display | **JSON_SERIALIZE** |
| A changed document value | **JSON_TRANSFORM** |

\`\`\`sql
SELECT JSON_VALUE(doc, '$.label' RETURNING VARCHAR2(60)) AS label,
       JSON_VALUE(doc, '$.cost'  RETURNING NUMBER ERROR ON ERROR) AS cost
FROM asset_catalog;

SELECT asset_id FROM asset_catalog
WHERE JSON_EXISTS(doc, '$.labels[*]?(@ == "loan")');
\`\`\`
- **RETURNING** sets the SQL type of the scalar.
- **JSON_EXISTS** goes in WHERE: it is a yes/no test.

:::tip
Ask first: “what shape of result do I need?” A scalar, a fragment, a yes/no, rows, text, or a changed document. The answer names the function.
:::
` },
        { t: 'match', who: 'grant', prompt: 'Match each Oracle SQL/JSON function to what it returns.', pairs: [
          ['JSON_VALUE', 'One scalar as an SQL value'],
          ['JSON_QUERY', 'An object or array fragment'],
          ['JSON_EXISTS', 'A true/false match test'],
          ['JSON_TABLE', 'Relational rows and columns'],
          ['JSON_SERIALIZE', 'Character text for display'],
          ['JSON_TRANSFORM', 'A changed document value'],
        ], explain: 'Choose the function from the required result shape. JSON_VALUE is scalar-only; JSON_QUERY returns whole fragments; JSON_EXISTS is for WHERE; JSON_TABLE makes rows; JSON_SERIALIZE makes text; JSON_TRANSFORM changes the document.' },
        { t: 'choice', who: 'juno', prompt: 'You need the entire **features** object, braces and all, as one value. Which function?', options: [
          { text: 'JSON_QUERY(doc, \'$.features\')', correct: true, reply: 'Yes. A complete object or array fragment is JSON_QUERY’s job.' },
          { text: 'JSON_VALUE(doc, \'$.features\')', reply: 'Vane’s mistake. JSON_VALUE returns one scalar as an SQL value, not a fragment.' },
          { text: 'JSON_EXISTS(doc, \'$.features\')', reply: 'That only tests whether the path matches. It returns no content.' },
          { text: 'JSON_TABLE(doc, \'$.features\')', reply: 'JSON_TABLE turns matches into relational rows and columns, not a fragment.' },
        ] },
        { t: 'choice', who: 'grant', prompt: 'Which query lists assets tagged “loan” in their labels array?', options: [
          { text: 'WHERE JSON_EXISTS(doc, \'$.labels[*]?(@ == "loan")\')', correct: true, reply: 'Right. A filter match test belongs in JSON_EXISTS inside WHERE.' },
          { text: 'WHERE JSON_VALUE(doc, \'$.labels\') = \'loan\'', reply: 'labels is an array, not a scalar. JSON_VALUE is the wrong tool and gives no reliable match.' },
          { text: 'WHERE JSON_SERIALIZE(doc) = \'loan\'', reply: 'That compares the whole document text to “loan”. It will never match.' },
        ] },
      ],
    },
    {
      id: 'r10-6-3', title: 'Rows, NULLs and the Final Choice', goal: 'Use JSON_TABLE, handle NULL/missing policies, then pick the right model for each job', scene: 'islands', topic: 'tradeoffs',
      beats: [
        { t: 'scene', scene: 'islands', caption: 'THE LAST ISLAND, HIGH TIDE' },
        { t: 'narrate', text: 'The water rises and half the archipelago vanishes. In 1976 the canoe Hōkūleʻa sailed from Hawaii to Tahiti guided by Mau Piailug, with no instruments. Rook reads the water the same way.' },
        { t: 'journal', title: 'JSON_TABLE: documents become rows', md: `
\`\`\`sql
SELECT a.asset_id, f.entry_no, f.person, f.score
FROM asset_catalog a,
     JSON_TABLE(a.doc, '$.feedback[*]'
       COLUMNS (entry_no FOR ORDINALITY,
                person VARCHAR2(30) PATH '$.person',
                score  NUMBER       PATH '$.score')) f;
\`\`\`
| Part | Role |
|---|---|
| \`'$.feedback[*]'\` | the row path: one output row per array item |
| COLUMNS ... PATH | each column picks a value relative to the row |
| **FOR ORDINALITY** | numbers rows from **1**; it is **not** the JSON array index |

- Use **LEFT JOIN JSON_TABLE(...)** to keep parents whose optional array is empty; a plain join drops them.

:::exam
FOR ORDINALITY starts at 1 even though the array index $.feedback[0] starts at 0.
:::
` },
        { t: 'choice', who: 'grant', prompt: 'Asset 701 has two feedback entries. What does FOR ORDINALITY give them?', options: [
          { text: '1 and 2', correct: true, reply: 'Yes. Ordinality numbers rows from 1. The array indexes would be 0 and 1.' },
          { text: '0 and 1', reply: 'Those are the array indexes in a path. FOR ORDINALITY starts at 1.' },
          { text: 'The score values', reply: 'Scores come from PATH \'$.score\', not from ordinality.' },
        ] },
        { t: 'num', who: 'juno', prompt: 'The catalog holds asset 701 with 2 feedback entries, asset 702 with 3, and asset 703 with an **empty** feedback array. How many rows does the query above return? (ordinary join)', answer: 5, explain: '2 + 3 = 5. Asset 703 has no entries, so a plain join drops it. A LEFT JOIN JSON_TABLE would return 6 rows.', unit: 'rows' },
        { t: 'choice', who: 'grant', prompt: 'The report must still show asset 703, which has no feedback. What do you change?', options: [
          { text: 'Use LEFT JOIN JSON_TABLE(...) so parents with an empty array are kept', correct: true, reply: 'Correct. The left join keeps the parent, with NULLs in the feedback columns.' },
          { text: 'Replace JSON_TABLE with JSON_VALUE', reply: 'JSON_VALUE returns one scalar, so it cannot unnest an array into rows.' },
          { text: 'Add FOR ORDINALITY', reply: 'Numbering rows does not rescue a parent with zero rows.' },
        ] },
        { t: 'journal', title: 'NULLs, policies, trials and change', md: `
## Missing, null and NULL are different
- A **missing field**, a **JSON null** and an **SQL NULL** are distinct things.
- Several of them can give one SQL NULL from JSON_VALUE, so you cannot tell them apart from the result alone.
- State a policy: **NULL / ERROR ON EMPTY** and **NULL / ERROR ON ERROR**, and use **JSON_EXISTS** as evidence that the path exists.

\`\`\`sql
JSON_VALUE(doc, '$.cost' RETURNING NUMBER ERROR ON ERROR)
\`\`\`

## Changing and trying
- **JSON_TRANSFORM** returns a changed document value.
- **SAVEPOINT / ROLLBACK TO** can isolate a trial insert, but **DDL commits implicitly**, so a CREATE TABLE ends your safety net.

:::warn
A NULL from JSON_VALUE does not tell you *why*: the field might be missing, JSON null, or the value might not fit RETURNING. Decide the policy, then check with JSON_EXISTS.
:::
` },
        { t: 'multi', who: 'grant', prompt: 'Which situations can make JSON_VALUE(doc, \'$.cost\') return an SQL NULL under default settings?', options: [
          'The cost member is missing',
          'The cost member is a JSON null',
          'The cost member is 90',
          'The policy is NULL ON EMPTY and the path finds nothing',
        ], answer: [0, 1, 3], explain: 'Missing, JSON null and an empty result under a NULL policy can all produce one SQL NULL. A value of 90 returns 90. This is why JSON_EXISTS is useful evidence.' },
        { t: 'choice', who: 'juno', prompt: 'You INSERT a trial document, then run CREATE INDEX, then ROLLBACK TO your savepoint. What happens?', options: [
          { text: 'The DDL committed implicitly, so the savepoint can no longer undo the insert', correct: true, reply: 'Yes. DDL commits implicitly. The trial insert is now permanent.' },
          { text: 'Everything is undone, including the index', reply: 'DDL cannot be rolled back; it commits the transaction first.' },
          { text: 'Only the index is undone', reply: 'Neither is undone: the implicit commit ended the transaction.' },
        ] },
        { t: 'say', who: 'grant', text: 'Before the finale, one more document skill. Not Oracle, but the same instinct: filter islands by their shape.' },
        { t: 'find', who: 'juno', prompt: 'Find every island with a **population above 500**.', collection: ISLANDS, solution: '{"pop":{"$gt":500}}', starter: '{"pop":', explain: '$gt keeps documents whose pop exceeds 500: Tavua, Ahu Rei and Koro Vai.' },
        { t: 'find', who: 'juno', prompt: 'Some islands have no **ferry** field at all. Find the islands that **have** a ferry field.', collection: ISLANDS, solution: '{"ferry":{"$exists":true}}', explain: '$exists tests for the presence of the field: Tavua and Koro Vai. A missing field is not the same as null.' },
        { t: 'scene', scene: 'islands', caption: 'THE CODEX CHAMBER, SLACK WATER' },
        { t: 'narrate', text: 'At the centre of the archipelago, ten pedestals ring a pool. Nine fragments glow. The tenth waits. Silas Vane steps out of the surf with a case of ledgers.' },
        { t: 'say', who: 'vane', text: 'Ten fragments, ten ideas, and one lovely answer for all of them. Everything is a table. Every island, every route, every pearl. Tables. And every missing value becomes NULL.' },
        { t: 'say', who: 'grant', text: 'Rook, the whole course has been about this. No model wins everywhere. Ask what the job needs.' },
        { t: 'match', who: 'archivist', prompt: 'Match each job to the model that fits it best, Seeker.', pairs: [
          ['Catalogue of products whose attributes vary per item', 'Document'],
          ['Session tokens fetched by one id, very fast', 'Key-value'],
          ['Massive time-stamped writes spread across partitions', 'Wide-column'],
          ['Friends-of-friends traversals', 'Graph'],
          ['Bank transfers with strict constraints and ACID', 'Relational'],
        ], explain: 'Documents suit varied shapes; key-value suits id lookups; wide-column suits huge partitioned writes; graphs suit relationship traversals; the relational model suits constrained, transactional data.' },
        { t: 'say', who: 'vane', text: 'Fine. Then explain why the Codex should not simply keep the document as the one true form.' },
        { t: 'choice', who: 'rook', prompt: 'Vane insists one model must hold everything. Rook’s answer?', options: [
          { text: 'Choose the model per job: relational for constraints, documents for flexible shapes, key-value, wide-column and graph where they fit', correct: true, reply: 'The ring of pedestals hums. Choosing by workload is the lesson of CAP, sharding and the whole course.' },
          { text: 'Always pick the newest model', reply: 'Fashion is not a requirement. Pick by access pattern, consistency need and shape of data.' },
          { text: 'Always pick the relational model', reply: 'That is Vane’s mistake in a different costume. Some jobs genuinely fit other models better.' },
          { text: 'Store everything as JSON text in one column', reply: 'That gives up types, constraints and the optimiser. Not even Oracle’s JSON type does that.' },
        ] },
        { t: 'narrate', text: 'Rook sets the tenth fragment into the pool. The ten pedestals flare together and the water turns bright as a lens. The Relational Codex assembles in the air, line by line.' },
        { t: 'say', who: 'juno', text: 'Every ledger on Vane’s case just went blank. The Null Syndicate’s accounts are empty. Not NULL. Empty. I checked with JSON_EXISTS.' },
        { t: 'say', who: 'vane', text: 'A table of regrets, then. Hm. Perhaps I should have read the documentation.' },
        { t: 'say', who: 'archivist', text: 'Seeker, you read the shape of the problem, not just the page. By the authority of the Order of the Index, I name Rook a member of the Order.' },
        { t: 'say', who: 'grant', text: 'You wanted to learn by doing. You did. Now go and pass that exam. I will bring the tea.' },
        { t: 'journal', title: 'Epilogue: the Relational Codex', md: `
## Ten worlds, one Codex
1. **The Archive of Port of Spain, Trinidad · Foundations**: data vs information and data utility; the DBMS, abstraction and data independence; functions and components; database types and users; relations, keys, nulls and integrity.
2. **The Merchant Ledgers of Venice · Business rules and relational algebra**: why organisations need a database; business rules; closure and the five fundamental operations; σ and π; ∪, −, ∩ and ×; joins, semijoin and division.
3. **The Cartographers’ Caves, Morocco · ER modelling**: entities, relationships and occurrences; degree, recursion and roles; attributes; keys; multiplicity (cardinality and participation); bridge entities for M:N.
4. **The Sunken Forge, Iceland · Normalization**: update anomalies; full, partial and transitive dependencies; UNF → 1NF → 2NF → 3NF.
5. **The Clockwork Observatory, Prague · Query processing**: the four steps; query trees (restrict before you join); linear vs index search; nested-loop, index and hash joins.
6. **The World-Tree Temple, Cambodia · Indexing**: B+ tree structure and search; insertion (copy up, push up); deletion (redistribute or merge); hashing.
7. **The Twin Bridges of the Andes, Peru · Transactions**: ACID; the log, WAL and recovery; lost update, dirty read, inconsistent analysis; schedules and precedence graphs; locking, 2PL, timestamps and MVCC; deadlocks.
8. **The Drowned City of SQLantis · SQL and PL/SQL**: datatypes; DDL and constraints; SELECT and functions; DML and transaction control; aggregates and joins; subqueries; views and access control; PL/SQL blocks, procedures and triggers.
9. **The Tower of Tags, Mesopotamia · XML**: semistructured data; well-formed XML; DTDs and validity; XPath and XQuery; XMLTYPE and SQL/XML in Oracle.
10. **The Shifting Archipelago, South Pacific · NoSQL and JSON**: JSON; document, key-value, wide-column and graph models; CAP, sharding and choosing a model; native JSON in Oracle.

:::key
The lesson of the whole Codex: **choose the model, the structure and the operation by the job**. Constraints and transactions where correctness matters, flexible documents where shapes vary, and the right index or path for the question you are asking.
:::

:::exam
Last-minute checklist: JSON arrays are 0-based, XML positions are 1-based. JSON_VALUE for a scalar, JSON_QUERY for a fragment, JSON_EXISTS to test, JSON_TABLE for rows. Name the access pattern before you name the model.
:::
` },
        { t: 'narrate', text: 'The tide settles. Ten fragments glow as one, and the archipelago holds its shape at last. Dawn comes up over the Pacific. The Order of the Index has a new member, and the Codex is whole.' },
      ],
    },
  ],
}
export default level
