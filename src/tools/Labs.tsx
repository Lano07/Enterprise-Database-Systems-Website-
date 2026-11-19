// Custom-input laboratories: type in your own values and watch each algorithm run step by step.
// Every lab is deterministic and explains each step in the course's own terms.
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { candidateKeys, closure, fdText, fmt, isSuperkey, lossless, projectFDs, violations, type FD } from '../engine/fd'
import { BPlusTree, lectureTree, type BNode, type Snap } from '../engine/bptree'
import { BptView } from './BTree'
import { HashTable, hashInsert, type HashState, type Trace } from './Hashing'
import { Graph, opText, parseSchedule, precedence, topo, type Op } from './Concurrency'
import { cost, plansFor, type Contract, type Plan } from './Optimizer'
import { evaluate, parseRa, type Rel, type Step as RaStep } from '../engine/ra'
import { loadRelations, Pipeline, RelView } from './RelAlgebra'
import { MULTS, phrase, RelSvg, type Mult } from './widgets2'
import { CodeEditor } from '../ui/CodeEditor'
import { FORGE_STAGES } from './Forge'

const words = (s: string) => s.split(/[,\s]+/).map((x) => x.trim()).filter(Boolean)
const setText = (xs: Iterable<string>) => '{' + [...xs].join(', ') + '}'

function Note({ children, tone }: { children: ReactNode; tone?: 'ok' | 'bad' | 'warn' }) {
  return <div className="q-explain" style={{ background: tone === 'ok' ? 'var(--ok-soft)' : tone === 'bad' ? 'var(--bad-soft)' : tone === 'warn' ? 'var(--warn-soft)' : undefined }}>{children}</div>
}

/** ▶ autoplay + ◀ ▶ step controls shared by the step-through labs. */
function useStepper(count: number, resetKey: unknown) {
  const [i, setI] = useState(0)
  const [play, setPlay] = useState(false)
  useEffect(() => { setI(0); setPlay(false) }, [resetKey])
  useEffect(() => {
    if (!play) return
    if (i >= count - 1) { setPlay(false); return }
    const t = setTimeout(() => setI((x) => Math.min(count - 1, x + 1)), 900)
    return () => clearTimeout(t)
  }, [play, i, count])
  const bar = count > 0 && (
    <div className="row small" style={{ margin: '6px 0' }}>
      <button className="btn sm" onClick={() => { setPlay(false); setI(0) }} disabled={i === 0}>⏮</button>
      <button className="btn sm" onClick={() => { setPlay(false); setI((x) => Math.max(0, x - 1)) }} disabled={i === 0}>◀</button>
      <button className="btn sm primary" onClick={() => { if (i >= count - 1) setI(0); setPlay((p) => !p) }}>{play ? '❚❚ Pause' : '▶ Play'}</button>
      <button className="btn sm" onClick={() => { setPlay(false); setI((x) => Math.min(count - 1, x + 1)) }} disabled={i >= count - 1}>▶</button>
      <button className="btn sm" onClick={() => { setPlay(false); setI(count - 1) }} disabled={i >= count - 1}>⏭</button>
      <span className="mono">step {Math.min(i, count - 1) + 1}/{count}</span>
    </div>
  )
  return { i: Math.min(i, Math.max(0, count - 1)), bar }
}

// =====================================================================================
// 1. Functional dependency & normalization workbench
// =====================================================================================
function parseFdLines(src: string, attrs: string[]) {
  const fds: FD[] = [], errors: string[] = []
  src.split(/\n|;/).map((l) => l.trim()).filter(Boolean).forEach((line) => {
    const parts = line.split(/->|→/)
    if (parts.length !== 2) { errors.push(`“${line}” needs exactly one arrow (->)`); return }
    const lhs = words(parts[0]), rhs = words(parts[1])
    const bad = [...lhs, ...rhs].filter((a) => !attrs.includes(a))
    if (!lhs.length || !rhs.length) errors.push(`“${line}” needs attributes on both sides`)
    else if (bad.length) errors.push(`“${line}” uses ${bad.join(', ')}, not in the relation`)
    else fds.push({ lhs, rhs })
  })
  return { fds, errors }
}

function closureTrace(start: string[], fds: FD[]) {
  const have = new Set(start)
  const steps: string[] = [`Start with ${setText(start)}.`]
  let changed = true
  while (changed) {
    changed = false
    for (const f of fds) {
      if (!f.lhs.every((a) => have.has(a))) continue
      const add = f.rhs.filter((a) => !have.has(a))
      if (!add.length) continue
      add.forEach((a) => have.add(a))
      steps.push(`${fdText(f)} fires (we already have ${fmt(f.lhs)}), so add ${add.join(', ')}.`)
      changed = true
    }
  }
  steps.push(`No more dependencies fire. Closure = ${setText(have)}.`)
  return { set: have, steps }
}

const subsets = <T,>(xs: T[]) => xs.reduce<T[][]>((acc, x) => acc.concat(acc.map((s) => [...s, x])), [[]])

function analyse(attrs: string[], fds: FD[]) {
  const keys = candidateKeys(attrs, fds)
  const prime = new Set(keys.flat())
  const rows: { fd: string; kind: string; why: string; bad: boolean }[] = []
  let partial = false, transitive = false, bcnf = false
  // partial dependencies via closures of proper subsets of composite keys (catches implied FDs too)
  const partialSeen = new Set<string>()
  for (const k of keys.filter((k) => k.length > 1)) {
    for (const s of subsets(k).filter((s) => s.length && s.length < k.length)) {
      const dep = [...closure(s, fds)].filter((a) => !s.includes(a) && !prime.has(a))
      if (!dep.length) continue
      const id = s.join(',') + '>' + dep.join(',')
      if (partialSeen.has(id)) continue
      partialSeen.add(id)
      partial = true
      rows.push({ fd: `${fmt(s)} → ${dep.join(', ')}`, kind: 'Partial (breaks 2NF)', why: `${fmt(s)} is only part of the candidate key ${fmt(k)}, yet it determines the non-key attribute${dep.length > 1 ? 's' : ''} ${dep.join(', ')}.`, bad: true })
    }
  }
  for (const f of fds) {
    const rhs = f.rhs.filter((a) => !f.lhs.includes(a))
    if (!rhs.length) { rows.push({ fd: fdText(f), kind: 'Trivial', why: 'The right side is contained in the left side.', bad: false }); continue }
    if (isSuperkey(f.lhs, attrs, fds)) { rows.push({ fd: fdText(f), kind: 'Full dependency on a key', why: `${fmt(f.lhs)} is a superkey${keys.some((k) => k.length === f.lhs.length && k.every((a) => f.lhs.includes(a))) ? ' (a candidate key)' : ''}, which is always fine.`, bad: false }); continue }
    const partOfKey = keys.some((k) => k.length > f.lhs.length && f.lhs.every((a) => k.includes(a)))
    const nonPrime = rhs.filter((a) => !prime.has(a))
    if (nonPrime.length && partOfKey) continue // already reported as partial
    if (nonPrime.length) {
      transitive = true
      rows.push({ fd: `${fmt(f.lhs)} → ${nonPrime.join(', ')}`, kind: 'Transitive (breaks 3NF)', why: `${fmt(f.lhs)} is not a key, so ${nonPrime.join(', ')} depend${nonPrime.length > 1 ? '' : 's'} on the key only through ${fmt(f.lhs)} (key → ${fmt(f.lhs)} → ${nonPrime.join(', ')}).`, bad: true })
    } else {
      bcnf = true
      rows.push({ fd: fdText(f), kind: 'Breaks BCNF only', why: `${fmt(f.lhs)} is not a superkey, but ${rhs.join(', ')} ${rhs.length > 1 ? 'are' : 'is'} prime (part of a candidate key), so 3NF still holds.`, bad: false })
    }
  }
  const nf = partial ? '1NF' : transitive ? '2NF' : bcnf ? '3NF' : 'BCNF'
  return { keys, prime, rows, nf }
}

function decompose(attrs: string[], fds: FD[]) {
  let rels = [attrs]
  const steps: string[] = []
  for (let guard = 0; guard < 25; guard++) {
    const at = rels.findIndex((r) => violations(r, fds).length)
    if (at < 0) break
    const v = violations(rels[at], fds)[0]
    const y = v.fd.rhs.filter((a) => !v.fd.lhs.includes(a) && rels[at].includes(a))
    if (!y.length) break
    const rest = rels[at].filter((a) => !y.includes(a)), split = [...v.fd.lhs, ...y]
    steps.push(`${v.kind === 'partial' ? 'Partial' : 'Transitive'} dependency ${fmt(v.fd.lhs)} → ${y.join(', ')} in (${rels[at].join(', ')}): move ${y.join(', ')} with a copy of ${fmt(v.fd.lhs)} into (${split.join(', ')}), leaving (${rest.join(', ')}). ${fmt(v.fd.lhs)} stays behind as a foreign key.`)
    rels = [...rels.slice(0, at), rest, split, ...rels.slice(at + 1)]
  }
  const proj = rels.map((r) => projectFDs(r, fds))
  const all = proj.flat()
  const preserved = fds.every((f) => f.rhs.every((a) => closure(f.lhs, all).has(a)))
  return { rels, steps, lossless: lossless(attrs, rels, fds), preserved }
}

