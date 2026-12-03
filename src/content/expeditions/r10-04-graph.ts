import type { Level, TableData } from '../../expedition/types'

const REL_TABLE: TableData = {
  caption: 'Relationships in the Archipelago graph',
  head: ['type', 'from', 'to', 'since'],
  rows: [
    ['KNOWS', 'Alice', 'Bob', '2001-10-03'],
    ['FRIENDS', 'John', 'Alice', '2010'],
    ['MEMBER_OF', 'Alice', 'Chess', null],
    ['MEMBER_OF', 'Bob', 'Chess', null],
  ],
}

const GRAPH_DOC = {
  graph: {
    nodes: [
      { id: 1, label: 'Person', name: 'Alice', age: 18 },
      { id: 2, label: 'Person', name: 'Bob', age: 22 },
      { id: 3, label: 'Person', name: 'John' },
      { id: 4, label: 'Group', name: 'Chess' },
    ],
    relationships: [
      { type: 'KNOWS', from: 'Alice', to: 'Bob', since: '2001-10-03' },
      { type: 'FRIENDS', from: 'John', to: 'Alice', since: '2010' },
      { type: 'MEMBER_OF', from: 'Alice', to: 'Chess' },
      { type: 'MEMBER_OF', from: 'Bob', to: 'Chess' },
    ],
  },
}

const NODES = [
  { id: 1, label: 'Person', name: 'Alice', age: 18 },
  { id: 2, label: 'Person', name: 'Bob', age: 22 },
  { id: 3, label: 'Person', name: 'John' },
  { id: 4, label: 'Group', name: 'Chess' },
]

const RELS = [
  { type: 'KNOWS', from: 'Alice', to: 'Bob', since: '2001-10-03' },
  { type: 'FRIENDS', from: 'John', to: 'Alice', since: '2010' },
  { type: 'MEMBER_OF', from: 'Alice', to: 'Chess' },
  { type: 'MEMBER_OF', from: 'Bob', to: 'Chess' },
]

