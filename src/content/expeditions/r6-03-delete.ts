import type { Level, TableData } from '../../expedition/types'

const TREE_D22 = `After deleting 22 (no repair)

                    [ 17 ]
            /                  \\
      [ 5 | 13 ]            [ 24 | 30 ]
      /    |    \\            /     |      \\
 [2 3] [5 7 8] [14 16]   [19 20]  [24 27 29] [33 34 38 39]`

const TREE_D20 = `After deleting 20 (redistribute 24 left, separator 24 becomes 27)

                    [ 17 ]
            /                  \\
      [ 5 | 13 ]            [ 27 | 30 ]
      /    |    \\            /     |      \\
 [2 3] [5 7 8] [14 16]   [19 24]   [27 29]  [33 34 38 39]`

const TREE_D24 = `After deleting 24 (merge leaves, merge internal nodes, root contracts)

              [ 5 | 13 | 17 | 30 ]
          /     |      |      |      \\
      [2 3] [5 7 8] [14 16] [19 27 29] [33 34 38 39]

 5 leaves, 14 entries, 2 levels`

const LEAVES_BAD: TableData = {
  caption: 'Vane’s sabotaged leaf chamber (d = 2, so a leaf holds 2 to 4 entries)',
  head: ['Leaf', 'Entries'],
  rows: [
    ['L1', '2 3'],
    ['L2', '5 7 8'],
    ['L3', '14'],
    ['L4', '19 27 29'],
    ['L5', '33 34 38 39 41'],
  ],
}

const STATES: TableData = {
  caption: 'The continuous sequence',
  head: ['State', 'Root separators', 'Leaf entries', 'Leaves', 'Levels'],
  rows: [
    ['Start', '13, 17, 24, 30', 16, 5, 2],
    ['Insert 8', '17', 17, 6, 3],
    ['Delete 22', '17', 16, 6, 3],
    ['Delete 20', '17', 15, 6, 3],
    ['Delete 24', '5, 13, 17, 30', 14, 5, 2],
  ],
}

