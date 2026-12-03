import type { Level } from '../../expedition/types'

const BOOK_DTD = `<!ELEMENT Book (title, author*) >
<!ELEMENT title (#PCDATA)>
<!ELEMENT author (name, address, age?)>
<!ATTLIST Book id  ID    #REQUIRED>
<!ATTLIST Book pub IDREF #IMPLIED>`

const ADDRESSBOOK_DTD = `<!DOCTYPE addressbook [
  <!ELEMENT addressbook (person*)>
  <!ELEMENT person (name, greet?, address*, (fax | tel)*, email*)>
  <!ELEMENT name (#PCDATA)>   <!ELEMENT greet (#PCDATA)>  <!ELEMENT address (#PCDATA)>
  <!ELEMENT tel (#PCDATA)>    <!ELEMENT fax (#PCDATA)>    <!ELEMENT email (#PCDATA)>
]>`

const ADDRESSBOOK_DOC = `<addressbook>
  <person>
    <name>Enheduanna</name>
    <greet>Peace</greet>
    <address>Ur Temple Row</address>
    <tel>555-0101</tel>
    <email>en@ur.example</email>
  </person>
  <person>
    <name>Ashurbanipal</name>
    <address>Nineveh Library</address>
    <address>Hall of Tablets</address>
    <fax>555-0202</fax>
    <tel>555-0203</tel>
  </person>
  <person>
    <name>Gudea</name>
    <email>gudea@lagash.example</email>
  </person>
</addressbook>`

