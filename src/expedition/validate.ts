// Structural + executable validation of every Expedition level.
// Runs in the browser (window.__dbq.checkExpeditions) and in Node (npm run check:exp).
import type { Beat, Level, TableData, Visual } from './types'
import { levelsReady } from './index'
import { WORLDS } from './worlds'
import { lessonById, CONTENT } from '../content'
import { createDb, run } from '../engine/sql'
import { DATASETS } from '../engine/datasets'
import { evaluate, parseRa } from '../engine/ra'
import { candidateKeys, closure, type FD } from '../engine/fd'
import { jsonPath, matches } from '../tools/JsonLab'
import { BPlusTree, lectureTree, afterInsert8 } from '../engine/bptree'
import { parseSchedule, precedence } from '../tools/Concurrency'
import { loadRelations } from '../tools/RelAlgebra'

const SCENES = ['archive', 'venice', 'caves', 'forge', 'observatory', 'jungle', 'andes', 'sunken', 'tower', 'islands', 'camp', 'vault']
const WHO = ['rook', 'grant', 'juno', 'vane', 'archivist']
const CHALLENGES = new Set(['choice', 'multi', 'sort', 'order', 'match', 'pick', 'fill', 'num', 'sql', 'ra', 'path', 'slot', 'key', 'edges', 'xpath', 'closure', 'xquery', 'jsonpath', 'find'])

export interface ExpReport { levels: number; sublevels: number; beats: number; challenges: number; journals: number; relics: number; problems: string[]; warnings: string[] }

const parseFds = (fds: string[]): FD[] => fds.map((f) => { const [l, r] = f.split(/->|→/); return { lhs: (l || '').split(',').map((s) => s.trim()).filter(Boolean), rhs: (r || '').split(',').map((s) => s.trim()).filter(Boolean) } })

function checkTable(t: TableData, where: string, P: string[]) {
  if (!t || !Array.isArray(t.head) || !t.head.length) { P.push(`${where}: table has no head`); return }
  t.rows.forEach((r, i) => { if (r.length !== t.head.length) P.push(`${where}: row ${i} has ${r.length} cells, head has ${t.head.length}`) })
}

function checkVisual(v: Visual | undefined, where: string, P: string[]) {
  if (!v) return
  if (v.kind === 'table') checkTable(v.table, where + ' visual', P)
  if (v.kind === 'bptree') { try { const t = new BPlusTree(v.m, v.preset === 'lecture' ? lectureTree() : v.preset === 'after8' ? afterInsert8() : undefined); (v.insert || []).forEach((k) => t.insert(k)) } catch (e) { P.push(`${where}: bptree visual fails: ${(e as Error).message}`) } }
  if (v.kind === 'graph') v.edges.forEach(([a, b]) => { if (!v.nodes.includes(a) || !v.nodes.includes(b)) P.push(`${where}: graph edge ${a}->${b} uses an unknown node`) })
  if (v.kind === 'schedule' && !parseSchedule(v.ops).length) P.push(`${where}: schedule visual parses to nothing`)
}

const empty = (s: unknown) => typeof s !== 'string' || !s.trim()

