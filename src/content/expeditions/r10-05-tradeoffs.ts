import type { Level } from '../../expedition/types'

const ISLANDS_DOC = {
  archipelago: 'Shifting',
  islands: [
    { name: 'Moana Cay', tide: 'high', ferries: [{ id: 'F1', seats: 40 }, { id: 'F2', seats: 12 }] },
    { name: 'Reef Rest', tide: 'low', ferries: [{ id: 'F3', seats: 8 }] },
    { name: 'Lantern Isle', tide: 'high', ferries: [] },
  ],
}

const PORTS: Record<string, unknown>[] = [
  { name: 'Moana Cay', port: { open: true, berths: 4 } },
  { name: 'Reef Rest', port: { open: true, berths: 2 } },
  { name: 'Salt Tooth', port: { open: false, berths: 6 } },
  { name: 'Kava Spit' },
  { name: 'Lantern Isle', port: { open: true, berths: 3 } },
]

const level: Level = {
  id: 'x-r10-tradeoffs', realm: 'r10', order: 5, lesson: 'r10-tradeoffs', topic: 'tradeoffs',
  title: 'CAP, sharding and choosing a model',
  summary: 'Compare the four NoSQL models, state CAP and PACELC precisely, separate sharding from replication, classify data, and choose models with polyglot persistence.',
  sublevels: [
    {
      id: 'r10-5-1', title: 'Four Shapes of Tide', goal: 'Match each model to its access path and limitation', scene: 'islands',
      beats: [
        { t: 'scene', scene: 'islands', caption: 'THE SHIFTING ARCHIPELAGO, SOUTH PACIFIC. LOW TIDE, DAWN' },
        { t: 'narrate', text: 'Graph trails still glow in your notes from the last island. Ahead, nine fragments rest in the vault. The tenth waits on the last atoll, where sandbars rise and sink with every tide.' },
        { t: 'say', who: 'grant', text: 'Long before satellites, Pacific wayfinders read swells and stars to cross open ocean. A good data architect does the same: read the question first, then pick the route.' },
        { t: 'say', who: 'vane', text: 'Rook! Splendid. I have bought every ferry in the archipelago. One model, one route, everything NULL. Simplicity is a virtue, is it not?' },
        { t: 'say', who: 'juno', text: 'He bought the ferries. He did not buy the tide. Rook, the last gate is a model chooser. Time to compare the four shapes properly.' },
        { t: 'journal', title: 'Four models at a glance', md: `
| Model | Primary lookup | Strength | Typical limitation |
|---|---|---|---|
| **Document** | key and indexed fields | aggregates and evolving records | cross-document joins limited or costly |
| **Key-value** | exact key | extremely simple, low-latency | weak ad-hoc queries |
| **Wide-column** | partition key + clustering range | scalable writes, ordered partition reads | queries must match the key design |
| **Graph** | node/relationship pattern | traversals, relationship-heavy queries | bulk tabular analytics harder |

:::key
**Design principle:** begin with the **questions the application must answer**, then choose the model whose native access path matches them.
:::

:::exam
Written questions ask for each model's **example product, access pattern, suitable use and limitation**. Learn the four columns of this table as a unit.
:::
` },
        { t: 'match', who: 'grant', prompt: 'Match each model to its **primary lookup**.', pairs: [
          ['Document', 'Key and indexed fields'],
          ['Key-value', 'Exact key'],
          ['Wide-column', 'Partition key + clustering range'],
          ['Graph', 'Node/relationship pattern'],
        ], explain: 'Each model has a native access path. Document stores look up by key and indexed fields, key-value by exact key, wide-column by partition key plus a clustering range, graph by traversing patterns.' },
        { t: 'say', who: 'juno', text: 'Every model is brilliant at one thing and clumsy at another. The clumsy part is what Vane keeps ignoring.' },
        { t: 'sort', who: 'grant', prompt: 'Each limitation below belongs to exactly one model. Sort by the model that typically suffers it.', bins: ['Document', 'Key-value', 'Wide-column', 'Graph'], items: [
          { text: 'Cross-document joins are limited or costly', bin: 0 },
          { text: 'Weak ad-hoc queries beyond the exact key', bin: 1 },
          { text: 'Queries must match the key design', bin: 2 },
          { text: 'Bulk tabular analytics are harder', bin: 3 },
        ], explain: 'Document: joins across aggregates. Key-value: only the key is a real access path. Wide-column: the partition and clustering keys dictate every query. Graph: scanning everything into tables is not its strength.' },
        { t: 'narrate', text: 'The tide turns. A sandbar rises and a stone tablet appears, carved with a JSON map of the islands. The shape of the map changes between visits, which is why a document model suits it.' },
        { t: 'show', who: 'juno', text: 'The chart of the islands as the tide leaves it. Note the ferries array: Lantern Isle has none.', visual: { kind: 'json', value: ISLANDS_DOC } },
        { t: 'jsonpath', who: 'juno', prompt: 'Write a path that returns the **seats** of every ferry on every island.', doc: ISLANDS_DOC, solution: '$.islands[*].ferries[*].seats', starter: '$.islands[*]',
          explain: '$.islands[*] walks every island, .ferries[*] every ferry in each, and .seats picks the value. Lantern Isle contributes nothing because its array is empty.' },
        { t: 'say', who: 'grant', text: 'Now a find() filter. Remember dotted paths reach into nested objects, and a document missing the field simply fails the test.' },
        { t: 'find', who: 'grant', prompt: 'Find every island whose **port is open** and has **at least 3 berths**. Use the dotted paths port.open and port.berths.', collection: PORTS, solution: '{"port.open": true, "port.berths": {"$gte": 3}}', starter: '{"port.open": true}',
          explain: 'Moana Cay (4) and Lantern Isle (3) qualify. Reef Rest has only 2 berths, Salt Tooth is closed, and Kava Spit has no port at all, so it never matches.' },
        { t: 'say', who: 'vane', text: 'A filter on nested fields! Trivial in a spreadsheet. Everything in one big table of NULLs, I say.' },
        { t: 'say', who: 'juno', text: 'Kava Spit would be a row of NULLs there. In the document it just has no port. That is the point, Silas.' },
      ],
    },
    {
      id: 'r10-5-2', title: 'The Split Sea', goal: 'State CAP and PACELC precisely; separate sharding from replication', scene: 'islands', topic: 'tradeoffs',
      beats: [
        { t: 'scene', scene: 'islands', caption: 'THE CHANNEL BETWEEN TWO ISLANDS. HIGH TIDE, NOON' },
        { t: 'narrate', text: 'The sandbar vanishes under your boots. Two island relay towers keep a shared ledger, but the channel between them has just gone silent. Messages cannot cross.' },
        { t: 'say', who: 'vane', text: 'Ah, the CAP theorem! Consistency, Availability, Partition tolerance. Pick any two, forever, and be done. I pick none and keep the lot.' },
        { t: 'say', who: 'grant', text: 'Silas, that slogan is the classic mistake. Rook, here is what the lecture actually says.' },
        { t: 'journal', title: 'CAP, precisely', md: `
CAP concerns a **replicated service during a network partition**.

- **Consistency (C)**: operations behave like **one up-to-date copy**.
- **Availability (A)**: every request to a **non-failing node** gets a response.
- **Partition tolerance (P)**: the system **continues despite lost or delayed messages**.

:::key
**During a partition**, a design cannot guarantee both atomic consistency and availability for every request. Either preserve **consistency** (some requests fail or wait) or preserve **availability** (responses may be stale).
:::

:::warn
CAP is **not** "pick any two at all times". Outside a partition you can have good consistency and good availability together.
:::
` },
        { t: 'relic', title: 'Brewer’s CAP conjecture', year: '2000', text: 'In 2000 the computer scientist **Eric Brewer** put forward the idea now called the **CAP conjecture** in a keynote at the PODC conference. **Seth Gilbert and Nancy Lynch** gave a formal proof of a precise version in **2002**, which is why we now say CAP *theorem*.' },
        { t: 'choice', who: 'archivist', prompt: 'According to the precise reading of CAP, **when** must a system trade consistency against availability?', options: [
          { text: 'During a network partition', correct: true, reply: 'Correct, Seeker. The trade-off bites when messages between replicas are lost or delayed.' },
          { text: 'Always, by permanently choosing any two of the three letters', reply: 'That is the popular slogan, and the lecture rejects it. The trade is forced only during a partition.' },
          { text: 'Only when the disk is full', reply: 'Disk capacity is a different problem. CAP is about replicas that cannot talk to each other.' },
          { text: 'Never: a good design avoids the trade-off entirely', reply: 'During a partition the trade cannot be avoided: you cannot guarantee both for every request.' },
        ] },
        { t: 'choice', who: 'juno', prompt: 'Back on the channel: the northern tower cannot reach the southern one. A client asks the north tower to **withdraw funds**. A design that **preserves consistency** does what?', options: [
          { text: 'Makes the request wait or fail until it can be sure it has the single up-to-date balance', correct: true, reply: 'Yes. Choosing C during a partition means some requests fail or wait. Boring, but the ledger stays correct.' },
          { text: 'Answers immediately using its local copy, even if it may be stale', reply: 'That is the **availability** choice: always respond, accept possibly stale answers.' },
          { text: 'Answers immediately and the partition heals itself', reply: 'Partitions do not heal on command. That is exactly why a choice is forced.' },
          { text: 'Deletes the account so no copy can disagree', reply: 'Vane would love that. Alas, this is not a consistency strategy.' },
        ] },
        { t: 'journal', title: 'PACELC, sharding and replication', md: `
## PACELC

If there is a **P**artition, trade **A**vailability vs **C**onsistency; **E**lse, in normal operation, trade **L**atency vs **C**onsistency.

Even with no partition, stronger coordination between replicas costs **latency**. Labels such as "AP" or "CP" are **simplifications**; many products have **tunable** read/write consistency.

## Sharding vs replication

| Sharding / partitioning | Replication |
|---|---|
| Splits **distinct** data across nodes (A to I, J to R, S to Z) | Stores **copies of the same** data on several nodes |
| For **capacity and throughput** | For **availability and read locality** |

Many systems combine both: **replicated shards**.

:::exam
Distinguish sharding from replication in one line each, and say PACELC's "E" half: **latency vs consistency** when there is no partition.
:::
` },
        { t: 'fill', who: 'grant', prompt: 'PACELC: if Partition, trade Availability vs Consistency; Else, trade ______ vs Consistency.', accept: ['latency', 'Latency'], placeholder: 'one word',
          explain: 'In normal operation the trade is latency versus consistency: waiting for replicas to agree is slower.' },
        { t: 'say', who: 'juno', text: 'Two ways to use many machines. Sort these before the tide takes the answer sheet.' },
        { t: 'sort', who: 'juno', prompt: 'Sort each statement by the technique it describes.', bins: ['Sharding', 'Replication'], items: [
          { text: 'Island names A to I live on node 1, J to R on node 2, S to Z on node 3', bin: 0 },
          { text: 'Every node holds a copy of the same harbour records', bin: 1 },
          { text: 'Splits distinct data to raise capacity and throughput', bin: 0 },
          { text: 'Keeps copies near readers for availability and read locality', bin: 1 },
        ], explain: 'Sharding divides distinct data; replication copies the same data. Combine them and you get replicated shards.' },
        { t: 'say', who: 'vane', text: 'Copies, splits, tunable this, tunable that. Complicated! One model, one machine, one NULL.' },
        { t: 'say', who: 'grant', text: 'One machine is one partition away from silence, Silas. The sea just proved it.' },
      ],
    },
    {
      id: 'r10-5-3', title: 'The Codex Restored', goal: 'Classify data and choose models, including polyglot persistence', scene: 'islands', topic: 'tradeoffs',
      beats: [
        { t: 'scene', scene: 'islands', caption: 'THE LAST ATOLL. THE TIDE AT ITS TURN' },
        { t: 'narrate', text: 'The lagoon draws back to show a ring of ten stone plinths. Nine glow with fragments. The tenth is empty, and across the water Vane’s boats close in.' },
        { t: 'journal', title: 'Data categories', md: `
- **Structured**: explicit schema, such as tables and fixed fields.
- **Semi-structured**: recognisable fields or tags but optional or nested structure, such as **JSON** and **XML**.
- **Unstructured**: free text, images, audio, video. Its **metadata** may still be structured.

:::warn
Do not choose a model only from the category. **Query patterns, correctness, scale and operations** decide.
:::
` },
        { t: 'sort', who: 'archivist', prompt: 'Seeker, classify each artefact in the lagoon by its data category.', bins: ['Structured', 'Semi-structured', 'Unstructured'], items: [
          { text: 'A bank table with fixed columns and typed fields', bin: 0 },
          { text: 'A JSON order whose items nest and whose fields are optional', bin: 1 },
          { text: 'An XML purchase order with tags and optional elements', bin: 1 },
          { text: 'A recording of an elder’s voyage story (the audio itself)', bin: 2 },
          { text: 'The free text of a support email', bin: 2 },
        ], explain: 'Tables are structured. JSON and XML are semi-structured: tagged but flexible. Audio and free text are unstructured, though their metadata (date, author) can still be structured.' },
        { t: 'journal', title: 'Choosing, and polyglot persistence', md: `
## What to consider

| Factor | Ask |
|---|---|
| **Data model** | aggregate shape, relationships, sparsity |
| **Access patterns** | exact key, ranges, paths, joins, ad-hoc analysis |
| **Scale** | volume, request rate, read/write ratio, hotspots |
| **Correctness** | transactions, consistency, uniqueness |
| **Operations** | backups, rebalancing, cost |
| **Ecosystem** | drivers, tooling, security |

## Polyglot persistence

One system may use **several models**: relational for transactions, a document catalogue, a key-value cache, a graph for recommendations.

:::warn
The benefit must outweigh **duplicated data, integration logic, consistency boundaries, security, backups and operational complexity**.
:::

:::exam
Typical written answer: (a) shopping-cart sessions, **key-value**; (b) catalogue with varying attributes, **document**; (c) IoT readings by sensor and time range, **wide-column**; (d) fraud across money transfers, **graph**. Always justify with the access pattern.
:::
` },
        { t: 'say', who: 'vane', text: 'Enough! The relational table for every island, every cart, every sensor, every thief. The Syndicate forces the Codex into one shape!' },
        { t: 'match', who: 'grant', prompt: 'Vane’s plan will fail. Match each island’s job to the model whose native access path suits it best.', pairs: [
          ['Shopping-cart sessions', 'Key-value'],
          ['Product catalogue with varying attributes', 'Document'],
          ['IoT readings queried by sensor and time range', 'Wide-column'],
          ['Fraud detection across money transfers', 'Graph'],
        ], explain: 'Carts are fetched by an exact session key. A varying catalogue is an evolving aggregate. Sensor-and-time queries map to partition key plus clustering range. Fraud rings are relationship traversals.' },
        { t: 'say', who: 'juno', text: 'Careful, though. A shop that uses all four has to keep them in sync. Let us see if you know the price.' },
        { t: 'multi', who: 'grant', prompt: 'Select every **real cost** of polyglot persistence.', options: [
          'Duplicated data across stores',
          'Integration logic to keep stores in step',
          'Consistency boundaries between systems',
          'More backups, security and operations to manage',
          'SQL becomes illegal',
          'CAP stops applying to replicated stores',
        ], answer: [0, 1, 2, 3], explain: 'The costs are duplicated data, integration code, consistency boundaries, and extra security, backups and operations. SQL is not banned, and CAP still governs any replicated store.' },
        { t: 'choice', who: 'archivist', prompt: 'Final riddle, Seeker. What is **polyglot persistence**?', options: [
          { text: 'Using more than one database model in a system because its subsystems have different access patterns', correct: true, reply: 'Spoken like a member of the Order. Relational for money, documents for the catalogue, key-value for the cart, graph for the recommender.' },
          { text: 'Storing data in several human languages', reply: 'A pleasant idea, but “polyglot” here refers to models, not tongues.' },
          { text: 'Replicating one database worldwide', reply: 'That is replication. Polyglot persistence mixes models, not copies.' },
          { text: 'Writing SQL in several dialects', reply: 'Dialects of SQL are still one relational model. Polyglot means several models.' },
        ] },
        { t: 'narrate', text: 'Nine fragments glow in Rook’s pack. The tenth lies on the last island, where the Order kept its records as JSON inside a relational vault.' },
        { t: 'say', who: 'vane', text: 'One island left, and it belongs to an old relational giant that learned to speak JSON. You will never read its paths in time.' },
        { t: 'say', who: 'juno', text: 'Dollar signs carved into the reef ahead. Those are JSON paths, Rook. Let us go read them.' },

      ],
    },
  ],
}
export default level
