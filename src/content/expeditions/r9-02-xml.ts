import type { Level, TableData } from '../../expedition/types'

const SNIPPETS: TableData = {
  caption: 'Seven scrolls from the tower door',
  head: ['scroll'],
  rows: [
    ['<a x="1"><b>Hi</b></a>'],
    ['<a><b>Hi</a></b>'],
    ['<a x=1/>'],
    ["<a x='1' y=\"2\"/>"],
    ['<a>5 < 6</a>'],
    ['<a/><b/>'],
    ['<Book>Hi</book>'],
  ],
}

const PEOPLE: TableData = {
  caption: 'The family scroll',
  head: ['id', 'name'],
  rows: [
    ['o555', 'Jane'],
    ['o456', 'Mary'],
    ['o123', 'John'],
  ],
}

const BOOKLIST = `<BOOKLIST>
  <BOOK genre="Science" format="Hardcover">
    <AUTHOR><FIRSTNAME>Richard</FIRSTNAME><LASTNAME>Feynman</LASTNAME></AUTHOR>
    <TITLE>The Character of Physical Law</TITLE>
    <PUBLISHED>1980</PUBLISHED>
  </BOOK>
  <BOOK genre="Science" format="Paperback">
    <AUTHOR><FIRSTNAME>Carl</FIRSTNAME><LASTNAME>Sagan</LASTNAME></AUTHOR>
    <TITLE>Cosmos</TITLE>
    <PUBLISHED>1980</PUBLISHED>
  </BOOK>
</BOOKLIST>`

