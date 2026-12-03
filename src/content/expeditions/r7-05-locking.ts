import type { Level, TableData } from '../../expedition/types'

const COMPAT: TableData = {
  caption: 'Requested (rows) vs held (columns). Click the cells where the request is granted at once.',
  head: ['Requested \\ Held', 'S', 'X'],
  rows: [
    ['S', 'compatible?', 'wait?'],
    ['X', 'wait?', 'wait?'],
  ],
}

const level: Level = {
  id: 'x-r7-locking', realm: 'r7', order: 5, lesson: 'r7-locking', topic: 'locking',
  title: 'Locks and two-phase locking',
  summary: 'The lock manager, granularity, shared and exclusive locks, why locks must be held long enough, basic, strict and rigorous 2PL, timestamp ordering and MVCC.',
  sublevels: [
    {
      id: 'r7-5-1', title: 'Planks and Padlocks', goal: 'Use S and X locks, choose a granularity, and see why early unlocking fails', scene: 'andes',
      beats: [
        { t: 'scene', scene: 'andes', caption: 'THE TWIN BRIDGES, APURIMAC GORGE, PERU. DAWN.' },
        { t: 'narrate', text: 'Last time you learned to judge a schedule after the fact. Now you must stop bad schedules before they happen. Two rope bridges cross the gorge, and both crews want the same planks.' },
        { t: 'say', who: 'grant', text: 'The Inca rebuilt grass-rope bridges like Q\'eswachaka every year, and crews still do. One slip and the whole span shakes. A database bridge needs a traffic warden: the **lock manager**.' },
        { t: 'say', who: 'juno', text: 'Headset check. I can see both crews on the thermal feed. Yours is on the left. Vane\'s is on the right. Both are heading for the middle plank.' },
        { t: 'journal', title: 'The lock manager and granularity', md: `
## The lock manager
A **lock manager** records every **granted lock** and every **waiting request**. A transaction asks it before touching an item, and the manager grants the lock or makes the transaction wait.

## Granularity
How big is the thing a lock covers?

- database
- table
- page
- row or key range
- field

:::key
**Coarser** locks: fewer locks, less overhead, **less concurrency**.
**Finer** locks: **more concurrency**, but more lock-manager memory and CPU.
:::

## Lock modes
| Mode | Permits | Compatibility |
|---|---|---|
| **Shared (S)** | Read | Many S locks may coexist |
| **Exclusive (X)** | Read and change | No other S or X on the item |

| Requested ↓ · Held → | S | X |
|---|---|---|
| **S** | compatible | wait |
| **X** | wait | wait |

Only **S with S** is compatible. Anything involving an X must wait.
` },
        { t: 'choice', who: 'grant', prompt: 'Locking the whole bridge for each crossing is simple, but only one crew moves at a time. In lock terms, what is that choice?', options: [
          { text: 'A coarse granularity: few locks and little overhead, but low concurrency', correct: true, reply: 'Exactly. Coarser locks are cheap to manage and block more transactions.' },
          { text: 'A fine granularity: many locks and high concurrency', reply: 'The opposite. Fine locks cover single planks, so many crews can cross at once.' },
          { text: 'A fine granularity: few locks and little overhead', reply: 'Fine granularity means many small locks, which costs lock-manager memory and CPU.' },
          { text: 'No granularity at all', reply: 'Every lock covers something. Here it covers the entire bridge, the coarsest choice.' },
        ] },
        { t: 'say', who: 'vane', text: 'Two readers on one plank? Absurd. Surely a lock means one at a time, always. I will take the middle plank first.' },
        { t: 'pick', who: 'grant', prompt: 'Vane is wrong about readers. Mark the cells of the compatibility matrix where the request is **granted immediately**.', table: COMPAT, mode: 'cells', answer: [[0, 1]],
          explain: 'Only S requested while S is held is compatible. S vs X, X vs S and X vs X all make the requester wait, so Vane was right only about writers.' },
        { t: 'say', who: 'grant', text: 'Locks fix the lost update. Remember PROD_QOH, the quantity on hand, starting at 35.' },
        { t: 'journal', title: 'X locks stop the lost update', md: `
With **X locks**, the PROD_QOH example serializes:

1. T1 takes an **X lock** on PROD_QOH, reads **35**, writes **135** and commits.
2. T2 asks for its lock and **waits** until T1 releases.
3. T2 then reads **135** and writes **105**.

No update is lost. The two transactions behave as though they ran one after the other.
` },
        { t: 'num', who: 'juno', prompt: 'PROD_QOH = 35. T1 adds 100 under an X lock and commits. T2 then subtracts 30. What final value does T2 write?', answer: 105, explain: 'T1 writes 35 + 100 = 135. T2 waited, reads 135 and writes 135 - 30 = 105. Without the lock both would read 35 and one update would vanish.' },
        { t: 'narrate', text: 'You test a plank. It holds. Vane\'s crew tests theirs and cheers too early. A reader named Pia is counting cargo on both bridges for the Order.' },
        { t: 'journal', title: 'Locking each read is not enough', md: `
Reader T2 reads A = 1,000 and **unlocks** it. Writer T1 then moves 500 from B to A and commits. T2 reads B, now 1,500, and displays **2,500** instead of the true total of **3,000**.

Every access was locked, yet the answer is wrong. We need rules about **how long** locks are held.

:::warn
A lock taken and released straight after each read protects nothing across the transaction. The inconsistency comes from releasing too early.
:::
` },
        { t: 'num', who: 'juno', prompt: 'A = 1,000 and B = 1,000. Reader T2 reads A and unlocks it. T1 moves 500 from B to A and commits. T2 then reads B. What total does T2 display?', answer: 2500, explain: 'T2 saw the old A (1,000) and the new B (1,500), so it shows 2,500. The true total is 3,000. Early unlocking let the writer slip in between the two reads.' },
        { t: 'say', who: 'grant', text: 'Exam tip: when a question shows a lock followed by an early unlock, check what happens between the two reads.' },
      ],
    },
    {
      id: 'r7-5-2', title: 'The Two-Phase Rope', goal: 'Apply the growing and shrinking phases, and compare basic, strict and rigorous 2PL', scene: 'andes',
      beats: [
        { t: 'scene', scene: 'andes', caption: 'MID-SPAN, A SWAYING ROPE LADDER. MORNING.' },
        { t: 'narrate', text: 'Halfway across, the old rope guide in the Quechua crew tells you the rule of his bridge: grab every rope you need first, and only then let any go.' },
        { t: 'say', who: 'grant', text: 'He just described **two-phase locking** without a single database word. First you grow your grip, then you shrink it. Never grab again once you have let go.' },
        { t: 'journal', title: 'Two-phase locking (2PL)', md: `
## The two phases
- **Growing phase**: acquire locks, release none.
- **Shrinking phase**: release locks, acquire none.

:::key
**Once a transaction releases its first lock, it may not obtain any new lock.**
:::

The **lock point** is the moment of the final acquisition. Ordering transactions by their lock points gives the **equivalent serial order**.

:::def
**Basic 2PL guarantees conflict serializability**, but **not freedom from deadlock**. Transactions can still wait on each other during their growing phases.
:::
` },
        { t: 'choice', who: 'grant', prompt: 'A transaction runs: lock-S(A), read A, unlock(A), lock-S(B), read B, unlock(B). Does it obey 2PL?', options: [
          { text: 'No: it acquires S(B) after releasing S(A)', correct: true, reply: 'Yes. The first unlock ended the growing phase. Acquiring S(B) before releasing S(A) would repair it.' },
          { text: 'Yes, every lock is released at the end', reply: 'Releasing locks is fine, but not before the last acquisition. Here S(B) comes after unlock(A).' },
          { text: 'No: it uses shared locks', reply: 'Shared locks are allowed under 2PL. The problem is the order of lock and unlock steps.' },
          { text: 'Yes, because it only reads', reply: 'Reading does not exempt a transaction. 2PL governs the sequence of locking and unlocking.' },
        ] },
        { t: 'order', who: 'juno', prompt: 'Put this 2PL transaction in order: it needs A then B.', items: [
          'lock-S(A), its first lock',
          'lock-X(B), its final lock: the lock point',
          'read A and write B',
          'unlock(A), the first release',
          'unlock(B), the last release',
        ], explain: 'Both locks are acquired during the growing phase, so the lock point comes at lock-X(B). Only after that does the shrinking phase begin with the first unlock.' },
        { t: 'say', who: 'vane', text: 'Two-phase locking means no deadlocks, since everyone is so disciplined. Wonderful. My crew will lock planks in any order it likes.' },
        { t: 'choice', who: 'grant', prompt: 'True or false: basic 2PL guarantees conflict serializability **and** freedom from deadlock.', options: [
          { text: 'False: it guarantees conflict serializability only; transactions can still deadlock in their growing phases', correct: true, reply: 'Correct. Vane is wrong again. Two transactions can each hold a lock the other wants.' },
          { text: 'True: the phases make waiting cycles impossible', reply: 'The phases only restrict when locks are released. Cycles of waiting can still form while locks are being acquired.' },
          { text: 'False: it does not even guarantee conflict serializability', reply: 'It does. That is its main benefit. The lock point order is an equivalent serial order.' },
        ] },
        { t: 'journal', title: 'Strict and rigorous 2PL', md: `
| Protocol | Rule | Benefit |
|---|---|---|
| Basic 2PL | No new locks after the first unlock | Conflict serializability |
| **Strict 2PL** | 2PL + keep **X locks** until commit/abort | Nobody reads or overwrites uncommitted writes (no cascading aborts) |
| **Rigorous 2PL** | Keep **S and X** locks until commit/abort | Commit order = serialization order |

:::exam
Know all three rows. Strict holds only the **X** locks to the end. Rigorous holds **S and X**. Basic 2PL alone does not prevent cascading aborts or deadlock.
:::
` },
        { t: 'match', who: 'grant', prompt: 'Match each protocol to its rule or benefit.', pairs: [
          ['Basic 2PL', 'No new locks after the first unlock'],
          ['Strict 2PL', 'Keeps X locks until commit or abort'],
          ['Rigorous 2PL', 'Keeps S and X locks until commit or abort'],
          ['Strict 2PL benefit', 'No cascading aborts'],
        ], explain: 'Basic 2PL is only the two-phase rule. Strict keeps X locks to the end and so avoids cascading aborts. Rigorous keeps both S and X locks, so commit order equals serialization order.' },
        { t: 'relic', title: 'Two-phase locking', year: '1976', text: 'In 1976 K. P. Eswaran, J. N. Gray, R. A. Lorie and I. L. Traiger published "The Notions of Consistency and Predicate Locks in a Database System" in *Communications of the ACM*. It introduced **two-phase locking** and showed that following it keeps transactions serializable.' },
      ],
    },
    {
      id: 'r7-5-3', title: 'Stamps and Snapshots', goal: 'Apply timestamp ordering rules and explain MVCC snapshots', scene: 'andes', topic: 'timestamps',
      beats: [
        { t: 'scene', scene: 'andes', caption: 'THE SECOND BRIDGE, A STONE ARCH. NOON.' },
        { t: 'narrate', text: 'Pia hands you a ledger. Each crew member has a numbered wristband. The older the band, the higher the right to cross first. No one waits on a lock. They are simply turned back.' },
        { t: 'say', who: 'grant', text: 'That is **timestamp ordering**. No locks means no lock deadlocks, but a transaction that arrives too late is aborted and restarted.' },
        { t: 'journal', title: 'Timestamp ordering', md: `
Each transaction gets a unique timestamp **TS(T)**. Each item X stores **RTS(X)** (largest timestamp that read it) and **WTS(X)** (largest timestamp that wrote it).

- **Read**: allow only if **TS(T) ≥ WTS(X)**; otherwise T is too old and is aborted and restarted. Then RTS(X) = max(RTS(X), TS(T)).
- **Write**: allow only if **TS(T) ≥ RTS(X) and TS(T) ≥ WTS(X)**; otherwise abort and restart (or apply the Thomas write rule for an obsolete write).

:::key
Classical timestamp ordering is **non-blocking, so there are no lock deadlocks**, but high contention causes **restarts** and possible starvation.
:::
` },
        { t: 'choice', who: 'grant', prompt: 'Under basic timestamp ordering, T with TS(T) = 10 wants to read X, where WTS(X) = 20. What happens?', options: [
          { text: 'T is too old: abort and restart', correct: true, reply: 'Right. A read needs TS(T) ≥ WTS(X). A younger transaction has already written X.' },
          { text: 'The read is allowed', reply: '10 is below 20, so the rule TS(T) ≥ WTS(X) fails.' },
          { text: 'T waits for a lock', reply: 'Timestamp ordering does not use locks. T is aborted and restarted.' },
          { text: 'RTS(X) becomes 10', reply: 'RTS is only updated when a read is allowed, and this one is refused.' },
        ] },
        { t: 'num', who: 'juno', prompt: 'RTS(X) = 25 and WTS(X) = 20. T with TS(T) = 30 reads X successfully. What is RTS(X) afterwards?', answer: 30, explain: 'The read is allowed since 30 ≥ 20. RTS(X) = max(25, 30) = 30.' },
        { t: 'choice', who: 'juno', prompt: 'RTS(X) = 25, WTS(X) = 10. T with TS(T) = 20 wants to write X. What happens?', options: [
          { text: 'Abort and restart: a transaction with TS 25 already read X, so TS(T) < RTS(X)', correct: true, reply: 'Correct. The write needs TS(T) ≥ RTS(X) and TS(T) ≥ WTS(X). 20 < 25 fails the first test.' },
          { text: 'The write is allowed because 20 ≥ WTS(X) = 10', reply: 'That is only half the test. A write must also satisfy TS(T) ≥ RTS(X), and 20 < 25.' },
          { text: 'T waits until the reader commits', reply: 'Timestamp ordering is non-blocking. It aborts rather than waits.' },
          { text: 'The write is allowed and RTS(X) becomes 20', reply: 'Writes are refused when TS(T) < RTS(X), and RTS is not lowered by a write anyway.' },
        ] },
        { t: 'journal', title: 'MVCC', md: `
**Multiversion concurrency control** keeps multiple committed versions of each item and gives each statement or transaction a **snapshot**.

- Readers often **don't block** writers.
- Writers **create new versions**.
- Write-write and serializable conflicts still need **validation, locking or abort/retry**.

:::tip
In MVCC the reader sees the committed state at its snapshot, while the writer builds the next version alongside it.
:::
` },
        { t: 'say', who: 'vane', text: 'Snapshots and versions, how generous. It means no conflicts at all, and every value may remain whatever I want. Even NULL.' },
        { t: 'choice', who: 'archivist', prompt: 'True or false, Seeker: under MVCC, readers can often read a committed snapshot without blocking writers.', options: [
          { text: 'True: writers create new versions, though write-write conflicts still need validation or locking', correct: true, reply: 'Correct. And Vane is wrong that conflicts vanish: two writers to one item still need resolving.' },
          { text: 'False: a reader always blocks every writer', reply: 'That describes plain locking. MVCC lets readers use an older committed version.' },
          { text: 'True, and MVCC removes every conflict', reply: 'Only reader-writer blocking is reduced. Write-write and serializable conflicts remain.' },
        ] },
        { t: 'narrate', text: 'A rope snaps taut. Your crew holds the lock on the east plank and needs the west plank. Vane\'s crew holds the west plank and wants the east one. Nobody moves.' },
        { t: 'say', who: 'juno', text: 'Uh, Rook? Both crews are frozen. Each is waiting on the other, and the bridge is swaying. Someone has to be rolled back.' },
        { t: 'say', who: 'grant', text: 'Basic 2PL did not promise to prevent this. Time to find out how a database spots a cycle of waiting, and who it sacrifices.' },
      ],
    },
  ],
}
export default level
