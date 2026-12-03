import type { Level, TableData } from '../../expedition/types'

const CUSTOMER = {
  _id: 1, firstName: 'John', lastName: 'Doe', email: 'john.doe@example.com',
  address: { street: '123 Main St', city: 'Anytown', state: 'CA', postalCode: '12345' },
  orders: [
    { orderId: 'A123', orderDate: '2023-10-27', totalAmount: 50.0 },
    { orderId: 'B456', orderDate: '2023-10-28', totalAmount: 75.0 },
  ],
}

const FLAT: TableData = {
  caption: 'The customer document flattened into one table',
  head: ['_id', 'firstName', 'email', 'address.city', 'orderId', 'totalAmount'],
  rows: [
    [1, 'John', 'john.doe@example.com', 'Anytown', 'A123', 50],
    [1, 'John', 'john.doe@example.com', 'Anytown', 'B456', 75],
  ],
}

const CUSTOMERS = [
  { _id: 1, name: 'Tui', address: { city: 'Suva', country: 'Fiji' }, orders: [{ orderId: 'F1', total: 40 }] },
  { _id: 2, name: 'Mele', address: { city: 'Port Vila', country: 'Vanuatu' }, orders: [] },
  { _id: 3, name: 'Sione', address: { city: 'Suva', country: 'Fiji' }, orders: [{ orderId: 'F2', total: 90 }, { orderId: 'F3', total: 15 }] },
  { _id: 4, name: 'Hina', address: { city: 'Apia', country: 'Samoa' }, orders: [{ orderId: 'F4', total: 120 }] },
]

const LIBRARY = [
  { _id: 1, type: 'book', title: 'Stick Charts', price: 25, isbn: '978-1' },
  { _id: 2, type: 'article', title: 'Reading the Swell', author: 'Ana' },
  { _id: 3, type: 'book', title: 'Wayfinding', price: 45, isbn: '978-2' },
  { _id: 4, type: 'article', title: 'Tide Tables', author: 'Leo', tags: ['sea'] },
  { _id: 5, type: 'book', title: 'Atoll Atlas', price: 18, isbn: '978-3' },
]