const level: Level = {
  id: 'x-r9-xml', realm: 'r9', order: 2, lesson: 'r9-xml', topic: 'xml-basics',
  title: 'XML syntax',
  summary: 'Tags, elements, attributes, entities, well-formed versus valid, grouped versus intermixed relational data, and ID/IDREF references.',
  sublevels: [
    {
      id: 'r9-2-1', title: 'Anatomy of a Scroll', goal: 'Name the parts of an XML document and read its nesting', scene: 'tower',
      beats: [
        { t: 'scene', scene: 'tower', caption: 'THE TOWER OF TAGS, MESOPOTAMIA, IRAQ' },
        { t: 'narrate', text: 'Last time you met data with no fixed shape. Here the Order gave shape to the shapeless: the tower is built from nested chambers, like the clay tablets of Sumer sealed inside clay envelopes.' },
        { t: 'say', who: 'juno', text: 'Rook, you are standing where scribes pressed reed styluses into clay around 3000 BC. Cuneiform was the first tagged data. Ur is a short drive south of here.' },
        { t: 'say', who: 'grant', text: 'The door speaks XML. Every chamber opens with a start tag and closes with its matching end tag. Learn the vocabulary first.' },
        { t: 'journal', title: 'XML terminology', md: `
## Terminology
- **Tags**: a start tag \`<book>\` and an end tag \`</book>\`.
- **Element**: everything from an opening tag to its matching closing tag. Elements **nest**.
- **Empty element**: \`<red></red>\`, abbreviated **\`<red/>\`**.
- **Attribute**: \`name='value'\` inside the start tag. An element has zero or more; values go in \`"\` or \`'\` quotes; attributes are separated by white space, and white space around \`=\` is allowed.
- An **XML document** has **a single root element**.

:::def
**Well-formed**: matching, properly nested tags (plus one root, quoted attributes...).
**Valid**: well-formed **and conforms to a schema** (a DTD or XML Schema).
:::
` },
        { t: 'show', who: 'grant', text: 'The lecture’s book list. Note the declaration on top and the single root.', visual: { kind: 'code', lang: 'xml', code: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<BOOKLIST>
  <BOOK genre="Science" format="Hardcover">
    <AUTHOR><FIRSTNAME>Richard</FIRSTNAME><LASTNAME>Feynman</LASTNAME></AUTHOR>
    <TITLE>The Character of Physical Law</TITLE>
    <PUBLISHED>1980</PUBLISHED>
  </BOOK>
</BOOKLIST>` } },
        { t: 'journal', title: 'The prolog and standalone', md: `
\`\`\`xml
<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
\`\`\`

The first line is the **XML declaration**: version, character encoding, and **standalone**. **standalone="yes"** means *no external DTD is specified*.

:::tip
Everything after the declaration sits inside one root, here \`<BOOKLIST>\`. Think of it as the outer wall of the tower.
:::
` },
        { t: 'match', who: 'grant', prompt: 'Match each term to its example.', pairs: [
          ['Start tag', '<book>'],
          ['End tag', '</book>'],
          ['Empty element', '<red/>'],
          ['Attribute', 'genre="Science"'],
        ], explain: 'Start and end tags bracket an element; <red/> abbreviates <red></red>; an attribute is name="value" inside the start tag.' },
        { t: 'order', who: 'archivist', prompt: 'Seeker, arrange the lines of this scroll in the order the tower reads them.', items: [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<BOOKLIST>',
          '<BOOK genre="Science">',
          '</BOOK>',
          '</BOOKLIST>',
        ], explain: 'The declaration comes first, then the root opens, the child opens and closes, and the root closes last. Tags nest like chambers: last opened, first closed.' },
        { t: 'num', who: 'juno', prompt: 'Count the **elements** (not attributes) in the lecture’s book list: BOOKLIST, BOOK, AUTHOR, FIRSTNAME, LASTNAME, TITLE, PUBLISHED. How many?', answer: 7, explain: 'Seven elements. genre and format are attributes of BOOK, not elements.' },
        { t: 'say', who: 'grant', text: 'Nesting is a tree, so we can climb it with a path. A slash steps into a child, and a double slash searches at any depth.' },
        { t: 'xpath', who: 'juno', prompt: 'Two books sit in this scroll. Type an XPath that selects **every LASTNAME** element.', doc: BOOKLIST, solution: '//LASTNAME', explain: '//LASTNAME finds LASTNAME at any depth. /BOOKLIST/BOOK/AUTHOR/LASTNAME selects the same two nodes.' },
        { t: 'choice', who: 'archivist', prompt: 'What does standalone="yes" in the declaration mean?', options: [
          { text: 'No external DTD is specified', correct: true, reply: 'Correct, Seeker. The document stands alone.' },
          { text: 'The document has no root element', reply: 'Every XML document has exactly one root. Standalone says nothing about it.' },
          { text: 'The document is valid', reply: 'Validity needs a schema. Standalone says there is no external one.' },
          { text: 'The document contains no attributes', reply: 'Attributes are unrelated to this setting.' },
        ] },
        { t: 'relic', title: 'XML 1.0 becomes a W3C Recommendation', year: '1998', text: 'On **10 February 1998** the World Wide Web Consortium published **XML 1.0** as a W3C Recommendation: a simplified descendant of SGML, designed so that documents describe their own structure with tags.' },
        { t: 'say', who: 'grant', text: 'Exam tip: examiners love “is this document well-formed?”. Inspect the root, the nesting and the quotes, in that order.' },
      ],
    },
    {
      id: 'r9-2-2', title: 'The Seal of Well-Formedness', goal: 'Apply the well-formed rules, entities and the well-formed versus valid distinction', scene: 'tower',
      beats: [
        { t: 'scene', scene: 'tower', caption: 'THE SEALED CHAMBER, MIDDLE FLOORS' },
        { t: 'narrate', text: 'Babylon’s great ziggurat, Etemenanki, is long gone, but its lesson survives: a tower stands only if every level rests exactly on the one below. This tower rejects any scroll with a crooked tag.' },
        { t: 'say', who: 'vane', text: 'Rook. Delightful. Tags are just decoration, surely? Browsers forgive sloppy HTML. I forged a scroll that closes its tags in whatever order amuses me.' },
        { t: 'say', who: 'juno', text: 'The door just flashed red. “Parse error.” Silas, XML is not HTML. It does not forgive.' },
        { t: 'journal', title: 'Rules that trip people up', md: `
## Rules that trip people up
- XML is **case and space sensitive**: \`<Book> ... </book>\` is **not** well-formed.
- Data must not contain raw \`<\` or \`>\`. Use entities: **\`&lt;\` \`&gt;\` \`&amp;\` \`&quot;\` \`&apos;\`**.
- Comments: \`<!-- comment -->\`.
- XML has one basic type: **text (PCDATA, parsed character data)**. \`<year>1935</year>\` is still text.
- Between tags you can put data, more elements, or a mixture.

| Character | Entity |
|---|---|
| < | \`&lt;\` |
| > | \`&gt;\` |
| & | \`&amp;\` |
| " | \`&quot;\` |
| ' | \`&apos;\` |

:::warn
Interleaved tags such as \`<a><b></a></b>\` and two roots such as \`<a/><b/>\` are both ill-formed.
:::
` },
        { t: 'journal', title: 'Well-formed versus valid', md: `
:::key
**Well-formed** is about syntax: one root, matching and properly nested tags, quoted attribute values, case-correct names.
**Valid** means well-formed **and** conforming to a schema (DTD or XML Schema). Every valid document is well-formed, but not the reverse.
:::

:::exam
Typical question: “Which document is well-formed?” Watch for crossed tags, mismatched case, two roots and unquoted attribute values.
:::
` },
        { t: 'pick', who: 'grant', prompt: 'Vane laid seven scrolls at the door. Click the ones that are **well-formed**.', table: SNIPPETS, mode: 'rows', answer: [0, 3], explain: 'Scrolls 1 and 4 have one root, proper nesting and quoted attributes (single or double quotes are both fine). Scroll 2 crosses its tags, scroll 3 leaves the attribute unquoted, scroll 5 has a raw <, scroll 6 has two roots, scroll 7 mismatches case.' },
        { t: 'say', who: 'vane', text: 'Fine, but a human can read <Book>Hi</book> perfectly well. The tower is being pedantic.' },
        { t: 'choice', who: 'archivist', prompt: 'Why does the tower reject `<Book>Hi</book>`?', options: [
          { text: 'XML is case sensitive, so the end tag does not match the start tag', correct: true, reply: 'Indeed, Seeker. Book and book are different names, so the element is never closed.' },
          { text: 'Element names must be lower case', reply: 'Upper case names are fine, as BOOKLIST shows. The two tags simply must match exactly.' },
          { text: 'Because the element has no attributes', reply: 'Attributes are optional: an element may have zero or more.' },
          { text: 'Because the text Hi is not a number', reply: 'All XML data is text. Nothing here needs a number.' },
        ] },
        { t: 'fill', who: 'juno', prompt: 'A company name in the text must read “AT&T”. Which **entity** do you write inside XML text to represent the ampersand character?', accept: ['&amp;', '&amp'], placeholder: 'entity', explain: '& is written &amp;. The other four are &lt; &gt; &quot; and &apos;.' },
        { t: 'sort', who: 'grant', prompt: 'Sort each requirement: is it needed for **well-formedness**, or only for **validity**?', bins: ['Well-formed requirement', 'Validity only (needs a schema)'], items: [
          { text: 'A single root element', bin: 0 },
          { text: 'Tags properly nested', bin: 0 },
          { text: 'Attribute values quoted', bin: 0 },
          { text: 'Start and end tag names match in case', bin: 0 },
          { text: 'Child elements appear in the order the DTD declares', bin: 1 },
          { text: 'Every attribute the schema requires is present', bin: 1 },
        ], explain: 'Well-formedness is purely syntactic. Anything that refers to a DTD or XML Schema is a validity rule.' },
        { t: 'choice', who: 'vane', prompt: 'Silas insists `<year>1935</year>` stores an integer. What is it, in basic XML?', options: [
          { text: 'Text (PCDATA, parsed character data)', correct: true, reply: 'Vane scowls. XML has one basic type, text. Typing needs a schema.' },
          { text: 'An integer', reply: 'Silas is wrong again. Without a schema the content is just text.' },
          { text: 'A date', reply: 'Nothing marks it as a date. It is simply characters.' },
          { text: 'An attribute', reply: 'It is element content between tags, not an attribute inside a start tag.' },
        ] },
        { t: 'say', who: 'grant', text: 'Well-formed is the seal. Valid is the lock behind it. Remember: a valid document is always well-formed, never the other way round.' },
      ],
    },
    {
      id: 'r9-2-3', title: 'Chambers and Threads', goal: 'Represent relational data and use ID/IDREF references', scene: 'tower', topic: 'xml-basics',
      beats: [
        { t: 'scene', scene: 'tower', caption: 'THE UPPER ARCHIVE, TOP OF THE TOWER' },
        { t: 'narrate', text: 'At the summit, rows of chambers hold data once kept in tables. Sumerian temple clerks ledgered grain and sheep on tablets in neat columns. The Order moved that ledger into tags.' },
        { t: 'say', who: 'grant', text: 'Relational data can be written in XML in two layouts. The door will ask which is which.' },
        { t: 'journal', title: 'Two ways to represent relational data', md: `
## Representing relational data: two ways
- **Intermixed**: \`<db>\` holds \`<project>\` and \`<employee>\` elements interleaved.
- **Grouped**: \`<db><projects>...</projects><employees>...</employees></db>\`, with employees following projects.

\`\`\`xml
<!-- grouped -->
<db>
  <projects><project/><project/></projects>
  <employees><employee/><employee/></employees>
</db>
\`\`\`
` },
        { t: 'choice', who: 'juno', prompt: '`<db><project/><employee/><project/><employee/></db>` is which layout?', options: [
          { text: 'Intermixed', correct: true, reply: 'Yes. Projects and employees are interleaved directly under db.' },
          { text: 'Grouped', reply: 'Grouped would wrap them in <projects> and <employees> containers, projects first.' },
          { text: 'Ill-formed', reply: 'It has one root and proper nesting, so it is well-formed.' },
        ] },
        { t: 'say', who: 'grant', text: 'Trees only nest. To link people across the tree you need object ids and references.' },
        { t: 'journal', title: 'Object ids and references', md: `
## Object ids and references
\`\`\`xml
<person id="o555"><name>Jane</name></person>
<person id="o456"><name>Mary</name><children idref="o123 o555"/></person>
<person id="o123" mother="o456"><name>John</name></person>
\`\`\`

When a DTD declares them as **ID** and **IDREF/IDREFS** attributes, ids **identify objects uniquely** and references create relationships, so the document becomes a **graph**, not just a tree.

:::warn
An attribute merely *named* idref has no reference meaning without that declaration. A list of references such as \`"o123 o555"\` needs **IDREFS**. XPath child steps follow nesting, not references.
:::
` },
        { t: 'multi', who: 'archivist', prompt: 'Seeker, select **every true** statement about ID and IDREF.', options: [
          'ID values identify objects uniquely',
          'IDREFS can hold a list of references',
          'An attribute merely named idref creates a reference even with no declaration',
          'An XPath child step (/) follows idref references',
          'References turn the document from a strict tree into a graph',
          'idref="o123 o555" is valid for a single-valued IDREF attribute',
        ], answer: [0, 1, 4], explain: 'IDs identify, IDREFS lists references, and references make a graph. The name alone means nothing without a DTD declaration, child steps follow nesting, and a list needs IDREFS rather than IDREF.' },
        { t: 'pick', who: 'juno', prompt: 'Mary’s element says children idref="o123 o555". Click the people she points to.', table: PEOPLE, mode: 'rows', answer: [0, 2], explain: 'o123 is John and o555 is Jane. Mary herself is o456.' },
        { t: 'choice', who: 'vane', prompt: 'John has mother="o456". Vane says that is just a string. If declared as IDREF, who is John’s mother?', options: [
          { text: 'Mary (o456)', correct: true, reply: 'Vane grumbles. Declared as an IDREF, the value points to the person whose ID is o456.' },
          { text: 'Jane (o555)', reply: 'o555 is Jane, whom Mary lists as a child. It is not o456.' },
          { text: 'Nobody: references are never meaningful', reply: 'ID and IDREF carry semantic significance when a DTD declares them.' },
        ] },
        { t: 'say', who: 'juno', text: 'Chimes of the summit bell. Another fragment of the Codex is loose, Rook, but the lock behind it checks scrolls against a blueprint.' },
        { t: 'say', who: 'archivist', text: 'Well-formed scrolls pass the seal, Seeker. Only valid ones pass the next gate: the DTD, which dictates which tags may exist at all.' },
        { t: 'say', who: 'grant', text: 'Next stop: DTDs and validity. Bring a sharp pencil.' },
      ],
    },
  ],
}
export default level
