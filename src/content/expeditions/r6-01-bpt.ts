import type { Level, TableData } from '../../expedition/types'

const CHILDREN: TableData = {
  caption: 'Internal hall [20 | 40]: which child covers which keys',
  head: ['child', 'keys routed here'],
  rows: [
    ['Left child', 'keys < 20'],
    ['Middle child', '20 ≤ keys < 40'],
    ['Right child', 'keys ≥ 40'],
  ],
}

const level: Level = {
  id: 'x-r6-bpt', realm: 'r6', order: 1, lesson: 'r6-bpt', topic: 'bpt-structure',
  title: 'The World-Tree Temple: B+ trees',
  summary: 'Hash versus B+ tree indexes, pages, separators, leaves and rids, order d, the equality-goes-right rule, equality and range search, and counting page reads.',
  sublevels: [
    {
      id: 'r6-1-1', title: 'Roots, Halls and Chambers', goal: 'Know the two kinds of index and the parts of a B+ tree', scene: 'jungle', topic: 'bpt-structure',
      beats: [
        { t: 'scene', scene: 'jungle', caption: 'TA PROHM, ANGKOR, CAMBODIA · DAWN' },
        { t: 'narrate', text: 'The river boat grinds onto a bank of red mud. Ahead, silk-cotton trees the height of cathedrals strangle a Khmer temple built in the late twelfth century. Rook steps out of the last world and into the green.' },
        { t: 'say', who: 'juno', text: 'Rook, you are live in Cambodia. Angkor was the capital of the Khmer Empire, and the Order of the Index loved this place: the whole temple is a search structure.' },
        { t: 'say', who: 'grant', text: 'Mission 6.1, the Unbalanced Treant. Every lookup in the student index crawls through page after page. A B+ tree keeps every leaf at the same depth, so no key is ever far away.' },
        { t: 'say', who: 'archivist', text: 'Seeker, two doors guard this temple. One answers a single name instantly. The other answers a whole range of names. Know which is which.' },
        { t: 'journal', title: 'Two kinds of index', md: `
| Index | Main use |
|---|---|
| **Hash index** | **Equality** search: expected constant I/O for search and insertion in the simple model |
| **B+ tree index** | **Equality and range** search: ordered entries and linked leaves support sequential range scans |

:::key
Hashing is the specialist for \`key = value\`. The B+ tree keeps entries **in order**, so it also answers \`key BETWEEN a AND b\`.
:::
` },
        { t: 'sort', who: 'grant', prompt: 'Sort each job by the index that is the right tool **for the whole job**.', bins: ['Hash index', 'B+ tree index'], items: [
          { text: 'Equality lookup only: studentId = 816012345', bin: 0 },
          { text: 'Range: all studentIds between 816010000 and 816019999', bin: 1 },
          { text: 'Read entries in key order, one after another', bin: 1 },
          { text: 'Expected constant I/O for a single-key search', bin: 0 },
          { text: 'Both equality and range queries on one index', bin: 1 },
        ], explain: 'Hashing scatters keys, so it is excellent for equality but gives no order. The B+ tree keeps keys sorted and its leaves linked, so it handles equality and ranges.' },
        { t: 'journal', title: 'Anatomy of a B+ tree', md: `
A **B+ tree** is a dynamic, **height-balanced** multiway search tree. Each node is one physical **page**.

| Part | Contents |
|---|---|
| **Root** | The starting page for a search |
| **Internal node** | Sorted **routing separators** and child-page pointers |
| **Leaf node** | Sorted **data entries**: keys and **record identifiers (rids)** |
| **Leaf links** | Pointers to the next and previous leaves in key order (for range scans) |

:::def
All data keys live in the **leaves**. Separators only route searches; they are not a second copy of the data.
:::
` },
        { t: 'match', who: 'juno', prompt: 'The temple map is torn. Match each part of the B+ tree to what it holds.', pairs: [
          ['Root', 'The starting page for every search'],
          ['Internal node', 'Sorted routing separators and child pointers'],
          ['Leaf node', 'Sorted data entries: keys and rids'],
          ['Leaf links', 'Next and previous leaf pointers for range scans'],
        ], explain: 'Search starts at the root, internal nodes only route, leaves hold the entries with their rids, and the links chain the leaves in key order.' },
        { t: 'show', who: 'grant', text: 'The lecture’s tree. Root [60], internal halls [20 | 40] and one on the right, and leaf chambers joined by the corridor of links. All leaves sit at the same depth.', visual: { kind: 'bptree', m: 3, preset: 'search60' } },
        { t: 'choice', who: 'archivist', prompt: 'Where do the data entries (keys with their rids) live?', options: [
          { text: 'Only in the leaf nodes', correct: true, reply: 'Correct. The leaves are the chambers that hold the treasure. Everything above is signposts.' },
          { text: 'In the root, so searches finish quickly', reply: 'The root holds separators only. It starts a search; it does not end one.' },
          { text: 'In every node, with separators as spare copies', reply: 'Separators only route searches. They are not a second copy of the data.' },
          { text: 'In the leaf links', reply: 'Links are pointers to neighbouring leaves. They hold no entries.' },
        ] },
        { t: 'say', who: 'vane', text: 'Delete a separator and the student record vanishes! I will be rewriting this temple’s index into one big NULL by lunchtime.' },
        { t: 'choice', who: 'juno', prompt: 'Vane’s crew is about to remove the separator 40 from a hall. What does that do to the data?', options: [
          { text: 'It breaks routing for searches but removes no data entry: the entries still live in the leaves', correct: true, reply: 'Right. Routing would be damaged, but the data entries sit in the leaves. Vane is wrong, again.' },
          { text: 'It deletes the record with key 40', reply: 'Records are located by the rids in the leaf entries. A separator is just a signpost.' },
          { text: 'It deletes the whole subtree', reply: 'Removing a signpost does not demolish the rooms. Entries stay in the leaves.' },
        ] },
        { t: 'relic', title: 'Bayer and McCreight’s B-tree', year: '1970', text: 'In 1970 **Rudolf Bayer** and **Edward McCreight**, working at Boeing Scientific Research Labs, devised the **B-tree**, a balanced index for large ordered files on disk. Their paper, *Organization and Maintenance of Large Ordered Indexes*, appeared in 1972. The **B+ tree** studied here is the popular variant that keeps all data entries in linked leaves.' },
      ],
    },
    {
      id: 'r6-1-2', title: 'The Law of Order d', goal: 'Apply order d and the equality-goes-right routing rule', scene: 'jungle', topic: 'bpt-structure',
      beats: [
        { t: 'scene', scene: 'jungle', caption: 'THE INNER GALLERY · MIDDAY' },
        { t: 'narrate', text: 'Roots as thick as pillars have pried the gallery stones apart. Carved above each doorway is a count of entries. Too few and the room is shamed. Too many and it is forbidden.' },
        { t: 'say', who: 'grant', text: 'Every node must be neither empty nor stuffed. That is **order d**, and the exam loves it.' },
        { t: 'journal', title: 'Order d and occupancy', md: `
The lecture defines **order d** by entry count: a **non-root node holds between d and 2d entries**. An internal node with **m separators has m + 1 child pointers**. The root may have as few as **1 separator (2 children)**.

| Node (d = 2) | Completed-state occupancy |
|---|---|
| Non-root internal | 2 to 4 separators; 3 to 5 child pointers |
| Internal root | 1 to 4 separators; at least 2 children |
| Non-root leaf | 2 to 4 data entries |

For d = 2, **5 entries is a temporary overflow** and **1 is an underflow**.

:::warn
**Different texts, different “order”.** The worked example uses **m = maximum keys per node = 3**. With odd m = 2d + 1 (d = 1), a non-root **leaf needs d + 1 = 2** keys, but a non-root **internal node needs only d = 1** key. Always state the convention you are using.
:::

:::exam
Write the convention. “Order d, non-root nodes hold d to 2d entries; m separators means m + 1 pointers.” Then the counts follow.
:::
` },
        { t: 'choice', who: 'grant', prompt: 'With order d = 2, how many separators and child pointers can a **non-root internal node** have?', options: [
          { text: '2–4 separators; 3–5 pointers', correct: true, reply: 'Yes. d to 2d separators, and m separators need m + 1 pointers.' },
          { text: '1–2 separators; 2–3 pointers', reply: 'That is the d = 1 pattern. With d = 2 the minimum is 2 separators.' },
          { text: '2–4 separators; 2–4 pointers', reply: 'Pointers are always one more than separators: 3–5.' },
          { text: '4 separators exactly', reply: 'Nodes may hold anywhere from d to 2d entries, not only the maximum.' },
        ] },
        { t: 'num', who: 'juno', prompt: 'A full non-root internal node with d = 2 holds 4 separators. How many **child pointers** does it have?', answer: 5, explain: 'm separators have m + 1 child pointers, so 4 separators have 5.', unit: 'pointers' },
        { t: 'sort', who: 'grant', prompt: 'Classify a **non-root leaf** (d = 2) by how many data entries it holds.', bins: ['Legal (completed state)', 'Temporary overflow', 'Underflow'], items: [
          { text: '1 entry', bin: 2 },
          { text: '2 entries', bin: 0 },
          { text: '4 entries', bin: 0 },
          { text: '5 entries', bin: 1 },
          { text: '3 entries', bin: 0 },
        ], explain: 'Legal is d to 2d = 2 to 4 entries. Five is an overflow that must be split. One is an underflow that must be fixed.' },
        { t: 'say', who: 'vane', text: 'A chamber holding five entries is just a generous chamber. Why split? Splitting is for the weak!' },
        { t: 'choice', who: 'juno', prompt: 'Vane’s crew crams a fifth entry into a leaf with d = 2 and never splits it. What is wrong?', options: [
          { text: 'Five entries exceeds 2d = 4: the node is in overflow and breaks the order rule', correct: true, reply: 'Exactly. A non-root node may hold d to 2d entries. Five is a temporary state at best. The hall will not stand.' },
          { text: 'Nothing: a leaf may hold any number of entries', reply: 'There is a hard cap of 2d entries per node. Pages are fixed size.' },
          { text: 'The leaf now has too few entries', reply: 'It has too many, not too few. Too few is an underflow.' },
        ] },
        { t: 'journal', title: 'The routing rule: equality goes right', md: `
For adjacent children L and R separated by s:

\`\`\`text
max(L) < s ≤ min(R)
\`\`\`

A search key **equal to a separator follows the right child**. Finding the key in an internal node is **not** a completed lookup; you must continue down to the leaf.

:::exam
For [20 | 40]: key < 20 goes left, 20 ≤ key < 40 goes middle, key ≥ 40 goes right.
:::
` },
        { t: 'show', who: 'archivist', text: 'The hall [20 | 40] has three doors. Each key is routed to exactly one.', visual: { kind: 'table', table: CHILDREN } },
        { t: 'pick', who: 'archivist', prompt: 'A seeker searches for the key **20** in the hall [20 | 40]. Click the child the search follows.', table: CHILDREN, mode: 'rows', answer: [1], explain: '20 ≤ 20 < 40, so equality goes right of the separator 20 into the middle child.' },
        { t: 'choice', who: 'grant', prompt: 'Now a search for exactly **40** in [20 | 40]. Which child does it follow, and is the search finished?', options: [
          { text: 'The right child; not finished, it must continue down to the leaf', correct: true, reply: 'Correct. 40 equals the separator, so it goes right, and an internal node never completes a lookup.' },
          { text: 'The middle child, because 40 is not below 40', reply: 'The middle covers keys below 40. Equality goes right.' },
          { text: 'It stops at the internal node, since 40 was found', reply: 'Separators only route. The entry and its rid live in a leaf.' },
          { text: 'The left child', reply: 'Left holds keys below 20. 40 is far to the right.' },
        ] },
        { t: 'multi', who: 'juno', prompt: 'Select every statement that is **true** for d = 2.', options: [
          'A non-root leaf holds 2 to 4 data entries',
          'An internal root may have just 1 separator and 2 children',
          'Five entries in a node is a legal completed state',
          'A node with 3 separators has 4 child pointers',
        ], answer: [0, 1, 3], explain: 'Leaves hold 2–4 entries, the root may be as small as 1 separator with 2 children, and m separators mean m + 1 pointers. Five entries is only a temporary overflow.' },
      ],
    },
    {
      id: 'r6-1-3', title: 'Finding the Fragment', goal: 'Run equality and range searches and count page reads', scene: 'jungle', topic: 'bpt-search',
      beats: [
        { t: 'scene', scene: 'jungle', caption: 'THE CENTRAL SANCTUM · DUSK' },
        { t: 'narrate', text: 'Dusk turns the towers of Ta Prohm copper. In the sanctum a carved tree glows: the fragment’s key is 34, and the path to it must be walked exactly.' },
        { t: 'say', who: 'juno', text: 'Fun fact for your notebook: Western explorers such as Henri Mouhot wrote about Angkor in 1860, but the Khmer people never lost it. Now walk the tree.' },
        { t: 'journal', title: 'Equality search: find 34', md: `
Root **[60]**: 34 < 60, so go left.
Internal **[20 | 40]**: 20 ≤ 34 < 40, so take the **middle** child.
Leaf **[25 | 34 | 35]** contains 34, and its **rid** locates the record.

Each level costs one page. The record page itself is a separate read via the rid.
` },
        { t: 'path', who: 'grant', prompt: 'Walk the search path for **34** on the lecture tree: click each page from the root down to the leaf.', tree: { m: 3, preset: 'search60' }, key: 34, explain: 'Root [60] to the left, then [20 | 40] to the middle child, then the leaf [25 | 34 | 35] that holds 34.' },
        { t: 'journal', title: 'Range search: 34 ≤ key ≤ 63', md: `
Descend **once** to the first qualifying entry, then **follow the leaf links**:

1. Leaf [25 | 34 | 35] gives 34, 35.
2. Next leaf [55] gives 55.
3. Next leaf [62 | 63 | 64] gives 62, 63 and **stops at 64**.

Result: **{34, 35, 55, 62, 63}**. The scan never revisits the root.
` },
        { t: 'order', who: 'grant', prompt: 'Put the range search 34 ≤ key ≤ 63 in the right order.', items: [
          'Descend from the root to the leaf holding the first qualifying key, 34',
          'Collect 34 and 35 from leaf [25 | 34 | 35]',
          'Follow the leaf link to [55] and collect 55',
          'Follow the link to [62 | 63 | 64] and collect 62 and 63',
          'Stop at 64, which is above the upper bound',
        ], explain: 'One descent, then leaf links in key order until a key exceeds the upper bound. No return to the root.' },
        { t: 'multi', who: 'juno', prompt: 'Which keys are returned by the range 34 ≤ key ≤ 63 over the leaves [25 | 34 | 35], [55], [62 | 63 | 64]?', options: ['25', '34', '35', '55', '62', '63', '64'], answer: [1, 2, 3, 4, 5], explain: 'Both bounds are inclusive: 34, 35, 55, 62, 63. Key 25 is below the range and 64 is above it.' },
        { t: 'choice', who: 'archivist', prompt: 'After locating the first key of a range scan, how does a B+ tree find the rest?', options: [
          { text: 'It follows next-leaf links sequentially', correct: true, reply: 'Yes. The corridor of leaf links gives the ordered continuation.' },
          { text: 'It restarts at the root for each key', reply: 'That wastes page reads. The links exist to avoid it.' },
          { text: 'It reads every internal node', reply: 'Internal nodes only route. The scan lives in the leaf level.' },
          { text: 'It hashes each key', reply: 'Hashing destroys order. A range scan needs the order.' },
        ] },
        { t: 'journal', title: 'Counting page reads', md: `
One node = one page. Count **distinct index pages read**, not comparisons inside a page.

| Lookup | Pages visited | Cold cache | Root cached |
|---|---|---|---|
| Equality: 34 | root + internal + leaf | **3** | **2** |
| Range 34 to 63 | root + internal + 3 leaves | **5** | **4** |

Record-page reads via the rids are a separate cost.

:::exam
Say whether the root is cached, and whether you are counting index pages only. A cached root is free.
:::
` },
        { t: 'num', who: 'grant', prompt: 'In a three-level B+ tree (root, internal, leaf), how many index pages does a **cold-cache** equality search read?', answer: 3, explain: 'One page per level: root, internal node, leaf.', unit: 'pages' },
        { t: 'num', who: 'juno', prompt: 'The same equality search, but the **root is cached**. How many index pages are read from disk?', answer: 2, explain: 'The root is already in memory, leaving the internal node and the leaf.', unit: 'pages' },
        { t: 'num', who: 'grant', prompt: 'Cold cache: how many index pages does the range search 34 ≤ key ≤ 63 read? (root, one internal, then three leaves)', answer: 5, explain: 'Root + internal + leaves [25|34|35], [55], [62|63|64] = 5. The leaf links mean no extra internal pages.', unit: 'pages' },
        { t: 'num', who: 'juno', prompt: 'Same range search with the root cached. How many index pages are read?', answer: 4, explain: 'Remove the cached root from 5 to get 4.', unit: 'pages' },
        { t: 'say', who: 'vane', text: 'Cached roots, linked leaves... you have only found one fragment, Rook. The next temple’s doors are all locked by hashing, and my crew is already inside.' },
        { t: 'say', who: 'grant', text: 'The first fragment is ours. But past the tree there are vaults where keys are scattered by a function. Equality will be quick there, and collisions will bite. On we go.' },
      ],
    },
  ],
}
export default level