export async function validateExpeditions(opts: { dom?: boolean } = {}): Promise<ExpReport> {
  const P: string[] = [], W: string[] = []
  const rep: ExpReport = { levels: 0, sublevels: 0, beats: 0, challenges: 0, journals: 0, relics: 0, problems: P, warnings: W }
  const subIds = new Set<string>(), levelIds = new Set<string>(), relicTitles = new Set<string>()
  const lessonsCovered = new Set<string>()
  let rels: Awaited<ReturnType<typeof loadRelations>> | null = null

  const LEVELS = await levelsReady
  rep.levels = LEVELS.length
  for (const lv of LEVELS as Level[]) {
    const L = `level ${lv.id}`
    if (levelIds.has(lv.id)) P.push(`${L}: duplicate level id`)
    levelIds.add(lv.id)
    if (!WORLDS.some((w) => w.realm === lv.realm)) P.push(`${L}: unknown realm ${lv.realm}`)
    const lesson = lessonById(lv.lesson)
    if (!lesson) P.push(`${L}: lesson ${lv.lesson} does not exist`)
    else if (lesson.realm !== lv.realm) P.push(`${L}: lesson ${lv.lesson} belongs to ${lesson.realm}`)
    lessonsCovered.add(lv.lesson)
    const topics = CONTENT[lv.realm]?.topics || {}
    if (!(lv.topic in topics)) P.push(`${L}: topic "${lv.topic}" is not a topic of ${lv.realm} (${Object.keys(topics).join(', ')})`)
    if (!lv.sublevels.length) P.push(`${L}: no sublevels`)
    if (empty(lv.title) || empty(lv.summary)) P.push(`${L}: missing title or summary`)

    for (const sub of lv.sublevels) {
      rep.sublevels++
      const S = `${sub.id}`
      if (subIds.has(sub.id)) P.push(`${S}: duplicate sublevel id`)
      subIds.add(sub.id)
      if (sub.topic && !(sub.topic in topics)) P.push(`${S}: topic "${sub.topic}" is not a topic of ${lv.realm}`)
      if (!SCENES.includes(sub.scene)) P.push(`${S}: unknown scene ${sub.scene}`)
      if (empty(sub.title) || empty(sub.goal)) P.push(`${S}: missing title or goal`)
      const ch = sub.beats.filter((b) => CHALLENGES.has(b.t)).length
      const jr = sub.beats.filter((b) => b.t === 'journal').length
      if (ch < 2) P.push(`${S}: only ${ch} challenge(s); every sublevel needs at least 2`)
      if (!jr) W.push(`${S}: no journal note`)
      if (sub.beats.length < 5) W.push(`${S}: only ${sub.beats.length} beats`)

      for (let i = 0; i < sub.beats.length; i++) {
        const b = sub.beats[i] as Beat
        rep.beats++
        const B = `${S}#${i}(${b.t})`
        if (CHALLENGES.has(b.t)) rep.challenges++
        const who = (b as { who?: string }).who
        if (who && !WHO.includes(who)) P.push(`${B}: unknown speaker ${who}`)
        if ('prompt' in b && empty(b.prompt)) P.push(`${B}: empty prompt`)
        if ('visual' in b) checkVisual(b.visual, B, P)
        if ('after' in b) checkVisual(b.after, B + ' after', P)
        if ('explain' in b && empty((b as { explain?: string }).explain)) P.push(`${B}: empty explain`)
        try {
          switch (b.t) {
            case 'scene': if (!SCENES.includes(b.scene)) P.push(`${B}: unknown scene ${b.scene}`); break
            case 'say': case 'narrate': if (empty(b.text)) P.push(`${B}: empty text`); if (b.text.length > 420) W.push(`${B}: very long line (${b.text.length} chars)`); break
            case 'journal': rep.journals++; if (empty(b.md) || empty(b.title)) P.push(`${B}: empty journal`); break
            case 'relic': rep.relics++; if (empty(b.text) || empty(b.title)) P.push(`${B}: empty relic`); if (relicTitles.has(b.title)) P.push(`${B}: relic title "${b.title}" is used twice`); relicTitles.add(b.title); break
            case 'choice': {
              const n = b.options.filter((o) => o.correct).length
              if (n !== 1) P.push(`${B}: ${n} correct options (need exactly 1)`)
              if (b.options.length < 2) P.push(`${B}: fewer than 2 options`)
              b.options.forEach((o, k) => { if (empty(o.reply) || empty(o.text)) P.push(`${B}: option ${k} missing text or reply`) })
              break
            }
            case 'multi':
              if (!b.answer.length) P.push(`${B}: empty answer`)
              b.answer.forEach((a) => { if (a < 0 || a >= b.options.length) P.push(`${B}: answer index ${a} out of range`) })
              if (new Set(b.answer).size !== b.answer.length) P.push(`${B}: duplicate answer index`)
              break
            case 'sort':
              if (b.bins.length < 2) P.push(`${B}: fewer than 2 bins`)
              b.items.forEach((it, k) => { if (it.bin < 0 || it.bin >= b.bins.length) P.push(`${B}: item ${k} bin ${it.bin} out of range`) })
              b.bins.forEach((bn, k) => { if (!b.items.some((it) => it.bin === k)) W.push(`${B}: bin "${bn}" has no items`) })
              if (new Set(b.items.map((x) => x.text)).size !== b.items.length) P.push(`${B}: duplicate item text`)
              break
            case 'order':
              if (b.items.length < 3) P.push(`${B}: fewer than 3 items`)
              if (new Set(b.items).size !== b.items.length) P.push(`${B}: duplicate items (order cannot be graded)`)
              break
            case 'match':
              if (b.pairs.length < 2) P.push(`${B}: fewer than 2 pairs`)
              if (new Set(b.pairs.map((p) => p[0])).size !== b.pairs.length) P.push(`${B}: duplicate left-hand items`)
              break
            case 'pick': {
              checkTable(b.table, B, P)
              const R = b.table.rows.length, C = b.table.head.length
              if (!b.answer.length) P.push(`${B}: empty answer`)
              b.answer.forEach((a) => {
                if (b.mode === 'cells') { if (!Array.isArray(a) || a[0] < 0 || a[0] >= R || a[1] < 0 || a[1] >= C) P.push(`${B}: cell ${JSON.stringify(a)} out of range`) }
                else if (Array.isArray(a) || a < 0 || a >= (b.mode === 'rows' ? R : C)) P.push(`${B}: ${b.mode} index ${JSON.stringify(a)} out of range`)
              })
              break
            }
            case 'fill': if (!b.accept.length || b.accept.some(empty)) P.push(`${B}: empty accept list`); break
            case 'num': if (!Number.isFinite(b.answer)) P.push(`${B}: answer is not a number`); break
            case 'sql': {
              if (!DATASETS.some((d) => d.id === b.dataset)) { P.push(`${B}: unknown dataset ${b.dataset}`); break }
              const db = await createDb(b.dataset)
              const r = run(db, b.solution)
              db.close()
              if (r.error) P.push(`${B}: solution fails: ${r.error}`)
              else if (!r.sets.length || !r.sets[r.sets.length - 1].values.length) P.push(`${B}: solution returns no rows (cannot be graded reliably)`)
              break
            }
            case 'ra': {
              rels ??= await loadRelations()
              const { result } = evaluate(parseRa(b.solution), rels)
              if (!result.rows.length) P.push(`${B}: RA solution returns no rows`)
              if (b.starter) { try { parseRa(b.starter) } catch { /* starters may be partial */ } }
              break
            }
            case 'path': {
              const t = new BPlusTree(b.tree.m, b.tree.preset === 'lecture' ? lectureTree() : b.tree.preset === 'after8' ? afterInsert8() : undefined)
              ;(b.tree.insert || []).forEach((k) => t.insert(k))
              if (t.root.leaf) W.push(`${B}: tree is a single leaf; the path is trivial`)
              break
            }
            case 'slot': if (b.n < 2) P.push(`${B}: table too small`); if (b.method !== 'chaining' && b.keys.length + 1 > b.n) P.push(`${B}: open addressing table would overflow`); break
            case 'key': {
              const fds = parseFds(b.fds)
              fds.forEach((f) => [...f.lhs, ...f.rhs].forEach((a) => { if (!b.attrs.includes(a)) P.push(`${B}: FD uses unknown attribute ${a}`) }))
              if (!candidateKeys(b.attrs, fds).length) P.push(`${B}: no candidate key found`)
              break
            }
            case 'edges': {
              const ops = parseSchedule(b.schedule)
              if (new Set(ops.map((o) => o.t)).size < 2) P.push(`${B}: schedule needs 2+ transactions`)
              if (!precedence(ops).size) W.push(`${B}: schedule has no conflicts (empty graph)`)
              break
            }
            case 'show': if (empty(b.text)) P.push(`${B}: empty caption`); break
            case 'closure': {
              const fds = parseFds(b.fds)
              fds.forEach((f) => [...f.lhs, ...f.rhs].forEach((a) => { if (!b.attrs.includes(a)) P.push(`${B}: FD uses unknown attribute ${a}`) }))
              b.start.forEach((a) => { if (!b.attrs.includes(a)) P.push(`${B}: start attribute ${a} not in attrs`) })
              if (closure(b.start, fds).size === b.start.length) W.push(`${B}: closure adds nothing (trivial)`)
              break
            }
            case 'jsonpath': { const r = jsonPath(b.doc, b.solution); if (!r.length) P.push(`${B}: JSON path solution returns nothing`); break }
            case 'find': {
              const f = JSON.parse(b.solution)
              const hits = b.collection.filter((d) => matches(d, f)).length
              if (!hits) P.push(`${B}: find() solution matches no documents`)
              if (hits === b.collection.length) W.push(`${B}: find() solution matches every document`)
              break
            }
            case 'xquery': {
              if (!opts.dom) break
              const { parseXml, flwor } = await import('../engine/xml')
              const p = parseXml(b.doc)
              if (!p.doc) { P.push(`${B}: document is not well-formed: ${p.error}`); break }
              if (!flwor(p.doc, b.solution).out.length) P.push(`${B}: XQuery solution returns nothing`)
              break
            }
            case 'xpath': {
              if (!opts.dom) break
              const { parseXml, xpath } = await import('../engine/xml')
              const p = parseXml(b.doc)
              if (!p.doc) { P.push(`${B}: document is not well-formed: ${p.error}`); break }
              const out = xpath(p.doc, b.solution)
              if (out.kind === 'nodes' && !out.items.length) P.push(`${B}: XPath solution selects nothing`)
              break
            }
          }
        } catch (e) { P.push(`${B}: threw ${(e as Error).message}`) }
      }
    }
  }
  // coverage: every classic lesson should have an expedition level
  for (const realm of Object.keys(CONTENT) as (keyof typeof CONTENT)[]) for (const l of CONTENT[realm].lessons) if (!lessonsCovered.has(l.id)) W.push(`lesson ${l.id} has no expedition level yet`)
  return rep
}