export function FdWorkbench() {
  const [name, setName] = useState('R')
  const [attrText, setAttrText] = useState('StudentId, StudentName, CourseId, CourseTitle, Credits, Grade')
  const [fdTextSrc, setFdTextSrc] = useState('StudentId -> StudentName\nCourseId -> CourseTitle, Credits\nStudentId, CourseId -> Grade')
  const attrs = useMemo(() => [...new Set(words(attrText))], [attrText])
  const { fds, errors } = useMemo(() => parseFdLines(fdTextSrc, attrs), [fdTextSrc, attrs])
  const [x, setX] = useState<string[]>(['StudentId'])
  const xs = x.filter((a) => attrs.includes(a))
  const trace = useMemo(() => closureTrace(xs, fds), [xs, fds])
  const an = useMemo(() => (attrs.length && attrs.length <= 14 ? analyse(attrs, fds) : null), [attrs, fds])
  const dec = useMemo(() => (attrs.length && attrs.length <= 14 ? decompose(attrs, fds) : null), [attrs, fds])
  const load = (k: number) => { const st = FORGE_STAGES[k]; setName(st.id); setAttrText(st.attrs.join(', ')); setFdTextSrc(st.fds.map((f) => `${f.lhs.join(', ')} -> ${f.rhs.join(', ')}`).join('\n')); setX([st.fds[0].lhs[0]]) }
  const isKey = an?.keys.some((k) => k.length === xs.length && k.every((a) => xs.includes(a)))
  return (
    <div>
      <p className="lede">Type any relation and its functional dependencies. The workbench computes closures step by step, finds every candidate key, classifies each dependency, names the highest normal form and decomposes the relation to 3NF.</p>
      <div className="row" style={{ marginBottom: 8 }}><span className="small muted">Load a lecture example:</span>{FORGE_STAGES.map((st, k) => <button key={st.id} className="btn sm" onClick={() => load(k)}>{st.title}</button>)}</div>
      <div className="tool-grid">
        <div className="panel">
          <div className="row" style={{ marginBottom: 6 }}><label className="small">Name <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={{ width: 110 }} /></label></div>
          <label className="small" style={{ display: 'block', fontWeight: 800 }}>Attributes (comma-separated)</label>
          <input type="text" value={attrText} onChange={(e) => setAttrText(e.target.value)} style={{ width: '100%', fontFamily: 'var(--f-code)' }} aria-label="Attributes" />
          <label className="small" style={{ display: 'block', fontWeight: 800, marginTop: 8 }}>Functional dependencies (one per line, e.g. A, B -&gt; C)</label>
          <textarea value={fdTextSrc} onChange={(e) => setFdTextSrc(e.target.value)} rows={5} style={{ fontFamily: 'var(--f-code)' }} aria-label="Functional dependencies" />
          {errors.map((e) => <div key={e} className="res-err small">⚠ {e}</div>)}
          {attrs.length > 14 && <div className="res-err small">Up to 14 attributes, please (key search is exponential).</div>}
        </div>
        <div className="panel">
          <h3>Closure calculator</h3>
          <div className="small muted">Select a set X, then read off X⁺:</div>
          <div>{attrs.map((a) => <span key={a} className={'attr-chip' + (xs.includes(a) ? ' on' : '')} onClick={() => setX((s) => (s.includes(a) ? s.filter((y) => y !== a) : [...s, a]))} role="checkbox" aria-checked={xs.includes(a)} tabIndex={0}>{a}</span>)}</div>
          <ol className="small" style={{ paddingLeft: 18, margin: '8px 0' }}>{trace.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
          {xs.length > 0 && <div className="small"><b>{setText(xs)}</b> is {trace.set.size === attrs.length ? (isKey ? <span className="tag ok">a candidate key</span> : <span className="tag warn">a superkey, but not minimal</span>) : <span className="tag">not a key</span>}</div>}
        </div>
      </div>
      {an && (
        <div className="panel" style={{ marginTop: 14 }}>
          <div className="row"><h3 style={{ margin: 0 }}>{name}({attrs.join(', ')})</h3><span className="spacer" /><span className={'tag px ' + (an.nf === 'BCNF' || an.nf === '3NF' ? 'ok' : 'bad')}>HIGHEST NORMAL FORM: {an.nf}</span></div>
          <p className="small" style={{ margin: '8px 0' }}>Candidate key{an.keys.length > 1 ? 's' : ''}: {an.keys.map((k) => <b key={k.join()} className="mono" style={{ marginRight: 8 }}>{setText(k)}</b>)} · Prime attributes: {setText(an.prime)} · Non-prime: {setText(attrs.filter((a) => !an.prime.has(a)))}</p>
          <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Dependency</th><th>Classification</th><th>Why</th></tr></thead>
            <tbody>{an.rows.map((r, i) => <tr key={i}><td className="mono">{r.fd}</td><td><span className={'tag ' + (r.bad ? 'bad' : r.kind.startsWith('Breaks') ? 'warn' : 'ok')}>{r.kind}</span></td><td className="small">{r.why}</td></tr>)}</tbody></table></div>
        </div>
      )}
      {dec && (
        <div className="panel" style={{ marginTop: 14 }}>
          <h3>Decomposition to 3NF</h3>
          {dec.steps.length ? <ol className="small" style={{ paddingLeft: 18 }}>{dec.steps.map((s, i) => <li key={i}>{s}</li>)}</ol> : <div className="small muted">No partial or transitive dependencies: the relation is already in 3NF.</div>}
          <div className="row" style={{ gap: 8 }}>{dec.rels.map((r, i) => { const k = candidateKeys(r, projectFDs(r, fds))[0] || r; return <span key={i} className="tag acc mono" style={{ fontSize: '.8rem' }}>R{i + 1}({r.map((a) => (k.includes(a) ? a + '*' : a)).join(', ')})</span> })}</div>
          <div className="small" style={{ marginTop: 6 }}>* = key attribute · Lossless join: <b className={dec.lossless ? 'res-ok' : 'res-err'}>{dec.lossless ? 'yes' : 'no'}</b> · Dependencies preserved: <b className={dec.preserved ? 'res-ok' : 'res-err'}>{dec.preserved ? 'yes' : 'no'}</b></div>
        </div>
      )}
    </div>
  )
}

// =====================================================================================
// 2. Query cost calculator (lecture cost model from the Optimizer)
// =====================================================================================
const planName = (p: Plan, a: string, b: string) => {
  const nm = (x: 'A' | 'B') => (x === 'A' ? a : b)
  switch (p.m) {
    case 'linear': return 'Linear search (file scan)'
    case 'index': return 'Index search (SEEK)'
    case 'nested': return `Nested loop, ${nm(p.outer)} outer`
    case 'indexjoin': return `Index join, ${nm(p.outer)} outer → SEEK ${nm(p.outer === 'A' ? 'B' : 'A')}`
    case 'hash': return `Hash join, build on ${nm(p.build)}`
  }
}

export function CostLab() {
  const [kind, setKind] = useState<'single' | 'join'>('join')
  const [A, setA] = useState({ name: 'Loan', rows: 10000, filtered: 100, index: false })
  const [B, setB] = useState({ name: 'Book', rows: 2000, filtered: 2000, index: true })
  const [memory, setMemory] = useState(5000)
  const [unique, setUnique] = useState(true)
  const [pos, setPos] = useState(650)
  const c: Contract = {
    id: 'custom', title: 'Custom', brief: '', sql: '', kind, budget: Infinity, lesson: '', unique: kind === 'single' ? unique : undefined, targetPos: pos,
    A: { name: A.name || 'A', rows: A.rows, filtered: kind === 'single' ? (unique ? 1 : A.filtered) : A.filtered < A.rows ? A.filtered : undefined, indexOn: A.index ? 'k' : undefined },
    B: kind === 'join' ? { name: B.name || 'B', rows: B.rows, filtered: B.filtered < B.rows ? B.filtered : undefined, indexOn: B.index ? 'k' : undefined } : undefined,
    joinCol: 'k', memory,
  }
  const plans = plansFor(c).map((p) => ({ p, r: cost(c, p) }))
  const finite = plans.filter((x) => x.r.ok && isFinite(x.r.reads))
  const best = Math.min(...finite.map((x) => x.r.reads))
  const max = Math.max(...finite.map((x) => x.r.reads), 1)
  const num = (v: number, f: (n: number) => void) => <input type="number" min={0} value={v} onChange={(e) => f(Math.max(0, Math.floor(+e.target.value || 0)))} style={{ width: 96 }} />
  const tableEditor = (t: typeof A, set: (v: typeof A) => void, label: string) => (
    <div className="rel-box">
      <b className="small">{label}</b>
      <div className="row small" style={{ marginTop: 4 }}>
        <label>name <input type="text" value={t.name} onChange={(e) => set({ ...t, name: e.target.value })} style={{ width: 90 }} /></label>
        <label>records {num(t.rows, (v) => set({ ...t, rows: v }))}</label>
        {(kind === 'join' || !unique) && <label>qualifying {num(t.filtered, (v) => set({ ...t, filtered: Math.min(v, t.rows) }))}</label>}
        <label><input type="checkbox" checked={t.index} onChange={(e) => set({ ...t, index: e.target.checked })} /> index on the {kind === 'join' ? 'join' : 'searched'} column</label>
      </div>
    </div>
  )
  return (
    <div>
      <p className="lede">Plug in your own table sizes, indexes and memory, and compare every access method with the lecture’s cost model: a record read costs 1 and a SEEK through an index costs 2 (index probe + record read).</p>
      <div className="stage-tabs"><button className={kind === 'single' ? 'on' : ''} onClick={() => setKind('single')}>Single-table search</button><button className={kind === 'join' ? 'on' : ''} onClick={() => setKind('join')}>Two-table join</button></div>
      {tableEditor(A, setA, kind === 'join' ? 'Table A' : 'Table')}
      {kind === 'join' && tableEditor(B, setB, 'Table B')}
      <div className="row small" style={{ marginBottom: 10 }}>
        {kind === 'join' ? <label>hash memory (rows) {num(memory, setMemory)}</label> : <>
          <label><input type="checkbox" checked={unique} onChange={(e) => setUnique(e.target.checked)} /> searching a unique key</label>
          {unique && <label>target found at record {num(pos, (v) => setPos(Math.min(Math.max(1, v), A.rows)))}</label>}
        </>}
      </div>
      <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Method</th><th>Reads</th><th style={{ width: '34%' }}></th><th>How it is worked out</th></tr></thead>
        <tbody>{plans.map(({ p, r }, i) => (
          <tr key={i} style={r.ok && r.reads === best ? { background: 'var(--ok-soft)' } : undefined}>
            <td>{planName(p, c.A.name, c.B?.name || 'B')}{r.ok && r.reads === best && <span className="tag ok" style={{ marginLeft: 6 }}>cheapest</span>}</td>
            <td className="mono">{r.ok && isFinite(r.reads) ? r.reads.toLocaleString() : '—'}</td>
            <td>{r.ok && isFinite(r.reads) && <div className="bar"><i style={{ width: `${Math.max(2, (100 * r.reads) / max)}%`, background: r.reads === best ? 'var(--green)' : 'var(--gold)' }} /></div>}</td>
            <td className="small">{r.note}</td>
          </tr>
        ))}</tbody></table></div>
    </div>
  )
}

// =====================================================================================
// 3. Schedule lab: conflicts, precedence graph, strict 2PL simulation with deadlock handling
// =====================================================================================
interface SimRow { t: number; op: string; note: string; kind: 'ok' | 'wait' | 'abort' | 'commit' | 'deadlock' }

function simulateStrict2PL(ops: Op[]) {
  type P = Op & { i: number }
  let pending: P[] = ops.map((o, i) => ({ ...o, i }))
  const locks = new Map<string, { mode: 'S' | 'X'; holders: Set<number> }>()
  const waiting = new Map<number, { item: string; on: number[] }>()
  const rows: SimRow[] = []
  let waitFor: string[] = []
  const release = (t: number) => { const freed: string[] = []; for (const [x, l] of [...locks]) if (l.holders.delete(t)) { freed.push(x); if (!l.holders.size) locks.delete(x) } return freed }
  const request = (t: number, x: string, mode: 'S' | 'X'): number[] => {
    const l = locks.get(x)
    if (!l) { locks.set(x, { mode, holders: new Set([t]) }); return [] }
    const others = [...l.holders].filter((h) => h !== t)
    if (mode === 'S') { if (l.mode === 'S' || !others.length) { l.holders.add(t); return [] } return others }
    if (!others.length) { l.mode = 'X'; l.holders = new Set([t]); return [] }
    return others
  }
  for (let guard = 0; pending.length && guard < 400; guard++) {
    let moved = false
    for (let k = 0; k < pending.length && !moved; k++) {
      const o = pending[k]
      if (pending.slice(0, k).some((p) => p.t === o.t)) continue
      if (o.k === 'c' || o.k === 'a') {
        const freed = release(o.t)
        rows.push({ t: o.t, op: opText(o), note: `${o.k === 'c' ? 'Commit' : 'Abort'}: release ${freed.length ? freed.map((x) => 'lock on ' + x).join(', ') : 'no locks'} (strict 2PL holds every lock until the end).`, kind: o.k === 'c' ? 'commit' : 'abort' })
        pending = pending.filter((p) => p !== o)
        moved = true
        continue
      }
      const x = o.x || '?'
      const mode = o.k === 'r' ? 'S' : 'X'
      const held = locks.get(x)
      const heldMode = held?.mode, heldByMe = !!held?.holders.has(o.t)
      const blockers = request(o.t, x, mode)
      if (blockers.length) {
        const prev = waiting.get(o.t)
        if (!prev || prev.item !== x || prev.on.join() !== blockers.join()) rows.push({ t: o.t, op: opText(o), note: `Needs ${mode === 'S' ? 'a shared (S)' : 'an exclusive (X)'} lock on ${x}, but T${blockers.join(', T')} hold${blockers.length > 1 ? '' : 's'} ${heldMode === 'X' ? 'an X' : 'an S'} lock: T${o.t} WAITS.`, kind: 'wait' })
        waiting.set(o.t, { item: x, on: blockers })
        continue
      }
      const resumed = waiting.delete(o.t)
      const upgraded = heldByMe && mode === 'X' && heldMode === 'S'
      rows.push({ t: o.t, op: opText(o), note: `${resumed ? 'Resumes: ' : ''}${upgraded ? `upgrades its S lock on ${x} to X` : heldByMe ? `already holds a ${heldMode} lock on ${x}` : `${mode} lock on ${x} granted`}; ${o.k === 'r' ? 'reads' : 'writes'} ${x}.`, kind: 'ok' })
      pending = pending.filter((p) => p !== o)
      moved = true
    }
    if (moved) continue
    // nobody can move: look for a cycle in the wait-for graph
    const edges = [...waiting].flatMap(([t, w]) => w.on.map((b) => `${t}>${b}`))
    const nodes = [...new Set(edges.flatMap((e) => e.split('>').map(Number)))]
    if (topo(nodes, new Map(edges.map((e) => [e, '']))) === null) {
      waitFor = edges
      const victim = Math.max(...[...waiting.keys()])
      const freed = release(victim)
      rows.push({ t: victim, op: '—', note: `DEADLOCK: the wait-for graph has a cycle (${edges.map((e) => 'T' + e.replace('>', '→T')).join(', ')}). Abort the youngest transaction T${victim} (releasing ${freed.join(', ') || 'nothing'}) and restart it later.`, kind: 'deadlock' })
      waiting.delete(victim)
      for (const [t, w] of [...waiting]) if (w.on.includes(victim)) waiting.set(t, { ...w, on: w.on.filter((b) => b !== victim) })
      pending = pending.filter((p) => p.t !== victim)
    } else {
      const stuck = [...waiting].map(([t, w]) => `T${t} waits for T${w.on.join(', T')}`).join('; ')
      rows.push({ t: [...waiting.keys()][0] ?? 0, op: '—', note: `Stuck: ${stuck}, but the transaction it waits for never commits or aborts in this schedule, so its locks are never released. Add c/a operations.`, kind: 'deadlock' })
      break
    }
  }
  return { rows, waitFor }
}

function detectProblems(ops: Op[]) {
  const out: string[] = []
  const endOf = (t: number) => ops.findIndex((o) => o.t === t && (o.k === 'c' || o.k === 'a'))
  ops.forEach((a, i) => ops.forEach((b, j) => {
    if (j <= i || a.t === b.t || !a.x || a.x !== b.x) return
    // lost update: ri(X) … rj(X) … wi(X) … wj(X)
    if (a.k === 'r' && b.k === 'r') {
      const wi = ops.findIndex((o, k) => k > j && o.t === a.t && o.k === 'w' && o.x === a.x)
      const wj = ops.findIndex((o, k) => k > j && o.t === b.t && o.k === 'w' && o.x === a.x)
      if (wi > 0 && wj > 0) out.push(`Lost update on ${a.x}: T${a.t} and T${b.t} both read ${a.x} before either writes it, so the later write (${wi > wj ? `T${a.t}` : `T${b.t}`}) overwrites the other.`)
    }
    // dirty read: wi(X) … rj(X) before Ti ends
    if (a.k === 'w' && b.k === 'r') {
      const e = endOf(a.t)
      if (e < 0 || e > j) out.push(`Dirty read: T${b.t} reads ${a.x} written by T${a.t} before T${a.t} ${e < 0 ? 'ends' : ops[e].k === 'a' ? 'ABORTS (so T' + b.t + ' used a value that never existed)' : 'commits'}.`)
    }
    // unrepeatable read: ri(X) … wj(X) … ri(X)
    if (a.k === 'r' && b.k === 'w' && ops.some((o, k) => k > j && o.t === a.t && o.k === 'r' && o.x === a.x)) out.push(`Unrepeatable read: T${a.t} reads ${a.x} twice and T${b.t} changes it in between (the root of inconsistent analysis).`)
  }))
  return [...new Set(out)]
}

const SCHEDULE_PRESETS: [string, string][] = [
  ['Lost update', 'r1(X) r2(X) w1(X) w2(X) c1 c2'],
  ['Dirty read', 'w1(X) r2(X) w2(X) a1 c2'],
  ['Serializable', 'r1(X) w1(X) r2(X) w2(X) r1(Y) w1(Y) c1 r2(Y) w2(Y) c2'],
  ['Cycle', 'r1(X) r2(Y) w2(X) w1(Y) c1 c2'],
  ['Three transactions', 'r1(X) w2(X) r3(Y) w1(Y) r2(Z) w3(Z) c1 c2 c3'],
]

export function ScheduleLab() {
  const [src, setSrc] = useState(SCHEDULE_PRESETS[0][1])
  const ops = useMemo(() => parseSchedule(src), [src])
  const ts = [...new Set(ops.map((o) => o.t))].sort((a, b) => a - b)
  const prec = useMemo(() => precedence(ops), [ops])
  const order = topo(ts, prec)
  const sim = useMemo(() => simulateStrict2PL(ops), [ops])
  const probs = useMemo(() => detectProblems(ops), [ops])
  const { i, bar } = useStepper(sim.rows.length, src)
  const conflicts = ops.flatMap((a, x) => ops.slice(x + 1).filter((b) => a.t !== b.t && a.x && a.x === b.x && (a.k === 'w' || b.k === 'w') && 'rw'.includes(a.k) && 'rw'.includes(b.k)).map((b) => `${opText(a)} before ${opText(b)}: T${a.t} → T${b.t} (${a.k.toUpperCase()}${b.k.toUpperCase()} on ${a.x})`))
  return (
    <div>
      <p className="lede">Type any schedule (r = read, w = write, c = commit, a = abort; e.g. <code>r1(X) w2(X) c1 c2</code>). See its conflicts, precedence graph and serializability, then watch strict two-phase locking run it, with waits and deadlock handling.</p>
      <div className="row" style={{ marginBottom: 6 }}>{SCHEDULE_PRESETS.map(([n, s]) => <button key={n} className="btn sm" onClick={() => setSrc(s)}>{n}</button>)}</div>
      <input type="text" value={src} onChange={(e) => setSrc(e.target.value)} style={{ width: '100%', fontFamily: 'var(--f-code)', fontSize: '1rem' }} aria-label="Schedule" />
      {ops.length > 0 && (
        <>
          <div className="timeline" style={{ marginTop: 10 }}>
            <div className="tl-row head" style={{ gridTemplateColumns: `50px repeat(${ts.length}, 1fr)` }}><div>#</div>{ts.map((t) => <div key={t}>T{t}</div>)}</div>
            {ops.map((o, k) => <div key={k} className="tl-row" style={{ gridTemplateColumns: `50px repeat(${ts.length}, 1fr)` }}><div>{k + 1}</div>{ts.map((t) => <div key={t}>{o.t === t ? opText(o) : ''}</div>)}</div>)}
          </div>
          <div className="tool-grid" style={{ marginTop: 14 }}>
            <div className="panel">
              <h3>Conflicts</h3>
              {conflicts.length ? <ul className="small" style={{ paddingLeft: 18, margin: 0 }}>{conflicts.map((c) => <li key={c}>{c}</li>)}</ul> : <div className="small muted">No conflicting pairs (same item, different transactions, at least one write).</div>}
              <Note tone={order ? 'ok' : 'bad'}>{order ? <>Conflict-serializable ✔ Equivalent serial order: <b>{order.map((t) => 'T' + t).join(' → ')}</b></> : <>✖ The precedence graph has a cycle, so the schedule is <b>not conflict-serializable</b>.</>}</Note>
              {probs.map((p) => <Note key={p} tone="warn">⚠ {p}</Note>)}
            </div>
            <div className="panel" style={{ textAlign: 'center' }}><div className="small muted">precedence graph</div><Graph nodes={ts} edges={[...prec.keys()]} /></div>
          </div>
          <div className="panel" style={{ marginTop: 14 }}>
            <h3>Strict 2PL run</h3>
            <div className="small muted">Reads take shared (S) locks, writes take exclusive (X) locks, and every lock is held until commit or abort.</div>
            {bar}
            <div className="timeline">
              {sim.rows.map((r, k) => <div key={k} className={'tl-row' + (k === i ? ' cur' : k < i ? ' past' : '')} style={{ gridTemplateColumns: '40px 60px 90px 1fr', opacity: k > i ? 0.35 : 1 }}><div>{k + 1}</div><div>T{r.t}</div><div className={r.kind === 'wait' ? 'wait' : r.kind === 'deadlock' || r.kind === 'abort' ? 'abort' : ''}>{r.op}</div><div>{r.note}</div></div>)}
            </div>
            {sim.waitFor.length > 0 && <div style={{ textAlign: 'center', marginTop: 8 }}><div className="small muted">wait-for graph at the deadlock</div><Graph nodes={[...new Set(sim.waitFor.flatMap((e) => e.split('>').map(Number)))]} edges={sim.waitFor} hl={sim.waitFor} /></div>}
          </div>
        </>
      )}
    </div>
  )
}

// =====================================================================================
// 4. Recovery lab: UNDO/REDO lists and final values from any log
// =====================================================================================
const DEFAULT_LOG = `T1 BEGIN
T1 UPDATE AB 240 200
T2 BEGIN
T2 UPDATE CD 150 130
T1 COMMIT
T3 BEGIN
T3 UPDATE AB 200 300
CHECKPOINT T2 T3
T2 COMMIT
T4 BEGIN
T4 UPDATE CD 130 105
T4 COMMIT
T5 BEGIN
T5 UPDATE CD 105 75
CRASH`

type LogRec = { line: number; t?: string; kind: 'begin' | 'update' | 'commit' | 'abort' | 'checkpoint' | 'crash'; item?: string; old?: string; val?: string; active?: string[] }
function parseLog(src: string) {
  const recs: LogRec[] = [], errors: string[] = []
  src.split('\n').map((l) => l.trim()).forEach((l, i) => {
    if (!l) return
    const w = l.replace(/→|->/g, ' ').split(/[\s,]+/).filter(Boolean)
    const up = w.map((x) => x.toUpperCase())
    if (up[0] === 'CHECKPOINT') recs.push({ line: i + 1, kind: 'checkpoint', active: w.slice(1).filter((x) => !/^(active|:)$/i.test(x)) })
    else if (up[0] === 'CRASH') recs.push({ line: i + 1, kind: 'crash' })
    else if (up[1] === 'BEGIN' || up[1] === 'START') recs.push({ line: i + 1, t: w[0], kind: 'begin' })
    else if (up[1] === 'COMMIT') recs.push({ line: i + 1, t: w[0], kind: 'commit' })
    else if (up[1] === 'ABORT' || up[1] === 'ROLLBACK') recs.push({ line: i + 1, t: w[0], kind: 'abort' })
    else if ((up[1] === 'UPDATE' || up[1] === 'WRITE') && w.length >= 5) recs.push({ line: i + 1, t: w[0], kind: 'update', item: w[2], old: w[3], val: w[4] })
    else errors.push(`Line ${i + 1}: “${l}” is not understood (use: T1 BEGIN · T1 UPDATE X old new · T1 COMMIT · T1 ABORT · CHECKPOINT T2 T3 · CRASH)`)
  })
  return { recs, errors }
}

function recover(recs: LogRec[]) {
  const crash = recs.findIndex((r) => r.kind === 'crash')
  const upTo = crash < 0 ? recs.length : crash
  const before = recs.slice(0, upTo)
  let cp = -1
  before.forEach((r, i) => { if (r.kind === 'checkpoint') cp = i })
  const steps: string[] = []
  const undo = new Set<string>(cp >= 0 ? before[cp].active : [])
  const redo = new Set<string>()
  steps.push(cp >= 0 ? `Start at the last checkpoint (line ${before[cp].line}): UNDO = ${setText(undo)}, REDO = {}.` : 'No checkpoint: scan the whole log. UNDO = {}, REDO = {}.')
  before.slice(cp + 1).forEach((r) => {
    if (r.kind === 'begin' && r.t) { undo.add(r.t); steps.push(`Line ${r.line}: ${r.t} BEGIN → add ${r.t} to UNDO.`) }
    if (r.kind === 'commit' && r.t) { undo.delete(r.t); redo.add(r.t); steps.push(`Line ${r.line}: ${r.t} COMMIT → move ${r.t} from UNDO to REDO.`) }
    if (r.kind === 'abort' && r.t) { undo.delete(r.t); steps.push(`Line ${r.line}: ${r.t} ABORT → it was already rolled back; remove it from UNDO.`) }
  })
  const all = [...new Set(before.filter((r) => r.t).map((r) => r.t!))]
  const neither = all.filter((t) => !undo.has(t) && !redo.has(t))
  // values: the database at the crash is assumed to hold every logged write (worst case)
  const db = new Map<string, string>()
  before.forEach((r) => { if (r.kind === 'update' && r.item && !db.has(r.item)) db.set(r.item, r.old!) })
  const initial = new Map(db)
  before.forEach((r) => { if (r.kind === 'update' && r.item) db.set(r.item, r.val!) })
  const atCrash = new Map(db)
  const actions: string[] = []
  ;[...before].reverse().forEach((r) => { if (r.kind === 'update' && r.t && undo.has(r.t) && r.item) { actions.push(`UNDO (backward) line ${r.line}: ${r.t} restores ${r.item} from ${db.get(r.item)} to its before-image ${r.old}.`); db.set(r.item, r.old!) } })
  before.forEach((r) => { if (r.kind === 'update' && r.t && redo.has(r.t) && r.item) { actions.push(`REDO (forward) line ${r.line}: ${r.t} sets ${r.item} to its after-image ${r.val}.`); db.set(r.item, r.val!) } })
  return { undo: [...undo], redo: [...redo], neither, steps, actions, initial, atCrash, final: db, crashed: crash >= 0 }
}

export function RecoveryLab() {
  const [src, setSrc] = useState(DEFAULT_LOG)
  const { recs, errors } = useMemo(() => parseLog(src), [src])
  const r = useMemo(() => recover(recs), [recs])
  return (
    <div>
      <p className="lede">Write any transaction log, including checkpoints and a crash, and see the UNDO and REDO lists built line by line, then the undo (backward) and redo (forward) passes that produce the recovered values.</p>
      <div className="tool-grid">
        <div className="panel">
          <h3>Log</h3>
          <textarea value={src} onChange={(e) => setSrc(e.target.value)} rows={16} style={{ fontFamily: 'var(--f-code)' }} aria-label="Transaction log" />
          {errors.map((e) => <div key={e} className="res-err small">⚠ {e}</div>)}
          <div className="small muted">Formats: <code>T1 BEGIN</code> · <code>T1 UPDATE AB 240 200</code> (item, before, after) · <code>T1 COMMIT</code> · <code>T1 ABORT</code> · <code>CHECKPOINT T2 T3</code> (active transactions) · <code>CRASH</code></div>
        </div>
        <div className="panel">
          <h3>Lists</h3>
          <div className="row small" style={{ gap: 6 }}><span className="tag bad">UNDO {setText(r.undo)}</span><span className="tag ok">REDO {setText(r.redo)}</span><span className="tag">Neither {setText(r.neither)}</span></div>
          <ol className="small" style={{ paddingLeft: 18 }}>{r.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
          {!r.crashed && <Note tone="warn">No CRASH line: the lists show what recovery would do if the system failed after the last line.</Note>}
        </div>
      </div>
      <div className="panel" style={{ marginTop: 14 }}>
        <h3>Recovery passes</h3>
        <ol className="small" style={{ paddingLeft: 18 }}>{r.actions.map((s, i) => <li key={i}>{s}</li>)}</ol>
        <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Item</th><th>Before any transaction</th><th>On disk at the crash (worst case)</th><th>After recovery</th></tr></thead>
          <tbody>{[...r.final.keys()].map((k) => <tr key={k}><td className="mono">{k}</td><td className="mono">{r.initial.get(k)}</td><td className="mono">{r.atCrash.get(k)}</td><td className="mono"><b>{r.final.get(k)}</b></td></tr>)}</tbody></table></div>
        <div className="small muted">Only committed work survives: uncommitted updates are undone from their before-images (newest first), then committed updates are redone from their after-images (oldest first).</div>
      </div>
    </div>
  )
}

// =====================================================================================
// 5. Graph traversal lab: BFS / DFS on any graph
// =====================================================================================
function parseGraph(src: string) {
  const edges: [string, string][] = []
  let directed = false
  src.split(/[\n,;]+/).map((s) => s.trim()).filter(Boolean).forEach((e) => {
    const d = e.match(/^(\w+)\s*(->|→)\s*(\w+)$/), u = e.match(/^(\w+)\s*(-|—)\s*(\w+)$/)
    if (d) { directed = true; edges.push([d[1], d[3]]) } else if (u) edges.push([u[1], u[3]])
  })
  const nodes = [...new Set(edges.flat())].sort()
  const adj = new Map<string, string[]>(nodes.map((n) => [n, []]))
  edges.forEach(([a, b]) => { adj.get(a)!.push(b); if (!directed) adj.get(b)!.push(a) })
  adj.forEach((v, k) => adj.set(k, [...new Set(v)].sort()))
  return { nodes, edges, adj, directed }
}

function traverse(adj: Map<string, string[]>, start: string, algo: 'bfs' | 'dfs') {
  const steps: { cur: string; frontier: string[]; visited: string[]; note: string }[] = []
  const visited: string[] = []
  const parent = new Map<string, string>()
  if (!adj.has(start)) return { steps, order: visited, parent }
  if (algo === 'bfs') {
    const q = [start]; const seen = new Set([start])
    steps.push({ cur: '', frontier: [...q], visited: [], note: `Enqueue the start node ${start}.` })
    while (q.length) {
      const n = q.shift()!
      visited.push(n)
      const add = (adj.get(n) || []).filter((m) => !seen.has(m))
      add.forEach((m) => { seen.add(m); parent.set(m, n); q.push(m) })
      steps.push({ cur: n, frontier: [...q], visited: [...visited], note: `Dequeue ${n} and visit it. ${add.length ? `Enqueue its unseen neighbours ${add.join(', ')} (alphabetical).` : 'No unseen neighbours.'}` })
    }
  } else {
    const st = [start]; const seen = new Set<string>()
    steps.push({ cur: '', frontier: [...st], visited: [], note: `Push the start node ${start}.` })
    while (st.length) {
      const n = st.pop()!
      if (seen.has(n)) { steps.push({ cur: n, frontier: [...st], visited: [...visited], note: `Pop ${n}: already visited, skip it.` }); continue }
      seen.add(n); visited.push(n)
      const add = (adj.get(n) || []).filter((m) => !seen.has(m)).reverse()
      add.forEach((m) => { if (!parent.has(m)) parent.set(m, n); st.push(m) })
      steps.push({ cur: n, frontier: [...st], visited: [...visited], note: `Pop ${n} and visit it. ${add.length ? `Push its unvisited neighbours (so ${[...add].reverse()[0]} is explored next).` : 'Nothing new to push.'}` })
    }
  }
  return { steps, order: visited, parent }
}

function GraphSvg({ nodes, edges, directed, cur, visited, frontier, path }: { nodes: string[]; edges: [string, string][]; directed: boolean; cur: string; visited: string[]; frontier: string[]; path: string[] }) {
  const R = 95, cx = 150, cy = 120
  const P = new Map(nodes.map((n, i) => [n, { x: cx + R * Math.cos((2 * Math.PI * i) / Math.max(1, nodes.length) - Math.PI / 2), y: cy + R * Math.sin((2 * Math.PI * i) / Math.max(1, nodes.length) - Math.PI / 2) }]))
  const onPath = (a: string, b: string) => path.some((n, i) => i > 0 && ((path[i - 1] === a && n === b) || (!directed && path[i - 1] === b && n === a)))
  return (
    <svg viewBox="0 0 300 240" style={{ width: '100%', maxWidth: 420, display: 'block', margin: '0 auto' }} role="img" aria-label="Graph">
      <defs><marker id="lab-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#94a3b8" /></marker></defs>
      {edges.map(([a, b], k) => { const p = P.get(a)!, q = P.get(b)!; const dx = q.x - p.x, dy = q.y - p.y, L = Math.hypot(dx, dy) || 1; return <line key={k} x1={p.x + (dx / L) * 16} y1={p.y + (dy / L) * 16} x2={q.x - (dx / L) * 18} y2={q.y - (dy / L) * 18} stroke={onPath(a, b) ? '#f87171' : '#94a3b8'} strokeWidth={onPath(a, b) ? 3 : 1.5} markerEnd={directed ? 'url(#lab-arr)' : undefined} /> })}
      {nodes.map((n) => { const p = P.get(n)!; const fill = n === cur ? '#ffcc33' : visited.includes(n) ? '#4ade80' : frontier.includes(n) ? '#22d3ee' : '#0f172a'; return <g key={n}><rect x={p.x - 15} y={p.y - 13} width={30} height={26} fill={fill} stroke="#cbd5e1" strokeWidth={2} /><text x={p.x} y={p.y + 5} textAnchor="middle" fontSize="12" fontWeight="700" fill={fill === '#0f172a' ? '#f8fafc' : '#0b0b14'}>{n}</text></g> })}
    </svg>
  )
}

export function GraphLab() {
  const [src, setSrc] = useState('A-B, A-C, B-D, C-D, C-E, D-F, E-F')
  const g = useMemo(() => parseGraph(src), [src])
  const [start, setStart] = useState('A')
  const [target, setTarget] = useState('F')
  const [algo, setAlgo] = useState<'bfs' | 'dfs'>('bfs')
  const st = g.nodes.includes(start) ? start : g.nodes[0] || ''
  const run = useMemo(() => traverse(g.adj, st, algo), [g, st, algo])
  const { i, bar } = useStepper(run.steps.length, src + st + algo)
  const s = run.steps[i]
  const path = useMemo(() => {
    if (!run.parent || !g.nodes.includes(target) || (target !== st && !run.parent.has(target))) return []
    const out = [target]
    while (out[0] !== st && run.parent.has(out[0])) out.unshift(run.parent.get(out[0])!)
    return out[0] === st ? out : []
  }, [run, target, st, g.nodes])
  const done = i === run.steps.length - 1
  return (
    <div>
      <p className="lede">Describe any graph (<code>A-B</code> for an undirected edge, <code>A-&gt;B</code> for a directed one) and step through breadth-first or depth-first traversal: the queue or stack, the visit order and, for BFS, the shortest path in hops.</p>
      <div className="tool-grid">
        <div className="panel">
          <input type="text" value={src} onChange={(e) => setSrc(e.target.value)} style={{ width: '100%', fontFamily: 'var(--f-code)' }} aria-label="Edges" />
          <div className="row small" style={{ marginTop: 8 }}>
            <div className="stage-tabs" style={{ margin: 0 }}><button className={algo === 'bfs' ? 'on' : ''} onClick={() => setAlgo('bfs')}>BFS (queue)</button><button className={algo === 'dfs' ? 'on' : ''} onClick={() => setAlgo('dfs')}>DFS (stack)</button></div>
            <label>start <select value={st} onChange={(e) => setStart(e.target.value)}>{g.nodes.map((n) => <option key={n}>{n}</option>)}</select></label>
            <label>target <select value={target} onChange={(e) => setTarget(e.target.value)}>{g.nodes.map((n) => <option key={n}>{n}</option>)}</select></label>
          </div>
          {bar}
          {s && <Note><b>{algo === 'bfs' ? 'Queue' : 'Stack'}:</b> <span className="mono">[{s.frontier.join(', ')}]</span>{algo === 'dfs' && s.frontier.length > 0 && <span className="small muted"> (top = right)</span>} · <b>Visited:</b> <span className="mono">{s.visited.join(' → ') || '—'}</span><div style={{ marginTop: 4 }}>{s.note}</div></Note>}
          {done && <Note tone="ok">Visit order: <b className="mono">{run.order.join(' → ')}</b>{algo === 'bfs' && path.length > 0 && <> · Shortest path {st} → {target}: <b className="mono">{path.join(' → ')}</b> ({path.length - 1} hop{path.length === 2 ? '' : 's'})</>}{algo === 'bfs' && !path.length && target !== st && <> · {target} is not reachable from {st}.</>}</Note>}
          <div className="small muted">Adjacency list: {[...g.adj].map(([k, v]) => `${k}: ${v.join(' ') || '∅'}`).join(' · ')}</div>
        </div>
        <div className="panel"><GraphSvg nodes={g.nodes} edges={g.edges} directed={g.directed} cur={s?.cur || ''} visited={s?.visited || []} frontier={s?.frontier || []} path={done && algo === 'bfs' ? path : []} />
          <div className="small muted" style={{ textAlign: 'center' }}><span style={{ color: '#ffcc33' }}>■</span> current · <span style={{ color: '#4ade80' }}>■</span> visited · <span style={{ color: '#22d3ee' }}>■</span> in the {algo === 'bfs' ? 'queue' : 'stack'}</div>
        </div>
      </div>
    </div>
  )
}

// =====================================================================================
// 6. Hash sequence: insert a whole list and trace every probe
// =====================================================================================
export function HashSequence() {
  const [n, setN] = useState(10)
  const [method, setMethod] = useState<'chaining' | 'linear' | 'double'>('linear')
  const [src, setSrc] = useState('23, 43, 13, 27, 37, 8, 18')
  const run = useMemo(() => {
    const keys = src.split(/[,\s]+/).map((k) => k.trim()).filter(Boolean).map((k) => (/^-?\d+$/.test(k) ? Number(k) : k))
    let st: HashState = { n, method, slots: Array.from({ length: n }, () => []) }
    const out: { key: string | number; tr: Trace; st: HashState }[] = []
    for (const k of keys) {
      st = { ...st, slots: st.slots.map((b) => [...b]) }
      if (method !== 'chaining' && st.slots.every((b) => b.length)) { out.push({ key: k, tr: { visited: [], comparisons: 0, found: false, slot: -1, note: `The table is full, so ${k} cannot be stored (open addressing needs a free slot).` }, st }); continue }
      const tr = hashInsert(st, k)
      out.push({ key: k, tr, st })
    }
    return out
  }, [n, method, src])
  const { i, bar } = useStepper(run.length, `${n}${method}${src}`)
  const cur = run[i]
  return (
    <div className="panel" style={{ marginTop: 14 }}>
      <h3>🧪 Insert a whole sequence</h3>
      <div className="row small" style={{ marginBottom: 8 }}>
        <label>buckets <input type="number" min={3} max={23} value={n} onChange={(e) => setN(Math.max(3, Math.min(23, +e.target.value || 10)))} style={{ width: 64 }} /></label>
        <select value={method} onChange={(e) => setMethod(e.target.value as typeof method)} aria-label="Collision method"><option value="chaining">Chaining</option><option value="linear">Linear probing</option><option value="double">Double hashing</option></select>
        <input type="text" value={src} onChange={(e) => setSrc(e.target.value)} style={{ flex: 1, minWidth: 180, fontFamily: 'var(--f-code)' }} aria-label="Keys" />
      </div>
      {bar}
      <div className="tool-grid">
        <div className="tbl-wrap"><table className="tbl"><thead><tr><th>#</th><th>Key</th><th>h(k)</th><th>Slots probed</th><th>Stored in</th></tr></thead>
          <tbody>{run.map((r, k) => <tr key={k} style={{ opacity: k > i ? 0.35 : 1, background: k === i ? 'var(--hl-soft)' : undefined }}><td>{k + 1}</td><td className="mono">{String(r.key)}</td><td className="mono">{r.tr.visited[0] ?? '—'}</td><td className="mono">{r.tr.visited.join(' → ') || '—'}</td><td className="mono">{r.tr.slot >= 0 ? r.tr.slot : 'full'}</td></tr>)}</tbody></table></div>
        <div>{cur && <><HashTable st={cur.st} hl={cur.tr.visited} hit={cur.tr.slot >= 0 ? cur.tr.slot : undefined} /><Note>{cur.tr.note}</Note></>}</div>
      </div>
      <div className="small muted">Numbers use h(k) = k mod {n}; text uses (sum of character codes) mod {n}{method === 'double' ? '; the double-hash step is 7 − (k mod 7)' : method === 'linear' ? '; on a collision, try the next slot (wrapping round)' : '; colliding keys are chained in the same bucket'}.</div>
    </div>
  )
}

// =====================================================================================
// 7. B+ tree lab: scripted inserts/deletes with autoplay, plus traversals
// =====================================================================================
function leafNodes(n: BNode): BNode[] { return n.leaf ? [n] : n.kids.flatMap(leafNodes) }

export function BptLab() {
  const [m, setM] = useState(3)
  const [startLecture, setStartLecture] = useState(false)
  const [script, setScript] = useState('insert 1 3 5 7 9 2 4 6 8 10')
  const [ran, setRan] = useState(0)
  const built = useMemo(() => {
    const t = new BPlusTree(m, startLecture && m === 4 ? lectureTree() : undefined)
    const snaps: Snap[] = []
    let op: 'insert' | 'delete' | 'search' = 'insert'
    const errs: string[] = []
    for (const tok of script.toLowerCase().split(/[\s,;]+/).filter(Boolean)) {
      if (tok === 'insert' || tok === 'delete' || tok === 'search') { op = tok; continue }
      const k = Number(tok)
      if (!Number.isFinite(k)) { errs.push(`“${tok}” is not a number or command`); continue }
      t[op](k)
      t.snaps.forEach((s) => snaps.push({ ...s, caption: `[${op} ${k}] ${s.caption}` }))
    }
    return { t, snaps, errs }
  }, [m, startLecture, script, ran]) // eslint-disable-line react-hooks/exhaustive-deps
  const { i, bar } = useStepper(built.snaps.length, built)
  const snap = built.snaps[i]
  const [lo, setLo] = useState('4')
  const [hi, setHi] = useState('8')
  const final = built.t
  const range = useMemo(() => {
    const a = Number(lo), b = Number(hi)
    if (!Number.isFinite(a) || !Number.isFinite(b) || a > b) return null
    const { nodes } = final.path(a)
    const leaves = leafNodes(final.root)
    let li = leaves.findIndex((l) => l.id === nodes[nodes.length - 1].id)
    const visited = [...nodes]
    const keys: number[] = []
    while (li >= 0 && li < leaves.length) {
      const leaf = leaves[li]
      if (leaf !== nodes[nodes.length - 1]) visited.push(leaf)
      leaf.keys.filter((k) => k >= a && k <= b).forEach((k) => keys.push(k))
      if (leaf.keys.some((k) => k > b) || li === leaves.length - 1) break
      li++
    }
    return { keys, pages: visited.length, ids: visited.map((n) => n.id), descent: nodes.length }
  }, [final, lo, hi])
  const levels = useMemo(() => { const out: number[][][] = []; let lvl: BNode[] = [final.root]; while (lvl.length) { out.push(lvl.map((n) => n.keys)); lvl = lvl.flatMap((n) => n.kids) } return out }, [final])
  return (
    <div>
      <p className="lede">Write a script such as <code>insert 10 20 5 6 12 30 7 17 delete 6 search 12</code>, choose the maximum keys per node, and watch every split, copy-up, push-up, redistribution and merge. Then run range searches and traversals on the result.</p>
      <div className="panel">
        <div className="row small" style={{ marginBottom: 8 }}>
          <label>max keys per node <select value={m} onChange={(e) => setM(+e.target.value)}>{[3, 4, 5, 6, 7, 8].map((x) => <option key={x} value={x}>{x}{x % 2 === 0 ? ` (order d = ${x / 2})` : ''}</option>)}</select></label>
          <label><input type="checkbox" checked={startLecture} disabled={m !== 4} onChange={(e) => setStartLecture(e.target.checked)} /> start from the lecture tree (needs 4 keys per node)</label>
          <button className="btn sm" onClick={() => setRan((r) => r + 1)}>↻ Re-run</button>
        </div>
        <input type="text" value={script} onChange={(e) => setScript(e.target.value)} style={{ width: '100%', fontFamily: 'var(--f-code)' }} aria-label="Script" />
        {built.errs.map((e) => <div key={e} className="res-err small">⚠ {e}</div>)}
        <div className="small muted" style={{ marginTop: 6 }}>Leaf split: the left leaf keeps ⌊(m+1)/2⌋ keys and the first key of the right leaf is <b>copied</b> up. Internal split: the middle separator is <b>pushed</b> up. Minimum fill: leaves ⌈m/2⌉, internal nodes ⌊m/2⌋ separators.</div>
        {bar}
        {snap ? <><BptView root={snap.root} m={m} hl={snap.hl} bad={snap.bad} /><Note tone={snap.kind === 'warn' ? 'warn' : snap.kind === 'ok' ? 'ok' : undefined}>{snap.caption}</Note></> : <BptView root={final.root} m={m} />}
      </div>
      <div className="tool-grid" style={{ marginTop: 14 }}>
        <div className="panel">
          <h3>Range search on the final tree</h3>
          <div className="row small"><label>from <input type="number" value={lo} onChange={(e) => setLo(e.target.value)} style={{ width: 80 }} /></label><label>to <input type="number" value={hi} onChange={(e) => setHi(e.target.value)} style={{ width: 80 }} /></label></div>
          {range && <><BptView root={final.root} m={m} hl={range.ids} /><Note>Descend {range.descent} page{range.descent > 1 ? 's' : ''} to the leaf for {lo}, then follow the leaf links: {range.pages} page read{range.pages > 1 ? 's' : ''} in total. Keys found: <b className="mono">{range.keys.join(', ') || 'none'}</b>.</Note></>}
        </div>
        <div className="panel">
          <h3>Traversals</h3>
          <div className="small"><b>Leaf-level scan</b> (follow the leaf links, sorted order):</div>
          <div className="mono small" style={{ margin: '4px 0 10px' }}>{final.leaves().map((l) => '[' + l.join(' ') + ']').join(' → ')}</div>
          <div className="small"><b>Level order</b> (root first):</div>
          {levels.map((lv, k) => <div key={k} className="mono small">Level {k + 1}: {lv.map((keys) => '[' + keys.join(' | ') + ']').join('  ')}</div>)}
          <div className="small muted" style={{ marginTop: 8 }}>Height {final.height()} · {final.leaves().length} leaves · every search reads exactly {final.height()} page{final.height() > 1 ? 's' : ''}.</div>
        </div>
      </div>
    </div>
  )
}

// =====================================================================================
// 8. Relational algebra on your own relations
// =====================================================================================
const DEFAULT_RELS = `Student(sid, name, major)
S1, Ann, CS
S2, Bob, Maths
S3, Cara, CS

Takes(sid, course)
S1, COMP2605
S1, COMP2611
S2, COMP2605
S3, COMP2611

Course(course, title)
COMP2605, Enterprise Database Systems
COMP2611, Data Structures`

function parseRelations(src: string) {
  const out: Record<string, Rel> = {}
  const errors: string[] = []
  src.split(/\n\s*\n/).forEach((block) => {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean)
    if (!lines.length) return
    const h = lines[0].match(/^(\w+)\s*\(([^)]*)\)$/)
    if (!h) { errors.push(`“${lines[0]}” should look like Name(attr1, attr2)`); return }
    const cols = h[2].split(',').map((c) => c.trim()).filter(Boolean)
    const rows = lines.slice(1).map((l) => l.split(',').map((v) => { const t = v.trim(); return t.toUpperCase() === 'NULL' ? null : t !== '' && !isNaN(Number(t)) ? Number(t) : t }))
    rows.forEach((r, i) => { if (r.length !== cols.length) errors.push(`${h[1]} row ${i + 1} has ${r.length} values for ${cols.length} attributes`) })
    out[h[1]] = { cols: cols.map((name) => ({ name, rel: h[1] })), rows: rows.filter((r) => r.length === cols.length) }
  })
  return { rels: out, errors }
}