const level: Level = {
  id: 'x-r9-dtd', realm: 'r9', order: 3, lesson: 'r9-dtd', topic: 'dtd',
  title: 'DTDs: the tower’s grammar',
  summary: 'DTD element declarations and content regular expressions, ATTLIST types and flags, the Basket and address-book examples, and well-formed versus valid.',
  sublevels: [
    {
      id: 'r9-3-1', title: 'The Gate Grammar', goal: 'Read !ELEMENT declarations and their regular expressions', scene: 'tower',
      beats: [
        { t: 'scene', scene: 'tower', caption: 'THE TOWER OF TAGS · MESOPOTAMIA, IRAQ · DUSK' },
        { t: 'narrate', text: 'A stepped ziggurat of baked brick rises from the plain between the Tigris and Euphrates. Its doorway is carved with nested chambers, each inside the last.' },
        { t: 'say', who: 'juno', text: 'Good news: the last gate taught you well-formedness, so every tag you write now nests and closes. Bad news: well-formed only gets you to the door.' },
        { t: 'say', who: 'grant', text: 'Sumer gave the world clay tablets with strict layouts, and scribes who checked them. A DTD is that scribe for XML: a grammar that says which elements may appear, and where.' },
        { t: 'journal', title: 'Document Type Definitions', md: `
## What a DTD is
A **DTD** (Document Type Definition) is *sort of like a schema, but not really*: a **BNF-style grammar**, inherited from **SGML**, that constrains the **element structure and content** of an XML document.

\`\`\`dtd
${BOOK_DTD}
\`\`\`

Read it as: a Book holds a title followed by zero or more authors; a title is text; an author holds a name, an address and an optional age. The two \`!ATTLIST\` lines give Book attributes.

:::def
**Valid** means the document obeys its DTD. **Well-formed** only means the syntax is correct. A document can be well-formed without being valid, never the reverse.
:::
` },
        { t: 'journal', title: '!ELEMENT content types', md: `
## The four kinds of content
| Content | Meaning |
|---|---|
| **Other elements** | A regular expression over child element names |
| **#PCDATA** | Parsed character data: plain text only |
| **EMPTY** | No content at all (such as \`<Cherry flavor='good'/>\`) |
| **ANY** | Any mix of declared elements and text, in any order |

:::warn
ANY is not a free-for-all. The children inside it must **still be declared** and are validated against their own declarations.
:::

## The regular expressions
| Expression | Meaning |
|---|---|
| A | the tag A occurs |
| e1, e2 | e1 followed by e2 |
| e* | 0 or more occurrences |
| e? | optional: 0 or 1 |
| e+ | 1 or more |
| e1 \\| e2 | either e1 or e2 |
| (e) | grouping |

:::tip
The comma means **order matters**. The bar means **choice**. Only * and + allow repetition.
:::
` },
        { t: 'match', who: 'archivist', prompt: 'The door-wardens speak in regular expressions. Match each DTD expression to its meaning.', pairs: [
          ['e*', 'zero or more'], ['e+', 'one or more'], ['e?', 'zero or one (optional)'], ['e1 | e2', 'either e1 or e2'], ['e1, e2', 'e1 followed by e2'],
        ], explain: 'These are the seven-symbol regular expressions of the lecture. Star allows none, plus demands at least one, question mark makes it optional.' },
        { t: 'say', who: 'grant', text: 'Exam habit: when a question says "at least one", reach for +. "Any number, including none" is *. "At most one" is ?.' },
        { t: 'match', who: 'archivist', prompt: 'Seeker, name the content type that each declaration uses.', pairs: [
          ['<!ELEMENT title (#PCDATA)>', 'text only'],
          ['<!ELEMENT Cherry EMPTY>', 'no content at all'],
          ['<!ELEMENT Book (title, author*)>', 'a regular expression of child elements'],
          ['<!ELEMENT note ANY>', 'any mix of declared elements and text'],
        ], explain: '#PCDATA is text, EMPTY is nothing, a parenthesised expression lists child elements, and ANY allows any mix of declared elements and text.' },
        { t: 'choice', who: 'juno', prompt: 'Element note is declared ANY. I slip an undeclared <zzz/> inside it. What does the validator do?', options: [
          { text: 'Rejects it: the children of ANY must still be declared and are validated', correct: true, reply: 'Right. ANY relaxes the order and mix, not the requirement that every element used has a declaration.' },
          { text: 'Accepts it: ANY means literally anything', reply: 'Tempting, but no. Any mix of declared elements and text. An undeclared zzz is invalid.' },
          { text: 'Accepts it, but only because zzz is empty', reply: 'Emptiness does not matter. An element with no declaration is invalid wherever it appears.' },
          { text: 'It is a well-formedness error', reply: 'The syntax is fine, so the document is well-formed. It is validity that fails.' },
        ] },
        { t: 'say', who: 'vane', text: 'Chambers, regular expressions... why not let every tag hold anything? Fewer rules means fewer errors. Or better, empty everything. NULL is so tidy.' },
        { t: 'say', who: 'rook', text: 'ANY still needs declared children, Vane. Rules do not disappear because you are fond of nothing.' },
        { t: 'choice', who: 'grant', prompt: 'Book is declared (title, author*). Which phrase describes the **author** part?', options: [
          { text: 'Zero or more authors, after the title', correct: true, reply: 'Yes. The comma puts title first; the star lets authors number zero, one or many.' },
          { text: 'One or more authors, after the title', reply: 'That would be author+. A star permits zero.' },
          { text: 'Either a title or authors', reply: 'That would be the bar: (title | author*). The comma means both, in sequence.' },
          { text: 'Authors first, then the title', reply: 'The comma fixes the order as written: title, then authors.' },
        ] },
        { t: 'say', who: 'archivist', text: 'The first gate opens, Seeker. But the next hall asks about attributes.' },
      ],
    },
    {
      id: 'r9-3-2', title: 'Attributes and the Basket', goal: 'Use !ATTLIST and judge documents as not well-formed, invalid or valid', scene: 'tower',
      beats: [
        { t: 'scene', scene: 'tower', caption: 'THE SECOND TERRACE · LAMPS OF BITUMEN' },
        { t: 'narrate', text: 'On the terrace a basket of clay fruit sits on an altar. Tablets beside it carry the rules. Ur-Nammu raised the great ziggurat of Ur four thousand years ago, and the scribes there loved a good checklist.' },
        { t: 'journal', title: '!ATTLIST', md: `
## Declaring attributes
Each \`!ATTLIST\` gives: the **element**, the **attribute**, its **type** (CDATA, ID, IDREF, ...) and a **flag or default**.

\`\`\`dtd
<!ATTLIST Book id  ID    #REQUIRED>
<!ATTLIST Book pub IDREF #IMPLIED>
\`\`\`

| Flag | Meaning |
|---|---|
| **#REQUIRED** | The attribute **must** appear |
| **#IMPLIED** | The attribute may be omitted |
| a default value | Used when the attribute is absent, e.g. \`'Florida'\` |

Types you will meet: **CDATA** (any text), **ID** (a unique identifier) and **IDREF** (a reference to an ID elsewhere).

:::exam
A missing #REQUIRED attribute makes a document **invalid**, not ill-formed. Check attributes as well as element order when you judge validity.
:::
` },
        { t: 'fill', who: 'grant', prompt: 'Book needs an id on every instance, with no exceptions. Which flag in the ATTLIST enforces that? (Type it with the #.)', accept: ['#REQUIRED', '#required', 'REQUIRED'], placeholder: '#...', explain: '#REQUIRED means the attribute must appear. #IMPLIED would make it optional.' },
        { t: 'choice', who: 'grant', prompt: 'Using the Book DTD from the first gate (Book needs a required id), which document is **valid**?', options: [
          { text: '<Book id="b1"><title>Enuma Elish</title></Book>', correct: true, reply: 'Yes. Title comes first, zero authors is allowed by author*, and the required id is present.' },
          { text: '<Book><title>Enuma Elish</title></Book>', reply: 'Well-formed, but the #REQUIRED id attribute is missing, so it is invalid.' },
          { text: '<Book id="b1"/>', reply: 'The title is mandatory. Only authors carry the star. Invalid.' },
          { text: '<Book id="b1"><author/><title>Enuma Elish</title></Book>', reply: 'Order matters: title must come before authors, and an author needs name and address anyway. Invalid.' },
        ] },
        { t: 'journal', title: 'The Basket example', md: `
## A basket on the altar
\`\`\`dtd
<!ELEMENT Basket (Cherry+, (Apple | Orange)*) >
<!ELEMENT Cherry EMPTY>   <!ATTLIST Cherry flavor CDATA #REQUIRED>
<!ELEMENT Apple  EMPTY>   <!ATTLIST Apple  color  CDATA #REQUIRED>
<!ELEMENT Orange EMPTY>   <!ATTLIST Orange location CDATA 'Florida'>
\`\`\`

A basket needs **at least one Cherry first**, then any mix of Apples and Oranges. Each Cherry needs a flavor, each Apple needs a color, and an Orange without a location gets the default **Florida**.

\`\`\`xml
<Basket><Apple/><Cherry flavor='good'/><Orange/></Basket>
\`\`\`
This is **well-formed but invalid**: it starts with an Apple, and the Apple has no color.

## Three verdicts (DTD: Basket (Cherry+))
| Document | Verdict |
|---|---|
| \`<basket><Cherry flavor=good></Basket>\` | **Not well-formed** (case mismatch, unquoted value, unclosed Cherry) |
| \`<Job><Location>Home</Location></Job>\` | **Well-formed but invalid** |
| \`<Basket><Cherry flavor='good'/></Basket>\` | **Well-formed and valid** |

:::key
Always test in this order: first **well-formed?** If not, stop. Then **valid?** against the DTD.
:::
` },
        { t: 'sort', who: 'archivist', prompt: 'Sort each scroll by its verdict under the Basket DTD (Cherry+, then any Apples and Oranges; flavor and color required).', bins: ['Not well-formed', 'Well-formed but invalid', 'Well-formed and valid'], items: [
          { text: '<basket><Cherry flavor=good></Basket>', bin: 0 },
          { text: '<Basket><Cherry flavor=\'a\'></Basket>', bin: 0 },
          { text: '<Basket><Apple color=\'red\'/><Cherry flavor=\'good\'/></Basket>', bin: 1 },
          { text: '<Basket><Cherry/></Basket>', bin: 1 },
          { text: '<Basket><Cherry flavor=\'good\'/><Apple color=\'red\'/><Orange/></Basket>', bin: 2 },
          { text: '<Basket><Cherry flavor=\'a\'/><Orange location=\'Cuba\'/><Apple color=\'red\'/></Basket>', bin: 2 },
        ], explain: 'Missing quotes, a case mismatch or an unclosed tag break well-formedness. Apple before Cherry, or a Cherry without flavor, is well-formed but invalid. Cherry first with required attributes and any Apple/Orange mix is valid.' },
        { t: 'say', who: 'juno', text: 'Vane just slid a scroll under the door. Reading it out: person, name Vane, greet Hello... closing tags in the wrong order. Oh dear.' },
        { t: 'show', who: 'vane', text: 'My masterpiece, a person with no pesky nulls.', visual: { kind: 'code', lang: 'xml', code: '<person>\n  <name>Vane<greet>Hello</name></greet>\n</person>' } },
        { t: 'choice', who: 'grant', prompt: 'The tower rejects Vane’s scroll before it even consults the DTD. Why?', options: [
          { text: 'It is not well-formed: the greet and name tags overlap instead of nesting', correct: true, reply: 'Exactly. Well-formedness is checked first, and improper nesting fails it. Validity is never even reached.' },
          { text: 'It is well-formed but invalid because greet should not be inside name', reply: 'The overlap is a syntax error, so it fails before validity. Nesting must be proper: close the inner tag first.' },
          { text: 'Because DTDs forbid the word Vane', reply: 'DTDs care about element names and structure, not text content.' },
          { text: 'Because #PCDATA cannot contain a tag', reply: 'That is true of valid text-only elements, but the first fault is the overlapping tags: it is not even well-formed.' },
        ] },
        { t: 'say', who: 'vane', text: 'Overlapping tags are a stylistic choice! ...fine. I will return when I have a grammar of my own.' },
      ],
    },
    {
      id: 'r9-3-3', title: 'The Address Book Seal', goal: 'Write and apply the address-book DTD, then query it with paths', scene: 'tower',
      beats: [
        { t: 'scene', scene: 'tower', caption: 'THE SUMMIT · A DOOR OF TWENTY SEALS' },
        { t: 'narrate', text: 'At the top a registry of scribes is carved into the wall: names, greetings, addresses, contact lines. Every entry must obey the same pattern. Nineveh’s library of Ashurbanipal held tens of thousands of tablets in just such order.' },
        { t: 'journal', title: 'The address book', md: `
## The requirement
Each person has **exactly one name**, **at most one greeting**, **as many address lines as needed (in order)**, a **mix of telephones and faxes**, and **as many emails as needed**.

\`\`\`dtd
${ADDRESSBOOK_DTD}
\`\`\`

| Requirement | DTD piece |
|---|---|
| exactly one name | \`name\` |
| at most one greeting | \`greet?\` |
| any number of addresses | \`address*\` |
| telephones and faxes mixed | \`(fax \\| tel)*\` |
| any number of emails | \`email*\` |

:::exam
The written exam asks you to explain well-formed versus valid, **write this DTD**, and give a document that is **well-formed but invalid** with the reason. Remember the #PCDATA declarations for every leaf, and give a concrete reason such as "name is missing" or "greet comes before name".
:::
` },
        { t: 'choice', who: 'archivist', prompt: 'Which content model says: exactly one name, at most one greeting, any number of addresses, then any mix of tel and fax, then any number of emails?', options: [
          { text: '(name, greet?, address*, (fax | tel)*, email*)', correct: true, reply: 'Correct, Seeker. Name is mandatory, greet is optional, and the starred groups allow any count in the stated order.' },
          { text: '(name, greet, address+, tel, fax, email)', reply: 'Every part here is mandatory and single or plus. That demands a greet, one tel and one fax. Too strict.' },
          { text: '(name | greet | address | tel | fax | email)*', reply: 'The bar and star permit a person with no name at all, or in any order. Too loose.' },
          { text: '(name?, greet*, address, fax?, tel?, email+)', reply: 'Here the name is optional and an address and email are mandatory: nearly the reverse of the requirement.' },
        ] },
        { t: 'multi', who: 'grant', prompt: 'Under the person model (name, greet?, address*, (fax | tel)*, email*), select **every valid** person element (children shown by tag).', options: [
          '<person><name>A</name></person>',
          '<person><name>A</name><tel>1</tel><fax>2</fax><tel>3</tel></person>',
          '<person><greet>Hi</greet><name>A</name></person>',
          '<person><name>A</name><email>e</email><tel>1</tel></person>',
          '<person><name>A</name><name>B</name></person>',
          '<person><name>A</name><greet>Hi</greet><address>x</address><address>y</address><email>a</email><email>b</email></person>',
        ], answer: [0, 1, 5],
          explain: 'Options 1, 2 and 6 follow the order. Option 3 puts greet before name, option 4 puts tel after email, and option 5 repeats name though exactly one is allowed. All three bad ones are well-formed but invalid.' },
        { t: 'say', who: 'juno', text: 'I have scanned the registry into the console. Time to climb it with paths instead of stairs. Each slash is a step down a chamber.' },
        { t: 'show', who: 'juno', text: 'The registry, three scribes deep.', visual: { kind: 'code', lang: 'xml', code: ADDRESSBOOK_DOC } },
        { t: 'xpath', who: 'juno', prompt: 'Write an XPath that selects the **name** of every person in the address book.', doc: ADDRESSBOOK_DOC, solution: '/addressbook/person/name', explain: 'Start at the root addressbook, step to its person children, then to their name children. //person/name works too.' },
        { t: 'xquery', who: 'grant', prompt: 'Write a FLWOR that loops over every person, sorts them by **name**, and returns each name element.', doc: ADDRESSBOOK_DOC,
          starter: 'for $p in /addressbook/person\norder by $p/name\nreturn ',
          solution: 'for $p in /addressbook/person order by $p/name return $p/name',
          explain: 'for binds each person, order by sorts on the name, and return $p/name gives back the name element: Ashurbanipal, Enheduanna, Gudea.' },
        { t: 'say', who: 'archivist', text: 'The seals dissolve. You know the grammar of the tower, Seeker. But a grammar is not a question, and a question needs a path.' },
        { t: 'say', who: 'grant', text: 'DTDs can only say what a document looks like. Next we learn to say where things are, and to ask for them with real XPath. Mind the slashes.' },
      ],
    },
  ],
}
export default level
