import type { Level } from '../../expedition/types'

const level: Level = {
  id: 'x-r7-serial', realm: 'r7', order: 4, lesson: 'r7-serial', topic: 'serializability',
  title: 'Schedules and serializability',
  summary: 'Schedule notation, serial versus serializable, the three-part conflict rule, precedence graphs, cycles and topological orders.',
  sublevels: [
    {
      id: 'r7-4-1', title: 'Two Crews, One Bridge', goal: 'Read schedule notation and tell serial from serializable', scene: 'andes',
      beats: [
        { t: 'scene', scene: 'andes', caption: 'THE TWIN BRIDGES, APURÍMAC CANYON, PERU' },
        { t: 'narrate', text: 'Two rope bridges of woven grass hang over the canyon, the way the Inca built them. You have just seen what ACID promises. Now you must watch two crews share one span.' },
        { t: 'say', who: 'grant', text: 'The Inca renewed a bridge like Q’eswachaka every year, and whole villages worked it at once. Many hands, one structure. That is a database under load.' },
        { t: 'say', who: 'vane', text: 'Rook, my crew crosses first. Interleave us with yours and nobody will ever know who touched the ropes. Databases love a mess, surely?' },
        { t: 'say', who: 'grant', text: 'Silas is half right. Interleaving is the goal, but only if the result is correct. Learn the notation first.' },
        { t: 'journal', title: 'Schedule notation and serial schedules', md: `
## Notation

- **ri(X)**: transaction Ti **reads** item X
- **wi(X)**: Ti **writes** X
- **ci**: Ti **commits**
- **ai**: Ti **aborts**

A **schedule** interleaves the operations of several transactions while keeping **each transaction’s own internal order**. Example:

\`\`\`text
S = r1(X), r2(X), w1(X), w2(X), c1, c2
\`\`\`

## Serial and serializable

- A **serial** schedule runs one transaction **completely** before the next begins.
- An interleaved schedule is correct only if it is **equivalent to some serial order**.
- A schedule can be **nonserial yet serializable**.

:::key
Serial is the gold standard of correctness. Serializable means: interleaved, but with the same effect as some serial order.
:::
` },
        { t: 'match', who: 'juno', prompt: 'Juno is reading the bridge log aloud. Match each symbol to its meaning.', pairs: [['r2(Y)', 'T2 reads Y'], ['w1(X)', 'T1 writes X'], ['c3', 'T3 commits'], ['a2', 'T2 aborts']],
          explain: 'r = read, w = write, c = commit, a = abort. The subscript is the transaction and the letter in brackets is the data item.' },
        { t: 'say', who: 'juno', text: 'Log says: r1(X), w1(X), r1(Y), w1(Y), c1, then r2(X), w2(X), c2. Your crew finished, then theirs started.' },
        { t: 'choice', who: 'grant', prompt: 'Is that log, r1(X) w1(X) r1(Y) w1(Y) c1 r2(X) w2(X) c2, a **serial** schedule?', options: [
          { text: 'Yes: T1 runs completely, then T2 runs completely', correct: true, reply: 'Correct. No operation of T2 appears until T1 has committed, so no interleaving at all.' },
          { text: 'No: it touches the same item X twice', reply: 'Touching a shared item is fine. Serial only asks whether the transactions are interleaved, and here they are not.' },
          { text: 'No: a serial schedule may not contain commits', reply: 'Commits end a transaction and appear in serial schedules too.' },
          { text: 'Only if T2 runs first', reply: 'Either order is serial. T1 then T2 and T2 then T1 are both serial schedules.' },
        ] },
        { t: 'say', who: 'vane', text: 'Serial? Slow! A bridge crossed one crew at a time. I could fit both crews on the span at once and it would be exactly as good.' },
        { t: 'choice', who: 'grant', prompt: 'Silas wants interleaving. When is an interleaved (nonserial) schedule acceptable?', options: [
          { text: 'When it is equivalent to some serial order of the same transactions', correct: true, reply: 'Exactly. Correctness is defined by the serial schedules; an interleaving that matches one of them is serializable.' },
          { text: 'Whenever every transaction eventually commits', reply: 'The lost update commits happily and is still wrong. Committing is not the test.' },
          { text: 'Whenever the transactions touch different items only', reply: 'That is one case where it is safe, but not the definition. Serializable schedules may share items too.' },
          { text: 'Never: only serial schedules are ever allowed', reply: 'Then no concurrency would exist. A nonserial schedule can be serializable.' },
        ] },
        { t: 'choice', who: 'archivist', prompt: 'Seeker, a schedule is **nonserial** but its effect equals running T1 and then T2. What is it called?', options: [
          { text: 'Serializable', correct: true, reply: 'So it is. Interleaved in form, serial in effect. Such schedules are the prize.' },
          { text: 'Serial', reply: 'Serial means the transactions are not interleaved at all. This one is interleaved, so it is only equivalent to a serial one.' },
          { text: 'Aborted', reply: 'Nothing here aborts. We speak of the shape of the schedule, not how it ended.' },
          { text: 'Deadlocked', reply: 'Deadlock is a locking problem where transactions wait on each other. It is not a property of equivalence.' },
        ] },
      ],
    },
    {
      id: 'r7-4-2', title: 'When Operations Collide', goal: 'Apply the three-part conflict rule', scene: 'andes', topic: 'serializability',
      beats: [
        { t: 'narrate', text: 'Halfway across, one rope is shared. Both crews grab the same strand. Some grips are harmless. Some will snap the bridge.' },
        { t: 'say', who: 'juno', text: 'Two hands on the same rope. Is that a problem? Depends who is pulling and who is just looking.' },
        { t: 'journal', title: 'The conflict rule', md: `
## Conflicts

Two operations **conflict** when **all three** hold:

1. they belong to **different transactions**
2. they access the **same item**
3. **at least one** of them is a **write**

:::warn
r–r never conflicts: two reads of the same item can be swapped freely. Operations on different items never conflict. Operations of the **same** transaction are never a conflict, their order is fixed.
:::

| Pair | Conflict? | Why |
|---|---|---|
| r1(X), r2(X) | no | both reads |
| r1(X), w2(X) | **yes** | different Ts, same item, one write |
| w1(X), w2(X) | **yes** | two writes |
| w1(X), r2(Y) | no | different items |
| w1(Y), r2(Y) | **yes** | write then read of Y |

Conflicting operations cannot be swapped without possibly changing the outcome, so their order is what matters.
` },
        { t: 'multi', who: 'grant', prompt: 'Which pairs of operations **conflict**? Select all.', options: ['r3(Z) and w1(Z)', 'r3(Z) and r1(Z)', 'w3(Z) and w1(Q)', 'w2(Z) and w3(Z)', 'r1(Z) and w1(Z)'], answer: [0, 3],
          explain: 'r3(Z), w1(Z): different Ts, same item, one write: conflict. w2(Z), w3(Z): two writes: conflict. Two reads never conflict, w3(Z) and w1(Q) touch different items, and r1(Z), w1(Z) belong to the same transaction.' },
        { t: 'say', who: 'vane', text: 'Two crews hauling the same rope, one reading its tension, one tightening it. Where is the conflict? The rope does not care.' },
        { t: 'choice', who: 'grant', prompt: 'Why is r1(X) followed by r2(X) **not** a conflict?', options: [
          { text: 'Neither operation is a write: swapping two reads cannot change what either sees or the final value', correct: true, reply: 'Right. At least one write is required, so r–r is always safe.' },
          { text: 'Because they are in different transactions', reply: 'Different transactions is one of the three conditions. Alone it does not decide anything.' },
          { text: 'Because X is only read once in total', reply: 'Both operations read X. What matters is that neither writes.' },
          { text: 'Because r1 happens before r2', reply: 'Order does not remove a conflict. w1(X) before r2(X) still conflicts.' },
        ] },
        { t: 'sort', who: 'juno', prompt: 'Sort each pair of operations from the log. Remember all three conditions.', bins: ['Conflict', 'No conflict'], items: [
          { text: 'r1(X) and w2(X)', bin: 0 },
          { text: 'w1(X) and w2(X)', bin: 0 },
          { text: 'r2(X) and w3(X)', bin: 0 },
          { text: 'r1(X) and r2(X)', bin: 1 },
          { text: 'w1(X) and r2(Y)', bin: 1 },
          { text: 'r1(Z) and w1(Z)', bin: 1 },
          { text: 'w3(Y) and w1(Z)', bin: 1 },
        ], explain: 'The first three have different transactions, one item and a write. r–r has no write. Different items never conflict. r1(Z), w1(Z) belong to the same transaction.' },
        { t: 'pick', who: 'grant', prompt: 'Schedule below, one operation per cell. Which cell holds the operation that **conflicts with w1(X)**? (Click it.)', table: { head: ['r1(X)', 'w1(X)', 'r2(Y)', 'w2(X)', 'r3(Z)'], rows: [['op 1', 'op 2', 'op 3', 'op 4', 'op 5']] }, mode: 'cols', answer: [3],
          explain: 'Only w2(X) is from a different transaction on the same item X with a write involved. r1(X) is the same transaction, r2(Y) and r3(Z) touch other items.' },
        { t: 'say', who: 'archivist', text: 'Remember, Seeker: the **order** of every conflicting pair is what a schedule is judged by. Reads that do not conflict may be reordered at will.' },
        { t: 'choice', who: 'grant', prompt: 'Exam tip: which condition is **not** part of the conflict rule?', options: [
          { text: 'Both operations must be writes', correct: true, reply: 'Correct. Only **at least one** must be a write. A read–write pair conflicts too.' },
          { text: 'They belong to different transactions', reply: 'This is condition 1 of the rule, so it is part of it.' },
          { text: 'They access the same item', reply: 'This is condition 2 of the rule, so it is part of it.' },
          { text: 'At least one is a write', reply: 'This is condition 3 of the rule, so it is part of it.' },
        ] },
      ],
    },
    {
      id: 'r7-4-3', title: 'The Precedence Graph', goal: 'Build precedence graphs, find cycles and read a serial order', scene: 'andes', topic: 'serializability',
      beats: [
        { t: 'narrate', text: 'Grant pins a map of the canyon to a rock. Each crew is a dot. Every conflict is an arrow showing who must go first.' },
        { t: 'journal', title: 'The precedence graph test', md: `
## Building the graph

1. One **node** per transaction.
2. Add an edge **Ti → Tj** when an operation of Ti **precedes and conflicts** with an operation of Tj.
3. The schedule is **conflict serializable exactly when the graph is acyclic**.
4. A **topological order** of the graph gives the equivalent **serial** schedule.

## Worked example

S = r1(X), r2(X), w1(X), w2(X)

- r1(X) before w2(X): **T1 → T2**
- r2(X) before w1(X): **T2 → T1**

That is a **cycle**, so S is **not** conflict serializable. It is the **lost update**.

:::exam
The classic exam chain: list conflicting pairs in order, draw edges, look for a cycle. Cycle means not serializable. No cycle means serializable, and a topological order is the equivalent serial schedule. Repeat edges between the same two nodes count once.
:::
` },
        { t: 'edges', who: 'grant', prompt: 'Warm-up. Draw the precedence graph of **r1(X) w1(X) r2(X) w2(X) c1 c2**.', schedule: 'r1(X) w1(X) r2(X) w2(X) c1 c2',
          explain: 'Every conflicting pair has a T1 operation first (r1/w1 before r2/w2 on X), so there is only the edge T1 → T2. No cycle: the schedule is serial.' },
        { t: 'edges', who: 'juno', prompt: 'The lost update from the lecture: **r1(X) r2(X) w1(X) w2(X) c1 c2**. Draw its graph.', schedule: 'r1(X) r2(X) w1(X) w2(X) c1 c2',
          explain: 'r1(X) before w2(X) gives T1 → T2, and r2(X) before w1(X) gives T2 → T1. Both edges form a cycle.' },
        { t: 'choice', who: 'grant', prompt: 'S = r1(X), r2(X), w1(X), w2(X), c1, c2. Is S conflict serializable?', options: [
          { text: 'No: the precedence graph has the cycle T1 → T2 → T1', correct: true, reply: 'Yes. Each transaction must come first, which is impossible. This is the lost-update pattern.' },
          { text: 'Yes, equivalent to T1 then T2', reply: 'T1 then T2 would need r2(X) after w1(X), but here r2(X) came before w1(X).' },
          { text: 'Yes, equivalent to T2 then T1', reply: 'T2 then T1 would need r1(X) after w2(X), but r1(X) came first.' },
          { text: 'It cannot be determined', reply: 'The test is decisive: a cycle means not conflict serializable.' },
        ] },
        { t: 'say', who: 'vane', text: 'Your map is fussy. I say both crews finish, so the schedule is fine. Every strand held.' },
        { t: 'say', who: 'grant', text: 'Every strand held, and one crew’s write was silently overwritten. Commit is not the test, Silas. The graph is.' },
        { t: 'edges', who: 'grant', prompt: 'Nonserial, but is it safe? Draw the graph of **r1(X) w1(X) r2(X) r1(Y) w2(X) w1(Y) c1 c2**.', schedule: 'r1(X) w1(X) r2(X) r1(Y) w2(X) w1(Y) c1 c2',
          after: { kind: 'graph', nodes: ['T1', 'T2'], edges: [['T1', 'T2']], directed: true },
          explain: 'w1(X) before r2(X) and before w2(X) gives T1 → T2. T2 never touches Y, so no edge goes back. Acyclic: it is nonserial yet serializable, equivalent to T1 then T2.' },
        { t: 'edges', who: 'juno', prompt: 'The **unsafe reader**: T1 moves money from A to B, T2 reads both. Draw **r2(A) r1(A) w1(A) r1(B) w1(B) r2(B) c1 c2**.', schedule: 'r2(A) r1(A) w1(A) r1(B) w1(B) r2(B) c1 c2',
          after: { kind: 'graph', nodes: ['T1', 'T2'], edges: [['T2', 'T1'], ['T1', 'T2']], directed: true },
          explain: 'T2 reads A before T1 writes A: T2 → T1. T1 writes B before T2 reads B: T1 → T2. A cycle, which explains the inconsistent total of 2,500 in the locking lecture.' },
        { t: 'edges', who: 'grant', prompt: 'Three crews now. Draw the graph of **w1(X) r2(X) w2(Y) r3(Y) c1 c2 c3**.', schedule: 'w1(X) r2(X) w2(Y) r3(Y) c1 c2 c3',
          explain: 'w1(X) before r2(X) gives T1 → T2. w2(Y) before r3(Y) gives T2 → T3. A chain with no cycle.' },
        { t: 'order', who: 'grant', prompt: 'That graph is acyclic, so a **topological order** is an equivalent serial schedule. Put the transactions in that order.', items: ['T1', 'T2', 'T3'],
          explain: 'T1 → T2 → T3 forces T1 first, then T2, then T3. Any acyclic graph has at least one topological order, and it is the serial schedule the interleaving is equivalent to.' },
        { t: 'num', who: 'juno', prompt: 'In the graph for **w1(X) r2(X) w2(Y) r3(Y)**, how many **edges** does the precedence graph have? (Count each directed edge once.)', answer: 2, explain: 'Two edges: T1 → T2 and T2 → T3.' },
        { t: 'narrate', text: 'Both crews press on. Vane’s men grab the near anchor rope while yours hold the far one. Each now waits for the rope the other holds. Neither can move. The bridge groans.' },
        { t: 'say', who: 'grant', text: 'A deadlock. Someone must be rolled back. I’ll let Silas’s crew retreat; their writes are undone and the span is free again.' },
        { t: 'say', who: 'vane', text: 'Rolled back? I will remember this, Rook. Every rope I own will become NULL.' },
        { t: 'say', who: 'juno', text: 'Checking schedules after the fact is nice, but I want a rule that makes every schedule safe in advance. The Archivist mentioned locks on the far tower.' },
        { t: 'say', who: 'archivist', text: 'Seeker, the next fragment lies behind a door that opens only to those who lock before they touch. Cross, and learn the Two-Phase Rule.' },
      ],
    },
  ],
}
export default level
