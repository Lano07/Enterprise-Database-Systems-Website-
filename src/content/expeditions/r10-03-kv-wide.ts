import type { Level, TableData } from '../../expedition/types'

const KV_TABLE: TableData = {
  caption: 'A key-value store',
  head: ['Key', 'Value'],
  rows: [
    ['user123', '{"username": "alice", "email": "alice@example.com", "age": 28}'],
    ['artist:1:name', 'AC/DC'],
    ['123456789', 'APPL, Buy, 100, 84.47'],
  ],
}

const READINGS: TableData = {
  caption: 'readings_by_sensor (partition key sensorId, clustering column hour)',
  head: ['sensorId', 'hour', 'temp', 'status'],
  rows: [
    ['S7', 8, 26.1, null],
    ['S7', 9, 26.8, null],
    ['S7', 10, 27.4, 'warm'],
    ['S3', 9, 25.0, null],
  ],
}

const SESSIONS = [
  { key: 'session:a1', user: 'alice', ttl: 1800, hits: 4 },
  { key: 'session:b2', user: 'bob', ttl: 30, hits: 1 },
  { key: 'cache:tide', user: 'system', ttl: 45, hits: 90 },
  { key: 'token:c3', user: 'carol', ttl: 20, hits: 2 },
  { key: 'flag:dark', user: 'system', ttl: 86400, hits: 12 },
]

const SENSOR_ROWS = [
  { sensorId: 'S7', hour: 8, temp: 26.1 },
  { sensorId: 'S7', hour: 9, temp: 26.8 },
  { sensorId: 'S7', hour: 10, temp: 27.4, status: 'warm' },
  { sensorId: 'S7', hour: 11, temp: 28.0 },
  { sensorId: 'S3', hour: 9, temp: 25.0 },
  { sensorId: 'S3', hour: 10, temp: 25.6, status: 'ok' },
]