export function RaCustom() {
  const [src, setSrc] = useState(DEFAULT_RELS)
  const [expr, setExpr] = useState("π[name](σ[major = 'CS'](Student) ⋈ Takes)")
  const [withDh, setWithDh] = useState(false)
  const [dh, setDh] = useState<Record<string, Rel> | null>(null)
  useEffect(() => { if (withDh && !dh) loadRelations().then(setDh) }, [withDh, dh])
  const { rels, errors } = useMemo(() => parseRelations(src), [src])
  let result: { result: Rel; steps: RaStep[] } | null = null, err = ''
  try { result = evaluate(parseRa(expr), { ...(withDh && dh ? dh : {}), ...rels }) } catch (e) { err = (e as Error).message }
  return (
    <div className="tool-grid">
      <div className="panel">
        <h3>Your relations</h3>
        <textarea value={src} onChange={(e) => setSrc(e.target.value)} rows={14} style={{ fontFamily: 'var(--f-code)' }} aria-label="Relations" />
        {errors.map((e) => <div key={e} className="res-err small">⚠ {e}</div>)}
        <div className="small muted">One block per relation: a header <code>Name(a, b)</code>, then one comma-separated row per line; a blank line separates relations. NULL is a null.</div>
        <label className="small"><input type="checkbox" checked={withDh} onChange={(e) => setWithDh(e.target.checked)} /> also include the DreamHome and Employee/Department relations</label>
      </div>
      <div className="panel">
        <CodeEditor value={expr} onChange={setExpr} lang="ra" minRows={2} label="Expression" bar={<span className="tag acc">σ[p](R) · π[a,b](R) · ρ[S](R) · ∪ − ∩ × ⋈ ⋈[p] ⟕ ▷ ÷</span>} />
        <div className="row" style={{ gap: 4, marginBottom: 6 }}>{['σ[]()', 'π[]()', 'ρ[]()', ' ⋈ ', ' ⋈[] ', ' ∪ ', ' − ', ' ∩ ', ' × ', ' ÷ ', ' ⟕ ', ' ▷[] '].map((s) => <button key={s} className="btn sm" onClick={() => setExpr((e) => e + s)}>{s.trim()}</button>)}</div>
        {err ? <div className="res-note">⚠️ {err}</div> : result && <><Pipeline steps={result.steps} /><RelView rel={result.result} /></>}
      </div>
    </div>
  )
}

