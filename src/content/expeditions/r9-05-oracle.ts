import type { Level, TableData } from '../../expedition/types'

const ONE = `<PROFILE createdBy="Nia"><EMAIL>nia@example.com</EMAIL><PHONE>868-555-0101</PHONE><PHONE>868-555-0199</PHONE><LOCATION><CITY>Couva</CITY></LOCATION></PROFILE>`

const CARDS = `<CARDS>
<PROFILE createdBy="Nia"><EMAIL>nia@example.com</EMAIL><PHONE>868-555-0101</PHONE><PHONE>868-555-0199</PHONE><LOCATION><CITY>Couva</CITY></LOCATION></PROFILE>
<PROFILE createdBy="Kofi"><EMAIL>kofi@example.com</EMAIL><PHONE>868-555-0123</PHONE></PROFILE>
<PROFILE createdBy="Asha"><EMAIL>asha@example.com</EMAIL><PHONE>868-555-0177</PHONE><LOCATION><CITY>San Fernando</CITY></LOCATION></PROFILE>
</CARDS>`

const XT_ROWS: TableData = {
  caption: 'Result of XMLTABLE(\'/PROFILE\' … email, city) over the three cards',
  head: ['member_id', 'email', 'city'],
  rows: [
    [1, 'nia@example.com', 'Couva'],
    [2, 'kofi@example.com', null],
    [3, 'asha@example.com', 'San Fernando'],
  ],
}

