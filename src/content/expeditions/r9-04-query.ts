import type { Level } from '../../expedition/types'

const BIB = `<Bib>
  <book id="b1"><title>Data on the Web</title><publisher>Morgan Kaufmann</publisher></book>
  <paper id="p1"><title>Foundations</title><author><firstname>Serge</firstname><lastname>Abiteboul</lastname></author></paper>
  <paper id="p2"><title>Queries</title><author><firstname>Victor</firstname><lastname>Vianu</lastname></author></paper>
</Bib>`

const NEST = '<root><title>Direct</title><x><title>Nested</title></x></root>'

const PROFILE = `<PROFILE>
  <PHONE>868-555-0101</PHONE>
  <PHONE>868-555-0142</PHONE>
  <LOCATION><CITY>Couva</CITY><STREET>Mount Pleasant Rd</STREET></LOCATION>
  <LOCATION><CITY>Arima</CITY><STREET>Queen St</STREET></LOCATION>
</PROFILE>`

const BOOKS = `<bibliography>
  <book id="b1"><title>Foundations of Databases</title><year>1995</year></book>
  <book id="b2"><title>Data on the Web</title><year>1999</year></book>
  <book id="b3"><title>The Character of Physical Law</title><year>1980</year></book>
</bibliography>`

const BOOKS4 = `<bibliography>
  <book id="b4"><title>Clay Tablet Indexing</title><year>2003</year></book>
  <book id="b1"><title>Foundations of Databases</title><year>1995</year></book>
  <book id="b2"><title>Data on the Web</title><year>1999</year></book>
  <book id="b3"><title>The Character of Physical Law</title><year>1980</year></book>
</bibliography>`