// =====================================================================================
// 9. ER → relational sandbox for one relationship
// =====================================================================================
const maxOf = (m: Mult) => (m.endsWith('*') ? '*' : '1')
const minOf = (m: Mult) => m[0]

export function ErdLab() {
  const [a, setA] = useState({ name: 'Staff', pk: 'staffNo', attrs: 'fName, lName, position' })
  const [b, setB] = useState({ name: 'Branch', pk: 'branchNo', attrs: 'street, city, postcode' })
  const [rel, setRel] = useState('Manages')
  const [ma, setMa] = useState<Mult>('1..1')
  const [mb, setMb] = useState<Mult>('0..1')
  const [relAttrs, setRelAttrs] = useState('startDate')
  const ra = words(relAttrs)
  const A = a.name || 'A', B = b.name || 'B'
  const card = `${maxOf(ma)}:${maxOf(mb)}`
  const aMand = minOf(mb) === '1', bMand = minOf(ma) === '1' // participation of A is read from the minimum beside B
  let schema: string[] = [], why = ''
  const fkA = `${a.pk} FK→${A}`, fkB = `${b.pk} FK→${B}`
  const base = (e: typeof a, extra: string[] = []) => `${e.name}(${[`${e.pk} PK`, ...words(e.attrs), ...extra].join(', ')})`
  if (maxOf(ma) === '*' && maxOf(mb) === '*') {
    const bridge = rel ? rel.replace(/\s+/g, '') : `${A}${B}`
    schema = [base(a), base(b), `${bridge}(${[`${a.pk} PK, FK→${A}`, `${b.pk} PK, FK→${B}`, ...ra].join(', ')})`]
    why = `Many-to-many: neither table can hold a single foreign key, so a bridge relation ${bridge} gets the composite primary key (${a.pk}, ${b.pk}), each part also a foreign key, plus the relationship attributes. It becomes two 1:* relationships: ${A} 1..1 to ${minOf(mb)}..* ${bridge}, and ${B} 1..1 to ${minOf(ma)}..* ${bridge}.`
  } else if (maxOf(ma) === '1' && maxOf(mb) === '*') {
    schema = [base(a), base(b, [`${fkA}${bMand ? ' NOT NULL' : ''}`, ...ra])]
    why = `One-to-many: post ${A}’s key into ${B}, the “many” side. ${bMand ? `Every ${B} must have a ${A} (minimum 1 beside ${A}), so the foreign key is NOT NULL.` : `A ${B} may have no ${A} (minimum 0 beside ${A}), so the foreign key may be null.`}`
  } else if (maxOf(ma) === '*' && maxOf(mb) === '1') {
    schema = [base(a, [`${fkB}${aMand ? ' NOT NULL' : ''}`, ...ra]), base(b)]
    why = `One-to-many: post ${B}’s key into ${A}, the “many” side. ${aMand ? `Every ${A} must have a ${B} (minimum 1 beside ${B}), so the foreign key is NOT NULL.` : `A ${A} may have no ${B}, so the foreign key may be null.`}`
  } else {
    if (bMand && !aMand) { schema = [base(a), base(b, [`${fkA} NOT NULL UNIQUE`, ...ra])]; why = `One-to-one with mandatory participation only for ${B}: ${B} is the child, so it receives ${A}’s key as a foreign key (NOT NULL, and UNIQUE to keep it 1:1). Posting it the other way would leave nulls for every ${A} without a ${B}.` }
    else if (aMand && !bMand) { schema = [base(a, [`${fkB} NOT NULL UNIQUE`, ...ra]), base(b)]; why = `One-to-one with mandatory participation only for ${A}: ${A} is the child, so it receives ${B}’s key as a foreign key (NOT NULL, UNIQUE).` }
    else if (aMand && bMand) { schema = [`${A}${B}(${[`${a.pk} PK`, ...words(a.attrs), b.pk, ...words(b.attrs), ...ra].join(', ')})`]; why = `One-to-one, mandatory on both sides: every ${A} has exactly one ${B} and vice versa, so the two entities can be merged into one relation (or keep two relations and post either key, NOT NULL and UNIQUE).` }
    else { schema = [base(a), base(b, [`${fkA} UNIQUE`, ...ra])]; why = `One-to-one, optional on both sides: either relation may hold the other’s key as a UNIQUE foreign key; choose the side that leaves fewer nulls.` }
  }
  const ent = (e: typeof a, set: (v: typeof a) => void, label: string) => (
    <div className="rel-box"><b className="small">{label}</b>
      <div className="row small" style={{ marginTop: 4 }}>
        <label>name <input type="text" value={e.name} onChange={(x) => set({ ...e, name: x.target.value })} style={{ width: 100 }} /></label>
        <label>primary key <input type="text" value={e.pk} onChange={(x) => set({ ...e, pk: x.target.value })} style={{ width: 100 }} /></label>
        <label>attributes <input type="text" value={e.attrs} onChange={(x) => set({ ...e, attrs: x.target.value })} style={{ width: 200 }} /></label>
      </div>
    </div>
  )
  return (
    <div>
      <p className="lede">Build any binary relationship: name the entities, set the multiplicity beside each one, and see how it reads in English, its cardinality and participation, and the relational schema it maps to.</p>
      {ent(a, setA, 'Entity A')}
      {ent(b, setB, 'Entity B')}
      <div className="row small" style={{ marginBottom: 10 }}>
        <label>relationship <input type="text" value={rel} onChange={(e) => setRel(e.target.value)} style={{ width: 120 }} /></label>
        <label>beside {A} <select value={ma} onChange={(e) => setMa(e.target.value as Mult)}>{MULTS.map((x) => <option key={x}>{x}</option>)}</select></label>
        <label>beside {B} <select value={mb} onChange={(e) => setMb(e.target.value as Mult)}>{MULTS.map((x) => <option key={x}>{x}</option>)}</select></label>
        <label>relationship attributes <input type="text" value={relAttrs} onChange={(e) => setRelAttrs(e.target.value)} style={{ width: 140 }} /></label>
      </div>
      <div className="svg-wrap" style={{ padding: 8 }}><RelSvg a={A} b={B} name={rel} ma={ma} mb={mb} attrsA={[a.pk + ' (PK)', ...words(a.attrs)]} attrsB={[b.pk + ' (PK)', ...words(b.attrs)]} /></div>
      <div className="tool-grid" style={{ marginTop: 12 }}>
        <div className="panel">
          <h3>Read it</h3>
          <ul className="small" style={{ paddingLeft: 18, margin: 0 }}>
            <li>Each {B} {phrase(ma)[0]} be related to <b>{phrase(ma)[1]}</b> {A} (the {ma} beside {A}).</li>
            <li>Each {A} {phrase(mb)[0]} be related to <b>{phrase(mb)[1]}</b> {B} (the {mb} beside {B}).</li>
            <li>Cardinality (maximums): <b>{card}</b>.</li>
            <li>Participation (minimums, read on the opposite side): {A} is <b>{aMand ? 'mandatory' : 'optional'}</b>; {B} is <b>{bMand ? 'mandatory' : 'optional'}</b>.</li>
          </ul>
        </div>
        <div className="panel">
          <h3>Relational schema</h3>
          <pre className="code" style={{ margin: '0 0 8px' }}>{schema.join('\n')}</pre>
          <div className="small">{why}</div>
        </div>
      </div>
    </div>
  )
}
