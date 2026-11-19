import type { Level } from '../../expedition/types'

const level: Level = {
  id: 'x-r1-types-users', realm: 'r1', order: 4, lesson: 'r1-types-users', topic: 'dbtypes',
  title: 'Database types and database users',
  summary: 'Thirteen kinds of database and the people who use, build and guard them.',
  sublevels: [
    {
      id: 'r1-4-1', title: 'The Hall of Machines', goal: 'Match every database type to its idea and examples', scene: 'archive',
      beats: [
        { t: 'scene', scene: 'archive', caption: 'THE HALL OF MACHINES' },
        { t: 'narrate', text: 'The Archivist leads them through a gallery of glass cases: card cabinets, spinning drums, a crystal lattice, a ledger chained to a hundred identical ledgers.' },
        { t: 'say', who: 'archivist', text: 'Not every vault is a table. The Order collected every kind. Know them, Seeker, and you will choose the right one when it matters.' },
        { t: 'journal', title: 'Types of database', md: `
| Type | Idea | Examples |
|---|---|---|
| **Relational (RDBMS)** | Tables of rows and columns, manipulated with SQL | MySQL, PostgreSQL, Oracle, SQL Server |
| **NoSQL** | Unstructured or semi-structured, big data and real-time | Document (MongoDB), key-value (Redis, DynamoDB), column-family (Cassandra, HBase), graph (Neo4j) |
| Object-oriented | Objects that encapsulate data *and* behaviour | db4o, Versant |
| In-memory | Entirely in RAM for speed | Redis, Memcached |
| NewSQL | SQL + ACID with NoSQL-style scalability | Google Spanner, CockroachDB |
| Time-series | Time-stamped data (IoT, monitoring) | InfluxDB, Prometheus |
| Spatial | GIS data | PostGIS, Oracle Spatial |
| Multimodal | Several data models in one system | ArangoDB, OrientDB |
| Distributed | Data across nodes for scale and fault tolerance | Amazon Aurora, Cloud Spanner |
| Cloud | Hosted and managed in the cloud | Amazon RDS, Azure SQL |
| Columnar | Stores columns, not rows; good for analytics | Redshift, Parquet |
| Blockchain | Tamper-resistant distributed ledger | Bitcoin, Ethereum |
| XML | Stores and queries XML | BaseX, eXist-db |
` },
        { t: 'match', who: 'grant', prompt: 'Label each glass case with the products inside it.', pairs: [
          ['Relational', 'MySQL, PostgreSQL, Oracle'],
          ['Document (NoSQL)', 'MongoDB'],
          ['Column-family (NoSQL)', 'Cassandra, HBase'],
          ['Graph (NoSQL)', 'Neo4j'],
          ['Object-oriented', 'db4o, Versant'],
          ['Time-series', 'InfluxDB, Prometheus'],
          ['Multimodal', 'ArangoDB, OrientDB'],
          ['XML', 'BaseX, eXist-db'],
        ], explain: 'These are the example products the introduction lecture gives for each type.' },
        { t: 'match', who: 'juno', prompt: 'Vane’s shopping list just leaked. Which database type fits each job best?', pairs: [
          ['Millions of IoT sensor readings, queried by time range', 'Time-series'],
          ['Maps of flood zones and the roads that cross them', 'Spatial'],
          ['A tamper-resistant shared ledger of transactions', 'Blockchain'],
          ['Analytics that sum one column over billions of rows', 'Columnar'],
          ['Sub-millisecond lookups with all data held in RAM', 'In-memory'],
          ['Who-knows-whom networks of Syndicate contacts', 'Graph (NoSQL)'],
          ['SQL and ACID, but scaling out across the globe', 'NewSQL'],
        ], explain: 'Time-stamped data: time-series. GIS: spatial. Tamper-resistant ledger: blockchain. Column-at-a-time analytics: columnar. RAM-resident: in-memory. Relationships: graph. SQL + ACID + scale: NewSQL.' },
      ],
    },
    {
      id: 'r1-4-2', title: 'Who Holds the Keys', goal: 'Identify every kind of database user and what they do', scene: 'archive', topic: 'users',
      beats: [
        { t: 'say', who: 'juno', text: 'Vane has people in every role. If we know who does what in a database team, we know who to watch.' },
        { t: 'journal', title: 'Database users', md: `
- **End users**: *casual* (occasional, basic queries), *naïve* (simple interfaces, minimal knowledge), *power* (complex queries and reports).
- **Application developers**: front-end (build interfaces) and back-end (tables, schemas, stored procedures).
- **Database Administrators (DBAs)**: install, configure, back up, recover, secure and tune.
- **Data architects** and **database designers**: design the schema, relationships and constraints.
- **Data analysts** (extract, clean, report) and **data scientists** (statistics and machine learning).
- **Business executives and managers**: dashboards for decisions.
- **Security administrators** and **compliance officers** (HIPAA, GDPR); **auditors and compliance inspectors**.
- **External users** (customers, suppliers) and **report writers**.
` },
        { t: 'sort', who: 'grant', prompt: 'Sort these end users: casual, naïve or power?', bins: ['Casual', 'Naïve', 'Power'], items: [
          { text: 'Checks the library catalogue a few times a year with basic searches', bin: 0 },
          { text: 'Occasionally looks up a colleague’s phone extension', bin: 0 },
          { text: 'Uses the bank’s ATM menu with no idea a database exists', bin: 1 },
          { text: 'Taps through a supermarket self-checkout screen', bin: 1 },
          { text: 'Writes complex queries to build monthly sales reports', bin: 2 },
          { text: 'Builds reports that join five tables every week', bin: 2 },
        ], explain: 'Casual users query occasionally; naïve users work through simple interfaces with minimal knowledge; power users write complex queries and reports.' },
        { t: 'match', who: 'juno', prompt: 'Match each role to its responsibility.', pairs: [
          ['Database Administrator (DBA)', 'Installs, configures, backs up, recovers, secures and tunes'],
          ['Database designer / data architect', 'Designs the schema, relationships and constraints'],
          ['Back-end developer', 'Builds tables, schemas and stored procedures behind an app'],
          ['Front-end developer', 'Builds the user interfaces'],
          ['Data analyst', 'Extracts, cleans and reports on data'],
          ['Data scientist', 'Applies statistics and machine learning'],
          ['Compliance officer', 'Ensures rules such as HIPAA and GDPR are followed'],
        ], explain: 'Those are the user roles from the introduction lecture.' },
        { t: 'choice', who: 'grant', prompt: 'Someone inside the archive changed the backup schedule and the recovery settings the night before the break-in. Which role normally holds that power?', options: [
          { text: 'A power user', reply: 'Power users write complex queries and reports. Backups and recovery settings are an administration job.' },
          { text: 'The Database Administrator', correct: true, reply: 'Right. Installation, configuration, backup, recovery, security and tuning all belong to the DBA, which makes a corrupt DBA very dangerous.' },
          { text: 'A report writer', reply: 'Report writers produce reports from the data; they do not manage backup and recovery.' },
          { text: 'An external user', reply: 'Customers and suppliers never get near recovery settings.' },
        ] },
        { t: 'say', who: 'juno', text: 'So Vane has a DBA on the payroll. Lovely. I will start watching the admin logs.' },
      ],
    },
  ],
}
export default level
