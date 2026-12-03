import type { Level, TableData } from '../../expedition/types'

const STRINGS: TableData = {
  caption: 'h(key) = sum of character codes mod 10',
  head: ['Key', 'Code sum', 'Bucket'],
  rows: [
    ['Alice', 478, 8],
    ['Bob', 275, 5],
    ['Charlie', 696, 6],
    ['David', 488, 8],
  ],
}

const level: Level = {
  id: 'x-r6-hash', realm: 'r6', order: 4, lesson: 'r6-hash', topic: 'hashing',
  title: 'Hashing',
  summary: 'Hash functions and buckets, collisions, chaining, open addressing and double hashing, the string-key example, and why hashing cannot do range scans.',
  sublevels: [
    {
      id: 'r6-4-1', title: 'The Vault of Buckets', goal: 'Map a key to its bucket with a hash function', scene: 'jungle',
      beats: [
        { t: 'scene', scene: 'jungle', caption: 'TA PROHM, ANGKOR, CAMBODIA. THE DEEPEST CHAMBER' },
        { t: 'narrate', text: 'You climb out of the leaf chambers of the B+ tree temple. Beyond the last corridor, silk-cotton roots grip a wall of carved doors, each numbered 0 to 9. This is the hashing vault.' },
        { t: 'say', who: 'grant', text: 'A B+ tree walks down from the root to find a key. Hashing does something bolder: it **calculates** where the key lives and jumps straight there.' },
        { t: 'say', who: 'juno', text: 'Angkor was a city of over a million people spread across temples, canals and reservoirs. Nobody searched it door by door. Everyone knew an address.' },
        { t: 'journal', title: 'Key, hash function, bucket', md: `
## Key → hash function → bucket
**Hashing** maps a search key to a **bucket** so an exact-match lookup can start at a calculated location. The **same function** is used for insertion and retrieval.

| Term | Student ID example |
|---|---|
| Search key | Student ID **105** |
| Hash value / bucket index | **h(105) = 105 mod 10 = 5** |
| Bucket / slot | Slot **5** |

A good hash function **spreads** the expected keys across the buckets. A **hash table** is an array of buckets (in memory or on disk).

:::key
Insert and lookup must use the **same** hash function. Otherwise the key is looked for in the wrong bucket.
:::
` },
        { t: 'num', who: 'archivist', prompt: 'Seeker, the first door answers to a student number. With ten slots and h(k) = k mod 10, which slot holds Student ID **105**?', answer: 5, explain: '105 mod 10 = 5, the remainder after dividing by 10. The student record lives behind door 5.' },
        { t: 'num', who: 'grant', prompt: 'Try a different table size. With **7** slots and h(k) = k mod 7, which slot holds key **1234**?', answer: 2, explain: '7 x 176 = 1232, and 1234 - 1232 = 2, so h(1234) = 2.' },
        { t: 'choice', who: 'juno', prompt: 'Why must the insert code and the lookup code use the **same** hash function?', options: [
          { text: 'So a lookup recomputes the same bucket the key was stored in', correct: true, reply: 'Exactly. The hash value is the address. A different function would send you to a different door.' },
          { text: 'So every key gets a unique hash value', reply: 'No function can promise that. Different keys can share a hash value; that is a collision, and it is next.' },
          { text: 'Because the function sorts the keys', reply: 'Hashing does not keep key order at all. Keep that in mind for the third chamber.' },
          { text: 'Because the table is stored in memory only', reply: 'A hash table may live in memory or on disk. The shared function matters either way.' },
        ] },
        { t: 'match', who: 'archivist', prompt: 'Name each part of the lookup for Student ID 105.', pairs: [
          ['105', 'Search key'],
          ['105 mod 10 = 5', 'Hash value / bucket index'],
          ['Door number 5', 'Bucket (slot)'],
          ['An array of buckets', 'Hash table'],
        ], explain: 'The key goes into the hash function; the result is the bucket index; the array of buckets is the hash table.' },
        { t: 'say', who: 'vane', text: 'Ten doors for ten thousand students? A hash function is just an array lookup. Surely no key ever needs to share a door.' },
        { t: 'say', who: 'grant', text: 'Vane is wrong, as usual. The function is allowed to send many keys to a few doors. That is exactly what we study next.' },
        { t: 'slot', who: 'grant', prompt: 'Warm up with **chaining** on ten slots, h(k) = k mod 10. Insert 15, 25 and 35. Click the slot where **25** will be stored.', n: 10, method: 'chaining', keys: [15, 25, 35], key: 25, explain: '25 mod 10 = 5. With chaining, 15, 25 and 35 all sit in slot 5, in one list.' },
        { t: 'relic', title: 'Luhn’s hashing memo', year: '1953', text: 'In 1953 **Hans Peter Luhn**, an IBM researcher, wrote an internal memo proposing that records be placed in buckets chosen from their keys, with colliding records kept in a chain. It is among the earliest descriptions of hashing with chaining.' },
        { t: 'say', who: 'archivist', text: 'The first door opens, Seeker. Yet three keys stand behind door five. Learn what that means.' },
      ],
    },
    {
      id: 'r6-4-2', title: 'When Keys Collide', goal: 'Handle collisions with chaining, open addressing and double hashing', scene: 'jungle', topic: 'collisions',
      beats: [
        { t: 'scene', scene: 'jungle', caption: 'THE GALLERY OF SHARED DOORS' },
        { t: 'narrate', text: 'A gallery of reliefs shows the same apsara dancers carved again and again. Two different scribes sent to one door. Roots have already split the stone where the doors are crowded.' },
        { t: 'journal', title: 'Collisions and three ways to handle them', md: `
## Collisions
A **collision** occurs when **different keys produce the same hash value**. A unique key does **not** imply a unique hash value. Collision handling must keep enough information to tell the original keys apart, and **a lookup must always compare the stored key**.

| Method | Idea |
|---|---|
| **Chaining** | Each bucket holds a **collection** (e.g. a list) of colliding entries; retrieval compares keys within the bucket |
| **Open addressing** | On a collision, follow a **probe sequence** to find another free slot in the table; lookups must follow the same sequence |
| **Double hashing** | A probing approach where a **second hash function** chooses the alternative locations (not a second copy of the record) |

:::warn
A hash value is only the **first destination**. The records stay distinct; a lookup that finds a non-empty bucket must still compare the stored key before answering.
:::
` },
        { t: 'choice', who: 'archivist', prompt: 'What is a **collision**?', options: [
          { text: 'Two different keys producing the same hash value', correct: true, reply: 'Correct. The records stay distinct; their first destination is the same.' },
          { text: 'Two transactions writing the same row', reply: 'That is a concurrency conflict, a matter for another realm. A collision concerns the hash function.' },
          { text: 'A full B+ tree leaf', reply: 'A full leaf splits. It has nothing to do with hash values.' },
          { text: 'A duplicate primary key', reply: 'Duplicate keys are rejected by the key constraint. A collision is between different keys.' },
        ] },
        { t: 'show', who: 'juno', text: 'The classic string example. h(key) = sum of the character codes mod 10. Alice and David both land in bucket 8.', visual: { kind: 'table', table: STRINGS, hlRows: [0, 3] } },
        { t: 'pick', who: 'juno', prompt: 'Click the two keys that **collide**.', table: STRINGS, mode: 'rows', answer: [0, 3], explain: 'Alice (478) and David (488) both give 8 mod 10. Bob goes to 5 and Charlie to 6.', after: { kind: 'hash', n: 10, method: 'chaining', keys: ['Alice', 'Bob', 'Charlie', 'David'] } },
        { t: 'journal', title: 'The string-key lookups', md: `
## The string-key example: h(key) = sum of character codes mod 10
| Key | Code sum | Bucket |
|---|---|---|
| Alice | 478 | 8 |
| Bob | 275 | 5 |
| Charlie | 696 | 6 |
| David | 488 | 8 (collides with Alice: chained after it) |
| Eve | 288 | 8 (not inserted) |

| get(…) | Keys compared | Result | Comparisons |
|---|---|---|---|
| Alice | Alice | 25 | 1 |
| David | Alice, David | 28 | 2 |
| Eve | Alice, David | None | 2 |

Eve hashes to a **non-empty** bucket, so the lookup must compare every stored key before it can say **None**.
` },
        { t: 'num', who: 'grant', prompt: 'Bucket 8 holds [Alice, David] (chaining). Eve also hashes to 8 but was never inserted. How many stored-key comparisons does get("Eve") make?', answer: 2, explain: 'It compares Alice, then David, finds no match and returns None. A non-empty bucket is never trusted without comparing keys.' },
        { t: 'num', who: 'grant', prompt: 'With the same chain [Alice, David], how many comparisons does get("David") make?', answer: 2, explain: 'Alice is compared first (no match), then David (match). Two comparisons.' },
        { t: 'say', who: 'vane', text: 'My crew will simply trust the bucket. If the door is occupied, the answer is whatever is inside. Fast, and no comparing.' },
        { t: 'say', who: 'grant', text: 'Then get("Eve") would hand back Alice’s value. A wrong answer is not fast, it is just wrong. Always compare the stored key.' },
        { t: 'multi', who: 'archivist', prompt: 'Which statements about collision handling are **true**? Select all.', options: [
          'Chaining keeps colliding entries in a collection inside the bucket',
          'Open addressing follows a probe sequence to another free slot',
          'Double hashing uses a second hash function to choose alternative locations',
          'Double hashing stores a second copy of the record',
          'If the bucket is not empty, the lookup may skip comparing keys',
        ], answer: [0, 1, 2], explain: 'The first three are the lesson’s definitions. Double hashing picks alternative locations; it does not copy records. And a lookup must always compare the stored key.' },
        { t: 'match', who: 'grant', prompt: 'Match each method to its idea.', pairs: [
          ['Chaining', 'Each bucket holds a collection of colliding entries'],
          ['Open addressing', 'Follow a probe sequence to another free slot'],
          ['Double hashing', 'A second hash function chooses the alternative locations'],
        ], explain: 'Chaining grows the bucket; open addressing and double hashing look elsewhere in the table.' },
        { t: 'slot', who: 'juno', prompt: 'Open addressing, **linear probing** (try the next slot), n = 7, h(k) = k mod 7. Insert 14, 21, 8, 15. Click the slot where **15** lands.', n: 7, method: 'linear', keys: [14, 21, 8, 15], key: 15, explain: '14 goes to 0. 21 hashes to 0, taken, so it goes to 1. 8 hashes to 1, taken, so it goes to 2. 15 hashes to 1, then probes 2 (taken), then lands in 3.' },
        { t: 'slot', who: 'juno', prompt: '**Double hashing**, n = 10, h(k) = k mod 10, step = 7 - (k mod 7). Insert 15, 25, 35. Click the slot where **35** lands.', n: 10, method: 'double', keys: [15, 25, 35], key: 35, explain: '15 goes to 5. 25 hashes to 5, step 7 - 4 = 3, so slot 8. 35 hashes to 5; its step is 7 - 0 = 7, so it tries (5 + 7) mod 10 = 2, which is free.' },
      ],
    },
    {
      id: 'r6-4-3', title: 'The Limits of the Door', goal: 'Know hashing’s advantage, its limits and why growth remaps keys', scene: 'jungle', topic: 'hashing',
      beats: [
        { t: 'scene', scene: 'jungle', caption: 'THE CENTRAL SANCTUARY, TA PROHM' },
        { t: 'narrate', text: 'The last hall is lit by a shaft of sun through the canopy. A pedestal holds the final fragment of the Relational Codex, behind a door numbered by a hash. Vane’s crew is already at the threshold.' },
        { t: 'journal', title: 'Advantages and limits', md: `
## Advantages and limits
- **Advantage:** rapid **exact-match** access without a sequential scan (constant time in the simple, low-collision model).
- **No range support:** hashing does **not** keep key order, so it can’t do range scans or sorted output (use a B+ tree).
- **Distribution:** crowded buckets mean more searching.
- **Growth:** a table may need **resizing and remapping** (with 20 buckets, Alice and David separate).

:::exam
Written exam: explain hashing with h(k) = k mod 10; define collision; describe chaining, open addressing and double hashing; give **one advantage** (fast exact match) and **two limitations** (no range scans or ordering; crowded buckets and resizing/remapping).
:::
` },
        { t: 'choice', who: 'grant', prompt: 'Why is a hash index a poor choice for WHERE salary BETWEEN 9000 AND 20000?', options: [
          { text: 'Hashing does not maintain key order, so it cannot support range scans', correct: true, reply: 'Yes. Neighbouring salaries land in unrelated buckets. Use a B+ tree for ranges; its linked leaves keep order.' },
          { text: 'Hashing is slower than scanning', reply: 'For exact matches hashing is much faster than a scan. The trouble is ranges, not speed.' },
          { text: 'Hash tables cannot store numbers', reply: 'Numbers hash perfectly well; 105 mod 10 = 5 was your first door.' },
          { text: 'Ranges cause collisions', reply: 'Collisions come from different keys sharing a hash value. A range query simply cannot use the unordered layout.' },
        ] },
        { t: 'sort', who: 'juno', prompt: 'Sort each task: does a **hash index** suit it, or does it need a **B+ tree**?', bins: ['Hash index suits', 'Needs a B+ tree'], items: [
          { text: 'Fetch the record with key 105', bin: 0 },
          { text: 'Find all keys between 500 and 900', bin: 1 },
          { text: 'Return rows sorted by key', bin: 1 },
          { text: 'Look up the student named "Alice" by exact key', bin: 0 },
          { text: 'Find every key greater than or equal to 700', bin: 1 },
          { text: 'Check whether one exact key exists', bin: 0 },
        ], explain: 'Hashing answers exact matches. Range scans and sorted output need key order, which only the B+ tree keeps.' },
        { t: 'say', who: 'vane', text: 'Then the table is a mere ten doors. When it fills up, the fragment is mine. No door will ever change.' },
        { t: 'say', who: 'grant', text: 'Wrong again. A table can be **resized** and every key **remapped** with the new size. Watch Alice and David.' },
        { t: 'num', who: 'archivist', prompt: 'Resize the table to **20** buckets: h(k) = (code sum) mod 20. Alice’s code sum is 478. Which bucket is Alice in now?', answer: 18, explain: '478 = 20 x 23 + 18, so Alice moves to bucket 18.' },
        { t: 'num', who: 'archivist', prompt: 'David’s code sum is 488. With 20 buckets, which bucket is David in?', answer: 8, explain: '488 = 20 x 24 + 8, so David is in bucket 8. Alice (18) and David (8) no longer collide.' },
        { t: 'order', who: 'grant', prompt: 'Put the steps of an exact-match **get(key)** in chaining order.', items: [
          'Compute the hash value h(key)',
          'Go straight to that bucket',
          'Compare the stored keys in the bucket one by one',
          'Return the value on a match, or None if none matched',
        ], explain: 'Calculate, jump, compare stored keys, then answer. The comparison step is what keeps colliding keys apart.' },
        { t: 'multi', who: 'grant', prompt: 'Select the **limits** of hashing.', options: [
          'It cannot support range scans',
          'It cannot produce sorted output',
          'Crowded buckets mean more searching',
          'It cannot do exact-match lookups',
          'A growing table may need resizing and remapping',
        ], answer: [0, 1, 2, 4], explain: 'Exact match is hashing’s strength, not a limit. The other four are the lesson’s limits.' },
        { t: 'narrate', text: 'The pedestal door swings open. Vane lunges, but the Order’s lock demands a comparison of stored keys, and his guessed value fails. Roots drop across his path.' },
        { t: 'say', who: 'vane', text: 'A good hash function should have sent me to the right door. Next time I will brute-force every bucket.' },
        { t: 'say', who: 'archivist', text: 'The last fragment is yours, Seeker. Six realms of understanding behind you. The Codex now points to two rope bridges strung high in the Peruvian Andes.' },
        { t: 'say', who: 'juno', text: 'Pack warm. Thin air, fog and a drop you do not want to think about. Rook, they will need your steadiest hands.' },
      ],
    },
  ],
}
export default level