const level: Level = {
  id: 'x-r10-graph', realm: 'r10', order: 4, lesson: 'r10-graph', topic: 'graph',
  title: 'The graph model',
  summary: 'Nodes, relationships, labels and properties; path and pattern traversal; when a graph fits and when it does not; the ten fragments come together.',
  sublevels: [
    {
      id: 'r10-4-1', title: 'Nodes and Ties', goal: 'Name the parts of a property graph', scene: 'islands',
      beats: [
        { t: 'scene', scene: 'islands', caption: 'THE SHIFTING ARCHIPELAGO, SOUTH PACIFIC. LOW TIDE, DAWN' },
        { t: 'narrate', text: 'Rows and keys carried Rook this far. Out here the map redraws itself with every tide: sandbars rise, channels close, and the only thing that stays true is who is connected to whom.' },
        { t: 'say', who: 'grant', text: 'Long before charts, Polynesian navigators read stars and swells to link island to island. In 1976 the canoe Hōkūleʻa sailed Hawaiʻi to Tahiti that way, guided by Mau Piailug of Satawal.' },
        { t: 'say', who: 'juno', text: 'So the ninth... sorry, tenth fragment is guarded by a map made of connections. Last stop, Rook. Eight fragments in the bag, one lock left on this chain.' },
        { t: 'say', who: 'vane', text: 'Ah, the final island. Do put the fragments down. Everything is a table, my dear, one enormous table. I shall merely fill it with NULL, and nobody will have to think about links again.' },
        { t: 'say', who: 'grant', text: 'Silas, the Seeker is about to prove otherwise. Listen, Rook: this lesson is about data whose *connections* matter as much as the things themselves.' },
        { t: 'journal', title: 'The property graph', md: `
## Nodes, relationships, labels and properties

A **graph model** represents data as **nodes** (entities) and **relationships** (typed, **directed** connections from a source node to a target node).

:::def
**Label**: classifies the type of a node, e.g. \`Person\` or \`Group\`.
**Property**: a key-value pair. Both **nodes** and **relationships** can carry properties.
:::

| Part | Role | Example |
|---|---|---|
| **Node** | An entity | Alice, Bob, Chess |
| **Label** | The node's type | Person, Group |
| **Relationship** | Typed, directed link source → target | KNOWS, MEMBER_OF |
| **Property** | Key-value on a node or relationship | age: 18, since: 2001-10-03 |

**The lecture's property graph**

- Alice (age 18) **KNOWS** Bob (age 22), with the property **since: 2001-10-03** on the *relationship*.
- Both are **MEMBER_OF** the Chess group node.
- John **FRIENDS** Alice, since 2010.

Examples of graph databases: **Neo4j** and **Amazon Neptune**.

:::key
New users and new relationships can be added **without changing a fixed table or join structure**. Just add a node and draw the ties.
:::
` },
        { t: 'show', who: 'juno', text: 'Here is the island cluster from the lecture. Arrows go from source to target.', visual: { kind: 'graph', nodes: ['Alice', 'Bob', 'John', 'Chess'], edges: [['Alice', 'Bob'], ['John', 'Alice'], ['Alice', 'Chess'], ['Bob', 'Chess']], directed: true } },
        { t: 'match', who: 'archivist', prompt: 'Seeker, in “Alice KNOWS Bob since 2001-10-03”, name each part.', pairs: [['Alice, Bob', 'Nodes'], ['KNOWS', 'Relationship type'], ['since: 2001-10-03', 'Relationship property'], ['Person', 'Label']],
          explain: 'Alice and Bob are nodes. KNOWS is the relationship type. since is a key-value property on the relationship. Person is a label that classifies the nodes.',
          after: { kind: 'table', table: REL_TABLE, hlRows: [0] } },
        { t: 'pick', who: 'grant', prompt: 'In this relationship list, click the column that holds a relationship **property** (not part of the link itself).', table: REL_TABLE, mode: 'cols', answer: [3],
          explain: 'type, from and to define the typed, directed link. since is a key-value property describing the relationship.' },
        { t: 'choice', who: 'juno', prompt: 'Where can key-value properties live in a property graph?', options: [
          { text: 'On nodes and on relationships', correct: true, reply: 'Right. age sits on a node, since sits on a relationship. Both are just key-value pairs.' },
          { text: 'Only on nodes', reply: 'No, the lecture puts since: 2001-10-03 on the KNOWS relationship itself.' },
          { text: 'Only on relationships', reply: 'Nodes have properties too, such as Alice’s age of 18.' },
          { text: 'Only on labels', reply: 'A label just classifies a node type. It carries no properties.' },
        ] },
        { t: 'say', who: 'juno', text: 'The Order stored the island map as JSON. Let me patch you in so you can query it.' },
        { t: 'jsonpath', who: 'juno', prompt: 'Write a path that returns the **name** of every node in the graph document.', doc: GRAPH_DOC, solution: '$.graph.nodes[*].name', starter: '$.graph.',
          explain: 'nodes is an array, [*] visits each element and .name picks the property: Alice, Bob, John, Chess.' },
        { t: 'find', who: 'grant', prompt: 'Using the nodes collection, find the nodes with an **age greater than 20**.', collection: NODES, solution: '{"age": {"$gt": 20}}', starter: '{"age": ',
          explain: 'Only Bob (22) matches. Alice is 18, John has no age and Chess is a group, so they do not satisfy $gt.' },
        { t: 'say', who: 'archivist', text: 'The tide stirs, Seeker. You know the parts of the graph. Now learn to walk it.' },
      ],
    },
    {
      id: 'r10-4-2', title: 'Walking the Paths', goal: 'Use path and pattern traversal', scene: 'islands',
      beats: [
        { t: 'scene', scene: 'islands', caption: 'A CAUSEWAY OF SANDBARS, MIDDAY' },
        { t: 'say', who: 'vane', text: 'Walking? Please. To find the friend of a friend of a friend I simply join the Friends table to itself, again and again. Delightful, if slow.' },
        { t: 'journal', title: 'Traversal', md: `
## Traversal

Graph queries **follow paths and patterns** through adjacent relationships instead of repeatedly constructing joins.

| Query kind | Asks | Examples |
|---|---|---|
| **Path query** | How are A and B connected? | The **shortest connection** between two users; the **chain of accounts** money moved through |
| **Pattern query** | Does this shape occur? | **Triangles**, **shared neighbours**, repeated transaction motifs, **recommendations** |

:::key
**Indexes still help find the starting nodes** (e.g. find the user named Alice). From there the query hops along relationships.
:::

:::warn
Large **distributed** graphs need careful **partitioning**, because a traversal may have to **cross machines** (nodes) as it follows relationships.
:::

:::exam
Tracing the chain of accounts through which stolen funds moved is a **path query**, best served by a **graph database**, not a key-value store, wide-column store or flat file.
:::
` },
        { t: 'show', who: 'juno', text: 'Five accounts, money flows along the arrows. Spot the shortest route.', visual: { kind: 'graph', nodes: ['Alice', 'Bob', 'Cara', 'Dev', 'Eli'], edges: [['Alice', 'Bob'], ['Bob', 'Cara'], ['Cara', 'Dev'], ['Alice', 'Eli'], ['Eli', 'Dev']], directed: true } },
        { t: 'num', who: 'grant', prompt: 'Following the arrows, how many **relationships (hops)** are on the shortest path from Alice to Dev?', answer: 2, unit: 'hops',
          explain: 'Alice → Eli → Dev is 2 hops. The route through Bob and Cara takes 3. A path query finds the shortest connection.' },
        { t: 'order', who: 'juno', prompt: 'A Syndicate laundering trail. Put the accounts in the order the money moved: Vane Holdings → … (follow the chain of transfers).', items: ['Vane Holdings', 'Reef Trust', 'Palm Ltd', 'Coral Bank', 'Lagoon Fund'],
          explain: 'The money hopped Vane Holdings → Reef Trust → Palm Ltd → Coral Bank → Lagoon Fund. Tracing such a chain is exactly a path query.',
          visual: { kind: 'graph', nodes: ['Vane Holdings', 'Reef Trust', 'Palm Ltd', 'Coral Bank', 'Lagoon Fund'], edges: [['Vane Holdings', 'Reef Trust'], ['Reef Trust', 'Palm Ltd'], ['Palm Ltd', 'Coral Bank'], ['Coral Bank', 'Lagoon Fund']], directed: true } },
        { t: 'show', who: 'grant', text: 'Now a pattern, not a path. Four people; lines mean they know each other.', visual: { kind: 'graph', nodes: ['A', 'B', 'C', 'D'], edges: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['C', 'D']], directed: false } },
        { t: 'multi', who: 'grant', prompt: 'Which set of nodes forms a **triangle** (every pair connected)?', options: ['A, B, C', 'B, C, D', 'A, C, D', 'A, B, D'], answer: [0],
          explain: 'A-B, B-C and C-A are all present. D is only connected to C, so any set containing D is missing an edge.' },
        { t: 'choice', who: 'juno', prompt: 'Alice and Bob are both MEMBER_OF the Chess group. Which kind of query suggests Bob to Alice as someone she might like?', options: [
          { text: 'A pattern query for a shared neighbour (the Chess node)', correct: true, reply: 'Yes. Shared neighbours and recommendations are classic pattern queries.' },
          { text: 'An exact-key lookup in a key-value store', reply: 'A lookup fetches one value by key. It cannot discover the common neighbour of two nodes.' },
          { text: 'A full scan of independent records', reply: 'The answer lies in the connections, not in scanning unrelated rows.' },
        ] },
        { t: 'choice', who: 'archivist', prompt: 'What is the role of an **index** in a graph database?', options: [
          { text: 'It helps find the starting nodes; traversal then follows adjacent relationships', correct: true, reply: 'Correct. You locate Alice quickly, then hop along her relationships.' },
          { text: 'It replaces relationships, so no traversal is needed', reply: 'Traversal is the point of the model. Indexes only locate where to begin.' },
          { text: 'It is never useful in a graph', reply: 'The lesson says indexes still help find starting nodes.' },
        ] },
        { t: 'choice', who: 'grant', prompt: 'Why does a **huge, distributed** graph need careful partitioning?', options: [
          { text: 'A traversal may have to cross machines to follow relationships, which is costly', correct: true, reply: 'Exactly. Poor partitioning means hops that keep jumping between nodes of the cluster.' },
          { text: 'Graphs cannot be stored on more than one machine', reply: 'They can be distributed, but you must partition them with care.' },
          { text: 'Because labels would otherwise be lost', reply: 'Labels are unaffected. The issue is relationships that cross partitions.' },
        ] },
        { t: 'relic', title: 'Euler’s bridges of Königsberg', year: '1736', text: 'In 1736 **Leonhard Euler** analysed whether one could cross each of the seven bridges of **Königsberg** exactly once. He showed it was impossible, reducing the city to land masses and bridges. It is regarded as the birth of **graph theory**: nodes and the links between them.' },
        { t: 'find', who: 'juno', prompt: 'In the relationships collection, find the relationships whose type is **KNOWS** or **FRIENDS**.', collection: RELS, solution: '{"$or": [{"type": "KNOWS"}, {"type": "FRIENDS"}]}', starter: '{"$or": [',
          explain: 'Two documents match: Alice KNOWS Bob and John FRIENDS Alice. The two MEMBER_OF relationships are excluded.' },
        { t: 'jsonpath', who: 'juno', prompt: 'Return the **type** of every relationship in the graph document.', doc: GRAPH_DOC, solution: '$.graph.relationships[*].type', starter: '$.graph.',
          explain: 'relationships is an array. [*] visits each and .type returns KNOWS, FRIENDS, MEMBER_OF, MEMBER_OF.' },
        { t: 'say', who: 'vane', text: 'Self-joins are *elegant*. A hundred hops, a hundred joins. What could go wrong?' },
        { t: 'choice', who: 'grant', prompt: 'Vane insists joins are as good as traversal for deep friend-of-friend chains. How does the graph model differ?', options: [
          { text: 'It follows adjacent relationships directly instead of repeatedly constructing joins', correct: true, reply: 'Yes. Each hop is a step along stored relationships, not another join to build.' },
          { text: 'It cannot answer path queries, only lookups', reply: 'Quite the reverse: path and pattern queries are its speciality.' },
          { text: 'It forbids properties on relationships', reply: 'Relationships carry properties such as since.' },
          { text: 'It needs a fixed join structure decided in advance', reply: 'The lecture says users and relationships can be added without changing a fixed join structure.' },
        ] },
        { t: 'say', who: 'archivist', text: 'The causeway holds, Seeker. One test remains: knowing when a graph is the wrong tool.' },
      ],
    },
    {
      id: 'r10-4-3', title: 'The Right Model', goal: 'Choose the right model for each job and restore the Codex', scene: 'islands', topic: 'tradeoffs',
      beats: [
        { t: 'scene', scene: 'islands', caption: 'THE LAST LAGOON, DUSK. THE TIDE TURNS' },
        { t: 'say', who: 'vane', text: 'Enough. Behold: my Null Syndicate has bent every island into one model. A single graph for everything: logins, ledgers, sensor logs. Let the fragment choose.' },
        { t: 'journal', title: 'Fit and poor fit', md: `
## When does a graph fit?

| Good fit | Poor fit |
|---|---|
| **Social** and **organisational** networks | Simple **exact-key lookups** |
| **Fraud** and **anti-money-laundering** paths | **Wide analytical scans** over independent records |
| **Recommendations** and **knowledge graphs** | |
| **Network, dependency and route analysis** | |

:::key
Choose the model by the **job**. If the value is in the *connections*, use a graph. If you only fetch by key, a key-value store wins. If you scan wide independent records, another model fits better.
:::
` },
        { t: 'sort', who: 'juno', prompt: 'Sort each workload: is a graph a **good fit** or a **poor fit**?', bins: ['Good fit', 'Poor fit'], items: [
          { text: 'Friends-of-friends in a social network', bin: 0 },
          { text: 'Tracing laundered money through accounts', bin: 0 },
          { text: 'Product recommendations from shared neighbours', bin: 0 },
          { text: 'A knowledge graph of the Order’s ruins', bin: 0 },
          { text: 'Route and dependency analysis', bin: 0 },
          { text: 'Fetching one session by its exact key', bin: 1 },
          { text: 'A wide scan summing millions of independent records', bin: 1 },
        ], explain: 'Graphs shine when relationships drive the question: social, fraud, recommendations, knowledge graphs, networks and routes. Exact-key lookups and wide scans over independent records do not need traversal.' },
        { t: 'choice', who: 'grant', prompt: 'Vane wants a graph to serve a login cache: fetch one session by its key, millions of times a second. Your verdict?', options: [
          { text: 'Poor fit: a simple exact-key lookup suits a key-value store', correct: true, reply: 'Correct. No relationships to follow, so a graph adds nothing.' },
          { text: 'Perfect fit: graphs are fastest at everything', reply: 'No model is best at everything. Lookups by key need no traversal.' },
          { text: 'Good fit, because sessions have labels', reply: 'Labels do not make a workload relational in the graph sense.' },
        ] },
        { t: 'choice', who: 'archivist', prompt: 'Name the **best model** to trace the chain of accounts that stolen funds passed through.', options: [
          { text: 'A graph database using a path query', correct: true, reply: 'Correct, Seeker. Follow the relationships from account to account.' },
          { text: 'A key-value store', reply: 'It can fetch one account by key, but not follow the chain.' },
          { text: 'A wide-column store', reply: 'It organises wide rows by column family. Path-following is not its strength.' },
          { text: 'A flat file', reply: 'Searching a flat file for each hop would be agony.' },
        ] },
        { t: 'fill', who: 'grant', prompt: 'Complete: graph queries follow paths and patterns through adjacent relationships, an operation called graph ______.', accept: ['traversal', 'Traversal', 'traversals'], placeholder: 'one word',
          explain: 'Traversal: walking along adjacent relationships instead of repeatedly constructing joins.' },
        { t: 'match', who: 'juno', prompt: 'Vane forces one model on all. Hand each job to the model that suits it best.', pairs: [
          ['Session cache fetched by exact key', 'Key-value'],
          ['Nested, flexible order records', 'Document'],
          ['Massive time-ordered writes by row key', 'Wide-column'],
          ['Chain of accounts a theft passed through', 'Graph'],
        ], explain: 'Each model has a job: key-value for exact lookups, document for flexible nested records, wide-column for huge write-heavy rows, graph for connection-driven questions.' },
        { t: 'say', who: 'vane', text: 'Clever. But a graph is only connections. Out here the tide splits islands apart, and when the sea cuts the line, someone must choose: answer now, or be right.' },
        { t: 'say', who: 'grant', text: 'He means network partitions, Rook: consistency or availability when the line goes down. The next island makes you choose, and the last one hides the final fragment.' },
        { t: 'say', who: 'juno', text: 'Nine fragments in your pack, the tenth somewhere out on the water. Two islands to go. Paddle faster.' },

      ],
    },
  ],
}
export default level
