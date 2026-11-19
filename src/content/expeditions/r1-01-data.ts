import type { Level } from '../../expedition/types'

const level: Level = {
  id: 'x-r1-data', realm: 'r1', order: 1, lesson: 'r1-data', topic: 'data',
  title: 'Data, information and data utility',
  summary: 'Raw data vs information, the five ways to classify data, and the twelve aspects of data utility.',
  sublevels: [
    {
      id: 'r1-1-1', title: 'The Flooded Archive', goal: 'Tell raw data from information', scene: 'archive',
      beats: [
        { t: 'scene', scene: 'archive', caption: 'PORT OF SPAIN, TRINIDAD · 11:42 PM' },
        { t: 'narrate', text: 'Rain hammers the roof of the old colonial records office. Half the ground floor is under water, and somewhere in here is the first clue to the Relational Codex.' },
        { t: 'say', who: 'grant', text: 'Mind the shelves, Rook. These ledgers survived two hurricanes and a fire. I would hate for them to lose to your elbows.' },
        { t: 'say', who: 'rook', text: 'It is just paper, Doc. Crates of numbers. "14, 3, 1897, 40." What is that supposed to mean?' },
        { t: 'say', who: 'grant', text: 'On its own? Nothing. That is **data**: a collection of raw, unorganised facts. Numbers, text, images, sounds.' },
        { t: 'say', who: 'juno', text: 'Juno here, patched into your headset. Grant, tell the rookie the good part before they fall asleep.' },
        { t: 'say', who: 'grant', text: 'The good part: data becomes valuable only once it is **processed and analysed**. Then it gives insight, supports decisions and provides context. That meaningful result is **information**.' },
        { t: 'journal', title: 'Data vs information', md: `
**Data** is a collection of facts, statistics or information: numbers, text, images, sounds or other formats. On its own it is **raw and unorganised**.

**Information** is data that has been **processed and analysed** so that it has meaning: it gives insight, supports decisions or provides context.

- Data → *process and analyse* → Information
- The same data can produce many different pieces of information.
` },
        { t: 'choice', who: 'grant', prompt: 'The crate label reads **14, 3, 1897, 40**. Which of these is *information* rather than data?', options: [
          { text: 'The four numbers copied neatly onto a new card', reply: 'Copying raw values does not process them. No meaning has been added, so it is still data.' },
          { text: '"Ship 14 docked on 3 March 1897 carrying 40 tonnes of cocoa", decoded with the harbour key', correct: true, reply: 'Exactly. Processed against the harbour key, the values gain meaning and context. That is information.' },
          { text: 'A photograph of the crate label', reply: 'An image is just another format of raw data. Nothing has been processed or interpreted yet.' },
        ] },
        { t: 'say', who: 'juno', text: 'Nice. Bad news: there are about three hundred more crates and the water is still rising.' },
        { t: 'sort', who: 'grant', prompt: 'Sort what we found: raw **data**, or processed **information**?', bins: ['Raw data', 'Information'], items: [
          { text: 'A list of 2,000 birth dates', bin: 0 },
          { text: 'The average age of the town in 1900, calculated from the birth register', bin: 1 },
          { text: 'A box of unlabelled photographs', bin: 0 },
          { text: 'A chart showing cocoa exports doubled between 1890 and 1900', bin: 1 },
          { text: 'A stack of shipping weights in tonnes', bin: 0 },
          { text: 'A report concluding which port was busiest each year', bin: 1 },
        ], explain: 'Raw values with no processing are data. Averages, trends and conclusions come from processing and analysing that data, so they are information.' },
        { t: 'say', who: 'grant', text: 'Good instincts. Keep the raw data safe; the information is what we make of it. Now help me lift this crate. The ledger under it is older than both of us combined.' },
      ],
    },
    {
      id: 'r1-1-2', title: 'Five Ways to Sort a Crate', goal: 'Classify data by structure, measurement, origin, change and scale', scene: 'archive',
      beats: [
        { t: 'scene', scene: 'archive', caption: 'RECORDS ROOM B · WATER LEVEL RISING' },
        { t: 'say', who: 'juno', text: 'Water is coming up about a centimetre a minute. You cannot carry everything, so Grant wants it catalogued as you go.' },
        { t: 'say', who: 'grant', text: 'An archivist never says "stuff". Any piece of data can be classified five ways. Learn them and you can describe anything you find.' },
        { t: 'journal', title: 'Five ways to classify data', md: `
| Classification | One side | The other side |
|---|---|---|
| **Structure** | **Structured**: organised in tables with a predefined format | **Unstructured**: no fixed format (document text, images) |
| **Measurement** | **Quantitative**: numeric values (sales figures, temperatures) | **Qualitative**: non-numeric (comments, reviews) |
| **Origin** | **Primary**: collected directly from original sources | **Secondary**: sourced from existing data created by others |
| **Change** | **Static**: stays unchanged over time | **Dynamic**: constantly updated (live stock prices) |
| **Scale** | **Big Data**: datasets so large and complex that traditional processing struggles | mixes structured and unstructured data from many sources |
` },
        { t: 'match', who: 'grant', prompt: 'Catalogue each find along the dimension named.', pairs: [
          ['By **structure**, scanned handwritten letters are…', 'Unstructured'],
          ['By **structure**, a table with fixed columns shipNo, date, tonnes is…', 'Structured'],
          ['By **measurement**, passengers’ written complaints are…', 'Qualitative'],
          ['By **measurement**, harbour temperatures in °C are…', 'Quantitative'],
          ['By **origin**, a census somebody else collected, downloaded and reused, is…', 'Secondary'],
          ['By **origin**, interviews you record yourself with the harbourmaster’s family are…', 'Primary'],
          ['By **change**, an 1897 birth register that will never be edited is…', 'Static'],
          ['By **change**, live cocoa prices refreshed every second are…', 'Dynamic'],
        ], explain: 'Each dimension has two sides: structured/unstructured, quantitative/qualitative, primary/secondary and static/dynamic. Name the dimension, then the side.' },
        { t: 'say', who: 'juno', text: 'Speaking of scale: my satellite feed is pulling in billions of records a day. Sensor readings, photos, messages, from thousands of sources.' },
        { t: 'choice', who: 'juno', prompt: 'How would you classify Juno’s satellite feed?', options: [
          { text: 'Big Data: so large and complex that traditional processing struggles, mixing structured and unstructured data from many sources', correct: true, reply: 'That is the lecture’s definition, word for word. Volume plus variety plus many sources.' },
          { text: 'Static secondary data', reply: 'It is refreshed constantly, so it is certainly not static. The defining feature here is its scale and mix.' },
          { text: 'Structured quantitative data', reply: 'Photos and messages are unstructured, and many values are not numeric. This feed is the textbook case of Big Data.' },
        ] },
        { t: 'say', who: 'grant', text: 'Five dimensions. Use them in the exam and every example you give will be precise.' },
      ],
    },
    {
      id: 'r1-1-3', title: 'What Makes Data Worth Stealing', goal: 'Name and apply the aspects of data utility', scene: 'archive',
      beats: [
        { t: 'scene', scene: 'archive', caption: 'THE MAP ROOM · 12:20 AM' },
        { t: 'narrate', text: 'A flashlight beam cuts across the room. Someone else is here.' },
        { t: 'say', who: 'vane', text: 'Dr. Grant. And a student, how sweet. Do you know why I want these ledgers? Not for the paper. For their **utility**.' },
        { t: 'say', who: 'grant', text: 'Silas Vane. Rook, meet the man who taught the Null Syndicate to read.' },
        { t: 'say', who: 'vane', text: 'Data utility, little archaeologist: the value or usefulness of data *in its processed form*. How far it can be used to achieve objectives or support decisions. Old data, wrong data, missing data: worthless. These ledgers: priceless.' },
        { t: 'say', who: 'juno', text: 'Keep him talking, I am locking the doors behind him. And Rook? He is right about the definition, which is the annoying part.' },
        { t: 'journal', title: 'The aspects of data utility', md: `
**Utility** is the value or usefulness of data in its processed form: how far it can be used to achieve objectives or support decisions.

- **Accessibility**: authorised users or systems can reach it when needed.
- **Relevance**: pertinent to the task; irrelevant data adds noise.
- **Accuracy**: reliable and trustworthy; errors cause poor decisions.
- **Timeliness**: up to date when real-time information is needed.
- **Completeness**: no missing details.
- **Consistency**: uniform across sources and parts of the dataset.
- **Context**: knowing how and why it was collected.
- **Security and Privacy**: protected from unauthorised access, which builds trust.
- **Interoperability**: integrates with other datasets and systems through standard formats.
- **Scalability**: stays valuable as data and needs grow.
- **Visualization and Presentation**: clear presentation makes complex information easier to analyse.
- **Data Governance**: policies that ensure quality, security and compliance.
` },
        { t: 'match', who: 'vane', prompt: 'Each of these ledgers is ruined. Name the aspect of utility it lacks.', pairs: [
          ['A hospital dashboard showing last week’s bed availability', 'Timeliness'],
          ['Half the addresses in the register are blank', 'Completeness'],
          ['The same ship is 40 tonnes in one ledger and 4 tonnes in another', 'Consistency'],
          ['Only one clerk has the key to the records room, and they are on holiday', 'Accessibility'],
          ['Nobody knows who recorded these readings, how, or why', 'Context'],
          ['The export opens only in one obsolete program that nothing else can read', 'Interoperability'],
        ], explain: 'Out of date: timeliness. Gaps: completeness. Disagreeing copies: consistency. Unreachable: accessibility. No provenance: context. Cannot be combined with other systems: interoperability.' },
        { t: 'choice', who: 'vane', timer: 20, prompt: 'Quickly, then. My dashboard holds every cocoa price since 1890, refreshed live, but a careless clerk typed half of them wrong. Which aspect destroys its utility?', options: [
          { text: 'Accuracy', correct: true, reply: 'Correct. The data is timely and plentiful, but it is not reliable or trustworthy, and errors lead to poor decisions.' },
          { text: 'Timeliness', reply: 'It is refreshed live, so it is perfectly timely. The problem is that the values are wrong.' },
          { text: 'Scalability', reply: 'Nothing here is about growth. Wrong values are an accuracy problem.' },
          { text: 'Visualization and Presentation', reply: 'A pretty chart of wrong numbers is still wrong. That is accuracy.' },
        ] },
        { t: 'relic', title: 'Hollerith’s Tabulator', year: '1890', text: 'Counting the 1880 US census by hand took about eight years, so the results were nearly useless by the time they arrived. For 1890, Herman Hollerith’s electric **punched-card tabulators** produced the population count in weeks. Timeliness, mechanised. His company later became part of **IBM**.' },
        { t: 'say', who: 'grant', text: 'An old lecturer’s exam tip: when asked to explain aspects of data utility, name the aspect, define it in one line, then give a concrete example. "Timeliness: yesterday’s stock price is useless to a day-trader."' },
        { t: 'say', who: 'juno', text: 'Lecture task while he sulks: ABC School District wants on-line student registration. What data should they capture?' },
        { t: 'multi', who: 'juno', prompt: 'Which of these are **data** that ABC School District should capture at registration? Select all that apply.', options: ['Student ID', 'Date of birth', 'Parent or guardian contact details', 'Previous school', 'The predicted enrolment trend for next year'], answer: [0, 1, 2, 3],
          explain: 'IDs, birth dates, contacts and previous schools are captured data. An enrolment trend is information the district derives later by processing that data, alongside class sizes and attendance risk.' },
        { t: 'say', who: 'vane', text: 'Enjoy your little lesson. The fragment is not in this room anyway.' },
        { t: 'narrate', text: 'A door slams. By the time Juno’s locks engage, Vane is gone, and the stairwell to the sub-basement stands open.' },
        { t: 'say', who: 'grant', text: 'Virtually every app, from flights to bank transfers to online shopping, rests on a database system. This course is about building ones that store, query and protect data properly. Downstairs, Rook. Now.' },
      ],
    },
  ],
}
export default level
