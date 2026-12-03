import type { Level, TableData } from '../../expedition/types'

const BOOK: TableData = {
  caption: 'Book (5 rows, illustrative values)',
  head: ['BookId', 'BookName', 'Edition'],
  rows: [
    [1, 'Database Systems', 3],
    [2, 'SQL Basics', 1],
    [3, 'Data Modelling', 2],
    [4, 'Query Tuning', 1],
    [5, 'Index Structures', 4],
  ],
}

const LOAN: TableData = {
  caption: 'Loan (10 rows, illustrative values)',
  head: ['LoanId', 'MemberId', 'BookId', 'DateOut'],
  rows: [
    ['L1', 'M1', 1, '27-10-2005'],
    ['L2', 'M2', 2, '27-10-2005'],
    ['L3', 'M3', 1, '28-10-2005'],
    ['L4', 'M1', 3, '27-10-2005'],
    ['L5', 'M4', 4, '29-10-2005'],
    ['L6', 'M5', 5, '27-10-2005'],
    ['L7', 'M2', 3, '30-10-2005'],
    ['L8', 'M3', 2, '01-11-2005'],
    ['L9', 'M4', 5, '27-10-2005'],
    ['L10', 'M5', 4, '02-11-2005'],
  ],
}

const level: Level = {
  id: 'x-r5-joins', realm: 'r5', order: 4, lesson: 'r5-joins', topic: 'nested-loop',
  title: 'Join access methods',
  summary: 'Nested loop, index and hash joins on the Book and Loan example: the algorithms, the work each one does, and when each is the right choice.',
  sublevels: [
    {
      id: 'r5-4-1', title: 'The Grinding Gear', goal: 'Run a nested loop join and count its comparisons', scene: 'observatory', topic: 'nested-loop',
      beats: [
        { t: 'scene', scene: 'observatory', caption: 'PRAGUE, OLD TOWN SQUARE. 23:40, TWENTY MINUTES TO MIDNIGHT' },
        { t: 'narrate', text: 'The astronomical clock has hung on the tower since 1410. Tonight its apostles stand frozen in their windows. The final fragment sits behind the last gear: the join.' },
        { t: 'say', who: 'grant', text: 'You have costed scans, trees and indexes. Now two tables must be combined, and there is more than one way to do it. Pick well, Rook.' },
        { t: 'say', who: 'juno', text: 'The gear plate says the Library database is stuck. Book has 5 rows, Loan has 10. We need the books borrowed on 27 October 2005. Five of the ten loans.' },
        { t: 'journal', title: 'Four join access methods', md: `
**Access cost** is the time taken to retrieve the required data from disk, and it depends on the method used.

| Method | Main strategy |
|---|---|
| **Nested loop join** | Repeatedly scan the inner input |
| **Index join** | Use an index to find matching inner rows |
| **Hash join** | Build and probe a hash table |
| Sort-merge join | Merge inputs ordered on the join key |

Running example (Library DB): **Book(BookId, BookName, Edition)** has 5 rows and **Loan(LoanId, MemberId, BookId, DateOut, DateDue, DateReturned)** has 10 rows. Query: the books borrowed on **27 October 2005**.
` },
        { t: 'show', who: 'juno', text: 'First table on the gear plate: Book, with 5 rows.', visual: { kind: 'table', table: BOOK } },
        { t: 'show', who: 'juno', text: 'Second table: Loan, with 10 rows. It shows only the columns we need, and the loan dates are illustrative.', visual: { kind: 'table', table: LOAN, hlRows: [0, 1, 3, 5, 8] } },
        { t: 'choice', who: 'grant', prompt: 'Match the strategy to the name. Which method **repeatedly scans the inner input**?', options: [
          { text: 'Nested loop join', correct: true, reply: 'Yes. For each outer row, the inner input is scanned again.' },
          { text: 'Index join', reply: 'An index join avoids rescanning: it seeks the matches through an index on the inner table.' },
          { text: 'Hash join', reply: 'A hash join builds a hash table once and probes it, reading each input once.' },
          { text: 'Sort-merge join', reply: 'Sort-merge merges two inputs already ordered on the join key. It does not rescan.' },
        ] },
        { t: 'journal', title: 'Nested loop join (brute force)', md: `
1. Choose an **outer** and an **inner** file.
2. Scan the outer file.
3. For **each** outer row, scan the inner file for matching join values.
4. Concatenate every match with the current outer row.

\`\`\`text
FOR EACH book IN Book                 -- outer: 5 rows
  FOR EACH loan IN Loan               -- inner: restarted for every book
    IF book.BookId = loan.BookId AND loan.DateOut = '27-10-2005'
      OUTPUT book.BookId, book.BookName
\`\`\`

**Work: 5 × 10 = 50 join-predicate comparisons.** Physical disk reads also depend on pages, buffering and caching. The join yields 10 rows before the date filter, and 5 survive.

:::def
**Outer file**: scanned once. **Inner file**: re-scanned for each outer row.
:::
` },
        { t: 'num', who: 'archivist', prompt: 'Book (5 rows) is the **outer** file and Loan (10 rows) the inner. How many join-predicate comparisons does the nested loop make, Seeker?', answer: 50, unit: 'comparisons', explain: '5 outer rows × 10 inner rows = 50. The inner file restarts for every outer row.' },
        { t: 'say', who: 'vane', text: 'Ha! Fifty comparisons for five answers. Surely the join is simply a lookup, and a lookup of nothing is NULL. Stop the clock, Seeker.' },
        { t: 'say', who: 'grant', text: 'Silas, a nested loop compares every pair, and a pair that does not match is still a comparison. Rook, can we do better by swapping the roles?' },
        { t: 'journal', title: 'Swap the outer file', md: `
With **Loan as the outer file**, keep only the Loan rows whose DateOut is 27-10-2005, and scan Book only for those: **5 qualifying × 5 = 25** comparisons.

Nested loop works well when:
- **the outer table is small**, or
- **predicates reduce the qualifying outer rows**.

:::exam
Examiners ask: "Under what conditions does nested loop join work well?" Answer: a small outer table, or selective predicates that cut down the outer rows.
:::
` },
        { t: 'pick', who: 'juno', prompt: 'Loan is the outer file. Click the Loan rows that **qualify** (DateOut = 27-10-2005) and so trigger a scan of Book.', table: LOAN, mode: 'rows', answer: [0, 1, 3, 5, 8], explain: 'L1, L2, L4, L6 and L9 are the five loans out on 27-10-2005. Only these cause an inner scan.' },
        { t: 'num', who: 'grant', prompt: 'Loan outer, only the 5 qualifying rows trigger a scan of Book (5 rows). How many comparisons?', answer: 25, unit: 'comparisons', explain: '5 qualifying outer rows × 5 Book rows = 25. Filtering the outer file first halves the work.' },
        { t: 'choice', who: 'grant', prompt: 'Which situation suits a nested loop join best?', options: [
          { text: 'A small outer table, or predicates that leave few qualifying outer rows', correct: true, reply: 'Exactly. The inner file is only rescanned once per qualifying outer row.' },
          { text: 'Two huge inputs with no filters at all', reply: 'Then the inner scan repeats millions of times. That is the nested loop’s worst case.' },
          { text: 'Any case where the inner table is larger than the outer table', reply: 'Size alone does not decide it. What matters is how many outer rows qualify and how costly each inner scan is.' },
        ] },
        { t: 'say', who: 'archivist', text: 'The first gear turns, Seeker. A brass plate rises: "Seek, rather than scan." Proceed to the second gear.' },
      ],
    },
    {
      id: 'r5-4-2', title: 'The Index Escapement', goal: 'Use an index on the inner table to seek matches', scene: 'observatory', topic: 'index-join',
      beats: [
        { t: 'scene', scene: 'observatory', caption: 'THE ORLOJ MECHANISM, 23:48' },
        { t: 'narrate', text: 'Behind the dial, a toothed escapement ticks. Each tooth is labelled with a BookId and points straight to a tiny drawer. Nothing is scanned, only found.' },
        { t: 'say', who: 'juno', text: 'Book is indexed on BookId. That changes who plays inner and who plays outer. Grant, explain before the minute hand reaches the top.' },
        { t: 'journal', title: 'Index join (indexed nested loop)', md: `
If an index exists on the **inner table’s join column**, seek the matches instead of rescanning.

1. The table with the **indexed field is the inner table** (Book, indexed on BookId).
2. Scan the outer table (Loan) once and test DateOut.
3. For each qualifying row, **SEEK** the matching Book row through the index.
4. Output the combined fields.

\`\`\`text
FOR EACH loan IN Loan
  IF loan.DateOut = '27-10-2005' THEN
    book = SEEK(Book, BookId, loan.BookId)
    OUTPUT book.BookId, book.BookName
\`\`\`

Five qualifying Loan rows give **five index lookups**, with no full inner scan.
` },
        { t: 'choice', who: 'grant', prompt: 'With an index on Book.BookId, which table is the **inner** table of the index join?', options: [
          { text: 'Book, the table with the indexed join field', correct: true, reply: 'Yes. The indexed table is the one sought through its index for each qualifying outer row.' },
          { text: 'Loan, because it is larger', reply: 'Size does not decide it. The index sits on Book, so Book is the inner table.' },
          { text: 'Whichever has fewer columns', reply: 'Column count is irrelevant. The indexed join field decides the inner table.' },
          { text: 'Neither; index joins have no inner table', reply: 'They do. The inner table is the one that is looked up. It is just not rescanned.' },
        ] },
        { t: 'order', who: 'archivist', prompt: 'Arrange the steps of the index join in the order the escapement performs them.', items: [
          'Scan the outer table Loan once',
          'Test loan.DateOut = 27-10-2005',
          'For each qualifying row, SEEK Book through the index on BookId',
          'Output the combined book fields',
        ], explain: 'Scan the outer table, filter it, seek the inner table for each survivor, then output. No full scan of the inner table ever happens.' },
        { t: 'num', who: 'juno', prompt: 'How many **index lookups** into Book does the join make for the 27-10-2005 query?', answer: 5, unit: 'seeks', explain: 'One seek per qualifying Loan row, and five of the ten loans qualify.' },
        { t: 'say', who: 'vane', text: 'An index. A directory of values. Once I NULL it, your lookups return nothing. Elegant, no?' },
        { t: 'say', who: 'grant', text: 'Nulling the index only means falling back to scanning, Silas. Slower, never wrong. The query still has to give the same answer.' },
        { t: 'journal', title: 'When an index join works well', md: `
An index join is attractive when:
- an **index exists on the inner table’s join column**, and
- **few outer rows qualify**, so there are only a few seeks.

If most outer rows qualify, many seeks may cost more than a single hash-join pass. Compare the two before choosing.

:::exam
State the condition explicitly: "index on the inner table’s join column and few outer rows qualify". Mentioning the indexed table is the inner one earns a mark.
:::
` },
        { t: 'multi', who: 'grant', prompt: 'Which statements about the index join on Book and Loan are **true**?', options: [
          'Loan is scanned once as the outer table',
          'Book is rescanned fully for every loan',
          'Book is probed through its index for each qualifying loan',
          'It needs a hash table in memory',
        ], answer: [0, 2], explain: 'Loan is the outer table, scanned once. Book is the inner table, reached by seeking through its index. A full inner rescan belongs to nested loop and a hash table to hash join.' },
        { t: 'sql', who: 'juno', prompt: 'A SQL join is the declarative cousin of these algorithms. List the **propertyNo and city** (of the branch) for every property in PropertyForRent with **rent above 400**. The join is written for you.', dataset: 'dreamhome',
          starter: 'SELECT p.propertyNo, b.city\nFROM PropertyForRent p JOIN Branch b ON p.branchNo = b.branchNo\nWHERE ',
          solution: 'SELECT p.propertyNo, b.city FROM PropertyForRent p JOIN Branch b ON p.branchNo = b.branchNo WHERE p.rent > 400;',
          hint: 'Finish with p.rent > 400.',
          explain: 'The optimizer, not the SQL, chooses between nested loop, index and hash join. You state the match on branchNo and the filter; it picks the cheapest access method.' },
        { t: 'say', who: 'archivist', text: 'The escapement clicks. A second plate: "When no index exists, hash." One gear remains, Seeker.' },
      ],
    },
    {
      id: 'r5-4-3', title: 'The Hash Gear and Midnight', goal: 'Build and probe a hash table and choose the right join', scene: 'observatory', topic: 'hash-join',
      beats: [
        { t: 'scene', scene: 'observatory', caption: 'THE CLOCK TOWER, 23:55. FIVE MINUTES' },
        { t: 'narrate', text: 'The last gear is a drum of numbered buckets. Down in the square the crowd waits for the stroke of midnight, when the apostles should parade. Silas Vane waits too.' },
        { t: 'say', who: 'grant', text: 'No index on the join column, large unsorted inputs. This is where a hash join earns its keep.' },
        { t: 'journal', title: 'Hash join: build and probe', md: `
An in-memory hash join can **read each input once**.

1. **Build phase**: read one input and hash each row’s join value h(key) into a bucket of an in-memory hash table.
2. **Probe phase**: read the other input, hash its join value, search that bucket and **compare the actual join values** (collisions!), outputting every match.

\`\`\`text
CREATE empty hash table H
FOR EACH book IN Book                       -- build
  H[h(book.BookId)].append(book)
FOR EACH loan IN Loan                       -- probe
  IF loan.DateOut = '27-10-2005' THEN
    FOR EACH book IN H[h(loan.BookId)]
      IF book.BookId = loan.BookId THEN OUTPUT book.BookId, book.BookName
DROP H
\`\`\`
` },
        { t: 'order', who: 'archivist', prompt: 'Place the hash join steps in the order the drum performs them.', items: [
          'Create an empty in-memory hash table',
          'Read the build input and hash each join value into a bucket',
          'Read the probe input and hash each join value',
          'Search that bucket and compare the actual join values',
          'Output every match, then drop the table',
        ], explain: 'Build first, then probe. The comparison inside the bucket is needed because different keys can collide into the same bucket.' },
        { t: 'num', who: 'juno', prompt: 'In the hash join each input is read once: Book (5 rows) to build, Loan (10 rows) to probe. How many rows are read in total?', answer: 15, unit: 'rows', explain: '5 + 10 = 15 rows read once each, compared with 50 or 25 comparisons for the nested loops.' },
        { t: 'show', who: 'grant', text: 'Hash the BookIds into 5 buckets with h(k) = k mod 5. Keys 10 and 15 collide in bucket 0, and 12 and 17 in bucket 2. That is why the probe must compare real values.', visual: { kind: 'hash', n: 5, method: 'chaining', keys: [10, 15, 12, 17, 14] } },
        { t: 'slot', who: 'juno', prompt: 'Build with keys 10, 15, 12, 17, 14 using chaining and h(k) = k mod 5. In which bucket does key **17** land?', n: 5, method: 'chaining', keys: [10, 15, 12, 17, 14], key: 17, explain: '17 mod 5 = 2, the same bucket as 12. The probe must compare the actual join values to tell them apart.' },
        { t: 'journal', title: 'Using a hash join well', md: `
- Useful when there is **no suitable index** on the join column. Works well for **large, unsorted inputs**.
- The hash table needs **memory**: **build with the smaller input** when practical, and **filter before building** to store fewer rows.
- If the build table cannot fit in memory, **partition** both inputs and process matching partitions. The extra partition writes and reads add I/O.

:::warn
Do not forget the comparison of actual join values in the bucket. Equal hash values do not mean equal keys.
:::
` },
        { t: 'choice', who: 'grant', prompt: 'Which input should normally be used for the **build** phase?', options: [
          { text: 'The smaller input (after filtering), so the hash table fits in memory', correct: true, reply: 'Yes. A table that fits in memory avoids partitioning and its extra writes and reads.' },
          { text: 'The larger input', reply: 'The big one is more likely to overflow memory. Build small, probe large.' },
          { text: 'The input with an index', reply: 'If a useful index exists, an index join may beat a hash join. It does not decide the build side.' },
          { text: 'It never matters', reply: 'It matters a great deal: the build table must live in memory.' },
        ] },
        { t: 'multi', who: 'juno', prompt: 'The build table is too big for memory. Which statements are **true**?', options: [
          'Partition both inputs and process matching partitions',
          'The partitioning adds extra writes and reads',
          'Filtering before building stores fewer rows',
          'A larger build input always makes the join faster',
        ], answer: [0, 1, 2], explain: 'Partitioning lets the join proceed but costs extra I/O. Filtering early shrinks the table. A larger build input never helps.' },
        { t: 'sort', who: 'grant', prompt: 'Sort each condition into the join method it favours.', bins: ['Nested loop', 'Index join', 'Hash join'], items: [
          { text: 'Small outer table', bin: 0 },
          { text: 'Selective predicates cut the outer rows', bin: 0 },
          { text: 'Index on the inner join column and few qualifying outer rows', bin: 1 },
          { text: 'No useful index and large unsorted inputs', bin: 2 },
          { text: 'Smaller (filtered) input fits in memory', bin: 2 },
        ], explain: 'Nested loop likes small or filtered outer inputs. Index join needs an index on the inner join column. Hash join suits large, unsorted inputs with no index, and enough memory for the smaller one.' },
        { t: 'say', who: 'vane', text: 'Thirty seconds. Whichever you choose, Seeker, I will turn one value to NULL and your join returns nothing. Ten rows join NULL to nothing.' },
        { t: 'say', who: 'grant', text: 'He is right about one thing: NULL never equals anything, so NULL rows do not join. But choosing the method is still up to us. Last question.' },
        { t: 'match', who: 'archivist', prompt: 'Place the correct join method on each plate before the stroke of twelve.', pairs: [
          ['Tiny outer table, no index anywhere', 'Nested loop join'],
          ['Few qualifying outer rows, index on the inner join column', 'Index join'],
          ['Two large unsorted inputs, no useful index, memory for the smaller', 'Hash join'],
        ], explain: 'This is the exam’s standard question: nested loop for small outer, index join for an indexed inner with few outer rows, hash join for large unsorted inputs with enough memory.' },
        { t: 'relic', title: 'The GRACE hash join', year: '1983', text: 'In 1983 Masaru Kitsuregawa, Hidehiko Tanaka and Tohru Moto-oka of the University of Tokyo described the **GRACE** database machine, which joined large relations by hashing them into partitions that fit in memory. The partitioning idea lives on in the hash joins of modern engines.' },
        { t: 'narrate', text: 'The drum locks. Twelve strokes ring over the square. The apostles slide past their windows, and in the skeleton figure’s hand a brass tube drops loose.' },
        { t: 'say', who: 'archivist', text: 'The gears obey you, Seeker. Take the fifth fragment of the Relational Codex. You have mastered the plan. Now to the structure beneath it.' },
        { t: 'say', who: 'juno', text: 'Scanning the fragment. Its map points east, to a temple in the Cambodian jungle, shaped like a tree. Roots, branches and leaves. Pack your boots.' },
        { t: 'say', who: 'grant', text: 'Exam tip: always give the algorithm, the work count and the conditions. That is where the marks are. Good work, Rook.' },
      ],
    },
  ],
}
export default level