const level: Level = {
  id: 'x-r9-oracle', realm: 'r9', order: 5, lesson: 'r9-oracle', topic: 'oraclexml',
  title: 'XML in Oracle: XMLTYPE and SQL/XML',
  summary: 'XMLTYPE columns, q-quoting, XMLSERIALIZE and getClobVal, and choosing XMLQUERY, XMLCAST, XMLEXISTS, XMLTABLE or XMLSERIALIZE by result shape.',
  sublevels: [
    {
      id: 'r9-5-1', title: 'A Document in a Row', goal: 'Store and display an XML document in an XMLTYPE column', scene: 'tower', topic: 'xml-basics',
      beats: [
        { t: 'scene', scene: 'tower', caption: 'THE TOWER OF TAGS, MESOPOTAMIA. DUSK ON THE PLAIN BETWEEN TWO RIVERS' },
        { t: 'narrate', text: 'You have the path languages now: XPath to point, XQuery to build. The stepped tower rises over the plain where the Tigris and Euphrates once taught people to write on clay. Its top chamber holds the last fragment.' },
        { t: 'say', who: 'grant', text: 'Sumerians pressed wedge-shaped cuneiform into clay tablets here more than five thousand years ago. Records in a container. Today that container is a database row.' },
        { t: 'say', who: 'juno', text: 'The final door is wired to an Oracle server. Its lock stores a document inside a column. Not a string, a real document. Tag-aware, query-able.' },
        { t: 'journal', title: 'XMLTYPE: a row can contain a document', md: `
## A relational row can contain a document

:::def
**XMLTYPE** is Oracle’s document-valued column type.
:::

\`\`\`sql
CREATE TABLE member_card (
  member_id  NUMBER PRIMARY KEY,
  card       XMLTYPE,
  created_on DATE
);
INSERT INTO member_card (member_id, card, created_on)
VALUES (1, XMLTYPE.createXML(q'~<PROFILE createdBy="Nia">
  <EMAIL>nia@example.com</EMAIL>
  <PHONE>868-555-0101</PHONE><PHONE>868-555-0199</PHONE>
  <LOCATION><CITY>Couva</CITY></LOCATION>
</PROFILE>~'), SYSDATE);
\`\`\`

- The **q'~ … ~'** *alternative quoting* keeps the document readable: the quotes and slashes inside the XML need no escaping.
- \`XMLTYPE.createXML(...)\` parses the text and builds an XML value. It must be **well-formed** to load.

:::key
**Well-formed is not the same as business-valid.** The parser checks the syntax rules. It does not know that an EMAIL should look like an address.
:::
` },
        { t: 'choice', who: 'grant', prompt: 'Why does the INSERT wrap the document in q\'~ … ~\' ?', options: [
          { text: 'Alternative quoting keeps the XML readable, so its inner quotes need no escaping', correct: true, reply: 'Exactly. The createdBy="Nia" quotes sit inside the literal untouched.' },
          { text: 'It validates the document against a DTD', reply: 'Quoting is only about writing a string literal. It checks nothing about the document.' },
          { text: 'It converts the XML to a DATE', reply: 'No. The column type is XMLTYPE; q-quoting only changes how the literal is typed.' },
          { text: 'It makes the XML business-valid', reply: 'Nothing here checks business rules. Well-formed is not business-valid.' },
        ] },
        { t: 'order', who: 'juno', prompt: 'Put the three steps to a stored card in order.', items: [
          'CREATE TABLE member_card (... card XMLTYPE ...)',
          'INSERT ... XMLTYPE.createXML(q\'~<PROFILE>…</PROFILE>~\')',
          'SELECT ... XMLSERIALIZE(DOCUMENT card ...) FROM member_card',
        ], explain: 'Define the table, load the well-formed document, then read it back as text.' },
        { t: 'narrate', text: 'A hooded figure unrolls a scroll before the door and slips it into the reader. It hisses and spits it out.' },
        { t: 'say', who: 'vane', text: 'A tidy little profile, Rook. Mine just has a *few* creative touches. Values everywhere become NULL, and the tower will thank me.' },
        { t: 'show', who: 'grant', text: 'Vane’s forged scroll. The tower’s parser rejected it outright.', visual: { kind: 'code', lang: 'xml', code: '<PROFILE createdBy=Nia>\n  <EMAIL>nia@example.com</email>\n  <PHONE>868-555-0101</PHONE>\n</PROFILE>' } },
        { t: 'multi', who: 'grant', prompt: 'Why is the scroll **ill-formed**? Select every defect.', options: ['The attribute value Nia is not quoted', 'The EMAIL start tag does not match the end tag </email> (XML is case-sensitive)', 'There are two PHONE elements', 'The root element PROFILE is closed properly'],
          answer: [0, 1], explain: 'Attribute values must be quoted and tags must match exactly, case included. The PHONE and closing PROFILE are fine, so those are not defects.' },
        { t: 'choice', who: 'archivist', prompt: 'Vane repairs the tags, but now stores <EMAIL>banana</EMAIL>. The parser accepts it. Why?', options: [
          { text: 'The document is well-formed. Whether banana is a sensible email is a business-validity rule, which a parser does not check', correct: true, reply: 'Correct, Seeker. Syntax and business meaning are different things.' },
          { text: 'Because XMLTYPE auto-corrects bad emails', reply: 'Nothing is corrected. The value is stored as written.' },
          { text: 'Because banana is a valid email address', reply: 'It is not, but well-formedness never asked.' },
        ] },
        { t: 'journal', title: 'Displaying a stored document', md: `
## Display

\`\`\`sql
SELECT member_id, XMLSERIALIZE(DOCUMENT card AS CLOB INDENT SIZE = 2) AS xml_text FROM member_card;
SELECT m.member_id, m.card.getClobVal() AS xml_text FROM member_card m;   -- older method
\`\`\`

- **XMLSERIALIZE** turns the XML value into **character text** (here a CLOB, indented by 2 spaces).
- \`card.getClobVal()\` is the *older* method that also returns the document as a CLOB. Use a table alias (m.card) with it.

:::exam
Know both display routes and that each returns *text*, not a fragment you can query further.
:::
` },
        { t: 'fill', who: 'juno', prompt: 'Which SQL/XML function returns the XML as character text for display? (one word)', accept: ['XMLSERIALIZE', 'xmlserialize'], placeholder: 'XML…', explain: 'XMLSERIALIZE returns character text, optionally indented.' },
        { t: 'xpath', who: 'grant', prompt: 'The card is loaded. Point at the second PHONE of the profile with an XPath.', doc: ONE, solution: '/PROFILE/PHONE[2]', explain: 'PHONE[2] picks the second PHONE child. This is the same position test the lesson shows.' },
      ],
    },
    {
      id: 'r9-5-2', title: 'Shape of the Result', goal: 'Choose XMLQUERY, XMLCAST, XMLEXISTS, XMLTABLE or XMLSERIALIZE by result shape', scene: 'tower',
      beats: [
        { t: 'say', who: 'grant', text: 'Five levers on the door. Each returns a different shape. Pull the wrong one and the tower answers with an error, or silence.' },
        { t: 'journal', title: 'Choose the function by the result shape', md: `
## Choose the function by the result shape

| Function | Role |
|---|---|
| **XMLQUERY** | Evaluate XQuery/XPath and return **XML content** (a fragment) |
| **XMLCAST** | Convert a suitable XML result to an **SQL scalar** |
| **XMLEXISTS** | **Test** whether a path result is non-empty (use in WHERE) |
| **XMLTABLE** | **Project** XML values into relational **rows and columns** |
| **XMLSERIALIZE** | Return XML as **character text** for display |

\`\`\`sql
SELECT XMLQUERY('/PROFILE/LOCATION' PASSING m.card RETURNING CONTENT) AS location_xml FROM member_card m;

SELECT m.member_id,
       XMLCAST(XMLQUERY('/PROFILE/EMAIL/text()' PASSING m.card RETURNING CONTENT) AS VARCHAR2(100)) AS email
FROM member_card m;

SELECT m.member_id FROM member_card m
WHERE XMLEXISTS('/PROFILE/LOCATION[CITY="Couva"]' PASSING m.card);
\`\`\`

- \`PASSING m.card\` hands the XMLTYPE column to the path as the context document.
- XMLQUERY gives an XML **fragment**; wrapping it in XMLCAST ... AS VARCHAR2(100) turns the text node into an ordinary SQL value.
- XMLEXISTS has no value of its own: it is a true/false **row filter** in WHERE.

:::exam
Choose the function by the result you need: fragment, scalar, filter, rows or text.
:::
` },
        { t: 'match', who: 'juno', prompt: 'Match each SQL/XML function to the shape of its result.', pairs: [
          ['XMLQUERY', 'An XML fragment'],
          ['XMLCAST', 'An SQL scalar value'],
          ['XMLEXISTS', 'A true/false row filter'],
          ['XMLTABLE', 'Relational rows and columns'],
          ['XMLSERIALIZE', 'Character text for display'],
        ], explain: 'Each function owns one result shape. Pick by the shape you need.' },
        { t: 'say', who: 'vane', text: 'Surely XMLQUERY on /PROFILE/EMAIL/text() hands back a VARCHAR2 directly? Databases love being agreeable.' },
        { t: 'choice', who: 'grant', prompt: 'Vane’s guess is wrong. What does XMLQUERY(... RETURNING CONTENT) give back, and how do you get a plain SQL value?', options: [
          { text: 'XML content (a fragment); wrap it in XMLCAST ... AS VARCHAR2(100) for a scalar', correct: true, reply: 'Right. XMLQUERY returns XML; XMLCAST converts a suitable result to an SQL scalar.' },
          { text: 'A VARCHAR2 already; XMLCAST is decoration', reply: 'XMLQUERY returns XML content. The cast is what produces the SQL type.' },
          { text: 'Rows and columns; XMLTABLE is not needed', reply: 'Rows and columns are XMLTABLE’s job, not XMLQUERY’s.' },
          { text: 'A boolean; wrap it in XMLEXISTS', reply: 'A boolean filter is what XMLEXISTS itself is, not what XMLQUERY returns.' },
        ] },
        { t: 'sort', who: 'juno', prompt: 'Sort each job to the function that fits it best.', bins: ['XMLQUERY', 'XMLEXISTS', 'XMLTABLE'], items: [
          { text: 'Return the whole LOCATION fragment of each card', bin: 0 },
          { text: 'Keep only members whose city is Couva (WHERE clause)', bin: 1 },
          { text: 'List email and city as ordinary columns', bin: 2 },
          { text: 'Keep only cards that contain a PHONE', bin: 1 },
          { text: 'Return the PROFILE’s EMAIL element as XML', bin: 0 },
          { text: 'Turn each profile into one row per card with typed columns', bin: 2 },
        ], explain: 'Fragment goes to XMLQUERY, a WHERE test to XMLEXISTS, and rows and columns to XMLTABLE.' },
        { t: 'xpath', who: 'archivist', prompt: 'XMLEXISTS needs a path that is non-empty only for Couva. Write the predicate path for the lesson’s card (profiles that have a LOCATION whose CITY is Couva).', doc: ONE, solution: '/PROFILE/LOCATION[CITY="Couva"]', explain: 'LOCATION[CITY="Couva"] is non-empty for Nia’s card. In WHERE, XMLEXISTS keeps a row only when this result is non-empty.' },
        { t: 'xpath', who: 'grant', prompt: 'The lesson also tests an attribute: select the PROFILE only when createdBy is exactly "Nia". Mind the case.', doc: CARDS, solution: '/CARDS/PROFILE[@createdBy="Nia"]', explain: '@createdBy reads the attribute, and the comparison is case-sensitive, so "nia" would match nothing.' },
        { t: 'choice', who: 'juno', prompt: 'A path /PROFILE[@createdBy="nia"] returns nothing against Nia’s card. Why?', options: [
          { text: 'Attribute tests are case-sensitive: "nia" is not "Nia"', correct: true, reply: 'Yes. Case matters in XML values and names.' },
          { text: 'Attributes cannot be tested in paths', reply: 'They can: that is exactly what the @ step is for.' },
          { text: 'XMLEXISTS ignores predicates', reply: 'Predicates are what XMLEXISTS evaluates for a non-empty result.' },
        ] },
        { t: 'fill', who: 'grant', prompt: 'Which function filters rows in a WHERE clause by testing whether a path result is non-empty? (one word)', accept: ['XMLEXISTS', 'xmlexists'], placeholder: 'XML…', explain: 'XMLEXISTS is the true/false test used in WHERE.' },
      ],
    },
    {
      id: 'r9-5-3', title: 'Rows from a Document', goal: 'Use XMLTABLE row and column paths, NULL for absent nodes, and sequences', scene: 'tower',
      beats: [
        { t: 'say', who: 'juno', text: 'Top chamber. The door wants a report: one row per member, email and city as plain columns. XMLTABLE builds exactly that.' },
        { t: 'journal', title: 'XMLTABLE: documents to rows and columns', md: `
## XMLTABLE

\`\`\`sql
SELECT m.member_id, x.email, x.city
FROM member_card m,
     XMLTABLE('/PROFILE' PASSING m.card
              COLUMNS email VARCHAR2(100) PATH 'EMAIL',
                      city  VARCHAR2(30)  PATH 'LOCATION/CITY') x;
\`\`\`

- In XMLTABLE, the **row path** ('/PROFILE') sets the context and **column paths are relative** to it ('EMAIL', 'LOCATION/CITY').
- Each column has a **SQL type** (VARCHAR2(100), VARCHAR2(30)).
- An **absent** CITY becomes SQL **NULL**.
- Choosing \`/PROFILE/LOCATION\` as the row path would **drop** profiles with no LOCATION, because no row is generated for them.
- A path to all PHONE children is a **sequence**, not one scalar. Use \`PHONE[2]\` for the second, or a **row path per PHONE** to expand them all.

:::warn
Row path decides *which rows exist*. Column paths only fill values; a missing node gives NULL, never a lost row.
:::

:::exam
Row path /PROFILE and a profile with no LOCATION: the row still appears, with city = NULL. Not an error, not an empty string.
:::
` },
        { t: 'show', who: 'grant', text: 'Three cards (Nia, Kofi, Asha) through XMLTABLE with row path /PROFILE. Kofi’s card has no LOCATION.', visual: { kind: 'table', table: XT_ROWS, hlRows: [1] } },
        { t: 'choice', who: 'archivist', prompt: 'XMLTABLE(\'/PROFILE\' … city PATH \'LOCATION/CITY\'). A profile has no LOCATION. What happens?', options: [
          { text: 'The row appears with city = NULL', correct: true, reply: 'Correct, Seeker. The row path still matches; the absent column path gives NULL.' },
          { text: 'The profile row disappears', reply: 'That would happen only if the row path were /PROFILE/LOCATION. Here the row path is /PROFILE.' },
          { text: 'An error is raised', reply: 'A missing node is not an error in a column path. It yields NULL.' },
          { text: 'city = empty string always', reply: 'XMLTABLE yields SQL NULL, not an empty string.' },
        ] },
        { t: 'pick', who: 'juno', prompt: 'Vane swaps the row path to /PROFILE/LOCATION. Click the row(s) of the earlier result that **disappear**.', table: XT_ROWS, mode: 'rows', answer: [1], explain: 'Only Kofi has no LOCATION, so no row is generated for him once the row path is /PROFILE/LOCATION.' },
        { t: 'say', who: 'vane', text: 'Fine, fine. NULL for Kofi. At least the tower will be tidy once everyone is NULL.' },
        { t: 'choice', who: 'grant', prompt: 'The column path PHONE matches **two** nodes in Nia’s card. What is the right way to deal with it?', options: [
          { text: 'It is a sequence, not a scalar: use PHONE[2] for one, or a row path per PHONE to expand them all', correct: true, reply: 'Yes. A column holds one scalar; a sequence needs a position test or its own row path.' },
          { text: 'XMLTABLE silently joins both numbers with a comma', reply: 'It does not join them. A multi-valued path is a sequence and must be handled explicitly.' },
          { text: 'Rename PHONE to PHONES', reply: 'Renaming the tag changes nothing about the sequence problem.' },
        ] },
        { t: 'xpath', who: 'grant', prompt: 'Write the row path that expands **every PHONE** of every card into its own row.', doc: CARDS, solution: '/CARDS/PROFILE/PHONE', explain: 'A row path per PHONE gives one row for each PHONE element: four in this document.' },
        { t: 'xquery', who: 'archivist', prompt: 'Return the EMAIL element of each profile whose LOCATION/CITY is "Couva".', doc: CARDS,
          starter: 'for $p in /CARDS/PROFILE\nwhere \nreturn ',
          solution: 'for $p in /CARDS/PROFILE where $p/LOCATION/CITY = "Couva" return $p/EMAIL',
          explain: 'The where clause mirrors the XMLEXISTS predicate: only Nia’s card has CITY Couva, and the return picks her EMAIL.' },
        { t: 'xquery', who: 'juno', prompt: 'Write a FLWOR returning each profile’s EMAIL, ordered alphabetically by createdBy.', doc: CARDS,
          starter: 'for $p in /CARDS/PROFILE\norder by \nreturn ',
          solution: 'for $p in /CARDS/PROFILE order by $p/@createdBy return $p/EMAIL',
          explain: 'Order by the attribute (Asha, Kofi, Nia) and return EMAIL.' },
        { t: 'narrate', text: 'The report prints: three members, Kofi’s city a blank NULL. Vane’s forged scroll lies in ashes on the floor. A clay seal in the top chamber cracks open along the glyph for “tag”.' },
        { t: 'say', who: 'archivist', text: 'You read the document, did not merely carry it, Seeker. The ninth fragment of the Relational Codex is yours.' },
        { t: 'say', who: 'grant', text: 'Written exam rule: choose by result shape. And remember: well-formed does not mean valid, and NULL beats a vanished row.' },
        { t: 'say', who: 'juno', text: 'Fragment secured. Next the charts show a scatter of islands in the South Pacific whose shape shifts with the tide. Pack light.' },
        { t: 'narrate', text: 'The tower falls dark behind you. Ahead, beyond the water, flexible islands wait: a world of documents with no fixed shape.' },
      ],
    },
  ],
}
export default level
