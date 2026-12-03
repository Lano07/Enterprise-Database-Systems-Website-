import type { Level, TableData } from '../../expedition/types'

const LOG_T2: TableData = {
  caption: 'Transaction log',
  head: ['Log', 'Txn', 'Record', 'Item', 'Before', 'After'],
  rows: [
    [1, 'T2', 'BEGIN', '–', '–', '–'],
    [2, 'T2', 'UPDATE', 'X.qty', '300', '200'],
    [3, 'T2', 'UPDATE', 'Y.balance', '1,000', '4,000'],
    [4, 'T2', 'COMMIT', '–', '–', '–'],
  ],
}

const LOG_CP: TableData = {
  caption: 'Recovery log (AB = 240, CD = 150 at the start)',
  head: ['Log', 'Txn', 'Op', 'Item', 'Before', 'After'],
  rows: [
    [1, 'T1', 'BEGIN', '', '', ''],
    [2, 'T1', 'UPDATE', 'AB', 240, 200],
    [3, 'T2', 'BEGIN', '', '', ''],
    [4, 'T2', 'UPDATE', 'CD', 150, 130],
    [5, 'T1', 'COMMIT', '', '', ''],
    [6, 'T3', 'BEGIN', '', '', ''],
    [7, 'T3', 'UPDATE', 'AB', 200, 300],
    [8, '–', 'CHECKPOINT (T2, T3 active)', '', '', ''],
    [9, 'T2', 'COMMIT', '', '', ''],
    [10, 'T4', 'BEGIN', '', '', ''],
    [11, 'T4', 'UPDATE', 'CD', 130, 105],
    [12, 'T4', 'COMMIT', '', '', ''],
    [13, 'T5', 'BEGIN', '', '', ''],
    [14, 'T5', 'UPDATE', 'CD', 105, 75],
    ['', '', 'CRASH', '', '', ''],
  ],
}