const level: Level = {
  id: 'x-r9-query', realm: 'r9', order: 4, lesson: 'r9-query', topic: 'xpath',
  title: 'Querying XML',
  summary: 'Path expressions on OEM and XML, XPath building blocks (//, predicates, @, text(), positions) and XQuery FLWOR with the lecture’s Bib and bibliography examples.',
  sublevels: [
    {
      id: 'r9-4-1', title: 'Paths Up the Tower', goal: 'Turn OEM path expressions into XPath and use //', scene: 'tower', topic: 'xpath',
      beats: [
        { t: 'scene', scene: 'tower', caption: 'TOWER OF TAGS, SOUTHERN MESOPOTAMIA, IRAQ' },
        { t: 'narrate', text: 'The ziggurat rises in steps of mud brick, much like the stepped temples Sumerian builders raised near Ur more than four thousand years ago. Inside, every chamber is nested in another.' },
        { t: 'say', who: 'grant', text: 'You can already write well-formed XML. Now you must **find** things inside it. Every fragment door here opens with a path, not a password.' },
        { t: 'say', who: 'vane', text: 'Paths? Delightful. I forged a scroll for the tower to read. It will surely accept it. Unclosed tags are merely *modern*.' },
        { t: 'say', who: 'juno', text: 'The tower just spat it out. Ill-formed: a start tag with no matching end tag. Parsers reject that before any query runs.' },
        { t: 'say', who: 'archivist', text: 'Only a scroll that is well formed may be climbed, Seeker. Begin with the paths of the old Bib archive.' },
        { t: 'journal', title: 'Path expressions: OEM to XPath', md: `
## Path expressions
On an OEM instance, the value of a **path expression** is a **set of objects**:

- Bib.paper = {&o12, &o29}
- Bib.book.publisher = {&o51}
- Bib.paper.author.lastname = {&o71, &206}

On the XML tree the same idea is written with slashes, in **XPath**:

| OEM | XPath | Selects |
|---|---|---|
| Bib.paper | **/Bib/paper** | papers p1, p2 |
| Bib.book.publisher | **/Bib/book/publisher** | Morgan Kaufmann |
| Bib.paper.author.lastname | **/Bib/paper/author/lastname** | Abiteboul, Vianu |

:::key
Each step goes from a node to its **children** with that name. A path returns **all** nodes reached, in document order.
:::
` },
        { t: 'match', who: 'juno', prompt: 'Match each OEM path expression to its XPath on the Bib tree.', pairs: [
          ['Bib.paper', '/Bib/paper'],
          ['Bib.book.publisher', '/Bib/book/publisher'],
          ['Bib.paper.author.lastname', '/Bib/paper/author/lastname'],
        ], explain: 'Dots become slashes, and the XPath starts at the root with a leading /.' },
        { t: 'show', who: 'grant', text: 'This is the Bib document you will query: a book and two papers, each node with an id attribute.', visual: { kind: 'code', lang: 'xml', code: BIB } },
        { t: 'xpath', who: 'archivist', prompt: 'Write the XPath that selects the **lastname** of every author of every paper.', doc: BIB, solution: '/Bib/paper/author/lastname',
          explain: 'Child steps from the root: Bib, paper, author, lastname. It returns Abiteboul and Vianu.' },
        { t: 'journal', title: 'The // shortcut', md: `
## Going deep with //
| Path | Meaning |
|---|---|
| /root/title | child steps from the root |
| **//title** | **any** title at **any depth** (descendants) |

A broader path (**//**) can change the answer, not just shorten it. A path that matches nothing returns an **empty sequence**, not an error.

:::exam
Written-exam favourite: "select all titles at any depth" is **//title**. Show that you know /root/title would miss nested ones.
:::
` },
        { t: 'xpath', who: 'grant', prompt: 'In the Bib document, select **every title at any depth** (book and papers alike).', doc: BIB, solution: '//title',
          explain: '//title searches all descendants of the root, so it finds the book title and both paper titles.' },
        { t: 'choice', who: 'grant', prompt: 'In <root><title>Direct</title><x><title>Nested</title></x></root>, what does //title select?', visual: { kind: 'code', lang: 'xml', code: NEST }, options: [
          { text: 'Both Direct and Nested', correct: true, reply: 'Yes. // reaches every title at any depth. /root/title would give only Direct.' },
          { text: 'Only Direct', reply: 'That is what /root/title selects. The double slash searches all descendants.' },
          { text: 'Only Nested', reply: 'The direct child is a title too, and // includes it.' },
          { text: 'Nothing', reply: 'The document does contain titles, so the result is not empty.' },
        ] },
        { t: 'choice', who: 'vane', prompt: 'Vane insists: "A path that matches nothing makes the whole query crash." Correct him.', options: [
          { text: 'No: it simply returns an empty sequence', correct: true, reply: 'Vane: "An empty answer? How very Null of it." Precisely, Silas, and still not a crash.' },
          { text: 'He is right, it raises an error', reply: 'Not so. A path with no matches is a perfectly valid query with an empty result.' },
          { text: 'It returns the root element instead', reply: 'There is no fallback to the root. An empty sequence is returned.' },
        ] },
        { t: 'relic', title: 'XPath 1.0 becomes a W3C Recommendation', year: '1999', text: 'On **16 November 1999** the W3C published **XPath 1.0** as a Recommendation, giving XSLT and later XQuery a common language for addressing parts of an XML document.' },
        { t: 'say', who: 'juno', text: 'First chamber open. Next floor has locks that only open if you filter.' },
      ],
    },
    {
      id: 'r9-4-2', title: 'Predicates and Positions', goal: 'Filter with predicates, attributes, text() and positions', scene: 'tower', topic: 'xpath',
      beats: [
        { t: 'scene', scene: 'tower', caption: 'THE SECOND TERRACE' },
        { t: 'narrate', text: 'Clay tablets line the terrace. Cuneiform, pressed into wet clay in Sumer from around 3400 BCE, was among the first systems of writing. Each tablet here carries a tag that must be matched exactly.' },
        { t: 'journal', title: 'XPath building blocks', md: `
## Filtering and picking
| Path | Meaning |
|---|---|
| /Bib/paper**[@id = "p2"]**/author/lastname | a **predicate** filters; **@** selects an attribute: Vianu |
| /Bib/paper/@id | the attribute values p1, p2 |
| .../lastname/**text()** | the text nodes |
| /PROFILE/PHONE**[2]** | the **second** PHONE child |
| /PROFILE/LOCATION[CITY="Couva"] | LOCATION elements with a matching CITY child |

:::warn
**Positions are 1-based**, not 0-based, and [2] counts only PHONE siblings. /PROFILE/PHONE[2] is the second PHONE child of PROFILE.
:::

:::tip
A predicate in [ ] keeps only the nodes for which it is true. Attributes use @, children use their plain name.
:::
` },
        { t: 'say', who: 'grant', text: 'Tablet p2 holds the answer to the door. Pick it by its **id**, not by its place.' },
        { t: 'xpath', who: 'archivist', prompt: 'Using a predicate on the id attribute, select the **lastname of the author of paper p2**.', doc: BIB, solution: '/Bib/paper[@id="p2"]/author/lastname',
          explain: '/Bib/paper[@id = "p2"]/author/lastname filters papers to p2 and then descends. The answer is Vianu.' },
        { t: 'sort', who: 'juno', prompt: 'Sort each path by **what kind of thing it selects**.', bins: ['Elements', 'Attribute values', 'Text nodes'], items: [
          { text: '/Bib/paper/author', bin: 0 },
          { text: '/Bib/paper/@id', bin: 1 },
          { text: '/Bib/paper/author/lastname/text()', bin: 2 },
          { text: '//title', bin: 0 },
          { text: '/Bib/book/@id', bin: 1 },
        ], explain: 'Plain names select elements, @name selects attribute values, and text() selects the text nodes inside an element.' },
        { t: 'show', who: 'grant', text: 'Here is a small PROFILE document with two phones and two locations.', visual: { kind: 'code', lang: 'xml', code: PROFILE } },
        { t: 'xpath', who: 'juno', prompt: 'Select the **second PHONE** child of PROFILE.', doc: PROFILE, solution: '/PROFILE/PHONE[2]',
          explain: 'Positions are 1-based, so [2] picks 868-555-0142.' },
        { t: 'say', who: 'vane', text: 'Position 2 is the third item, surely. Everyone counts from zero.' },
        { t: 'say', who: 'grant', text: 'Not in XPath, Silas. Positions start at **1**. Write that on your forged scrolls.' },
        { t: 'xpath', who: 'archivist', prompt: 'Select the **LOCATION** elements whose CITY child is Couva.', doc: PROFILE, solution: '/PROFILE/LOCATION[CITY="Couva"]',
          explain: 'The predicate [CITY="Couva"] tests a child element’s value, so only the first LOCATION is kept.' },
        { t: 'say', who: 'juno', text: 'Terrace unlocked. The top chamber wants a real query: loops, filters and constructed answers.' },
      ],
    },
    {
      id: 'r9-4-3', title: 'FLWOR at the Summit', goal: 'Write and trace XQuery FOR, LET, WHERE, ORDER BY, RETURN', scene: 'tower', topic: 'xquery',
      beats: [
        { t: 'scene', scene: 'tower', caption: 'THE SUMMIT SHRINE' },
        { t: 'narrate', text: 'At the top, a shrine where Mesopotamian priests once watched the sky. A tablet reads: *Bind each scroll, test it, and write what remains.*' },
        { t: 'journal', title: 'XQuery: FOR … WHERE … RETURN', md: `
## A first query
\`\`\`xquery
for $b in doc("bibliography.xml")/bibliography/book
where xs:integer($b/year) >= 1999
return <result>{ data($b/title) }</result>
\`\`\`
With books b1 (1995), b2 (1999) and b3 (1980):

- **for** binds **one book at a time** to $b
- **where** filters each binding: 1995 >= 1999 is false, 1999 >= 1999 is true, 1980 is false
- **return** constructs a result for each surviving binding

Output: **&lt;result&gt;Data on the Web&lt;/result&gt;**
` },
        { t: 'journal', title: 'FLWOR in full', md: `
## For, Let, Where, Order by, Return
**FLWOR** adds **let** (bind a value, e.g. \`let $y := xs:integer($b/year)\`) and **order by** (\`order by $y\`):

\`\`\`xquery
for $b in doc("bibliography.xml")/bibliography/book
let $y := xs:integer($b/year)
where $y >= 1999
order by $y
return <title>{ data($b/title) }</title>
\`\`\`

1. **for**
2. **let**
3. **where**
4. **order by**
5. **return**

The query is **read-only**: the input document is unchanged.

:::exam
Trace on b1 (1995), b2 (1999), b3 (1980) and say which bindings pass where. The marks are for: for clause, let/where with numeric conversion, order by + return constructor, correct trace and result.
:::

:::warn
Convert with xs:integer before comparing, or years are compared as text.
:::
` },
        { t: 'order', who: 'grant', prompt: 'Put the FLWOR clauses in the order they must be written.', items: ['for', 'let', 'where', 'order by', 'return'],
          explain: 'For, Let, Where, Order by, Return, which spells FLWOR.' },
        { t: 'choice', who: 'archivist', prompt: 'Books: b1 1995, b2 1999 “Data on the Web”, b3 1980. What does the first query (where year >= 1999, return <result>) produce?', visual: { kind: 'code', lang: 'xml', code: BOOKS }, options: [
          { text: '<result>Data on the Web</result>', correct: true, reply: 'Correct, Seeker. Only b2 satisfies 1999 >= 1999.' },
          { text: 'Three results, one per book', reply: 'for binds three times, but where discards two of the bindings.' },
          { text: '<result>Foundations of Databases</result>', reply: 'b1 is 1995, and 1995 >= 1999 is false.' },
          { text: 'Nothing', reply: 'b2 has year 1999, and 1999 >= 1999 is true, so one result is produced.' },
        ] },
        { t: 'xquery', who: 'juno', prompt: 'Write a query returning, for every book from **1999 onwards**, an element `<result>` holding its title.', doc: BOOKS,
          starter: 'for $b in /bibliography/book\nwhere \nreturn ',
          solution: 'for $b in /bibliography/book where xs:integer($b/year) >= 1999 return <result>{ data($b/title) }</result>',
          explain: 'for binds each book, where compares the year as an integer, and return builds <result>Data on the Web</result>.' },
        { t: 'say', who: 'vane', text: 'Read-only? Then I shall simply delete the books in my query. Oh. It does not allow that.' },
        { t: 'xquery', who: 'grant', prompt: 'Return the titles of books from **1999 onwards**, ordered by year, each in a `<title>` element. Use let to hold the integer year.', doc: BOOKS4,
          starter: 'for $b in /bibliography/book\nlet $y := \nwhere \norder by \nreturn ',
          solution: 'for $b in /bibliography/book let $y := xs:integer($b/year) where $y >= 1999 order by $y return <title>{ data($b/title) }</title>',
          explain: 'let binds the integer year, where keeps 1999 and 2003, order by $y puts Data on the Web before Clay Tablet Indexing, and return builds the title elements.' },
        { t: 'say', who: 'archivist', text: 'The shrine opens, Seeker. The fragment is yours. Another voice now stirs across the plains, from a tongue of fire and records.' },
        { t: 'say', who: 'juno', text: 'Heads up: the next signal comes from Oracle country. XML inside a relational database. Vane is already there, and he is bluffing.' },
      ],
    },
  ],
}
export default level