const level: Level = {
  id: 'x-r10-document', realm: 'r10', order: 2, lesson: 'r10-document', topic: 'document',
  title: 'The document model',
  summary: 'Self-contained documents, collections and fields, the cost of flattening back to tables, embed versus reference, heterogeneous collections and schema governance.',
  sublevels: [
    {
      id: 'r10-2-1', title: 'The Self-Contained Island', goal: 'Read documents, collections and fields, and navigate them with paths', scene: 'islands',
      beats: [
        { t: 'scene', scene: 'islands', caption: 'THE SHIFTING ARCHIPELAGO, SOUTH PACIFIC. DAWN, LOW TIDE' },
        { t: 'narrate', text: 'The key-lookup trick of the last level got Rook ashore. Now the second island rises from the lagoon, and its stone tablets look nothing alike: some are long, some short, all complete.' },
        { t: 'say', who: 'juno', text: 'Every tablet on this island holds a whole story. No cross-references, no other rooms. Rook, this is a **document** island.' },
        { t: 'say', who: 'grant', text: 'Marshall Islanders once wove stick charts to record swell patterns. Each chart was self-contained, readable by its maker. Hold that thought.' },
        { t: 'journal', title: 'Documents, collections, fields', md: `
## Documents, collections, fields

Data is stored as **self-contained documents** (JSON-like, or BSON, a binary form of JSON). A document represents an **application aggregate**: a user, an order, an article, a product.

| Term | Meaning |
|---|---|
| **Document** | One self-contained record of fields |
| **Collection** | A group of related documents, like a table groups rows, but documents may **vary in shape** |
| **Field** | Holds a primitive, an **array** or a **sub-document** |
| **Index** | Supports fast lookups on selected fields and **nested paths** |

Examples: **MongoDB** and **CouchDB**.

\`\`\`json
{
  "_id": 1, "firstName": "John", "lastName": "Doe", "email": "john.doe@example.com",
  "address": { "street": "123 Main St", "city": "Anytown", "state": "CA", "postalCode": "12345" },
  "orders": [
    { "orderId": "A123", "orderDate": "2023-10-27", "totalAmount": 50.00 },
    { "orderId": "B456", "orderDate": "2023-10-28", "totalAmount": 75.00 }
  ]
}
\`\`\`

- **address** is embedded **one-to-one** data (a sub-document).
- **orders** is an embedded **one-to-many** array.
- **One read** retrieves the customer and both orders: the document boundary is the unit retrieved and updated **together**.

:::key
The document is the **unit of retrieval and update**. Design it as the thing your application reads and writes as one piece.
:::
` },
        { t: 'show', who: 'juno', text: 'The first tablet, decoded. Notice the sub-document and the array.', visual: { kind: 'json', value: CUSTOMER } },
        { t: 'choice', who: 'grant', prompt: 'In the customer document, what kind of data is the **orders** field?', options: [
          { text: 'An embedded one-to-many array of sub-documents', correct: true, reply: 'Exactly. One customer, many orders, all stored inside the customer document.' },
          { text: 'An embedded one-to-one sub-document', reply: 'That describes address: one customer, one address. orders holds a list.' },
          { text: 'A foreign key into an Orders table', reply: 'There is no other table here. The orders live inside the document itself.' },
          { text: 'An index on the customer collection', reply: 'An index is a lookup structure, not stored data. orders is data.' },
        ] },
        { t: 'jsonpath', who: 'juno', prompt: 'The tablet lock reads a **path**. Write a SQL/JSON path that returns the **city** of the customer’s address.', doc: CUSTOMER, solution: '$.address.city', starter: '$.',
          explain: 'Dotted steps walk into the sub-document: $.address.city returns "Anytown".' },
        { t: 'jsonpath', who: 'juno', prompt: 'Now return the **totalAmount of every order** in the array.', doc: CUSTOMER, solution: '$.orders[*].totalAmount', starter: '$.orders',
          explain: '[*] visits every element of the orders array, then .totalAmount picks that field: 50 and 75.' },
        { t: 'narrate', text: 'The tablet hums. One more tablet slides out of the sand, and it has a field the first one never had.' },
        { t: 'say', who: 'grant', text: 'That is the second property of a collection: documents in it **may vary in shape**. A table would force every row to match.' },
        { t: 'multi', who: 'archivist', prompt: 'Seeker, name **every** thing a single field of a document may hold.', options: ['A primitive value such as a string or number', 'An array', 'A sub-document', 'A whole separate collection'], answer: [0, 1, 2],
          explain: 'Fields hold primitives, arrays or sub-documents. A collection is a group of documents, never the value of a field.' },
        { t: 'relic', title: 'MongoDB’s first release', year: '2009', text: 'The company 10gen began building **MongoDB** in 2007 and released it as open source in **2009**. The name comes from “humongous”. It stores BSON documents in collections, and later the company itself took the name MongoDB.' },
        { t: 'say', who: 'vane', text: 'Documents, collections... it is only a table with ambitions, Dr. Grant. I will have the whole island as one table by lunch.' },
        { t: 'say', who: 'juno', text: 'Lunch is in about a minute, Silas. Watch this.' },
      ],
    },
    {
      id: 'r10-2-2', title: 'Back to Tables?', goal: 'See why flattening a document reintroduces redundancy, and query nested paths', scene: 'islands',
      beats: [
        { t: 'scene', scene: 'islands', caption: 'THE FLOODED TERRACE. RISING TIDE' },
        { t: 'say', who: 'vane', text: 'Watch. I flatten the customer tablet into rows and columns. Neat, rectangular, and every missing value becomes... well, you know.' },
        { t: 'journal', title: 'Back to relational?', md: `
## Back to relational?

Flattening the customer document gives columns such as **address.city**. But the **orders array produces multiple rows**, and the **customer data repeats for each order**.

:::warn
That repetition **reintroduces the redundancy** that normalization removed (Realm 4). Update the email in one row and forget the other, and you have an update anomaly.
:::

A **relational design** separates **Customer** and **Order** and links them with **keys**.

\`\`\`text
Customer (customerId, firstName, lastName, email, street, city, state, postalCode)
Orders   (orderId, orderDate, totalAmount, customerId*)
\`\`\`

The document model chooses the opposite trade: keep the aggregate together for **one read**, and accept some duplication or care in updates.
` },
        { t: 'show', who: 'vane', text: 'My flattened customer. Two orders, so two rows.', visual: { kind: 'table', table: FLAT } },
        { t: 'pick', who: 'grant', prompt: 'Silas’s table is full of repetition. Click every **column** whose value is repeated identically for each order.', table: FLAT, mode: 'cols', answer: [0, 1, 2, 3],
          explain: '_id, firstName, email and address.city describe the customer, so they repeat on every order row. Only orderId and totalAmount differ.' },
        { t: 'say', who: 'vane', text: 'A little repetition is harmless. Storage is cheap!' },
        { t: 'num', who: 'grant', prompt: 'A shop has 1,000 customers with exactly 5 orders each. Flattened into one table, how many rows is that? (Each row repeats the customer’s data.)', answer: 5000, unit: 'rows',
          explain: '1,000 customers x 5 orders = 5,000 rows, so each customer’s name and email are stored five times. Updating one email means touching five rows.' },
        { t: 'say', who: 'grant', text: 'The document model avoids that by nesting the orders **inside** the customer. Now let us query nested data. Operators like $gt work on dotted paths.' },
        { t: 'journal', title: 'Querying inside documents', md: `
## Finding documents

A MongoDB-style **find** takes a JSON filter.

\`\`\`json
{ "address.country": "Fiji" }
{ "orders.total": { "$gt": 100 } }
{ "price": { "$lt": 30 }, "type": "book" }
\`\`\`

- **Dotted paths** reach into sub-documents (\`address.country\`).
- A path through an **array** matches if **any element** matches (\`orders.total\`).
- Operators: \`$gt $gte $lt $lte $ne $in $exists $or $and\`.
- A filter with several fields means **AND**.

:::tip
**Indexes** can be created on nested paths such as \`address.city\`, so these lookups need not scan the whole collection.
:::
` },
        { t: 'find', who: 'juno', prompt: 'Collection **customers** (shown). Write a filter that matches every customer whose **address.country** is **Fiji**.', collection: CUSTOMERS, solution: '{"address.country":"Fiji"}', starter: '{"address.country": }',
          explain: 'The dotted path reaches into the embedded address, so Tui and Sione match.' },
        { t: 'find', who: 'juno', prompt: 'Now match customers who have **at least one order with total above 100**. Use the path through the orders array.', collection: CUSTOMERS, solution: '{"orders.total":{"$gt":100}}',
          explain: 'orders.total tests every element of the array, and only Hina’s F4 order (120) exceeds 100. One read, no join.' },
        { t: 'say', who: 'vane', text: 'Fine. But a join across a thousand tablets would be slower still, surely?' },
        { t: 'say', who: 'grant', text: 'Not if you shape the document around the query. Tide is coming, Silas. The next lesson is how to shape it.' },
      ],
    },
    {
      id: 'r10-2-3', title: 'Embed or Reference', goal: 'Choose embedding or referencing and govern mixed collections', scene: 'islands',
      beats: [
        { t: 'scene', scene: 'islands', caption: 'THE CHART HOUSE, HIGH TIDE' },
        { t: 'narrate', text: 'The third tablet cracks in two. Inside lie a table of rules and a rack of mixed scrolls: books beside articles, all in one room.' },
        { t: 'journal', title: 'Embed or reference?', md: `
## Embed or reference?

| Embed | Reference |
|---|---|
| Data is **bounded**, **owned** by the parent, and usually **read or updated with it** | Related data is **large, shared, independently updated, or many-to-many** |

**Good fits:**
- content management
- product catalogues with varying attributes
- user profiles and application state
- aggregates read and written as one unit

**Use caution:**
- highly connected **many-to-many** data
- **unbounded** embedded arrays
- frequent **cross-document joins**
- **duplicated fields** needing coordinated updates

:::key
*Shape the document around the frequent query.*
:::
` },
        { t: 'sort', who: 'grant', prompt: 'Sort each relationship: should it be **embedded** in the parent document or **referenced** by key?', bins: ['Embed', 'Reference'], items: [
          { text: 'The few line items owned by an order', bin: 0 },
          { text: 'A product shared by many orders', bin: 1 },
          { text: 'Student and course enrolments (many-to-many)', bin: 1 },
          { text: 'A user’s profile preferences, read with the profile', bin: 0 },
          { text: 'Sensor readings that keep growing forever', bin: 1 },
        ], explain: 'Bounded data owned by the parent and read with it is embedded. Shared, many-to-many or unbounded data is referenced, since an ever-growing embedded array would bloat the document.' },
        { t: 'say', who: 'vane', text: 'Or I could put every tablet on every island into ONE table and skip the whole decision.' },
        { t: 'choice', who: 'archivist', prompt: 'Silas insists every island use one rigid table. A catalogue whose products have very different attributes, and are read as single units, is best served by…', options: [
          { text: 'Documents: each product keeps its own shape and is retrieved in one read', correct: true, reply: 'Well judged, Seeker. Varying attributes read as a unit are a classic document fit.' },
          { text: 'One wide table with a column for every attribute any product might have', reply: 'Most columns would be NULL for most rows. Silas would love it. You should not.' },
          { text: 'A separate table per attribute joined on every read', reply: 'That makes the frequent query a many-way join, the exact cost documents avoid here.' },
        ] },
        { t: 'journal', title: 'Heterogeneous collections and governance', md: `
## Heterogeneous collections

An **Article** and a **Book** can share one collection using a **discriminator** field such as \`"type"\`.

\`\`\`json
{ "type": "book",    "title": "Stick Charts",      "price": 25, "isbn": "978-1" }
{ "type": "article", "title": "Reading the Swell", "author": "Ana" }
\`\`\`

Flexible does not mean ungoverned. **Still govern the schema:**
- keep **canonical names and types**
- **validate** required fields and ranges
- **version** documents (e.g. a \`schemaVersion\` field)
- watch for **field proliferation** and **type drift**

:::exam
- *Embed* = bounded, owned, read together. *Reference* = large, shared, independently updated, many-to-many.
- Flattening a document with an array gives **multiple rows and repeated customer data**, reintroducing redundancy.
- Good fits: CMS, catalogues with varying attributes, profiles, aggregates used as a unit. Caution: many-to-many, unbounded arrays, many joins, duplicated fields.
- Examples: **MongoDB, CouchDB**.
:::
` },
        { t: 'match', who: 'grant', prompt: 'Match each governance concept to what it means.', pairs: [
          ['Discriminator', 'A field such as "type" that says which kind of document this is'],
          ['Validation', 'Required fields and value ranges are checked when documents are written'],
          ['Versioning', 'A version field lets old and new document shapes coexist'],
          ['Type drift', 'The same field is a number in some documents and a string in others'],
        ], explain: 'Mixed collections need a discriminator, and the schema is governed by validation and versioning. Type drift is the failure to watch for.' },
        { t: 'find', who: 'juno', prompt: 'Collection **library** (books and articles). Match every document that **has an author field**, which only articles carry.', collection: LIBRARY, solution: '{"author":{"$exists":true}}',
          explain: '$exists tests for the presence of a field, so the two articles match and the books do not, even though they share a collection.' },
        { t: 'find', who: 'juno', prompt: 'Now match only **books priced below 30**. Use the discriminator and the price together.', collection: LIBRARY, solution: '{"type":"book","price":{"$lt":30}}',
          explain: 'The discriminator type = "book" removes the articles, which have no price, and $lt keeps Stick Charts (25) and Atoll Atlas (18).' },
        { t: 'say', who: 'vane', text: 'Mixed shapes, no fixed schema... delightful chaos. Soon every field will be NULL anyway.' },
        { t: 'say', who: 'archivist', text: 'The tide turns, Seeker. A fourth island rises, and it holds nothing but keys and values. Its door has no lock, only a name.' },
        { t: 'say', who: 'juno', text: 'Key-value. The simplest model yet. Do not let the simplicity fool you, Rook.' },
      ],
    },
  ],
}
export default level
