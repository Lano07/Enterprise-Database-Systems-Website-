// Expedition (story mode) content model.
// World (one per realm) -> Level (one per topic/lesson) -> Sublevel (one per subtopic) -> Beats.
// Every interactive beat is auto-graded; several beats compute their own answers from the
// real engines (B+ tree, hashing, functional dependencies, precedence graphs, SQL, RA, XPath).
import type { RealmId } from '../content/types'
import type { SceneId } from '../ui/scenes'

export type Who = 'rook' | 'grant' | 'juno' | 'vane' | 'archivist'

export interface TableData { head: string[]; rows: (string | number | null)[][]; caption?: string }

export type Visual =
  | { kind: 'table'; table: TableData; hlRows?: number[]; hlCols?: number[] }
  | { kind: 'code'; lang: string; code: string }
  | { kind: 'md'; md: string }
  | { kind: 'bptree'; m: number; preset?: 'lecture' | 'after8' | 'search60'; insert?: number[] }
  | { kind: 'graph'; nodes: string[]; edges: [string, string][]; directed?: boolean; hl?: string[] }
  | { kind: 'erd'; a: string; b: string; name: string; ma?: string; mb?: string; attrsA?: string[]; attrsB?: string[] }
  | { kind: 'hash'; n: number; method: 'chaining' | 'linear' | 'double'; keys: (string | number)[] }
  | { kind: 'schedule'; ops: string }
  | { kind: 'json'; value: unknown }

interface Ask {
  prompt: string
  who?: Who
  visual?: Visual
  /** Shown under the reply once the challenge is solved, e.g. the B+ tree after the insert. */
  after?: Visual
}

export type Beat =
  // ---- story beats (click / Enter to advance)
  | { t: 'scene'; scene: SceneId; caption?: string }
  | { t: 'say'; who: Who; text: string }
  | { t: 'narrate'; text: string }
  | { t: 'journal'; title: string; md: string }
  | { t: 'relic'; title: string; year?: string; text: string }
  /** Show a picture (table, tree, graph, code…) with a caption; click to continue. */
  | { t: 'show'; who?: Who; text: string; visual: Visual }
  // ---- challenges (a wrong attempt costs a heart; the player retries until correct)
  /** Each option carries its own in-character reply: explain why it is right or wrong. */
  | (Ask & { t: 'choice'; options: { text: string; correct?: boolean; reply: string }[]; timer?: number })
  | (Ask & { t: 'multi'; options: string[]; answer: number[]; explain: string })
  | (Ask & { t: 'sort'; bins: string[]; items: { text: string; bin: number }[]; explain: string })
  /** items are written in the CORRECT order; the player sees them shuffled. */
  | (Ask & { t: 'order'; items: string[]; explain: string })
  | (Ask & { t: 'match'; pairs: [string, string][]; explain: string })
  /** Click rows, columns or cells of a table. answer: row indices, column indices, or [row, col] pairs. */
  | (Ask & { t: 'pick'; table: TableData; mode: 'rows' | 'cols' | 'cells'; answer: (number | [number, number])[]; explain: string })
  | (Ask & { t: 'fill'; accept: string[]; explain: string; placeholder?: string })
  | (Ask & { t: 'num'; answer: number; tol?: number; explain: string; unit?: string })
  /** Graded by comparing the player's result set with the solution's on a fresh copy of the dataset. */
  | (Ask & { t: 'sql'; dataset: string; solution: string; starter?: string; ordered?: boolean; hint?: string; explain: string })
  /** Relational algebra, graded against the solution expression (relations: DreamHome + Employee/Department). */
  | (Ask & { t: 'ra'; solution: string; starter?: string; explain: string })
  /** Traverse a B+ tree: click each page on the search path for `key`, root to leaf. */
  | (Ask & { t: 'path'; tree: { m: number; preset?: 'lecture' | 'after8' | 'search60'; insert?: number[] }; key: number; explain: string })
  /** Hashing: after inserting `keys`, click the slot where `key` will be stored (computed by the engine). */
  | (Ask & { t: 'slot'; n: number; method: 'chaining' | 'linear' | 'double'; keys: (string | number)[]; key: string | number; explain: string })
  /** Select attributes that form a candidate key of R under the FDs (e.g. "A,B->C"). Graded by the FD engine. */
  | (Ask & { t: 'key'; attrs: string[]; fds: string[]; explain: string })
  /** Draw the precedence graph of a schedule like "r1(X) w2(X) ..." (edges computed by the engine). */
  | (Ask & { t: 'edges'; schedule: string; explain: string })
  /** Type an XPath expression that selects the same nodes as the solution on the given document. */
  | (Ask & { t: 'xpath'; doc: string; solution: string; explain: string })
  /** Select every attribute of the closure {start}+ under the FDs (computed by the FD engine). */
  | (Ask & { t: 'closure'; attrs: string[]; fds: string[]; start: string[]; explain: string })
  /** Write an XQuery FLWOR (for/let/where/order by/return subset); graded by comparing its output with the solution's. */
  | (Ask & { t: 'xquery'; doc: string; solution: string; starter?: string; explain: string })
  /** Write a SQL/JSON path such as $.orders[*].totalAmount; graded by comparing results with the solution's. */
  | (Ask & { t: 'jsonpath'; doc: unknown; solution: string; starter?: string; explain: string })
  /** Write a MongoDB-style find() filter (JSON); graded by comparing the matched documents with the solution's. */
  | (Ask & { t: 'find'; collection: Record<string, unknown>[]; solution: string; starter?: string; explain: string })

export interface Sublevel {
  id: string
  title: string
  /** One-line learning objective shown on the level select and results screen. */
  goal: string
  scene: SceneId
  /** Overrides the level's mastery topic for this sublevel. */
  topic?: string
  beats: Beat[]
}

export interface Level {
  id: string
  realm: RealmId
  /** Sort order within the world (matches the lesson order). */
  order: number
  title: string
  /** The classic lesson this level teaches (linked as the reading reference). */
  lesson: string
  /** Topic key from the realm's question bank, so expedition answers feed mastery. */
  topic: string
  summary: string
  sublevels: Sublevel[]
}
