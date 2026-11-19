import type { RealmId } from '../content/types'
import type { SceneId } from '../ui/scenes'

// The Expedition story: an original treasure-hunting adventure. The Order of the Index, a secret
// guild of archivists, split the legendary Relational Codex into ten fragments and hid them in ruins
// around the world. Each fragment can only be recovered by someone who truly understands the database
// idea it guards. Silas Vane and the Null Syndicate want to corrupt the Codex, turning every value in
// the world's databases into NULL. You are Rook, a rookie data archaeologist, with Dr. Elias Grant
// (mentor) and Juno Park (comms and hacking) at your side.

export interface World {
  realm: RealmId
  n: number
  place: string
  region: string
  scene: SceneId
  fragment: string
  /** Short label for the overworld map. */
  short: string
  tagline: string
  map: { x: number; y: number }
}

export const WORLDS: World[] = [
  { realm: 'r1', n: 1, place: 'The Archive of Port of Spain', region: 'Trinidad', scene: 'archive', fragment: 'The Fragment of Foundations', short: 'Trinidad', map: { x: 34, y: 116 },
    tagline: 'A flooded colonial archive, a ledger nobody can read, and the first clue to the Codex.' },
  { realm: 'r2', n: 2, place: 'The Merchant Ledgers of Venice', region: 'Italy', scene: 'venice', fragment: 'The Fragment of Rules', short: 'Venice', map: { x: 98, y: 102 },
    tagline: 'Guild merchants wrote their laws as riddles. Turn them into rules, then query their vaults with pure algebra.' },
  { realm: 'r3', n: 3, place: 'The Cartographers’ Caves', region: 'Atlas Mountains, Morocco', scene: 'caves', fragment: 'The Fragment of Maps', short: 'Morocco', map: { x: 162, y: 118 },
    tagline: 'Cave walls covered in ancient entity maps. Read their multiplicities or wander forever.' },
  { realm: 'r4', n: 4, place: 'The Sunken Forge of Normalia', region: 'Iceland', scene: 'forge', fragment: 'The Fragment of Forms', short: 'Iceland', map: { x: 226, y: 104 },
    tagline: 'A volcanic forge where bloated tables are hammered into pure, anomaly-free forms.' },
  { realm: 'r5', n: 5, place: 'The Clockwork Observatory', region: 'Prague, Czechia', scene: 'observatory', fragment: 'The Fragment of Plans', short: 'Prague', map: { x: 290, y: 116 },
    tagline: 'Every gear is a query step. Find the cheapest path before the clock strikes midnight.' },
  { realm: 'r6', n: 6, place: 'The World-Tree Temple', region: 'Cambodia', scene: 'jungle', fragment: 'The Fragment of Indexes', short: 'Cambodia', map: { x: 352, y: 80 },
    tagline: 'A temple built like a balanced tree, and vaults that open only to the right hash.' },
  { realm: 'r7', n: 7, place: 'The Twin Bridges of the Andes', region: 'Peru', scene: 'andes', fragment: 'The Fragment of Transactions', short: 'Peru', map: { x: 296, y: 42 },
    tagline: 'Two crews, one fragile bridge. Lock it wrong and nobody crosses; lose the log and nobody returns.' },
  { realm: 'r8', n: 8, place: 'The Drowned City of SQLantis', region: 'Caribbean Sea', scene: 'sunken', fragment: 'The Fragment of Queries', short: 'SQLantis', map: { x: 228, y: 28 },
    tagline: 'A city whose every door answers only to a well-formed query.' },
  { realm: 'r9', n: 9, place: 'The Tower of Tags', region: 'Mesopotamia, Iraq', scene: 'tower', fragment: 'The Fragment of Markup', short: 'Babylon', map: { x: 156, y: 44 },
    tagline: 'A tower of nested chambers. Climb it with paths, prove every scroll is well-formed and valid.' },
  { realm: 'r10', n: 10, place: 'The Shifting Archipelago', region: 'South Pacific', scene: 'islands', fragment: 'The Fragment of Shapes', short: 'Pacific', map: { x: 84, y: 32 },
    tagline: 'Islands that change shape with the tide: documents, keys, columns and graphs. Choose wisely.' },
]

export const worldOf = (realm: string) => WORLDS.find((w) => w.realm === realm)