const level: Level = {
  id: 'x-r10-kv-wide', realm: 'r10', order: 3, lesson: 'r10-kv-wide', topic: 'keyvalue',
  title: 'Key-value and wide-column models',
  summary: 'Key-value stores (keys, GET/SET/DELETE, atomic operations, TTL, fits) and wide-column stores (partition and clustering keys, sparse rows, keyspaces), then the final choice of model for each job.',
  sublevels: [
    {
      id: 'r10-3-1', title: 'The Tide Market', goal: 'Use a key-value store: keys, operations, atomics and TTL', scene: 'islands', topic: 'keyvalue',
      beats: [
        { t: 'scene', scene: 'islands', caption: 'THE SHIFTING ARCHIPELAGO, SOUTH PACIFIC. LOW TIDE, DAWN' },
        { t: 'narrate', text: 'Last time Rook filtered whole documents with find(). Now the tide drops and a floating market appears on a sandbar, every stall labelled with a single short name.' },
        { t: 'say', who: 'juno', text: 'Tenth fragment is somewhere in this archipelago. The islands rearrange with the tide, so no map survives. Locals navigate by stick charts, knots and shells marking swells.' },
        { t: 'say', who: 'grant', text: 'The Marshall Islanders really did that: stick charts encode swell patterns. One mark, one meaning. Remember it. This market works the same way: one name, one thing.' },
        { t: 'say', who: 'vane', text: 'Charming. I have simplified the archipelago. Every island is now one giant table of names and values. Ask it anything. Anything at all.' },
        { t: 'journal', title: 'Key-value stores', md: `
## The model

Each value is stored under a **unique key**. The key is the **primary access path**. The value may be **opaque** bytes or a typed structure.

:::def Operations
**GET** (read the value for a key), **SET** (write a value under a key) and **DELETE** (remove the key), plus product-specific **atomic commands**.
:::

Examples: **Redis**, **Riak** (and DynamoDB).

| Key | Value |
|---|---|
| user123 | {"username": "alice", "email": "alice@example.com", "age": 28, …} |
| artist:1:name | AC/DC |
| 123456789 | APPL, Buy, 100, 84.47 |

Keys like \`artist:1:name\` are a naming convention built by the application: the store sees only a string.

## Why people use it

- **Simplicity and performance**: predictable low-latency lookups when keys are well distributed.
- **Atomic operations** (e.g. counters) avoid read-modify-write races on one key. This is the lost update from the transactions realm.
- **TTL (time-to-live)** removes temporary keys automatically: sessions, caches, tokens, rate-limit windows.
- **The application is responsible** for secondary access paths, relationships and cross-key consistency.
` },
        { t: 'show', who: 'juno', text: 'The stall board. The key is how you find anything here. The value is just whatever was stored.', visual: { kind: 'table', table: KV_TABLE, hlCols: [0] } },
        { t: 'jsonpath', who: 'juno', prompt: 'The value under **user123** is a typed structure. The stall is shown as one document, {"key": ..., "value": {...}}. Write a path that returns the user’s **email**.',
          doc: { key: 'user123', value: { username: 'alice', email: 'alice@example.com', age: 28 } }, starter: '$.',
          solution: '$.value.email',
          explain: 'The key is the access path to the value; once you hold the value you can walk into it. $.value.email returns alice@example.com.' },
        { t: 'num', who: 'grant', prompt: 'A visitor counter is stored under one key and holds 41. Two clients each run a plain read, add 1, write sequence at the same moment; both read 41. Then the market switches to an **atomic INCR**, and the same two clients each increment once. What is the final counter value with the atomic command?',
          answer: 43, explain: 'The plain sequence is a lost update: both read 41 and both write 42. An atomic increment is applied to one key in one indivisible step, so two increments always make 43.' },
        { t: 'say', who: 'vane', text: 'Lost update? Nonsense. Besides, I only need one key. I will store the whole archipelago under the key "everything".' },
        { t: 'find', who: 'juno', prompt: 'The market keeps entries with a **ttl** (seconds left). Cleanup crews want everything that will expire in **less than 60 seconds**. Write the filter.',
          collection: SESSIONS, starter: '{"ttl": ',
          solution: '{"ttl": {"$lt": 60}}',
          explain: 'Entries with ttl below 60 are session:b2 (30), cache:tide (45) and token:c3 (20). TTL is what lets the store delete sessions, caches and tokens on its own.' },
        { t: 'choice', who: 'grant', prompt: 'Vane wants the key-value store to answer “list every user older than 30 and join them to their orders”. Why is that a **poor fit**?', options: [
          { text: 'The key is the access path: queries that do not start from a known key, joins and cross-key reports are the application’s job', correct: true, reply: 'Exactly. Key-value shines on lookups by known key. Secondary access paths, relationships and cross-key consistency are left to the application.' },
          { text: 'Key-value stores cannot store numbers such as age', reply: 'Values can be typed structures or opaque bytes. Storing 28 is no problem. The problem is finding values without a key.' },
          { text: 'Because TTL would delete the users first', reply: 'TTL only applies to keys you give a deadline. The real issue is the missing access path.' },
          { text: 'It is fine: key-value stores have built-in joins', reply: 'They do not. Joins and reporting across many values are a poor fit for this model.' },
        ] },
        { t: 'journal', title: 'Fits and poor fits', md: `
## What key-value does well

:::tip Fits
**Caches, sessions, feature flags, counters, leaderboards, shopping carts**: every one is "I know the key, give me the value".
:::

:::warn Poor fit
Queries that **do not start from a known key**, **joins**, **reporting across many values** and **cross-key invariants** (such as "these two keys must always add up to 100").
:::

:::exam
Exam angle: a workload described as "look up by session id" or "temporary tokens that expire" is key-value. If the question says "report", "join" or "range of timestamps", look elsewhere.
:::
` },
        { t: 'relic', title: 'Amazon’s Dynamo paper', year: '2007', text: 'In 2007 Amazon engineers published **Dynamo: Amazon’s Highly Available Key-value Store** at the SOSP conference. Built for things like shopping carts, it prized availability and simple get/put access by key, and it inspired a generation of NoSQL stores.' },
        { t: 'say', who: 'archivist', text: 'The market bows to you, Seeker. A shell lifts from the sand. It reads: "Know the key, and I am yours. Lose the key, and I am lost." One more island awaits.' },
      ],
    },
    {
      id: 'r10-3-2', title: 'The Weather Station Atoll', goal: 'Design wide-column keys: partition key, clustering columns, hotspots', scene: 'islands', topic: 'widecolumn',
      beats: [
        { t: 'scene', scene: 'islands', caption: 'AN ATOLL THAT RISES AT MIDDAY. SENSOR MASTS BLINK IN THE HEAT' },
        { t: 'narrate', text: 'A ring of coral rises from the lagoon. Hundreds of weather masts report every few minutes. Rook climbs onto the atoll as the spray still drips off its edges.' },
        { t: 'say', who: 'juno', text: 'Millions of readings per day from hundreds of sensors, and every question is "sensor S7, between nine and ten". Perfect for a wide-column store: Cassandra, HBase, the Bigtable family.' },
        { t: 'journal', title: 'Wide-column stores', md: `
## The model

Data is organised by **partition keys, rows, clustering order and flexible columns**. Related rows are grouped into **partitions** distributed across nodes. Rows can be **sparse**: no NULL placeholders are stored for missing columns.

Examples: **Cassandra, HBase** (Bigtable-inspired).

\`\`\`text
readings_by_sensor
  PARTITION KEY:      sensorId      -> which node, which rows travel together
  CLUSTERING COLUMN:  hour          -> order inside the partition, range reads
  REGULAR COLUMNS:    temp, status  -> flexible, may be absent in a row
\`\`\`

- **Partition key** determines placement and groups rows read together (e.g. **sensorId**).
- **Clustering columns** order rows within a partition and support **range reads** (e.g. **timestamp**).
- **Key design determines query design**: queries identify a partition, then a clustering range.
- A poor partition key creates **hotspots** (one node swamped) or **oversized partitions**.
- Tables are often **denormalised per query**; duplication is accepted for predictable access.
` },
        { t: 'show', who: 'juno', text: 'Rows of S7 are stored together, in hour order. The status cell is empty for most rows: it is simply not stored.', visual: { kind: 'table', table: READINGS, hlCols: [0, 1] } },
        { t: 'match', who: 'grant', prompt: 'Sensor readings are queried as “sensor S7 between 9:00 and 10:00”. Match each column to its **role**.',
          pairs: [['sensorId', 'Partition key (placement, rows read together)'], ['hour (timestamp)', 'Clustering column (order inside the partition, range reads)'], ['temp, status', 'Regular, possibly sparse, columns']],
          explain: 'A query names one partition (sensorId = S7), then applies a clustering range (hour 9 to 10). The other columns are plain data.' },
        { t: 'find', who: 'juno', prompt: 'Write the read the way a wide-column store likes it: **sensor S7**, **hour from 9 to 10 inclusive**. Filter on sensorId and hour.',
          collection: SENSOR_ROWS, starter: '{"sensorId": "S7", ',
          solution: '{"sensorId": "S7", "hour": {"$gte": 9, "$lte": 10}}',
          explain: 'First the partition (sensorId S7), then a range on the clustering column (hour 9 to 10). Rows at hours 9 and 10 of S7 come back already in clustering order.' },
        { t: 'say', who: 'vane', text: 'Delightful. I will make "date" the partition key. Then every sensor writes into today’s partition. Tidy! One neat bucket per day.' },
        { t: 'choice', who: 'grant', prompt: 'Vane makes **date** the only partition key. All sensors write now. What goes wrong?', options: [
          { text: 'All of today’s writes pile onto one partition and one node: a hotspot and an oversized partition', correct: true, reply: 'Exactly. A poor partition key concentrates load and data. A partition key such as sensorId spreads work across nodes.' },
          { text: 'Nothing: partitions are always balanced automatically', reply: 'The store places partitions by key; it cannot spread one partition across nodes. Key design is your job.' },
          { text: 'The clustering columns would stop working', reply: 'Clustering still orders rows in a partition. The trouble is that the partition itself is overloaded.' },
          { text: 'Dates cannot be keys in wide-column stores', reply: 'Dates are fine as key parts. A date alone as the whole partition key is the mistake.' },
        ] },
        { t: 'journal', title: 'Keyspaces, families and a trap in the name', md: `
## Keyspace and tables

A **keyspace** is the top-level namespace (broadly like a relational schema; it holds replication settings). It contains **column families / tables**. Each row has a key and its own columns.

:::warn Wide-column is not analytic columnar
A wide-column NoSQL store addresses data by **partition and row keys with flexible columns**. An **analytic columnar** database stores values of the same column together to speed up scans and compression. The names are similar; the designs are not.
:::

:::exam
Exam angle: "partition key = placement, clustering = order and range reads". Wide-column does **not** mean columnar analytics, and it is not a relational schema with joins.
:::
` },
        { t: 'choice', who: 'archivist', prompt: 'Vane claims: “Cassandra is the same as an analytic columnar database, so it is best at scanning one column over every row.” Judge the claim.', options: [
          { text: 'False: wide-column addresses data by partition and row keys with flexible columns, while analytic columnar stores keep each column’s values together for scans', correct: true, reply: 'Correct, Seeker. Similar names, different designs.' },
          { text: 'True: both are the same technology', reply: 'They are not. Wide-column stores are built around partition and row keys, not column-wise scan compression.' },
          { text: 'True, but only for HBase', reply: 'HBase is also wide-column and Bigtable-inspired. It is not an analytic columnar engine by definition.' },
          { text: 'False: wide-column stores cannot have more than one column', reply: 'They have flexible, many columns per row. That is why they are called wide.' },
        ] },
        { t: 'say', who: 'rook', text: 'Partition first, then range. Got it.' },
        { t: 'narrate', text: 'The masts all turn at once and point at the same lagoon. In the middle of the water a ring of ten stone sockets is rising.' },
      ],
    },
    {
      id: 'r10-3-3', title: 'The Right Model for Each Island', goal: 'Choose the right model for each job and restore the Codex', scene: 'islands', topic: 'tradeoffs',
      beats: [
        { t: 'scene', scene: 'islands', caption: 'THE CENTRAL LAGOON. THE ISLANDS RING THE ALTAR. THE TIDE TURNS' },
        { t: 'narrate', text: 'Nine glowing fragments hang on Rook’s belt. The tenth socket waits. Across the water Silas Vane stands at a console wired to every island.' },
        { t: 'say', who: 'vane', text: 'One model to rule them all, Rook. One table, one schema, and every missing value becomes NULL. No more choices. No more trade-offs. Watch.' },
        { t: 'narrate', text: 'The islands lurch. The market, the atoll and the harbour ledger all fold into a single grey grid. Boats spin in the current.' },
        { t: 'say', who: 'grant', text: 'He is forcing every job into one model. The cure is not a bigger model. It is the right model for each job.' },
        { t: 'journal', title: 'Choosing the model', md: `
## Fit by job

| Job | Natural model |
|---|---|
| Session by id, cart, cache, counter, leaderboard, feature flag | **Key-value** (known key, TTL, atomics) |
| Sensor readings, logs, time series by a key and a time range | **Wide-column** (partition key, clustering range) |
| Self-contained records with nested, varying fields | **Document** |
| Friends-of-friends, routes, relationships first | **Graph** |
| Joins, reports across many tables, cross-row invariants, transactions | **Relational** |

:::key
The model follows the **access pattern**. Key-value: known key. Wide-column: partition then range. Relational: ad-hoc joins and invariants.
:::

## Cost of each choice

- Key-value: the application owns secondary paths, relationships and cross-key consistency.
- Wide-column: tables are **denormalised per query**; duplication is accepted for predictable access.
- Relational: flexible queries and strong integrity, at the cost of rigid schema and joins at scale.
` },
        { t: 'sort', who: 'juno', prompt: 'Sort each job into the **model that fits it best** and the islands snap back. Careful: Vane has tried to dump them all in one bin.',
          bins: ['Key-value', 'Wide-column', 'Document', 'Graph', 'Relational'],
          items: [
            { text: 'Session data looked up by session id, expiring after 30 minutes', bin: 0 },
            { text: 'A leaderboard counter incremented by thousands of players at once', bin: 0 },
            { text: 'Sensor S7 readings between 9:00 and 10:00, billions of rows', bin: 1 },
            { text: 'Event logs per device, always read as a time range', bin: 1 },
            { text: 'Product records with nested, differing attributes, read as whole objects', bin: 2 },
            { text: 'Finding friends-of-friends and shortest routes between ports', bin: 3 },
            { text: 'Ad-hoc report joining customers, orders and payments', bin: 4 },
            { text: 'A bank transfer that must keep two account rows consistent', bin: 4 },
          ],
          explain: 'Key-value for known-key lookups, TTL and atomic counters. Wide-column for partitioned time-range reads. Document for self-contained nested records. Graph for relationship traversal. Relational for joins, reports and cross-row invariants.' },
        { t: 'say', who: 'vane', text: 'Fine, fine. But duplicating the same reading into two Cassandra tables is plainly sloppy. Real databases normalise. I am simply correcting the Order.' },
        { t: 'choice', who: 'grant', prompt: 'The weather station keeps readings_by_sensor **and** alerts_by_day, with the same reading in both. Why is that acceptable in a wide-column store?', options: [
          { text: 'Tables are denormalised per query: duplication is accepted so each query reads one partition predictably', correct: true, reply: 'Yes. Key design determines query design, so you design a table for each query and accept the duplication.' },
          { text: 'Because the store cannot perform joins at all, so duplicates are random mistakes', reply: 'The duplication is deliberate, not a mistake: it is the design pattern that replaces joins.' },
          { text: 'Because the clustering column removes duplicates automatically', reply: 'Clustering only orders rows within a partition. It does not deduplicate across tables.' },
          { text: 'It is not acceptable: wide-column tables must be normalised to 3NF', reply: 'That is the relational habit. Wide-column designs are shaped by queries, not normal forms.' },
        ] },
        { t: 'jsonpath', who: 'juno', prompt: 'The Order’s keyspace manifest is a JSON document. Write a path that returns the **partitionKey** of every table.',
          doc: { keyspace: 'tidewatch', replication: 3, tables: [{ name: 'readings_by_sensor', partitionKey: 'sensorId', clustering: ['hour'] }, { name: 'alerts_by_day', partitionKey: 'day', clustering: ['sensorId', 'hour'] }] },
          starter: '$.',
          solution: '$.tables[*].partitionKey',
          explain: 'A keyspace holds replication settings and a set of tables; each table declares its partition key and clustering columns. [*] walks every table.' },
        { t: 'find', who: 'juno', prompt: 'Sparse rows store no NULL placeholders: a missing column is just absent. Find the readings that **do have a status** column.',
          collection: SENSOR_ROWS, starter: '{"status": ',
          solution: '{"status": {"$exists": true}}',
          explain: 'Only two rows carry a status (warm and ok). The others simply do not store it. In a wide-column store that costs nothing, which is what sparse means.' },
        { t: 'narrate', text: 'Out past the reef a new island surfaces: dozens of islets strung together by rope bridges, every strand a connection and no table in sight.' },
        { t: 'say', who: 'juno', text: 'Key-value island, done. Wide-column atoll, done. That next one is nothing but relationships. Grant, tell me that is not a graph.' },
        { t: 'say', who: 'grant', text: 'It is a graph, Juno. And Vane will try to cross it with a SQL self-join. Rook, grab a rope.' },

      ],
    },
  ],
}
export default level