const level: Level = {
  id: 'x-r7-recovery', realm: 'r7', order: 2, lesson: 'r7-recovery', topic: 'log',
  title: 'The transaction log and recovery',
  summary: 'The log with before and after values, write-ahead logging, failure types, deferred vs immediate update, steal and no-force, and the checkpoint UNDO/REDO algorithm.',
  sublevels: [
    {
      id: 'r7-2-1', title: 'The Knotted Log', goal: 'Read the log, tell UNDO from REDO information and state the WAL rule', scene: 'andes', topic: 'log',
      beats: [
        { t: 'scene', scene: 'andes', caption: 'THE TWIN BRIDGES, ANDES OF PERU · DAWN' },
        { t: 'narrate', text: 'Last time Rook learned that a transaction is all or nothing. Now the wind picks up, the planks sway, and one question matters: if the bridge fails halfway, how do you put things back?' },
        { t: 'say', who: 'grant', text: 'Think of the quipu, the knotted cords the Inca used to keep records. A database keeps cords too. We call it the **log**.' },
        { t: 'say', who: 'juno', text: 'Good news: the bridge keepers left a log on the tablet. Bad news: Vane’s crew is already on the far span. Read fast, Rook.' },
        { t: 'journal', title: 'The transaction log', md: `
## The transaction log
The DBMS records enough to **reconstruct or reverse** work: transaction IDs, operation types, affected items and **before/after values**.

:::def
**UNDO** information (before-values) reverses uncommitted work. **REDO** information (after-values) restores committed changes. The **COMMIT record** separates finished work from unfinished work.
:::

| Log | Txn | Record | Item | Before | After |
|---|---|---|---|---|---|
| 1 | T2 | BEGIN | – | – | – |
| 2 | T2 | UPDATE | X.qty | 300 | 200 |
| 3 | T2 | UPDATE | Y.balance | 1,000 | 4,000 |
| 4 | T2 | COMMIT | – | – | – |

The **transaction manager** coordinates the **scheduler and lock manager** (concurrency control) and the **recovery manager**, plus the buffer and storage managers.
` },
        { t: 'pick', who: 'grant', prompt: 'Rook must reverse the update to Y.balance. Click the one cell that holds the **UNDO** value for it.', table: LOG_T2, mode: 'cells', answer: [[2, 4]], explain: 'UNDO uses the before-value, so Y.balance goes back to 1,000. The after-value 4,000 is the REDO value.' },
        { t: 'sort', who: 'juno', prompt: 'Sort each piece of log information by the job it does.', bins: ['UNDO information', 'REDO information', 'Marks finished work'],
          items: [{ text: 'Before-value of an update', bin: 0 }, { text: 'After-value of an update', bin: 1 }, { text: 'COMMIT record', bin: 2 }, { text: 'Reverses uncommitted work', bin: 0 }, { text: 'Restores committed changes', bin: 1 }],
          explain: 'Before-values undo, after-values redo, and the COMMIT record is the line between finished and unfinished work.' },
        { t: 'say', who: 'vane', text: 'Logs, logs. Why write anything down? Wipe the page and every value becomes NULL. Peaceful, really.' },
        { t: 'say', who: 'grant', text: 'And there you have it, Silas: without a log, a crash leaves nothing to recover from. Now the rule that makes the log trustworthy.' },
        { t: 'journal', title: 'Write-ahead logging', md: `
## Write-ahead logging (WAL)
An update modifies a page in the **buffer** first (a **dirty page**); the disk copy may still hold the old value.

:::key
**WAL rule: before a changed data page reaches disk, its log records must be durable** (log before data).
:::

A durable commit need not flush every data page: flush the log through the COMMIT record, acknowledge, and write the data pages later (**no-force**).

| Crash… | Data page | Durable log | Recovery |
|---|---|---|---|
| before durable commit | may hold an uncommitted value | UPDATE but no COMMIT | treat as uncommitted, **UNDO** |
| after durable commit | may still hold the old value | UPDATE + COMMIT | keep committed, **REDO** |

:::exam
Exam angle: state WAL as *log before data*. If asked what must reach disk first, the answer is the log records, not the data page.
:::
` },
        { t: 'choice', who: 'archivist', prompt: 'Seeker, under write-ahead logging, which must reach durable storage first?', options: [
          { text: 'The log records describing the change', correct: true, reply: 'Well spoken. Log before data: the records must be durable before the changed page is written.' },
          { text: 'The changed data page', reply: 'No. If the page went first and the machine died, nothing would record how to undo it.' },
          { text: 'Neither: the order does not matter', reply: 'The order is the entire point of the rule. Without it recovery cannot be trusted.' },
          { text: 'The checkpoint record', reply: 'A checkpoint is a recovery position, not the rule that orders log and data.' },
        ] },
        { t: 'match', who: 'grant', prompt: 'The rope snaps. Match each crash to what recovery does.', pairs: [['Crash before durable commit (log has UPDATE, no COMMIT)', 'UNDO'], ['Crash after durable commit (data page still old)', 'REDO']],
          explain: 'No COMMIT means the work is a loser and is undone. A durable COMMIT means the work must survive, so it is redone onto the old page.' },
        { t: 'choice', who: 'juno', prompt: 'A client is told “committed!” but its data pages are still only in the buffer. Why is that safe?', options: [
          { text: 'The log through the COMMIT record is durable, so recovery can REDO the change from the log', correct: true, reply: 'Exactly. Flush the log, acknowledge, write the pages later: no-force.' },
          { text: 'Because the buffer never loses data', reply: 'The buffer is volatile. A crash wipes it, which is why the log has to be durable.' },
          { text: 'Because uncommitted work is always kept', reply: 'Uncommitted work is the work that gets undone. Safety here comes from the committed log.' },
          { text: 'It is not safe; every data page must be flushed at commit', reply: 'Forcing every page is slow and unnecessary. A durable log is enough.' },
        ] },
        { t: 'say', who: 'juno', text: 'Log is safe, pages can wait. Now, what kinds of disaster are we actually planning for?' },
      ],
    },
    {
      id: 'r7-2-2', title: 'When the Bridge Breaks', goal: 'Classify failures, compare update policies and link steal and no-force to UNDO and REDO', scene: 'andes', topic: 'log',
      beats: [
        { t: 'scene', scene: 'andes', caption: 'MIDSPAN · THE PLANKS GROAN' },
        { t: 'narrate', text: 'Rook and Vane’s crew meet in the middle of the span, each waiting for the other to step aside. Nobody moves. Locks held, locks wanted: a deadlock.' },
        { t: 'say', who: 'juno', text: 'The lock manager just flagged it. Someone has to be the victim and get rolled back. Grant, which kind of failure is this?' },
        { t: 'journal', title: 'Failure types', md: `
## Failure types
| Failure | What happens | Response |
|---|---|---|
| **Transaction** | One unit fails a check, errors, or is a deadlock victim | Roll back that transaction |
| **System** | A crash loses volatile memory; data files and log survive | Restart and recover from the log |
| **Media** | A device fails or files are corrupted | Restore a backup and apply available logs |
` },
        { t: 'sort', who: 'grant', prompt: 'Sort each event by the type of failure it is.', bins: ['Transaction failure', 'System failure', 'Media failure'],
          items: [{ text: 'A transaction is chosen as a deadlock victim', bin: 0 }, { text: 'A transaction violates a check and errors out', bin: 0 }, { text: 'Power cut wipes the buffer; disk and log survive', bin: 1 }, { text: 'The DBMS crashes and loses volatile memory', bin: 1 }, { text: 'A disk fails', bin: 2 }, { text: 'Data files become corrupted', bin: 2 }],
          explain: 'Deadlock victims and failed checks hit one transaction. A crash that loses memory is a system failure. A dead device or corrupted files is media failure.' },
        { t: 'match', who: 'grant', prompt: 'Match each failure type to the standard response.', pairs: [['Transaction failure', 'Roll back that transaction'], ['System failure', 'Restart and recover from the log'], ['Media failure', 'Restore a backup and apply available logs']],
          explain: 'Transaction: roll back just that unit. System: restart and use the surviving log. Media: restore a backup, then apply the logs you have.' },
        { t: 'say', who: 'vane', text: 'Roll back my crew? Absurd. Roll back yours. A rollback just deletes a transaction and the rows turn NULL.' },
        { t: 'say', who: 'grant', text: 'No, Silas. A rollback uses the before-values to put every item back as it was. Nothing becomes NULL. Pay attention to the next table.' },
        { t: 'journal', title: 'Update policies, steal and no-force', md: `
## Deferred vs immediate update
| Policy | Data files before commit | Recovery |
|---|---|---|
| **Deferred update** | Changes not installed before commit | No undo for uncommitted changes; redo may be needed |
| **Immediate update** | Changed pages may reach disk before commit (subject to WAL) | **Undo** for losers, **redo** for winners |

## Steal and no-force
:::key
**Steal** (uncommitted pages may be written) creates the need for **UNDO**. **No-force** (commit doesn’t write every page) creates the need for **REDO**. Steal + no-force needs both.
:::

:::exam
Exam angle: “steal means UNDO, no-force means REDO.” Immediate update with steal and no-force is the case that needs both lists.
:::
` },
        { t: 'choice', who: 'grant', prompt: 'Under **deferred update**, a transaction fails before commit. What recovery work does that transaction need?', options: [
          { text: 'No undo, because its changes were never installed in the data files', correct: true, reply: 'Right. Nothing uncommitted reached the data files, so there is nothing to reverse.' },
          { text: 'Undo, using the after-values', reply: 'Undo uses before-values, and under deferred update there is nothing on disk to undo anyway.' },
          { text: 'Redo, because it never committed', reply: 'Redo is for committed changes. This transaction did not commit.' },
          { text: 'Restore from a backup', reply: 'A backup is for media failure. Here it is just a failed transaction.' },
        ] },
        { t: 'multi', who: 'juno', prompt: 'Select every statement that is true of **immediate update** (with WAL).', options: ['Changed pages may reach disk before commit', 'Undo is needed for transactions that never committed', 'Redo is needed for committed transactions whose pages were not written', 'No log is needed, because pages are always written at commit'], answer: [0, 1, 2],
          explain: 'Immediate update lets uncommitted pages reach disk, so losers need undo and winners may need redo. The log is what makes both possible, so the last statement is false.' },
        { t: 'match', who: 'archivist', prompt: 'Match each buffer policy to the recovery information it makes necessary.', pairs: [['Steal (uncommitted pages may be written to disk)', 'UNDO'], ['No-force (commit need not write every page)', 'REDO']],
          explain: 'Steal puts uncommitted values on disk, so you may need to undo them. No-force leaves committed values off disk, so you may need to redo them. Together: both UNDO and REDO.' },
        { t: 'say', who: 'juno', text: 'Deadlock resolved: the victim rolled back from before-values, locks released, and the bridge un-jammed. Vane’s crew lost. Now, crashes mid-flight: checkpoints.' },
      ],
    },
    {
      id: 'r7-2-3', title: 'Checkpoint at the Far Anchor', goal: 'Build UNDO and REDO lists from a checkpoint log and recover the final values', scene: 'andes', topic: 'checkpoint',
      beats: [
        { t: 'scene', scene: 'andes', caption: 'THE FAR ANCHOR · THE BRIDGE LURCHES' },
        { t: 'narrate', text: 'A gust tears through the canyon and the lights die. The machine reboots and the recovery manager wakes. It does not read the whole log: it starts at the last checkpoint.' },
        { t: 'journal', title: 'Checkpoints and the algorithm', md: `
## Checkpoints, UNDO and REDO lists
A **checkpoint** records a known recovery position (in the simple model: flush buffers and record the **active** transactions).

:::key
**Algorithm:** start UNDO = the checkpoint’s active list and REDO = ∅. Scan forward:
- on **BEGIN**, add the transaction to UNDO
- on **COMMIT**, move it from UNDO to REDO
- **UPDATE**s change neither list
:::

Then **undo backward** through the UNDO transactions, and **redo forward** through the REDO transactions.
` },
        { t: 'sort', who: 'grant', prompt: 'Scanning forward after the checkpoint, what does each log record do to the lists?', bins: ['Add to UNDO', 'Move UNDO to REDO', 'No change to the lists'],
          items: [{ text: 'BEGIN record', bin: 0 }, { text: 'COMMIT record', bin: 1 }, { text: 'UPDATE record', bin: 2 }],
          explain: 'BEGIN adds a possible loser. COMMIT promotes it to a winner. UPDATE only matters later, when values are undone or redone.' },
        { t: 'show', who: 'juno', text: 'This is the log from the bridge keeper’s box. AB = 240, CD = 150 at the start. T2 and T3 are active at the checkpoint, and the crash hits during T5.', visual: { kind: 'table', table: LOG_CP } },
        { t: 'journal', title: 'The worked example', md: `
## Worked example
Start **UNDO = {T2, T3}** (the checkpoint’s active list) and **REDO = ∅**, then scan forward from record 9.

1. Record 9, COMMIT T2: move T2 to REDO.
2. Record 10, BEGIN T4: add T4 to UNDO.
3. Record 12, COMMIT T4: move T4 to REDO.
4. Record 13, BEGIN T5: add T5 to UNDO.

Result: **UNDO = {T3, T5}** (losers), **REDO = {T2, T4}**. T1 committed before the checkpoint, so it is in **neither** list.

**Undo backward:** T5 sets CD 75 → 105, then T3 sets AB 300 → 200 (going back past the checkpoint). **Redo forward:** T2 sets CD = 130, then T4 sets CD = 105.

Final **AB = 200, CD = 105**, exactly the effects of T1, T2 and T4.

:::exam
Exam angle: show each list update step by step, classify T1 as *neither*, undo the pre-checkpoint record of T3, redo in log order, and finish with AB = 200 and CD = 105.
:::
` },
        { t: 'match', who: 'grant', prompt: 'Classify each transaction (checkpoint lists T2, T3 active; T2 and T4 commit; T5 starts after the checkpoint; the crash comes before T3 and T5 commit).', pairs: [['T1 (committed before the checkpoint)', 'Neither'], ['T2', 'REDO'], ['T3', 'UNDO'], ['T4', 'REDO'], ['T5', 'UNDO']],
          explain: 'UNDO starts {T2, T3}. COMMIT T2 gives REDO {T2}. BEGIN T4 then COMMIT T4 gives REDO {T2, T4}. BEGIN T5 gives UNDO {T3, T5}. T1 finished before the checkpoint.' },
        { t: 'say', who: 'vane', text: 'Redo, undo, whatever. Just leave T5’s CD at 75 and call it progress. A value is a value.' },
        { t: 'order', who: 'archivist', prompt: 'Vane is wrong, Seeker. Put the recovery actions in the correct order: undo backward through the log, then redo forward.', items: ['Undo T5: CD 75 → 105 (log 14)', 'Undo T3: AB 300 → 200 (log 7)', 'Redo T2: CD = 130 (log 4)', 'Redo T4: CD = 105 (log 11)'],
          explain: 'Undo runs backward, latest record first: T5 at log 14, then T3 at log 7. Redo runs forward in log order: T2 at log 4, then T4 at log 11. The final CD is 105.' },
        { t: 'num', who: 'juno', prompt: 'After recovery, what is the final value of **AB**?', answer: 200, explain: 'T1 set AB to 200 and committed. T3 then set it to 300 but never committed, so undoing T3 restores 200.' },
        { t: 'choice', who: 'grant', prompt: 'BEGIN U1; U1 updates P 80 → 60; COMMIT U1; BEGIN U2; U2 updates Q 50 → 70; crash (no COMMIT U2). What must recovery produce?', options: [
          { text: 'P = 60, Q = 50', correct: true, reply: 'Correct. UNDO = {U2} restores Q = 50 and REDO = {U1} ensures P = 60.' },
          { text: 'P = 80, Q = 50', reply: 'That throws away U1, which committed. A committed update must survive, so P = 60.' },
          { text: 'P = 60, Q = 70', reply: 'U2 never committed, so its update to Q must be undone back to 50.' },
          { text: 'P = 80, Q = 70', reply: 'That does the exact opposite of recovery: it keeps the loser and loses the winner.' },
        ] },
        { t: 'relic', title: 'ARIES recovery', year: '1992', text: 'In 1992 **C. Mohan** and colleagues at IBM published **ARIES**, a recovery method built on write-ahead logging that supports fine-granularity locking and partial rollbacks. It became the model for recovery in many commercial database systems.' },
        { t: 'narrate', text: 'The lights return. AB = 200, CD = 105, and Rook’s data survived the crash. On the stone anchor, a new inscription glows: the crews never agreed on who goes first, so how do two travellers share one span safely?' },
        { t: 'say', who: 'archivist', text: 'The next gate asks about sharing, Seeker: when many walk the bridge at once, locks keep them from trampling one another. Come.' },
      ],
    },
  ],
}
export default level
