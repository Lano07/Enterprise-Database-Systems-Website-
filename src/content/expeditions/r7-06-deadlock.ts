import type { Level } from '../../expedition/types'

const level: Level = {
  id: 'x-r7-deadlock', realm: 'r7', order: 6, lesson: 'r7-deadlock', topic: 'deadlock',
  title: 'Deadlocks',
  summary: 'Deadlock as a cycle of waits, the four Coffman conditions, wait-for graph detection and victim rollback, timeouts and prevention, wait-die, wound-wait and semaphores.',
  sublevels: [
    {
      id: 'r7-6-1', title: 'Standoff on the Bridge', goal: 'Define deadlock and name the four Coffman conditions', scene: 'andes',
      beats: [
        { t: 'scene', scene: 'andes', caption: 'THE TWIN BRIDGES, PERUVIAN ANDES, DAWN' },
        { t: 'narrate', text: 'Two rope bridges hang over the gorge, woven from grass in the old Quechua way and renewed each year by the villages on either bank. Mist swallows the middle of both spans.' },
        { t: 'say', who: 'juno', text: 'Last level you learned locks, two-phase locking and timestamps. Now watch them go wrong. Vane’s crew just stepped onto the second bridge while we are halfway across the first.' },
        { t: 'say', who: 'vane', text: 'Your crew holds the north anchor. Mine holds the south. I propose a simple rule: nobody retreats, and the Codex fragment goes to whoever blinks last.' },
        { t: 'say', who: 'grant', text: 'Rook, that is not a negotiation, it is a **deadlock** with a rope railing. Let me define it before we are both stuck here until sunset.' },
        { t: 'journal', title: 'What a deadlock is', md: `
## Deadlock
A **deadlock** is a **cycle** of transactions in which each waits for a resource held by another transaction in the cycle. None of them can ever proceed.

:::def
**Deadlock** = a cycle of waits. It is a **liveness** failure (nothing makes progress), **not** a consistency failure: the data stays correct, it just stops moving.
:::

Do not confuse it with two look-alikes:

| Situation | Is there a cycle? | What happens |
|---|---|---|
| **Deadlock** | Yes | Every member waits forever unless the system intervenes |
| **Ordinary blocking** | No | The holder can still finish, release its lock, and the waiter continues |
| **Starvation** | No | One transaction repeatedly loses, or is repeatedly chosen as victim |

## The lecture example
\`\`\`text
T3: lock-X(B)   update B
T4: lock-S(A)   read A
T4: lock-S(B)   -> blocked, T4 waits for T3
T3: lock-X(A)   -> blocked, T3 waits for T4
\`\`\`
T3 waits for T4 and T4 waits for T3. That is a cycle, so that is a deadlock.
` },
        { t: 'choice', who: 'grant', prompt: 'T1 holds X(A) and is about to commit. T2 requests a lock on A and waits. T1 asks for nothing else. Is this a deadlock?', options: [
          { text: 'No: it is ordinary blocking, T1 can finish, release A and T2 continues', correct: true, reply: 'Exactly. A deadlock needs a cycle. Here the holder is free to complete, so the waiter simply queues.' },
          { text: 'Yes: T2 is waiting, and waiting always means deadlock', reply: 'Waiting is normal in locking. Only a cycle of waits, where nobody can ever finish, is deadlock.' },
          { text: 'Yes, it is starvation, which is the same thing', reply: 'Starvation means a transaction keeps losing again and again. This is one wait with a clear way out, and starvation is not a deadlock anyway.' },
          { text: 'It is a deadlock only if T2 is younger than T1', reply: 'Age matters for wait-die and wound-wait later, but it does not turn a plain wait into a cycle.' },
        ] },
        { t: 'sort', who: 'juno', prompt: 'Sort each description into the right failure mode.', bins: ['Deadlock', 'Ordinary blocking', 'Starvation'], items: [
          { text: 'T3 waits for T4 while T4 waits for T3', bin: 0 },
          { text: 'A reader waits while a writer finishes and commits', bin: 1 },
          { text: 'One transaction is picked as the victim again and again, with no cycle involved', bin: 2 },
          { text: 'A cycle of three transactions, each waiting for the next', bin: 0 },
          { text: 'A waiter is queued behind a holder that is still running normally', bin: 1 },
          { text: 'A transaction repeatedly loses to others and never gets its turn', bin: 2 },
        ], explain: 'Cycle of waits = deadlock. A wait where the holder can still finish = ordinary blocking. Repeatedly losing or being chosen as victim, with no cycle needed = starvation.' },
        { t: 'say', who: 'vane', text: 'A deadlock sounds exciting. Surely it corrupts the data? Scrambles every value into NULL?' },
        { t: 'say', who: 'grant', text: 'No, Silas. The data stays consistent, nothing is lost or changed. Deadlock is about **liveness**: the work simply never finishes. Wrong again.' },
        { t: 'journal', title: 'The four Coffman conditions', md: `
## Four necessary (Coffman) conditions
1. **Mutual exclusion**: a resource cannot be shared compatibly (an X lock excludes others).
2. **Hold and wait**: a transaction holds resources while requesting more.
3. **No preemption**: resources cannot be forcibly taken away from their holder.
4. **Circular wait**: there is a cycle of waits.

:::key
All four are **necessary**. Break **any one** and that class of deadlock disappears.
:::

:::exam
Exam: define deadlock, then list the **four** conditions by name. Do not add logging or recovery terms to the list.
:::
` },
        { t: 'multi', who: 'grant', prompt: 'Select every **necessary (Coffman) condition** for deadlock.', options: ['Mutual exclusion', 'Hold and wait', 'No preemption', 'Circular wait', 'Write-ahead logging', 'Two-phase commit'], answer: [0, 1, 2, 3], explain: 'The four conditions are mutual exclusion, hold and wait, no preemption and circular wait. Write-ahead logging is about recovery and two-phase commit is about distributed commit; neither is a deadlock condition.' },
        { t: 'match', who: 'juno', prompt: 'Match each condition to how it shows up on the bridges.', pairs: [
          ['Mutual exclusion', 'Only one crew can stand on the single plank at a time'],
          ['Hold and wait', 'Each crew keeps its own anchor rope while demanding the other’s'],
          ['No preemption', 'Nobody can yank a rope out of the other crew’s hands'],
          ['Circular wait', 'North waits for South and South waits for North'],
        ], explain: 'The plank is an exclusive lock, keeping your own anchor while asking for another is hold and wait, ropes that cannot be seized are no preemption, and the mutual waiting is the circular wait.' },
        { t: 'choice', who: 'grant', prompt: 'A scheme forces every transaction to request locks in the same order (always A before B). Which Coffman condition does it break?', options: [
          { text: 'Circular wait: a cycle cannot form if everyone climbs the same ladder', correct: true, reply: 'Yes. With one global order, T3 holding B can never be waiting on a transaction that holds A and wants B. No cycle, no deadlock.' },
          { text: 'Mutual exclusion', reply: 'The locks are still exclusive. Lock ordering only changes the order of requests.' },
          { text: 'Hold and wait', reply: 'Transactions still hold some locks while asking for others. That would be broken by acquiring everything up front.' },
          { text: 'No preemption', reply: 'Locks still cannot be taken away. Ordering does not change that.' },
        ] },
        { t: 'say', who: 'rook', text: 'So we must break one of the four, or detect the cycle and undo someone. Let us look at how the database does it.' },
      ],
    },
    {
      id: 'r7-6-2', title: 'Reading the Wait-For Graph', goal: 'Draw wait-for graphs, find cycles, and pick a way to manage deadlock', scene: 'andes',
      beats: [
        { t: 'scene', scene: 'andes', caption: 'MIDSPAN, THE FIRST BRIDGE, MIDMORNING' },
        { t: 'narrate', text: 'Rope creaks. Below, the Apurímac roars through the gorge. Juno spreads a laminated map over a boulder and draws circles and arrows with a grease pencil.' },
        { t: 'say', who: 'juno', text: 'A map of who is waiting for whom. Databases keep exactly that picture.' },
        { t: 'journal', title: 'Wait-for graph detection', md: `
## The wait-for graph
- One **node** per active transaction.
- An **edge Ti → Tj** when Ti **waits for a lock held by Tj** (the arrow points from **waiter to holder**).
- A **cycle means deadlock** (on a single site).

:::def
**Victim**: the transaction the detector chooses to break the cycle. It is **rolled back** (its uncommitted changes are undone), its **locks are released**, and it is **restarted later**.
:::

For the lecture example: T4 requests S(B) held by T3, giving **T4 → T3**. T3 requests X(A) while T4 holds S(A), giving **T3 → T4**. Two edges form a cycle.
` },
        { t: 'show', who: 'juno', text: 'Here is the lecture standoff drawn as a wait-for graph. Follow the arrows.', visual: { kind: 'graph', nodes: ['T3', 'T4'], edges: [['T3', 'T4'], ['T4', 'T3']], directed: true, hl: ['T3', 'T4'] } },
        { t: 'choice', who: 'grant', prompt: 'T3 holds X(B) and requests X(A). T4 holds S(A) and requests S(B). Which wait-for edges exist?', options: [
          { text: 'T3 → T4 and T4 → T3: a cycle, so deadlock', correct: true, reply: 'Right. T3 waits for T4’s S(A), T4 waits for T3’s X(B). Edges run from waiter to holder.' },
          { text: 'T3 → T4 only', reply: 'That is only half of it. T4 is waiting too, for T3’s X lock on B.' },
          { text: 'T4 → T3 only', reply: 'T3 is also blocked, because T4’s shared lock on A conflicts with T3’s exclusive request.' },
          { text: 'No edges, because both hold a lock', reply: 'Holding a lock creates no edge. An edge appears when a request is blocked by someone else’s lock.' },
        ] },
        { t: 'show', who: 'grant', text: 'A busier moment on the bridges. T1 waits for T2, T2 waits for T3, T3 waits for T1, and T4 waits for T1.', visual: { kind: 'graph', nodes: ['T1', 'T2', 'T3', 'T4'], edges: [['T1', 'T2'], ['T2', 'T3'], ['T3', 'T1'], ['T4', 'T1']], directed: true } },
        { t: 'multi', who: 'grant', prompt: 'Which transactions are **part of the deadlock cycle** in this graph?', options: ['T1', 'T2', 'T3', 'T4'], answer: [0, 1, 2], explain: 'T1 → T2 → T3 → T1 is a cycle. T4 waits for T1 but nothing waits on T4, so T4 is blocked behind the deadlock rather than inside it. It will continue once the cycle is broken.', after: { kind: 'graph', nodes: ['T1', 'T2', 'T3', 'T4'], edges: [['T1', 'T2'], ['T2', 'T3'], ['T3', 'T1'], ['T4', 'T1']], directed: true, hl: ['T1', 'T2', 'T3'] } },
        { t: 'say', who: 'vane', text: 'Then I will abort your Rook-crew every single time. Efficient, no?' },
        { t: 'say', who: 'grant', text: 'That is **starvation**, Silas. Choosing the same victim repeatedly is unfair, so a detector weighs cost and fairness when it picks one.' },
        { t: 'order', who: 'juno', prompt: 'Put the detector’s recovery procedure in order.', items: [
          'Build the wait-for graph and find a cycle',
          'Choose a victim from the cycle',
          'Roll the victim back, undoing its uncommitted changes',
          'Release the victim’s locks so the others can proceed',
          'Restart the victim later',
        ], explain: 'Detect the cycle, pick a victim, roll it back, release its locks (which unblocks the rest), then restart it later.' },
        { t: 'journal', title: 'Managing deadlocks', md: `
## Three ways to manage deadlock
- **Timeout**: abort a transaction that has waited too long. Simple, but it may abort without a true deadlock (a slow holder is not a cycle).
- **Detection + recovery**: search the wait-for graph and roll back a victim. Consider cost and fairness, and avoid choosing the same victim repeatedly.
- **Prevention**: stop cycles from forming at all with lock ordering (e.g. always A before B), timestamps (wait-die and wound-wait, next), or conservative acquisition (request every lock up front). Keep transactions short and retry safely.

:::tip
Prevention costs some needless aborts but never needs a graph. Detection lets everyone run freely but must do a cycle search and clean up afterwards.
:::

:::exam
Exam: for any scheme, say how it **detects or avoids** the deadlock **and** what it does to the victim (rollback plus lock release).
:::
` },
        { t: 'match', who: 'grant', prompt: 'Match each technique to its defining trait.', pairs: [
          ['Timeout', 'Simple, but may abort when there is no true deadlock'],
          ['Wait-for graph detection', 'Search for a cycle, then roll back a victim'],
          ['Lock ordering', 'Always request A before B so no cycle can form'],
          ['Conservative acquisition', 'Take every lock up front, so there is no hold and wait'],
        ], explain: 'Timeouts are blunt, graph detection finds a real cycle and undoes a victim, lock ordering removes circular wait, and requesting all locks at once removes hold and wait.' },
        { t: 'say', who: 'archivist', text: 'Seeker, a true cycle must be broken by sacrifice. But the wise do not wait for the cycle to form. Cross to the next span, where age decides.' },
      ],
    },
    {
      id: 'r7-6-3', title: 'Wait-Die, Wound-Wait and the Fragment', goal: 'Apply wait-die and wound-wait, and use semaphores', scene: 'andes',
      beats: [
        { t: 'scene', scene: 'andes', caption: 'THE SECOND BRIDGE, SUNSET OVER THE CORDILLERA' },
        { t: 'narrate', text: 'The old Inca road once ran across this whole range, and its rope bridges were rebuilt every year so the road never failed. Tonight Vane’s crew and yours both want the middle plank.' },
        { t: 'say', who: 'grant', text: 'Give each transaction a timestamp when it starts. The **smaller** timestamp is the **older** transaction. Age will settle every dispute, with no graph at all.' },
        { t: 'journal', title: 'Wait-die and wound-wait', md: `
## Timestamp-based prevention (smaller timestamp = older)

| Requester vs holder | **Wait-die** | **Wound-wait** |
|---|---|---|
| Requester is **older** | requester **waits** | **abort the younger holder** (wound) |
| Requester is **younger** | **abort the requester** (dies) | requester **waits** |

- In **wait-die**, waits only go **older → younger**.
- In **wound-wait**, waits only go **younger → older**.
- Either way **no cycle can form**, so deadlock is prevented.
- **Keep the original timestamp on restart**: the aborted transaction grows relatively older and eventually wins, which helps prevent **starvation**.

:::key
Wait-die is **non-preemptive** (only the requester ever dies); wound-wait is **preemptive** (the holder can be wounded).
:::

:::exam
Exam: reproduce the 2 x 2 table. Remember the pattern: wait-die lets the **older wait**; wound-wait lets the **younger wait**.
:::
` },
        { t: 'choice', who: 'grant', prompt: 'Wait-die. T5 (TS = 30) requests a lock held by T4 (TS = 15). What happens?', options: [
          { text: 'T5 is aborted (dies): it is younger than the holder', correct: true, reply: 'Yes. Under wait-die a younger requester dies. It restarts later with its original timestamp 30.' },
          { text: 'T5 waits for T4', reply: 'In wait-die only an older requester waits. T5 has the larger timestamp, so it is younger.' },
          { text: 'T4 is aborted', reply: 'Aborting the holder is wound-wait’s move. Wait-die only ever kills the requester.' },
          { text: 'Both are aborted', reply: 'Neither scheme aborts both. One side waits or one side dies.' },
        ] },
        { t: 'choice', who: 'juno', prompt: 'Wound-wait. T6 (TS = 40) requests a lock held by T7 (TS = 25). What happens?', options: [
          { text: 'T6 waits: it is younger than the holder', correct: true, reply: 'Correct. Under wound-wait a younger requester simply waits for the older holder.' },
          { text: 'T7, the holder, is wounded and aborted', reply: 'Wounding happens only when the requester is older. T6 has timestamp 40, so it is the younger one.' },
          { text: 'T6 is aborted', reply: 'That would be wait-die’s rule for a younger requester. In wound-wait the younger one waits.' },
          { text: 'Nothing is allowed to happen until a cycle appears', reply: 'The point of prevention is that the rule fires on every conflict, so no cycle ever appears.' },
        ] },
        { t: 'sort', who: 'grant', prompt: 'Sort each statement into the scheme it describes.', bins: ['Wait-die', 'Wound-wait'], items: [
          { text: 'An older requester waits', bin: 0 },
          { text: 'A younger requester is aborted', bin: 0 },
          { text: 'Waits only run from older to younger', bin: 0 },
          { text: 'An older requester aborts the younger holder', bin: 1 },
          { text: 'A younger requester waits', bin: 1 },
          { text: 'Waits only run from younger to older', bin: 1 },
        ], explain: 'Wait-die: older waits, younger dies, so waits go older to younger. Wound-wait: older wounds the younger holder, younger waits, so waits go younger to older.' },
        { t: 'relic', title: 'Wait-die and wound-wait', year: '1978', text: 'In 1978 Daniel Rosenkrantz, Richard Stearns and Philip Lewis published “System Level Concurrency Control for Distributed Database Systems” in *ACM Transactions on Database Systems*. It introduced the **wait-die** and **wound-wait** schemes: timestamp rules that prevent deadlock without ever building a wait-for graph.' },
        { t: 'say', who: 'vane', text: 'Fine. Then let me defend my plank with a gate. Only one of my men crosses at a time. A lock, naturally.' },
        { t: 'journal', title: 'Semaphores', md: `
## Semaphores
A **semaphore** coordinates access to shared resources.

| Kind | Permits | Typical use |
|---|---|---|
| **Binary** | one | mutual exclusion |
| **Counting** | **N** interchangeable permits | connection pools, buffer slots |

Two **atomic** operations:
- **wait / P**: acquire a permit, **blocking** if none is left.
- **signal / V**: release a permit, **waking a waiter** if there is one.

:::tip
A semaphore with N permits lets up to N holders in at once. Hold-and-wait with semaphores can deadlock just like database locks.
:::
` },
        { t: 'num', who: 'juno', prompt: 'A counting semaphore guards a pool of **5** database connections. Three callers do **wait (P)**, then one of them does **signal (V)**. How many permits are free now?', answer: 3, explain: 'Start at 5. Three P operations leave 2, and one V returns a permit, giving 3.', unit: 'permits' },
        { t: 'say', who: 'vane', text: 'Wait. If my gate is a binary semaphore and yours is too, and each of us holds one while asking for the other...' },
        { t: 'say', who: 'rook', text: 'Hold and wait, circular wait. Same cycle, different lock. We back off in order of age, Silas.' },
        { t: 'narrate', text: 'The younger of Vane’s men retreats first. The older crossing is left clear and the planks stop swaying. Beneath the central knot of rope, a carved stone slides open.' },
        { t: 'say', who: 'archivist', text: 'You broke the cycle instead of worshipping it, Seeker. Take the seventh fragment of the Relational Codex: no cycle of waits can outlast a rule that every wait obeys.' },
        { t: 'say', who: 'grant', text: 'Fragment seven recovered. Detect the cycle, undo a victim, or prevent it with order and age. Put that in your exam answer.' },
        { t: 'say', who: 'juno', text: 'Signal just picked up chatter from the Caribbean. A drowned city called SQLantis, where the queries run deep. Vane is already booking a boat.' },
        { t: 'say', who: 'vane', text: 'I only got stuck because I was being clever with a plank. SQLantis will be different.' },
      ],
    },
  ],
}
export default level
