import type { Level } from '../../expedition/types'

const level: Level = {
  id: 'x-r6-insert', realm: 'r6', order: 2, lesson: 'r6-insert', topic: 'bpt-insert',
  title: 'B+ tree insertion',
  summary: 'The insertion procedure, overflow and splits, copy up from a leaf and push up from an internal node, the d = 2 insert-8 example and the max-3-keys example.',
  sublevels: [
    {
      id: 'r6-2-1', title: 'The Leaf Overflows', goal: 'Follow the insertion procedure and split an overflowing leaf', scene: 'jungle',
      beats: [
        { t: 'scene', scene: 'jungle', caption: 'TA PROHM, CAMBODIA · THE LEAF CHAMBERS' },
        { t: 'narrate', text: 'Silk-cotton roots grip the laterite walls of Ta Prohm, the temple Jayavarman VII dedicated in 1186. Inside, shrines are laid out like a B+ tree: one root shrine, halls below, a row of leaf chambers on a shared corridor.' },
        { t: 'say', who: 'grant', text: 'Last time you learned to read this tree by searching it. Today you grow it. Every new key must find a home without breaking the balance.' },
        { t: 'say', who: 'juno', text: 'Heads up. Vane’s crew is inside the east hall with a crate of new keys and a lot of confidence.' },
        { t: 'journal', title: 'The insertion procedure', md: `
## The procedure
1. Find the leaf whose interval contains the new key.
2. Insert the entry in key order. If the leaf is within capacity, **stop**. A full node is still valid.
3. If the leaf **overflows**, split it and **copy** a separator (the first key of the new right leaf) into the parent, with the new child pointer.
4. If the parent overflows, split that internal node and **push** its middle separator upward. Continue toward the root if needed; a root split adds a level.

:::def Capacity and overflow
With order **d**, a node holds at most **2d** keys. **Overflow** means it momentarily holds 2d + 1 keys and must be split. With d = 2 the maximum is 4.
:::

:::key Copy up from a leaf; push up from an internal node
After a **leaf** split the separator is **copied**: the data entry stays in the right leaf. After an **internal** split the middle separator is **pushed**: it moves up and is kept in neither child.
:::

Insertion costs roughly an exact search plus any page changes along the path, and the tree stays **height-balanced**.
` },
        { t: 'say', who: 'vane', text: 'Splitting is for the timid. Drop the new key into whichever chamber has room and keep moving. Order is just a suggestion.' },
        { t: 'say', who: 'grant', text: 'The east hall is shaking, Silas. A key in the wrong leaf makes every search below it lie. The procedure starts with finding the **right** leaf.' },
        { t: 'show', who: 'grant', text: 'The lecture tree, d = 2. Root [13 | 17 | 24 | 30], five leaves, 16 keys. We will insert **8**.', visual: { kind: 'bptree', m: 4, preset: 'lecture' } },
        { t: 'path', who: 'archivist', prompt: 'Step 1. Find the leaf that should receive **8**. Click each page on the search path, root to leaf.', tree: { m: 4, preset: 'lecture' }, key: 8,
          explain: '8 < 13, so the root sends us to the leftmost leaf [2 3 5 7]. That is the leaf whose interval contains 8.' },
        { t: 'order', who: 'grant', prompt: 'Put the insertion procedure in the correct order.', items: [
          'Find the leaf whose interval contains the new key',
          'Insert the entry in key order; stop if the leaf is within capacity',
          'If the leaf overflows, split it and copy the first key of the new right leaf into the parent',
          'If the parent overflows, split it and push its middle separator up',
          'If the root splits, the new root adds a level to the tree',
        ], explain: 'Search, insert, split the leaf (copy up), split internal nodes (push up), and only a root split makes the tree taller.' },
        { t: 'choice', who: 'juno', prompt: 'With d = 2 the leaf [33 34 38 39] holds four keys. Vane says it is illegal and must be split now. Is he right?', options: [
          { text: 'No: the maximum is 2d = 4, so a full node is still valid. Splitting happens only on overflow', correct: true, reply: 'Right. Full is fine; it is the fifth key, 2d + 1, that forces a split.' },
          { text: 'Yes: a node must always keep a free slot', reply: 'No such rule. A node may be filled to 2d keys. Only an overflow triggers a split.' },
          { text: 'Yes: leaves may hold at most d keys', reply: 'd is the minimum fill, not the maximum. The maximum is 2d.' },
          { text: 'It depends on the other leaves', reply: 'Capacity is a property of each node on its own: at most 2d keys.' },
        ] },
        { t: 'num', who: 'grant', prompt: 'Step 2. The leaf [2 3 5 7] already has 4 keys. Insert 8 in key order. How many keys does the temporary node hold?', answer: 5, unit: 'keys',
          explain: '[2 3 5 7 8] has 5 = 2d + 1 keys, so it overflows (the maximum is 2d = 4) and must be split.' },
        { t: 'choice', who: 'archivist', prompt: 'The temporary leaf [2 3 5 7 8] overflows. How is it split (d = 2) and what goes up to the parent?', options: [
          { text: 'Left [2 3] (d keys), right [5 7 8] (d + 1 keys); **copy up 5**, which also stays in the right leaf', correct: true, reply: 'Correct, Seeker. The left keeps d, the right gets d + 1, and the first key of the right leaf is copied upward.' },
          { text: 'Left [2 3 5], right [7 8]; copy up 7', reply: 'The lecture keeps d = 2 on the left and d + 1 = 3 on the right. The separator is the first key of the right leaf, 5.' },
          { text: 'Left [2 3], right [5 7 8]; push up 5 and remove it from the leaf', reply: 'Leaves never lose data entries. Every key must stay in a leaf, so the separator is copied, not pushed.' },
          { text: 'Left [2 3 5 7], right [8]; copy up 8', reply: 'That is not a balanced split, and it would leave the left leaf full again. Keep d on the left, d + 1 on the right.' },
        ], after: { kind: 'table', table: { caption: 'After the leaf split', head: ['left leaf', 'right leaf', 'copied up'], rows: [['2 3', '5 7 8', 5]] } } },
      ],
    },
    {
      id: 'r6-2-2', title: 'The Hall Gives Way', goal: 'Split the overflowing parent, push up and grow the root', scene: 'jungle',
      beats: [
        { t: 'scene', scene: 'jungle', caption: 'THE INTERNAL HALL · THE CEILING CREAKS' },
        { t: 'narrate', text: 'A crack runs across the lintel. The hall above the left leaf now holds one separator too many. Dust rains onto the corridor.' },
        { t: 'say', who: 'juno', text: 'Structural alarm is screaming. The parent just took the copied 5 and I count five separators.' },
        { t: 'journal', title: 'Worked example: insert 8 (d = 2)', md: `
## Worked example: insert 8 (d = 2)
Start: root **[13 | 17 | 24 | 30]**, leaves **[2 3 5 7] [14 16] [19 20 22] [24 27 29] [33 34 38 39]** (16 keys).
1. 8 < 13, so go to [2 3 5 7], which is already full. Temporary **[2 3 5 7 8]** overflows (max 2d = 4).
2. Split: keep **d = 2** on the left and **d + 1 = 3** on the right: **[2 3]** and **[5 7 8]**. **Copy up 5**.
3. Parent becomes **[5 | 13 | 17 | 24 | 30]**, which has 5 separators and overflows.
4. Split the internal node around the middle separator **17**: **[5 | 13]** and **[24 | 30]**, and **push 17** into a **new root**.
5. Result: root [17]; height grows from **2 to 3 levels**; 17 data entries; all leaves at the same depth.

| Split | Separator | Stays below? |
|---|---|---|
| Leaf [2 3 5 7 8] | 5, **copied** | Yes, in leaf [5 7 8] |
| Internal node with 5 separators | 17, **pushed** | No, in neither child |
` },
        { t: 'choice', who: 'grant', prompt: 'The parent is now [5 | 13 | 17 | 24 | 30], five separators, with d = 2. Which separator is pushed up, and what remains on each side?', options: [
          { text: 'The middle one, 17: left [5 | 13], right [24 | 30]', correct: true, reply: 'Yes. Two separators on each side, with the middle one pushed up to the next level.' },
          { text: 'The first, 5, since it was just added', reply: 'The newest key has no special status. An internal split pushes the middle separator so both halves are balanced.' },
          { text: 'The last, 30, to keep the right hall small', reply: 'That would leave 4 separators on the left and nothing balanced. Take the middle one.' },
          { text: 'Nothing is pushed: 17 is copied and stays in a child', reply: 'That is the leaf rule. For an internal node the separator is pushed and kept in neither child.' },
        ] },
        { t: 'say', who: 'vane', text: 'Push, copy, same thing. In the end every key ends up on the roof. Pure NULL elegance.' },
        { t: 'match', who: 'archivist', prompt: 'Vane confuses the two rules. Match each split to what happens to its separator.', pairs: [
          ['Leaf split', 'Copied up: the entry also stays in the right leaf'],
          ['Internal-node split', 'Pushed up: kept in neither child'],
        ], explain: '“Copy up from a leaf; push up from an internal node.” Leaves must keep every data entry; internal separators are only signposts.' },
        { t: 'fill', who: 'grant', prompt: 'Inserting 8 splits the leaf and then the root. Which key ends up alone in the new root?', accept: ['17'], placeholder: 'a key',
          explain: 'The parent overflows as [5 | 13 | 17 | 24 | 30]; its middle separator 17 is pushed up to a new root.',
          after: { kind: 'bptree', m: 4, preset: 'lecture', insert: [8] } },
        { t: 'num', who: 'juno', prompt: 'How many levels does the tree have now? (It had 2 before the insert.)', answer: 3, unit: 'levels',
          explain: 'New root [17], then the internal nodes [5 | 13] and [24 | 30], then the leaves: 3 levels. A root split is the only way the tree grows taller, and it grows at the top, so every leaf stays at the same depth.' },
        { t: 'multi', who: 'grant', prompt: 'After inserting 8, which statements are true?', options: [
          'The left leaf is now [2 3] and its right neighbour is [5 7 8]',
          '5 appears in a leaf and also in an internal node',
          '17 is kept in the child [5 | 13] as well as in the new root',
          'Every leaf is still at the same depth',
          'The new root [17] has two children',
          'The tree is still only 2 levels high',
        ], answer: [0, 1, 3, 4],
          explain: 'The leaf split gives [2 3] and [5 7 8] with 5 copied up. The internal split pushes 17 out of both children, so statement 3 is false. The new root [17] has the children [5 | 13] and [24 | 30], and the height is now 3, so the last statement is false too.' },
        { t: 'path', who: 'archivist', prompt: 'The temple stands again. Prove the new tree works: click the search path for **14**.', tree: { m: 4, preset: 'after8' }, key: 14,
          explain: '14 < 17, so the root goes left to [5 | 13]. 14 ≥ 13 selects the last child, the leaf [14 16].' },
        { t: 'say', who: 'grant', text: 'Exam tip: written answers earn marks for naming the overflow, the split sizes, the **copied** 5, the **pushed** 17, the new root and the height change.' },
        { t: 'journal', title: 'Exam notes', md: `
:::exam Showing the tree after inserting 8
Write each step: correct leaf located; overflow identified (max **2d**); leaf split [2 3] / [5 7 8]; **5 copied up** (stays in the leaf); parent overflow identified; **17 pushed up** (removed from the children); the final tree; and a note on height (2 to 3) and balance (all leaves at one depth).
:::
` },
      ],
    },
    {
      id: 'r6-2-3', title: 'Ten Keys, One Root', goal: 'Build a tree from scratch (max 3 keys) and track every split', scene: 'jungle',
      beats: [
        { t: 'scene', scene: 'jungle', caption: 'THE OUTER GALLERY · AN EMPTY SHRINE' },
        { t: 'narrate', text: 'Beyond the east hall lies a sealed gallery with a single bare shrine. The inscription is a row of ten numbers. To open the door, build the tree in the order carved on the wall.' },
        { t: 'say', who: 'grant', text: 'Smaller nodes this time: **at most 3 keys** per node. Insert 1, 3, 5, 7, 9, 2, 4, 6, 8, 10 into an empty tree, one key at a time.' },
        { t: 'journal', title: 'Worked example 2: max 3 keys', md: `
## Worked example 2: max 3 keys, insert 1, 3, 5, 7, 9, 2, 4, 6, 8, 10
- 1, 3, 5 fill the root leaf. Inserting **7** splits [1 3 5 7] into **[1 3] [5 7]**, and **5** is copied into a new root.
- 9 goes to [5 7 9] and 2 to [1 2 3]: both fit.
- **4** splits [1 2 3 4] into [1 2] [3 4], copying **3**, so the root becomes [3 | 5].
- **6** splits [5 6 7 9] into [5 6] [7 9], copying **7**, so the root becomes [3 | 5 | 7] (full). **8** goes to [7 8 9].
- **10** splits [7 8 9 10] into [7 8] [9 10], copying **9**, so the root [3 | 5 | 7 | 9] overflows. **Push 7** into a new root, leaving [3 | 5] and [9].

\`\`\`text
Final tree:            [7]
              [3 | 5]       [9]
            [1 2][3 4][5 6]  [7 8][9 10]
\`\`\`

:::warn Full is not overflowing
A node with exactly the maximum number of keys is legal. The root [3 | 5 | 7] stays as it is until a fourth separator arrives.
:::
` },
        { t: 'show', who: 'juno', text: 'After the first four keys, 1 3 5 7, the root leaf has already split. 5 was copied up.', visual: { kind: 'bptree', m: 3, insert: [1, 3, 5, 7] } },
        { t: 'choice', who: 'archivist', prompt: 'After 1, 3, 5, 7, 9, 2 the root is [5] with leaves [1 2 3] and [5 7 9]. Insert **4**. What happens?', options: [
          { text: '[1 2 3 4] overflows and splits into [1 2] [3 4]; 3 is copied up and the root becomes [3 | 5]', correct: true, reply: 'Correct, Seeker. The root then holds two separators, within capacity, so the splitting stops there.' },
          { text: '[1 2 3 4] splits into [1 2] [3 4]; 3 is pushed up and removed from the leaf', reply: 'This is a leaf split, so the separator is copied: 3 stays in the leaf [3 4].' },
          { text: 'Nothing: 4 fits in the leaf [5 7 9]', reply: 'Keys go to the leaf whose interval contains them. 4 < 5, so it belongs in the left leaf [1 2 3].' },
          { text: 'The root splits immediately', reply: 'The root is [5], with one separator. After the copy-up it has two, still within its maximum of 3.' },
        ] },
        { t: 'say', who: 'vane', text: 'Inserting 6 filled your root to the brim, [3 | 5 | 7]. Surely it has to split now. Allow me to help it along.' },
        { t: 'choice', who: 'grant', prompt: 'The root is [3 | 5 | 7] with a maximum of 3 keys, and Vane wants to split it. What does the procedure say?', options: [
          { text: 'Leave it: three keys is within capacity. Only a fourth key, an overflow, triggers a split', correct: true, reply: 'Exactly. Splitting a legal node wastes space and changes the tree for no reason.' },
          { text: 'Split it now and push 5 up', reply: 'That would be premature. A full node is still valid; splits happen only on overflow.' },
          { text: 'Split it and copy 5 up', reply: 'Internal splits push, never copy, and in any case no split is needed yet.' },
          { text: 'Delete the smallest key to make room', reply: 'Insertion never deletes anything. The node is simply full and legal.' },
        ] },
        { t: 'num', who: 'juno', prompt: 'Count the **leaf** splits while inserting the ten keys (the splits at 7, 4, 6 and the last one).', answer: 4, unit: 'leaf splits',
          explain: 'Inserting 7, 4, 6 and 10 each overflowed a leaf, giving four leaf splits. Only the insertion of 10 also overflowed the root, causing one internal split.' },
        { t: 'fill', who: 'grant', prompt: 'Insert 10. The root [3 | 5 | 7 | 9] overflows. What key is in the **final root**?', accept: ['7'], placeholder: 'a key',
          explain: 'The root [3 | 5 | 7 | 9] overflows; 7 is pushed up, leaving [3 | 5] and [9]. The root split makes the tree one level taller.',
          after: { kind: 'bptree', m: 3, insert: [1, 3, 5, 7, 9, 2, 4, 6, 8, 10] } },
        { t: 'choice', who: 'archivist', prompt: 'Roughly what does one insertion cost, and what does the tree stay?', options: [
          { text: 'An exact search plus any page changes along the path; the tree stays height-balanced', correct: true, reply: 'Correct. Find the leaf as in an equality search, then pay for the splits that follow. All leaves stay at the same depth.' },
          { text: 'A full scan of the leaf level; the tree becomes unbalanced as keys are added', reply: 'Insertion follows one root-to-leaf path, not a scan, and splits keep every leaf at the same depth.' },
          { text: 'One page read; the tree never changes height', reply: 'You must read the whole search path, and a root split does add a level.' },
          { text: 'A rebuild of every internal node', reply: 'Only nodes on the path to the leaf can change, and only when they overflow.' },
        ] },
        { t: 'narrate', text: 'The last stone settles. The gallery door grinds open and cold air spills out, smelling of old wood and stone. Somewhere ahead, Vane’s crew is pulling keys out of the chambers instead.' },
        { t: 'say', who: 'juno', text: 'Bad news. They stopped inserting and started yanking entries out. A leaf below the minimum fill is one more tremor from caving in.' },
        { t: 'say', who: 'grant', text: 'Then next we learn the reverse: **deletion**, with redistribute and merge. Move, Rook.' },
      ],
    },
  ],
}
export default level
