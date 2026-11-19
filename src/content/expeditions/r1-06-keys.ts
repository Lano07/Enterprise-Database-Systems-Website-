import type { Level, TableData } from '../../expedition/types'

const BRANCH: TableData = {
  caption: 'Branch',
  head: ['branchNo', 'street', 'city', 'postcode'],
  rows: [
    ['B005', '22 Deer Rd', 'London', 'SW1 4EH'],
    ['B007', '16 Argyll St', 'Aberdeen', 'AB2 3SU'],
    ['B003', '163 Main St', 'Glasgow', 'G11 9QX'],
    ['B004', '32 Manse Rd', 'Bristol', 'BS99 1NZ'],
    ['B002', '56 Clover Dr', 'London', 'NW10 6EU'],
  ],
}

const STAFF: TableData = {
  caption: 'Staff (first rows)',
  head: ['staffNo', 'fName', 'lName', 'position', 'sex', 'DOB', 'salary', 'branchNo'],
  rows: [
    ['SL21', 'John', 'White', 'Manager', 'M', '1945-10-01', 30000, 'B005'],
    ['SG37', 'Ann', 'Beech', 'Assistant', 'F', '1960-11-10', 12000, 'B003'],
    ['SG14', 'David', 'Ford', 'Supervisor', 'M', '1958-03-24', 18000, 'B003'],
  ],
}

const PROPERTY: TableData = {
  caption: 'PropertyForRent (first rows)',
  head: ['propertyNo', 'street', 'city', 'postcode', 'type', 'rooms', 'rent', 'ownerNo', 'staffNo', 'branchNo'],
  rows: [
    ['PA14', '16 Holhead', 'Aberdeen', 'AB7 5SU', 'House', 6, 650, 'CO46', 'SA9', 'B007'],
    ['PL94', '6 Argyll St', 'London', 'NW2', 'Flat', 4, 400, 'CO87', 'SL41', 'B005'],
    ['PG4', '6 Lawrence St', 'Glasgow', 'G11 9QX', 'Flat', 3, 350, 'CO40', null, 'B003'],
  ],
}

