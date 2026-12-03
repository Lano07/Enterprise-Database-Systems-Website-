import type { Level, TableData } from '../../expedition/types'

const LOST: TableData = {
  caption: 'Lost update on PROD_QOH',
  head: ['Time', 'Tx', 'Operation', 'Stored'],
  rows: [
    [1, 'T1', 'read 35', 35],
    [2, 'T2', 'read 35', 35],
    [3, 'T1', 'compute 35 + 100', 35],
    [4, 'T2', 'compute 35 − 30', 35],
    [5, 'T1', 'write 135', 135],
    [6, 'T2', 'write 5', 5],
  ],
}

const DIRTY: TableData = {
  caption: 'Uncommitted data',
  head: ['Time', 'Tx', 'Operation', 'Stored'],
  rows: [
    [1, 'T1', 'write 135 (uncommitted)', 135],
    [2, 'T2', 'read 135', 135],
    [3, 'T2', 'write 105 (135 − 30)', 105],
    [4, 'T1', 'abort: restore 35', 35],
  ],
}

const ISO: TableData = {
  caption: 'SQL isolation levels',
  head: ['Level', 'Dirty read', 'Nonrepeatable read', 'Phantom'],
  rows: [
    ['Read Uncommitted', 'possible', 'possible', 'possible'],
    ['Read Committed', 'prevented', 'possible', 'possible'],
    ['Repeatable Read', 'prevented', 'prevented', 'permitted by the standard'],
    ['Serializable', 'prevented', 'prevented', 'prevented'],
  ],
}

