import type { Level } from '../../expedition/types'

const BOOK = {
  title: 'To Kill a Mockingbird',
  author: 'Harper Lee',
  publishedYear: 1960,
  genre: ['Fiction', 'Southern Gothic'],
  publisher: { name: 'Harper & Row', location: 'New York' },
  characters: [
    { name: 'Atticus Finch', role: 'Father and Lawyer' },
    { name: 'Scout Finch', role: 'Narrator' },
  ],
}

const level: Level = {
  id: 'x-r10-intro', realm: 'r10', order: 1, lesson: 'r10-intro', topic: 'why-nosql',
  title: 'Why NoSQL, and JSON',
  summary: 'What NoSQL really means (and does not), the four workloads that outgrew one relational design, and the JSON format: objects, arrays, types, syntax, and how it compares with XML.',
  sublevels: [
    {
      id: 'r10-1-1', title: 'The Startup Outgrew One Server', goal: 'Say what NoSQL is, what it is not, and why it exists', scene: 'islands',
      beats: [
        { t: 'scene', scene: 'islands', caption: 'THE SHIFTING ARCHIPELAGO, SOUTH PACIFIC. DAWN, LOW TIDE' },
        { t: 'narrate', text: 'The seaplane banks over a chain of islands that look different from last year’s charts. Sandbars appear, reefs drown, a lagoon changes its shape with the tide. Nine fragments of the Codex ride in Rook’s satchel. One remains.' },
        { t: 'say', who: 'grant', text: 'The last fragment, Rook. Navigators here crossed thousands of kilometres of open ocean without instruments. In 1976 the canoe Hōkūle‘a sailed Hawaii to Tahiti that way, guided by Mau Piailug.' },
        { t: 'say', who: 'juno', text: 'And the Order hid the fragment in a place where the map changes with the tide. Fitting. Every island here has its own shape, and my tablet says each one stores data differently.' },
        { t: 'say', who: 'grant', text: 'Exactly why this world exists. Everything so far assumed one tidy relational design. Out here, one design won’t fit every job. Read the first journal.' },
        { t: 'journal', title: 'Mission 10.1: The startup outgrew one server', md: `
A startup has grown fast, and four jobs now strain a single relational design:

| Workload | What it needs |
|---|---|
| **User profiles** that keep changing shape | Flexible records |
| **Session store** | Microsecond lookups |
| **Sensors** writing thousands of readings a second | Very high write rates, distribution |
| **Fraud team** following money through networks of accounts | Relationship-centric queries |

One relational design won’t fit every job.

## What NoSQL is
- **NoSQL = “Not Only SQL”**: an **umbrella term** for several families of non-relational, often distributed stores. It is **not one technology**.
- Driven by workloads needing **flexible records, horizontal distribution, high write rates, low-latency access, or relationship-centric queries**.
- The four data-model families you will meet: **documents**, **key-value pairs**, **wide-column rows** and **graphs**.

:::key
**SQL databases remain right for many workloads.** NoSQL is an additional option, not a universal replacement.
:::
` },
        { t: 'say', who: 'vane', text: 'Charming lecture. But “NoSQL” says it plainly: NO SQL. Tables, schemas, rules, all abolished. Pure freedom. Every value could become anything. Or nothing. Preferably NULL.' },
        { t: 'choice', who: 'grant', prompt: 'Silas Vane claims NoSQL means “no SQL at all”. Which is the correct reading?', options: [
          { text: '“Not Only SQL”: an umbrella term for several families of non-relational, often distributed stores', correct: true, reply: 'Right. It adds options beside SQL. It is a family of designs, not one product and not a ban on SQL.' },
          { text: 'It is a single technology that replaces relational databases', reply: 'Vane would love that, but no. NoSQL covers many different families and replaces nothing across the board.' },
          { text: 'A relational database with the SQL language removed', reply: 'NoSQL stores are built on different data models: documents, key-value, wide-column, graph. It is not a stripped SQL engine.' },
          { text: 'Any database that has no structure at all', reply: 'Many are schema-flexible, but flexible is not structureless. You will see why in the next journal.' },
        ] },
        { t: 'journal', title: 'Characteristics, and the big misconception', md: `
## Key characteristics
- **Flexible data models**: documents, key-value pairs, wide-column rows, graphs.
- **Horizontal scalability**: partition data across nodes.
- **Replication and availability**.
- **Workload-specific design**: schemas shaped by *access patterns*.
- **Trade-offs** in consistency, latency, availability, query flexibility and operational complexity.

:::warn Common misconception
NoSQL does **not** mean no structure, no validation, no transactions or automatic scaling. Many systems are **schema-flexible, not schema-free**: you can add validation rules, and distribution still needs capacity planning, partition-key design, monitoring and failure handling.
:::

:::exam
Expect “select all true statements about NoSQL”. True: usually “Not Only SQL”; an umbrella term for several families; schema-flexible rather than schema-free. False: no structure or validation; replaces relational databases for every workload.
:::
` },
        { t: 'multi', who: 'grant', prompt: 'Which statements about NoSQL are **true**? Select all.', options: [
          'It usually stands for “Not Only SQL”',
          'It is an umbrella term for several families of stores',
          'It means the data has no structure or validation',
          'Many NoSQL systems are schema-flexible rather than schema-free',
          'It replaces relational databases for every workload',
        ], answer: [0, 1, 3], explain: 'NoSQL adds design options. Validation, transactions and capacity planning still matter, and SQL stays right for many workloads.' },
        { t: 'say', who: 'juno', text: 'Four jobs, four shapes. My tablet lists the families. Let’s see if you can put each startup job on the right island.' },
        { t: 'match', who: 'juno', prompt: 'Match each startup workload to the data-model family that suits it best.', pairs: [
          ['User profiles that keep changing shape', 'Document'],
          ['Session store needing microsecond lookups', 'Key-value'],
          ['Sensors writing thousands of readings a second', 'Wide-column'],
          ['Following money through networks of accounts', 'Graph'],
        ], explain: 'Documents hold flexible records, key-value pairs give the fastest lookups, wide-column rows absorb heavy writes across nodes, and graphs make relationships first-class.' },
        { t: 'sort', who: 'grant', prompt: 'Sort each claim into **Fact** or **Myth**.', bins: ['Fact', 'Myth'], items: [
          { text: 'Distribution still needs partition-key design and monitoring', bin: 0 },
          { text: 'NoSQL scales automatically with no planning', bin: 1 },
          { text: 'You can add validation rules to a schema-flexible store', bin: 0 },
          { text: 'NoSQL means no validation and no transactions', bin: 1 },
          { text: 'SQL databases remain right for many workloads', bin: 0 },
          { text: 'NoSQL is one technology that replaces SQL', bin: 1 },
        ], explain: 'NoSQL is several families, schema-flexible rather than schema-free, and distribution adds work rather than removing it.' },
        { t: 'say', who: 'archivist', text: 'A tide-worn voice rises from the lagoon: “Well answered, Seeker. The first island yields. But a map of islands must be written down. Learn the script all islands share.”' },
      ],
    },
    {
      id: 'r10-1-2', title: 'The Script of the Islands', goal: 'Read and write JSON: objects, arrays, types and syntax', scene: 'islands', topic: 'json',
      beats: [
        { t: 'scene', scene: 'islands', caption: 'A STILT VILLAGE ON THE LAGOON. MIDDAY' },
        { t: 'narrate', text: 'On a wall of the stilt village hangs a Marshallese stick chart, palm ribs bound with shells to show ocean swells and islands. Each chart is shaped by its maker. Beneath it, a stone tablet is carved with braces and brackets.' },
        { t: 'say', who: 'juno', text: 'Stick charts were never one fixed template, and the data on the internet isn’t either. The tablet is written in JSON, and so is half the web.' },
        { t: 'journal', title: 'JSON: a format, not a database', md: `
**JSON (JavaScript Object Notation)** is a lightweight, text-based, language-independent **data-interchange format**, widely used in APIs and as the representation of document databases.

:::def JSON
A **format**, not a database. It describes how data is written down so programs can exchange it.
:::

## Building blocks
- **Objects**: *unordered* name/value members in \`{ }\`.
- **Arrays**: *ordered* values in \`[ ]\`.
- Types: **string, number, boolean, null, object, array**. Objects and arrays nest.

## Syntax rules
1. Member names and strings are in **double quotes**.
2. A **colon** separates name and value.
3. **Commas** separate members.
4. **No trailing commas**.

\`\`\`json
{ "name": "John", "skills": ["SQL", "Python"], "active": true }
\`\`\`

:::warn
Single quotes, unquoted names, \`=\` instead of a colon and a trailing comma are all **invalid** JSON.
:::
` },
        { t: 'match', who: 'juno', prompt: 'Match each JSON value to its **type**.', pairs: [
          ['"Harper Lee"', 'string'],
          ['1960', 'number'],
          ['true', 'boolean'],
          ['null', 'null'],
          ['["Fiction", "Southern Gothic"]', 'array'],
          ['{ "name": "Harper & Row", "location": "New York" }', 'object'],
        ], explain: 'Text in double quotes is a string, digits are a number, true and false are booleans, null is its own type, [ ] is an array, and { } is an object.' },
        { t: 'choice', who: 'grant', prompt: 'Which one is **valid** JSON?', options: [
          { text: '{ "name": "John", "skills": ["SQL", "Python"], "active": true }', correct: true, reply: 'Valid: double-quoted names and strings, colons, commas between members, no trailing comma.' },
          { text: "{ name: 'John' }", reply: 'Names and strings need double quotes. Unquoted names and single quotes fail.' },
          { text: '{ "name": "John", }', reply: 'A trailing comma after the last member is not allowed in JSON.' },
          { text: '{ "name" = "John" }', reply: 'A colon, not an equals sign, separates name and value.' },
        ] },
        { t: 'journal', title: 'Reading the book record', md: `
A document record describing a book:

\`\`\`json
{
  "title": "To Kill a Mockingbird",
  "author": "Harper Lee",
  "publishedYear": 1960,
  "genre": ["Fiction", "Southern Gothic"],
  "publisher": { "name": "Harper & Row", "location": "New York" },
  "characters": [
    { "name": "Atticus Finch", "role": "Father and Lawyer" },
    { "name": "Scout Finch", "role": "Narrator" }
  ]
}
\`\`\`

| Member | Shape | Meaning |
|---|---|---|
| title, author, publishedYear | **Scalars** | Describe the book |
| genre | **Array** | A **multi-valued** attribute |
| publisher | **Nested object** | A **one-to-one** relationship |
| characters | **Array of objects** | A **one-to-many** relationship |

:::tip
In a relational design, genre and characters would need extra tables. In JSON they nest inside the record.
:::
` },
        { t: 'show', who: 'grant', text: 'The same record, as the site renders it. Count the nesting levels: arrays inside the object, objects inside arrays.', visual: { kind: 'json', value: BOOK } },
        { t: 'match', who: 'grant', prompt: 'Match each member of the book record to what it models.', pairs: [
          ['genre', 'Multi-valued array'],
          ['publisher', 'Nested object (one-to-one)'],
          ['characters', 'Array of objects (one-to-many)'],
          ['publishedYear', 'Scalar number'],
        ], explain: 'genre is an array of strings, publisher is a single nested object, characters is an array of objects, and publishedYear is a plain number.',
          after: { kind: 'json', value: { genre: ['Fiction', 'Southern Gothic'], publisher: { name: 'Harper & Row' }, characters: [{ name: '...' }], publishedYear: 1960 } } },
        { t: 'say', who: 'juno', text: 'Now let me teach you the hacker’s trick. A path walks into the document: dollar sign for the root, dots to step into members, [*] to visit every array element.' },
        { t: 'jsonpath', who: 'juno', prompt: 'Write a path that returns the **name of every character** in the book.', doc: BOOK, solution: '$.characters[*].name', starter: '$.',
          explain: '$.characters[*].name steps into the characters array, visits every element with [*], and picks each name: Atticus Finch and Scout Finch.' },
        { t: 'say', who: 'archivist', text: '“The script is learned, Seeker. But two scripts claim to carry the world’s records. Choose between them wisely.”' },
      ],
    },
    {
      id: 'r10-1-3', title: 'Two Scripts, One Tide', goal: 'Compare JSON with XML and pick the right one', scene: 'islands', topic: 'json',
      beats: [
        { t: 'scene', scene: 'islands', caption: 'THE OUTRIGGER HARBOUR. AFTERNOON, HIGH TIDE' },
        { t: 'narrate', text: 'Two tablets stand in the harbour, carved in different scripts. Both hold the same book. A tall figure in a pressed white suit waits between them.' },
        { t: 'say', who: 'vane', text: 'Two formats! Chaos. Declare one the winner and flatten every island into it. No choices, no thinking, just one tidy layer of NULL.' },
        { t: 'say', who: 'grant', text: 'Silas, the answer to “which format” is “it depends on the requirements”. Rook, here is the comparison.' },
        { t: 'journal', title: 'JSON vs XML', md: `
Both represent **hierarchical data**.

| | **JSON** | **XML** |
|---|---|---|
| Style | Concise | Verbose, tag-based |
| Mapping | Maps directly to programming-language structures | Needs parsing into structures |
| Extras | Objects, arrays, six simple types | **Attributes, namespaces, mixed content**, mature schema technologies |

The same book in XML:

\`\`\`xml
<book publishedYear="1960">
  <title>To Kill a Mockingbird</title>
  <author>Harper Lee</author>
  <genre>Fiction</genre>
  <genre>Southern Gothic</genre>
  <publisher location="New York">Harper &amp; Row</publisher>
</book>
\`\`\`

:::key
Choose by the **interchange and validation requirements**, not by fashion. Both nest data, so nesting is *not* what separates them.
:::

:::exam
“Which feature does XML offer that JSON does not?” Answer: attributes, namespaces and mixed content. Arrays, nesting and human-readable text are *not* the answer, because JSON has them too.
:::
` },
        { t: 'choice', who: 'grant', prompt: 'Which feature does **XML** offer that JSON does not?', options: [
          { text: 'Attributes, namespaces and mixed content', correct: true, reply: 'Yes. XML also has mature schema technologies, which matters when validation is critical.' },
          { text: 'Arrays', reply: 'JSON has arrays: ordered values in [ ]. XML has to repeat elements instead.' },
          { text: 'Nesting', reply: 'Both nest hierarchical data. That is what they have in common.' },
          { text: 'Human-readable text', reply: 'Both are text formats that people can read. Not a difference.' },
        ] },
        { t: 'sort', who: 'juno', prompt: 'Sort each trait under the format it describes.', bins: ['JSON', 'XML'], items: [
          { text: 'Concise, maps directly to programming-language structures', bin: 0 },
          { text: 'Attributes on elements', bin: 1 },
          { text: 'Namespaces', bin: 1 },
          { text: 'Mixed content (text interleaved with elements)', bin: 1 },
          { text: 'Mature schema technologies', bin: 1 },
          { text: 'Objects of unordered name/value members', bin: 0 },
        ], explain: 'JSON is the lightweight one built from objects and arrays. XML brings attributes, namespaces, mixed content and mature schema tooling.' },
        { t: 'relic', title: 'JSON gets an RFC', year: '2006', text: 'Douglas Crockford popularised JSON in the early 2000s as a lightweight alternative for exchanging data between browsers and servers. In July 2006 it was formally described in **RFC 4627**, which registered the **application/json** media type.' },
        { t: 'jsonpath', who: 'juno', prompt: 'One more path. Return the **role of every character** in the book.', doc: BOOK, solution: '$.characters[*].role', starter: '$.',
          explain: '$.characters[*].role visits each element of the characters array and returns its role: Father and Lawyer, and Narrator.' },
        { t: 'choice', who: 'archivist', prompt: 'A mobile app talks to a web API and wants concise payloads that map straight into the programming language’s own structures. Which fits best?', options: [
          { text: 'JSON: concise and it maps directly to language structures', correct: true, reply: 'Correct, Seeker. For simple interchange between apps and APIs, JSON is the usual choice.' },
          { text: 'Neither: put every record in one flat relational table', reply: 'That is Vane’s whisper. SQL remains right for many workloads, but this is an interchange question, and the answer is a format.' },
          { text: 'XML, because JSON cannot nest data', reply: 'JSON nests objects and arrays freely. XML’s real edge is attributes, namespaces, mixed content and schemas.' },
          { text: 'XML always wins because it is older', reply: 'Age is not a requirement. Choose by interchange and validation needs.' },
        ] },
        { t: 'say', who: 'vane', text: 'Tedious. Fine, one format per island is more than I can bear. Tomorrow I will bring the whole Syndicate and a very large eraser.' },
        { t: 'narrate', text: 'The tide turns. Far across the water the first island, its coastline rewritten overnight, begins to glow. Records there nest inside records, each document with its own shape.' },
        { t: 'say', who: 'grant', text: 'JSON is only the page, Rook. Next we see the *document model* that stores it. Mind the coastline.' },
      ],
    },
  ],
}
export default level