const level: Level = {
  id: 'x-r1-keys', realm: 'r1', order: 6, lesson: 'r1-keys', topic: 'keys',
  title: 'Relational keys',
  summary: 'Superkeys, candidate keys, composite, primary, alternate and foreign keys, with the lecture’s Employee and DreamHome examples.',
  sublevels: [
    {
      id: 'r1-6-1', title: 'Keys to the Vault', goal: 'Tell superkeys from candidate keys', scene: 'vault',
      beats: [
        { t: 'scene', scene: 'vault', caption: 'THE VAULT OF KEYS' },
        { t: 'narrate', text: 'A wall of locks, each engraved with a set of attribute names. Only some of them are real keys. The wrong ones are trapped.' },
        { t: 'say', who: 'grant', text: 'A relation can never hold duplicate tuples, so some attribute or set of attributes must identify each tuple uniquely. Those are the **relational keys**.' },
        { t: 'journal', title: 'The key family', md: `
| Key | Definition |
|---|---|
| **Superkey** | An attribute or set of attributes that uniquely identifies a tuple (may contain unnecessary extras) |
| **Candidate key** | A superkey such that **no proper subset** is a superkey: **uniqueness** and **irreducibility** |
| **Composite key** | A key made of more than one attribute |
| **Primary key** | The candidate key *selected* to identify tuples |
| **Alternate key** | A candidate key *not* selected as primary key |
| **Foreign key** | An attribute (set) in one relation that matches the candidate key of some (possibly the same) relation |

All candidate keys are superkeys, but not all superkeys are candidate keys.
` },
        { t: 'multi', who: 'grant', prompt: 'Employee(Emp_SSN, Emp_Number, Emp_Name). Social security numbers and employee numbers are unique; names are not. Select **every superkey**.', options: ['{Emp_SSN}', '{Emp_Number}', '{Emp_Name}', '{Emp_SSN, Emp_Number}', '{Emp_SSN, Emp_Name}', '{Emp_Number, Emp_Name}', '{Emp_SSN, Emp_Number, Emp_Name}'], answer: [0, 1, 3, 4, 5, 6],
          explain: 'Any set containing Emp_SSN or Emp_Number identifies a row, so all six of those are superkeys. {Emp_Name} alone does not, because two employees can share a name.' },
        { t: 'key', who: 'archivist', prompt: 'Now open the lock with a **candidate key**: a superkey you cannot remove any attribute from. Select its attributes.', attrs: ['Emp_SSN', 'Emp_Number', 'Emp_Name'], fds: ['Emp_SSN -> Emp_Number, Emp_Name', 'Emp_Number -> Emp_SSN, Emp_Name'],
          explain: '{Emp_SSN} and {Emp_Number} are the only candidate keys. Every other superkey contains an attribute you could drop.' },
        { t: 'choice', who: 'grant', prompt: 'Why is {Emp_SSN, Emp_Name} a superkey but **not** a candidate key?', options: [
          { text: 'Because {Emp_SSN} alone already identifies a row, so Emp_Name is redundant: it fails irreducibility', correct: true, reply: 'Exactly. A candidate key must be minimal: no proper subset may also be a superkey.' },
          { text: 'Because it does not identify rows uniquely', reply: 'It does identify rows uniquely, which is why it is a superkey. The problem is the extra attribute.' },
          { text: 'Because a key may only contain one attribute', reply: 'Composite keys, with more than one attribute, are perfectly valid candidate keys.' },
          { text: 'Because Emp_Name can be null', reply: 'Nulls are not the issue here. The issue is that Emp_Name adds nothing to uniqueness.' },
        ] },
      ],
    },
    {
      id: 'r1-6-2', title: 'Primary, Alternate, Composite', goal: 'Choose primary and alternate keys and find composite keys', scene: 'vault',
      beats: [
        { t: 'say', who: 'grant', text: 'Back to DreamHome. Could **city** be a key of Branch?' },
        { t: 'pick', who: 'grant', prompt: 'Prove city is **not** a candidate key: click the tuples that share a city.', table: BRANCH, mode: 'rows', answer: [0, 4], explain: 'B005 and B002 are both in London, so city does not identify a branch uniquely.' },
        { t: 'say', who: 'juno', text: 'branchNo is unique. So is postcode. That gives two candidate keys.' },
        { t: 'choice', who: 'juno', prompt: 'DreamHome chooses **branchNo** as the primary key of Branch. What does that make postcode?', options: [
          { text: 'An alternate key', correct: true, reply: 'Right. An alternate key is a candidate key that was not selected as the primary key.' },
          { text: 'A foreign key', reply: 'A foreign key matches a candidate key of another (or the same) relation. Postcode is a candidate key of Branch itself.' },
          { text: 'Just a superkey, no longer a candidate key', reply: 'Choosing a primary key does not stop postcode being minimal and unique. It is still a candidate key, now called alternate.' },
          { text: 'A composite key', reply: 'Composite means more than one attribute. Postcode is a single attribute.' },
        ] },
        { t: 'journal', title: 'Composite keys and a warning', md: `
**Viewing(clientNo, propertyNo, viewDate, comment)**: a client views many properties and a property is viewed by many clients, so neither attribute alone is a key. **{clientNo, propertyNo}** is the composite candidate key, and therefore the primary key. If a client could view the same property twice, viewDate would have to join the key.

**An instance cannot prove a key.** No duplicates *today* doesn’t mean duplicates are impossible. lName looks unique in the Staff sample, but a second “White” could join tomorrow. An instance can only *disprove* a key, by showing duplicates. Keys come from real-world meaning.
` },
        { t: 'key', who: 'archivist', prompt: 'Viewing(clientNo, propertyNo, viewDate, comment): each client views a given property at most once. Select the candidate key.', attrs: ['clientNo', 'propertyNo', 'viewDate', 'comment'], fds: ['clientNo, propertyNo -> viewDate, comment'],
          explain: '{clientNo, propertyNo} is composite: neither attribute alone identifies a viewing, but together they do, and neither can be dropped.' },
        { t: 'choice', who: 'juno', prompt: 'In the Staff sample every lName happens to be different. Juno wants lName as a candidate key. Why does Grant say no?', options: [
          { text: 'An instance can only disprove a key; a second “White” could join tomorrow. Keys come from real-world meaning', correct: true, reply: 'Yes. Uniqueness in today’s data proves nothing about tomorrow’s.' },
          { text: 'Because text attributes can never be keys', reply: 'Text attributes such as branchNo or postcode make fine keys. The issue is meaning, not data type.' },
          { text: 'Because Staff already has a primary key', reply: 'A relation can have several candidate keys. lName fails because surnames are not unique in the real world.' },
        ] },
      ],
    },
    {
      id: 'r1-6-3', title: 'Threads Between Tables', goal: 'Find foreign keys and follow them across relations', scene: 'vault',
      beats: [
        { t: 'say', who: 'grant', text: 'Keys have one more job. They tie relations together.' },
        { t: 'journal', title: 'Foreign keys and the DreamHome schema', md: `
**branchNo** is the primary key of Branch. In Staff, branchNo exists to match each member of staff to their branch, so it is a **foreign key** in Staff that targets the **home relation** Branch.

\`\`\`text
Branch (branchNo, street, city, postcode)
Staff (staffNo, fName, lName, position, sex, DOB, salary, branchNo*)
PropertyForRent (propertyNo, street, city, postcode, type, rooms, rent, ownerNo*, staffNo*, branchNo*)
Client (clientNo, fName, lName, telNo, prefType, maxRent, eMail)
PrivateOwner (ownerNo, fName, lName, address, telNo, eMail, password)
Viewing (clientNo*, propertyNo*, viewDate, comment)
Registration (clientNo*, branchNo*, staffNo*, dateJoined)
\`\`\`

Primary keys come first in each relation; * marks a foreign key.
` },
        { t: 'pick', who: 'juno', prompt: 'In Staff, click the attribute that is a **foreign key**.', table: STAFF, mode: 'cols', answer: [7], explain: 'Staff.branchNo matches the primary key of Branch.' },
        { t: 'pick', who: 'juno', prompt: 'PropertyForRent has **three** foreign keys. Click them all.', table: PROPERTY, mode: 'cols', answer: [7, 8, 9], explain: 'ownerNo → PrivateOwner, staffNo → Staff, branchNo → Branch.' },
        { t: 'sql', who: 'grant', prompt: 'Follow the thread from Staff to Branch. List the **staffNo, fName and lName** of every member of staff who works at a branch in **Glasgow**. The join is written for you; add the filter.', dataset: 'dreamhome',
          starter: 'SELECT s.staffNo, s.fName, s.lName\nFROM Staff s JOIN Branch b ON s.branchNo = b.branchNo\nWHERE ',
          solution: "SELECT s.staffNo, s.fName, s.lName FROM Staff s JOIN Branch b ON s.branchNo = b.branchNo WHERE b.city = 'Glasgow';",
          hint: "Finish the WHERE clause with b.city = 'Glasgow'.",
          explain: 'The foreign key Staff.branchNo matches Branch.branchNo, so the join links each member of staff to their branch, and the filter keeps branch B003 in Glasgow.' },
        { t: 'choice', who: 'archivist', prompt: 'Can a foreign key refer to the relation it lives in?', options: [
          { text: 'Yes: it must match a candidate key of some, possibly the same, relation, e.g. Staff.supervisorNo → Staff.staffNo', correct: true, reply: 'Correct. The definition says “some (possibly the same) relation”. A supervisor is also a member of staff.' },
          { text: 'No: a foreign key must always point at a different relation', reply: 'Read the definition again: “matches the candidate key of some (possibly the same) relation”.' },
          { text: 'Only if it is also the primary key', reply: 'A self-referencing foreign key is usually not part of the primary key at all.' },
        ] },
        { t: 'relic', title: 'Oracle Version 2', year: '1979', text: 'In 1979 a small company called Relational Software, Inc. shipped **Oracle Version 2**, the first commercially available SQL relational database. There never was a Version 1: the name just sounded more mature. The company later renamed itself **Oracle**.' },
      ],
    },
  ],
}
export default level