const level: Level = {
  id: 'x-r7-anomalies', realm: 'r7', order: 3, lesson: 'r7-anomalies', topic: 'anomalies',
  title: 'Concurrency problems',
  summary: 'Race conditions and critical sections, the lost update, uncommitted data (dirty read), inconsistent analysis, and the SQL isolation levels.',
  sublevels: [
    {
      id: 'r7-3-1', title: 'Two Crews, One Plank', goal: 'Explain race conditions and the lost update, and how to prevent it', scene: 'andes',
      beats: [
        { t: 'scene', scene: 'andes', caption: 'THE TWIN BRIDGES, APURÍMAC GORGE, PERU · DAWN' },
        { t: 'narrate', text: 'Each June, Quechua communities still weave a rope bridge across this gorge from bundled grass, just as the Inca did. Today two crews are on it at once.' },
        { t: 'say', who: 'grant', text: 'You just learned that a transaction is atomic and durable. Now meet its enemy: other transactions running at the same time.' },
        { t: 'say', who: 'vane', text: 'Concurrency is chaos, Rook. Let everyone cross at once. Whatever number survives on the other side is the truth. Or NULL. I like NULL.' },
        { t: 'journal', title: 'Why concurrency control?', md: `
Interleaving operations from several transactions improves **resource use and throughput**, but *uncontrolled* interleaving gives wrong results.

:::def
A **race condition** is when the outcome depends on the **relative timing** of concurrent operations.
:::

:::def
A **critical section** is code or an operation that accesses a **shared resource**. Locks, latches, mutexes or semaphores restrict access to it.
:::

:::key
The goal is **serializability** with acceptable throughput: the interleaved result must equal some serial order of the same transactions.
:::
` },
        { t: 'choice', who: 'juno', prompt: 'Two sensors write a counter at the same moment and the final value depends on which write lands last. What is this called?', options: [
          { text: 'A race condition', correct: true, reply: 'Right. The outcome depends on relative timing, which is exactly the definition.' },
          { text: 'A critical section', reply: 'A critical section is the code that touches the shared resource. The race is the timing-dependent outcome.' },
          { text: 'A cascading rollback', reply: 'That is what happens after a dirty read and an abort. We are not there yet.' },
          { text: 'Serializability', reply: 'Serializability is the goal we want, not the bug.' },
        ] },
        { t: 'say', who: 'grant', text: 'Your stock check: PROD_QOH is 35. T1 purchases 100 units. T2 sells 30. Run them one after the other and they cannot disagree.' },
        { t: 'num', who: 'grant', prompt: 'Run T1 then T2 serially. What is the correct final PROD_QOH?', answer: 105, explain: '35 + 100 = 135, then 135 − 30 = 105. Any serial order gives 105.' },
        { t: 'show', who: 'juno', text: 'Now watch what happens when the crews interleave on the bridge. Follow the Stored column.', visual: { kind: 'table', table: LOST } },
        { t: 'journal', title: 'Lost update', md: `
**Two transactions read the same old value, and one write overwrites the other.**

| Time | Tx | Operation | Stored |
|---|---|---|---|
| 1 | T1 | read 35 | 35 |
| 2 | T2 | read 35 | 35 |
| 3 | T1 | compute 35 + 100 | 35 |
| 4 | T2 | compute 35 − 30 | 35 |
| 5 | T1 | write 135 | 135 |
| 6 | T2 | write 5 | **5** |

T1’s update is **lost**: the serial answer is **105**, but the database holds **5**.

**Prevention**
- an **exclusive lock over the whole read-modify-write**
- an **atomic UPDATE**, e.g. \`UPDATE product SET qoh = qoh + 100\`
- **optimistic version checks**
- **serializable isolation** with retry

:::exam
Know both numbers: correct result **105**, lost-update result **5**. Say *why*: both read 35.
:::
` },
        { t: 'num', who: 'juno', prompt: 'In the interleaved run, what value does PROD_QOH hold after time 6?', answer: 5, explain: 'T2 computed 35 − 30 from its stale read of 35 and wrote 5 last, overwriting T1’s 135.' },
        { t: 'order', who: 'juno', prompt: 'Put the lost update in order, from the first operation to the last.', items: ['T1 reads 35', 'T2 reads 35', 'T1 writes 135', 'T2 writes 5'], explain: 'Both read the old value 35 before either writes. T1 writes 135, then T2 writes 5 on top of it, and the update is lost.' },
        { t: 'multi', who: 'grant', prompt: 'Select **every** way to prevent the lost update.', options: ['An exclusive lock held over the whole read-modify-write', 'An atomic UPDATE: qoh = qoh + 100', 'An optimistic version check on write', 'Let both read freely and hope the timing is kind', 'Run at Read Uncommitted'], answer: [0, 1, 2],
          explain: 'Locks, atomic updates and version checks (as well as serializable isolation with retry) all stop the overwrite. Hope is not a concurrency control, and Read Uncommitted allows the most anomalies.' },
        { t: 'say', who: 'vane', text: 'Fine, your crew gets 105. But my crew grabbed the next plank first and yours is holding mine. Funny how that works.' },
        { t: 'say', who: 'rook', text: 'Then someone has to back off. Later. First, the data.' },
      ],
    },
    {
      id: 'r7-3-2', title: 'The Ghost on the Rope', goal: 'Recognise uncommitted data and cascading rollback', scene: 'andes',
      beats: [
        { t: 'scene', scene: 'andes', caption: 'MID-SPAN · THE ROPE SWAYS · MIDDAY' },
        { t: 'narrate', text: 'A porter shouts a number across the gorge. Then the number is retracted. Too late: someone already acted on it.' },
        { t: 'say', who: 'grant', text: 'A write that has not committed is a promise, not a fact. Reading it is dangerous.' },
        { t: 'show', who: 'juno', text: 'T1 writes 135 but has not committed. T2 reads it. Then T1 aborts.', visual: { kind: 'table', table: DIRTY } },
        { t: 'journal', title: 'Uncommitted data (dirty read)', md: `
**T2 reads a value written by T1 *before T1 commits*.**

| Time | Tx | Operation | Stored |
|---|---|---|---|
| 1 | T1 | write 135 (uncommitted) | 135 |
| 2 | T2 | read 135 | 135 |
| 3 | T2 | write 105 (135 − 30) | 105 |
| 4 | T1 | **abort** | back to 35 |

The correct result is 35 − 30 = **5**. Because T2 used T1’s dirty data, **T2 must abort too**. That chain reaction is a **cascading rollback**.

**Prevention**
- **strict 2PL**: hold exclusive locks until commit
- **Read Committed** or a stronger isolation level
- **MVCC visibility**: readers only see committed versions
` },
        { t: 'num', who: 'grant', prompt: 'T1 writes 135 (uncommitted). T2 reads 135, sells 30 and writes 105. T1 aborts. What should the correct quantity be?', answer: 5, explain: 'Without T1’s aborted purchase: 35 − 30 = 5. T2 must abort too.' },
        { t: 'choice', who: 'juno', prompt: 'T1 aborted, but T2 had already read its dirty value and written 105. What must happen to T2?', options: [
          { text: 'It must abort too: a cascading rollback', correct: true, reply: 'Yes. T2’s work was built on data that never officially existed, so it has to be undone.' },
          { text: 'Nothing, because T2 has already written', reply: 'Then 105 stays in the database although the right answer is 5. That is a corrupted result.' },
          { text: 'T2 commits and T1 is restarted', reply: 'Restarting T1 does not repair what T2 already derived from the discarded 135.' },
          { text: 'T2 only needs a fresh read', reply: 'Its write of 105 is already wrong, so the whole transaction has to be rolled back.' },
        ] },
        { t: 'fill', who: 'archivist', prompt: 'Seeker, name the chain reaction in which aborting one transaction forces others that read its data to abort.', accept: ['cascading rollback', 'cascading abort', 'cascade', 'cascading'], placeholder: 'two words', explain: 'A cascading rollback: every transaction that read the aborted transaction’s dirty data must be rolled back as well.' },
        { t: 'say', who: 'vane', text: 'Rollback! A fascinating word. Yours was the dirty one, Rook, so your crew goes back to the cliff.' },
        { t: 'say', who: 'grant', text: 'Wrong again, Silas. Whoever read uncommitted data pays. And a deadlock victim is chosen by cost, not by insult.' },
        { t: 'choice', who: 'grant', prompt: 'Which control stops T2 reading T1’s uncommitted write by making T1 hold its exclusive lock until it commits?', options: [
          { text: 'Strict two-phase locking (strict 2PL)', correct: true, reply: 'Correct. Holding X locks until commit means nobody can read a value that may still be rolled back.' },
          { text: 'Read Uncommitted isolation', reply: 'That level is precisely the one that allows dirty reads.' },
          { text: 'Releasing the lock right after the write', reply: 'Early release is how the dirty read happens in the first place.' },
          { text: 'Dropping the log', reply: 'Without a log you could not even undo T1 safely. It does not prevent reading dirty data.' },
        ] },
        { t: 'sort', who: 'juno', prompt: 'Sort each fix by the anomaly it chiefly prevents.', bins: ['Lost update', 'Dirty read'], items: [
          { text: 'Atomic UPDATE qoh = qoh + 100', bin: 0 },
          { text: 'Optimistic version check on write', bin: 0 },
          { text: 'Hold X locks until commit (strict 2PL)', bin: 1 },
          { text: 'MVCC: readers see only committed versions', bin: 1 },
        ], explain: 'Atomic updates and version checks stop overwrites of a stale read. Strict 2PL and MVCC visibility stop reads of uncommitted data.' },
      ],
    },
    {
      id: 'r7-3-3', title: 'A Sum That Never Was', goal: 'Spot inconsistent analysis and choose an isolation level', scene: 'andes', topic: 'anomalies',
      beats: [
        { t: 'scene', scene: 'andes', caption: 'FAR BANK · THE SUPPLY COUNT · AFTERNOON' },
        { t: 'narrate', text: 'The Inca kept accounts on khipu, knotted cords. Count a cord while someone is re-knotting it and you get a total that no cord ever held.' },
        { t: 'say', who: 'juno', text: 'Six products. T1 sums PROD_QOH. T2 moves 30 units from 345TYX to 125TYZ. Total should stay 455 the whole time.' },
        { t: 'journal', title: 'Inconsistent retrieval (analysis)', md: `
T1 **sums PROD_QOH over six products** while T2 **transfers 30 units** from **345TYX** to **125TYZ**. The total stays **455**.

T1 reads the **new** 125TYZ (100) but the **old** 345TYX (35). It reports **485**: a mixture of values that **never existed together**.

**Prevention**: a **stable snapshot** or **serializable isolation**.

:::exam
Be ready to write all three scenarios (lost update, dirty read, inconsistent analysis) with their numbers: **105 vs 5**, **5 with a cascading rollback**, and **485 vs 455**, plus how each is prevented.
:::
` },
        { t: 'num', who: 'juno', prompt: 'T1 reads the new 125TYZ (100) and the old 345TYX (35), so it reports 485. What is the true total that never changed?', answer: 455, explain: 'A transfer only moves units between products, so the sum stays 455. T1’s 485 is 30 too high because it counted the 30 units twice.' },
        { t: 'match', who: 'grant', prompt: 'Match each scenario to its problem.', pairs: [
          ['T1 and T2 both read 35, T1 writes 135, T2 writes 5', 'Lost update'],
          ['T2 reads 135 written by T1, then T1 aborts', 'Dirty read (uncommitted data)'],
          ['A SUM sees the new 125TYZ but the old 345TYX, reporting 485', 'Inconsistent analysis'],
          ['Re-running the same WHERE query returns an extra row', 'Phantom'],
        ], explain: 'Overwrite after a shared stale read is a lost update. Reading unfinished work is a dirty read. A mixed-time sum is inconsistent analysis. A new row appearing under the same predicate is a phantom.' },
        { t: 'journal', title: 'SQL isolation levels', md: `
| Level | Dirty read | Nonrepeatable read | Phantom | Serializable effect |
|---|---|---|---|---|
| Read Uncommitted | possible | possible | possible | no |
| Read Committed | prevented | possible | possible | no |
| Repeatable Read | prevented | prevented | permitted by the standard | DBMS-specific |
| Serializable | prevented | prevented | prevented | **yes** |

:::def
A **nonrepeatable read** changes a row you already read. A **phantom** changes the *set of rows* satisfying a predicate.
:::

:::exam
Weakest level that prevents dirty reads: **Read Committed**. Only **Serializable** guarantees serializable behaviour.
:::
` },
        { t: 'show', who: 'grant', text: 'Keep this table in front of you.', visual: { kind: 'table', table: ISO } },
        { t: 'choice', who: 'grant', prompt: 'Which is the **weakest** SQL isolation level that prevents dirty reads?', options: [
          { text: 'Read Committed', correct: true, reply: 'Yes. It stops dirty reads but still allows nonrepeatable reads and phantoms.' },
          { text: 'Read Uncommitted', reply: 'That one allows dirty reads, so it is the weakest of all and prevents nothing.' },
          { text: 'Repeatable Read', reply: 'It does prevent dirty reads, but it is not the weakest level that does.' },
          { text: 'Serializable', reply: 'It prevents dirty reads, but it is the strongest, not the weakest.' },
        ] },
        { t: 'pick', who: 'juno', prompt: 'Click each cell in the **Nonrepeatable read** column where the anomaly is still **possible**.', table: ISO, mode: 'cells', answer: [[0, 2], [1, 2]], explain: 'Read Uncommitted and Read Committed both allow nonrepeatable reads. Repeatable Read and Serializable prevent them.' },
        { t: 'sort', who: 'grant', prompt: 'Which phenomena does Read Committed prevent, and which can still occur?', bins: ['Prevented by Read Committed', 'Still possible under Read Committed'], items: [
          { text: 'Dirty read', bin: 0 },
          { text: 'Nonrepeatable read', bin: 1 },
          { text: 'Phantom', bin: 1 },
        ], explain: 'Read Committed only stops dirty reads. Row changes between your two reads and new rows under your predicate are still allowed.' },
        { t: 'say', who: 'archivist', text: 'Seeker, the third fragment lies beyond. But your crews have stopped. Each holds a plank the other needs.' },
        { t: 'say', who: 'vane', text: 'After you. No, after you. Delightful.' },
        { t: 'say', who: 'grant', text: 'That, Rook, is no anomaly. That is a deadlock. And before it, we must learn exactly when an interleaving is safe: serializability.' },
      ],
    },
  ],
}
export default level