const level: Level = {
  id: 'x-r6-delete', realm: 'r6', order: 3, lesson: 'r6-delete', topic: 'bpt-delete',
  title: 'B+ tree deletion',
  summary: 'Delete from a B+ tree: no repair, redistribute with a separator update, or merge and cascade upward until the root contracts.',
  sublevels: [
    {
      id: 'r6-3-1', title: 'Lend or Leave', goal: 'Choose no repair, redistribute or merge for a leaf', scene: 'jungle',
      beats: [
        { t: 'scene', scene: 'jungle', caption: 'TA PROHM, ANGKOR, CAMBODIA · THE LEAF CHAMBERS' },
        { t: 'narrate', text: 'Silk-cotton roots grip the sandstone walls like stone-eating snakes. Deep inside, the corridor of leaf chambers glows. One hall has just caved in.' },
        { t: 'say', who: 'juno', text: 'Last level we split overflowing leaves. Vane’s crew inserted without splitting, and a hall buckled under the extra weight. Now they are ripping entries out the other way.' },
        { t: 'say', who: 'vane', text: 'Why keep so many keys? Remove them all, Rook. An empty temple is a perfectly tidy temple. Every chamber becomes NULL.' },
        { t: 'say', who: 'grant', text: 'Keys leave a B+ tree legally, but a leaf may never drop below d = 2 entries. The Khmer builders of Angkor knew the same lesson: a wall must still bear weight.' },
        { t: 'journal', title: 'Choosing the repair', md: `
## Choosing the repair
Locate the leaf and remove the entry. Then look at the leaf:

| Situation (d = 2) | Action |
|---|---|
| Leaf still has 2 to 4 entries | **No repair needed** |
| Leaf has 1 entry; a sibling can lend | **Redistribute** entries and **adjust the separator** between them |
| Leaf has 1 entry; the sibling cannot lend | **Merge** the leaves and **remove** the redundant parent separator and pointer |
| A non-root internal node drops below d separators | Repair it too (borrow or merge) and keep going upward |

A sibling **can lend** when it has more than the minimum of 2 entries. A sibling at exactly 2 **cannot**.

:::key
Underflow means fewer than d entries. Fix it first by borrowing (redistribute); merge only when borrowing is impossible.
:::
` },
        { t: 'show', who: 'grant', text: 'Our working tree: the lecture tree after inserting 8. Every example in this level continues from here.', visual: { kind: 'bptree', m: 4, preset: 'after8' } },
        { t: 'choice', who: 'grant', prompt: 'Delete **22**. Its leaf is [19 20 22]. What repair is needed?', options: [
          { text: 'None: the leaf becomes [19 20], which still has 2 = d entries', correct: true, reply: 'Correct. Two entries is the legal minimum. Remove the key and walk away.' },
          { text: 'Redistribute from the right sibling', reply: 'Redistribution is only for an underflow. [19 20] has 2 entries, which is valid.' },
          { text: 'Merge with the right sibling', reply: 'Merging is a last resort for an underflowing leaf with a sibling that cannot lend. There is no underflow here.' },
          { text: 'Remove separator 24 from the parent', reply: 'Separators are only touched when leaves are merged or redistributed. Here nothing structural changes.' },
        ], after: { kind: 'code', lang: 'text', code: TREE_D22 } },
        { t: 'journal', title: 'Delete 20: redistribute', md: `
**Delete 20.** Leaf [19 20] becomes **[19]**, an underflow (1 < d = 2).

The right sibling **[24 27 29]** has 3 entries, so it can lend. Move **24** to the left leaf:

\`\`\`text
[19]  [24 27 29]   ->   [19 24]  [27 29]
\`\`\`

Now the parent separator is wrong. It still says 24, but the smallest key of the right leaf is now 27. **Replace separator 24 with 27**, otherwise a search for 24 would be sent right and miss it.

:::warn
Forgetting to adjust the separator is the classic exam mistake. The leaves look fine, but the search path is broken.
:::
` },
        { t: 'choice', who: 'juno', prompt: 'Delete 20 leaves [19] and the right sibling is [24 27 29]. What happens?', options: [
          { text: 'Redistribute: move 24 left giving [19 24] and [27 29], and change the separator to 27', correct: true, reply: 'Yes. The sibling keeps its minimum of 2 after lending, so it can lend.' },
          { text: 'Merge [19] with [24 27 29]', reply: 'A merged leaf [19 24 27 29] would fit, but merging is only for when the sibling cannot lend. This one can.' },
          { text: 'Delete the leaf entirely', reply: 'Leaves are never simply thrown away; their entries must live in the tree.' },
          { text: 'Push 19 up to the root', reply: 'Entries live in leaves. Pushing a key up to the root is the insertion split rule, not a deletion repair.' },
        ], after: { kind: 'code', lang: 'text', code: TREE_D20 } },
        { t: 'fill', who: 'grant', prompt: 'After the redistribution the leaves are [19 24] and [27 29]. What is the **new separator** in the parent between them?', accept: ['27'], placeholder: 'a key', explain: 'The separator is the smallest key of the right leaf, now 27. If it stayed 24, a search for 24 would go to [27 29] and wrongly fail.' },
        { t: 'path', who: 'juno', prompt: 'Before the deletions, trace the lookup for **22** in the after-8 tree. Click each page on the path, root to leaf.', tree: { m: 4, preset: 'after8' }, key: 22, explain: 'Root [17]: 22 is at least 17, go right. Hall [24 | 30]: 22 is below 24, go left. Leaf [19 20 22] holds it. This is the leaf we deleted from.' },
        { t: 'sort', who: 'grant', prompt: 'Vane’s crew deletes one key from each leaf below (d = 2). Sort each case by the repair needed.', bins: ['No repair', 'Redistribute', 'Merge'], items: [
          { text: 'Delete 3 from [2 3 5]', bin: 0 },
          { text: 'Delete 33 from [33 34 38 39]', bin: 0 },
          { text: 'Delete 16 from [14 16]; sibling is [19 20 22]', bin: 1 },
          { text: 'Delete 2 from [2 3]; sibling is [5 7 8]', bin: 1 },
          { text: 'Delete 29 from [27 29]; sibling is [19 24]', bin: 2 },
          { text: 'Delete 34 from [33 34]; sibling is [38 39]', bin: 2 },
        ], explain: 'Leaves of 3 or 4 entries stay valid after one deletion. [14 16] and [2 3] fall to 1 entry but have a sibling with 3 that can lend. [27 29] and [33 34] fall to 1 while the sibling holds only the minimum 2, so they merge.' },
        { t: 'say', who: 'archivist', text: 'The leaf chamber holds, Seeker. But the hall above it grows uneasy. A merge removes a pointer, and a hall can starve as surely as a leaf.' },
      ],
    },
    {
      id: 'r6-3-2', title: 'The Cascade Upward', goal: 'Follow a merge up through internal nodes until the root contracts', scene: 'jungle',
      beats: [
        { t: 'scene', scene: 'jungle', caption: 'THE INTERNAL HALLS · BAYON FACES WATCH FROM THE WALLS' },
        { t: 'narrate', text: 'Beyond the leaf chambers the halls rise toward the root shrine. Stone faces, like those carved at the Bayon under Jayavarman VII, stare at every separator.' },
        { t: 'say', who: 'vane', text: 'Delete 24, Rook, and watch the whole temple fold like paper. I have timed it. Three merges at most.' },
        { t: 'journal', title: 'Delete 24: the cascade', md: `
**Delete 24.** Leaf [19 24] becomes **[19]**, an underflow.

1. The right sibling **[27 29]** has only the minimum 2 entries, so it **cannot lend**. **Merge** the leaves into **[19 27 29]**.
2. **Remove separator 27** and its pointer from the parent. The parent **[27 | 30]** becomes **[30]**: 1 separator, below d = 2. The *internal* node underflows.
3. Its sibling **[5 | 13]** is also at the minimum, so it cannot lend. **Merge the internal nodes, pulling down the parent separator 17**: **[5 | 13 | 17 | 30]**.
4. The old root **[17]** has lost its only separator and its two children became one. The root is now empty and **contracts**. The merged node becomes the new root, and the tree returns to **2 levels**.

\`\`\`text
[19 24] [27 29] -> [19 27 29]          (leaf merge, 27 removed)
[30] + 17 + [5 | 13] -> [5 | 13 | 17 | 30]   (internal merge, 17 pulled down)
\`\`\`

:::key
Merging leaves *removes* a separator. Merging internal nodes *pulls down* the parent's separator. When the root runs out of separators, the tree shrinks one level.
:::
` },
        { t: 'choice', who: 'grant', prompt: 'Delete 24 leaves [19]. Its right sibling is [27 29]. Why can it **not** redistribute?', options: [
          { text: 'The sibling has only the minimum 2 entries; lending one would leave it with 1', correct: true, reply: 'Exactly. A sibling can lend only if it stays at d or more afterwards.' },
          { text: 'Because 24 was the separator', reply: 'The separator is irrelevant to whether borrowing is possible. What matters is the sibling’s entry count.' },
          { text: 'Because redistribution is only allowed between internal nodes', reply: 'Leaves redistribute too, as we did when deleting 20.' },
          { text: 'Because [19] is the leftmost leaf', reply: 'Position is irrelevant. It has a right sibling, and the issue is that the sibling is at its minimum.' },
        ] },
        { t: 'order', who: 'juno', prompt: 'Put the repair for **delete 24** in the correct order.', items: [
          'Remove 24 from its leaf, leaving [19]',
          'Merge [19] and [27 29] into [19 27 29]',
          'Remove separator 27 from the parent, leaving [30]',
          'Merge internal nodes [30] and [5 | 13], pulling down 17',
          'Contract the empty root, so the tree has 2 levels',
        ], explain: 'Delete, merge the leaves, drop the redundant separator, notice the parent underflow, merge internal nodes with 17 pulled down, then remove the empty root.' },
        { t: 'choice', who: 'grant', prompt: 'After the cascade, what is the final **root**?', options: [
          { text: '[5 | 13 | 17 | 30]', correct: true, reply: 'Right. The merged internal node (17 pulled down) becomes the new root.' },
          { text: '[17]', reply: 'That was the old root. It ran out of separators when its two children merged, so it was removed.' },
          { text: '[13 | 30]', reply: 'That ignores the pulled-down separator 17. Merging keeps all separators of both halves plus the parent’s.' },
          { text: '[27 | 30]', reply: 'Separator 27 belonged to the merged leaves and was removed when they merged.' },
        ], after: { kind: 'code', lang: 'text', code: TREE_D24 } },
        { t: 'show', who: 'grant', text: 'Here are all the states in the sequence. Keep this table for the exam.', visual: { kind: 'table', table: STATES } },
        { t: 'journal', title: 'The sequence at a glance', md: `
The examples are **one continuous sequence**, starting from the tree after inserting 8.

| State | Root separators | Leaf entries | Leaves | Levels |
|---|---|---|---|---|
| Start | 13, 17, 24, 30 | 16 | 5 | 2 |
| Insert 8 | 17 | 17 | 6 | 3 |
| Delete 22 | 17 | 16 | 6 | 3 |
| Delete 20 | 17 | 15 | 6 | 3 |
| Delete 24 | 5, 13, 17, 30 | 14 | 5 | 2 |

Insertion split the root and added a level. Deletion merged the root away and removed it again.

:::exam
For a deletion question, always state: which leaf, its entry count after removal, whether the sibling can lend, which action, and what happens to the separators above. Mark the final tree.
:::
` },
        { t: 'match', who: 'juno', prompt: 'Match each deletion to the leaves it produces.', pairs: [
          ['Delete 22 (from [19 20 22])', '[19 20]'],
          ['Delete 20 (from [19 20])', '[19 24] and [27 29]'],
          ['Delete 24 (from [19 24])', '[19 27 29]'],
        ], explain: '22: no repair. 20: redistribute 24 left. 24: sibling at minimum, so merge.' },
        { t: 'num', who: 'grant', prompt: 'Count the **leaf entries** in the whole tree after deleting 22, 20 and 24 (starting from 17 after insert 8).', answer: 14, explain: '17 entries after insert 8, minus three deletions = 14. Redistribution and merging move entries but never destroy them.' },
        { t: 'num', who: 'juno', prompt: 'How many **leaves** remain after the final state?', answer: 5, explain: 'There were 6 leaves. Only the merge of [19] and [27 29] removed one, leaving 5.' },
        { t: 'say', who: 'rook', text: 'The roots hold. The temple does not fall; it just gets shorter.' },
      ],
    },
    {
      id: 'r6-3-3', title: 'Validate the Shrine', goal: 'Check a tree against the validation checklist', scene: 'jungle',
      beats: [
        { t: 'scene', scene: 'jungle', caption: 'THE ROOT SHRINE · LATE AFTERNOON, SIEM REAP PROVINCE' },
        { t: 'narrate', text: 'Monsoon light falls through the canopy. Vane’s crew has left a sabotaged chamber behind. Something in the structure is wrong, and the Archivist wants it named.' },
        { t: 'journal', title: 'Validation checklist', md: `
## Validation checklist
After any insertion or deletion, verify:

- Keys are **sorted**, and the **leaf chain** is globally ordered
- Only the requested entry was added or removed
- **m separators means m + 1 children**
- Every child key lies **inside its parent interval**
- **d-to-2d occupancy** (non-root nodes have at least d and at most 2d)
- All leaves are at the **same depth**
- There is no obsolete **one-child root**

:::tip
Run through the list in this order and you will catch nearly every faulty answer.
:::
` },
        { t: 'pick', who: 'archivist', prompt: 'Vane’s crew hid broken leaves in this chamber (d = 2). Click every leaf that violates the occupancy rule.', table: LEAVES_BAD, mode: 'rows', answer: [2, 4], explain: 'L3 has 1 entry (below d = 2) and L5 has 5 (above 2d = 4). The others hold 2 to 4 entries.' },
        { t: 'multi', who: 'grant', prompt: 'Which statements about a valid B+ tree with d = 2 after deletions are **true**?', options: [
          'A node with 3 separators has 4 children',
          'All leaves are at the same depth',
          'A non-root leaf may hold a single entry',
          'The root may keep one child with no separators',
          'Every key in a child lies inside its parent’s interval',
        ], answer: [0, 1, 4], explain: 'm separators gives m + 1 children, leaves share one depth, and intervals must be respected. A non-root leaf needs at least 2, and an empty one-child root must be removed.' },
        { t: 'choice', who: 'juno', prompt: 'A student merges [19] and [27 29] into [19 27 29] but leaves separator 27 in the parent. What breaks?', options: [
          { text: 'The parent has an extra separator and an extra child pointer: m separators no longer match m + 1 children', correct: true, reply: 'Yes. The parent still points at a leaf that no longer exists. Merge means removing the redundant separator and pointer.' },
          { text: 'Nothing; extra separators are harmless', reply: 'They are not harmless: the node would have a pointer to a vanished page and the child count would be wrong.' },
          { text: 'The leaf chain is unordered', reply: 'The chain 19, 27, 29 is still sorted. The fault is in the parent.' },
          { text: 'The leaves are at different depths', reply: 'Depth is unaffected by this mistake.' },
        ] },
        { t: 'choice', who: 'grant', prompt: 'After the final merge the old root is empty with a single child. Why must it contract?', options: [
          { text: 'A one-child root with no separators is obsolete; the child becomes the root and the tree loses a level', correct: true, reply: 'Correct. Keeping it would add a useless level and break the checklist.' },
          { text: 'Because a root needs at least 2d entries', reply: 'The root is exempt from the minimum occupancy. It may have as few as one separator.' },
          { text: 'Because leaves must be at depth 1', reply: 'Leaf depth is whatever the tree height is. It only has to be the same for every leaf.' },
          { text: 'It does not; the root stays as is', reply: 'An empty root is invalid. It must go.' },
        ] },
        { t: 'sql', who: 'juno', prompt: 'Juno copied the sabotaged leaf list into a database. From Staff, list the **staffNo and salary** of everyone earning more than 15000, ordered by salary, then staffNo.', dataset: 'dreamhome',
          starter: 'SELECT staffNo, salary FROM Staff WHERE ',
          solution: 'SELECT staffNo, salary FROM Staff WHERE salary > 15000 ORDER BY salary, staffNo;', ordered: true,
          hint: 'WHERE salary > 15000 ORDER BY salary, staffNo',
          explain: 'A plain filter plus a tie-free ORDER BY. A breather between merges.' },
        { t: 'say', who: 'vane', text: 'Pah. I will find another temple. Somewhere with no balanced trees, no rules, no checklist.' },
        { t: 'say', who: 'grant', text: 'He will find that every database still needs to know how much a lookup costs. Next we count the page reads, Rook.' },
        { t: 'say', who: 'archivist', text: 'The fragment stirs, Seeker. Walk the tree from root to leaf and count each step. Cost is the next riddle.' },
      ],
    },
  ],
}
export default level
