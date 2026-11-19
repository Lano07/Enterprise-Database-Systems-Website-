// Interactive challenge beats for the Expedition. Each challenge reports attempts through
// onResult(ok, reply); the Player turns wrong attempts into lost hearts and right ones into progress.
import { useEffect, useMemo, useRef, useState } from 'react'
import type { Database } from 'sql.js'
import type { Beat, TableData, Visual } from './types'
import { inline, Md } from '../engine/md'
import { highlight, CodeEditor } from '../ui/CodeEditor'
import { createDb, run, sameResult, type RunResult } from '../engine/sql'
import { ResultView } from '../ui/SqlBlock'
import { BptView } from '../tools/BTree'
import { BPlusTree, lectureTree, afterInsert8, type BNode } from '../engine/bptree'
import { RelSvg } from '../tools/widgets2'
import { HashTable, hashInsert, type HashState } from '../tools/Hashing'
import { candidateKeys, isSuperkey, type FD } from '../engine/fd'
import { parseSchedule, precedence, opText } from '../tools/Concurrency'
import { parseXml, xpath, type XPathOut } from '../engine/xml'
import { evaluate, parseRa, sameRel, type Rel } from '../engine/ra'
import { loadRelations, Pipeline } from '../tools/RelAlgebra'
import { normText } from '../ui/QuestionCard'
import { closure } from '../engine/fd'
import { flwor } from '../engine/xml'
import { jsonPath, matches } from '../tools/JsonLab'

export type ChallengeBeat = Exclude<Beat, { t: 'scene' } | { t: 'say' } | { t: 'narrate' } | { t: 'journal' } | { t: 'relic' } | { t: 'show' }>
export type ResultFn = (ok: boolean, reply: string) => void

const shuffle = <T,>(a: T[], seed: number) => {
  const r = [...a]; let s = seed || 7
  for (let i = r.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor((s / 233280) * (i + 1)); [r[i], r[j]] = [r[j], r[i]] }
  return r
}
const seedOf = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 11) >>> 0

// ---------------------------------------------------------------- visuals
export function buildTree(t: { m: number; preset?: 'lecture' | 'after8'; insert?: number[] }): BNode {
  const base = t.preset === 'lecture' ? lectureTree() : t.preset === 'after8' ? afterInsert8() : undefined
  const tree = new BPlusTree(t.m, base)
  ;(t.insert || []).forEach((k) => tree.insert(k))
  return tree.root
}

function hashState(n: number, method: 'chaining' | 'linear' | 'double', keys: (string | number)[]): HashState {
  const st: HashState = { n, method, slots: Array.from({ length: n }, () => []) }
  keys.forEach((k) => hashInsert(st, k))
  return st
}

export function Table({ table, hlRows = [], hlCols = [], cellClass, onCell, onHead, rowClass }: {
  table: TableData; hlRows?: number[]; hlCols?: number[]
  cellClass?: (r: number, c: number) => string | undefined; onCell?: (r: number, c: number) => void; onHead?: (c: number) => void; rowClass?: (r: number) => string | undefined
}) {
  return (
    <div className="tbl-wrap">
      {table.caption && <div className="small muted" style={{ padding: '6px 11px 0', fontWeight: 800 }}>{table.caption}</div>}
      <table className={'tbl' + (onCell || onHead ? ' pick-tbl' : '')}>
        <thead><tr>{table.head.map((h, c) => <th key={c} className={cellClass?.(-1, c)} onClick={onHead ? () => onHead(c) : undefined} style={hlCols.includes(c) ? { background: 'var(--accent-soft)', color: 'var(--gold)' } : undefined}>{h}</th>)}</tr></thead>
        <tbody>{table.rows.map((row, r) => (
          <tr key={r} className={rowClass?.(r)}>{row.map((v, c) => (
            <td key={c} className={cellClass?.(r, c)} onClick={onCell ? () => onCell(r, c) : undefined}
              style={hlRows.includes(r) || hlCols.includes(c) ? { background: 'var(--accent-soft)' } : undefined}>{v === null ? <span className="null">NULL</span> : String(v)}</td>
          ))}</tr>
        ))}</tbody>
      </table>
    </div>
  )
}

function StrGraph({ nodes, edges, directed, hl = [] }: { nodes: string[]; edges: [string, string][]; directed?: boolean; hl?: string[] }) {
  const R = 80, cx = 140, cy = 100
  const P = new Map(nodes.map((n, i) => [n, { x: cx + R * Math.cos((2 * Math.PI * i) / nodes.length - Math.PI / 2), y: cy + R * Math.sin((2 * Math.PI * i) / nodes.length - Math.PI / 2) }]))
  return (
    <div className="svg-wrap" style={{ display: 'grid', placeItems: 'center' }}>
      <svg viewBox="0 0 280 200" style={{ width: '100%', maxWidth: 380 }} role="img" aria-label="Graph">
        <defs><marker id="exp-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#ffcc33" /></marker></defs>
        {edges.map(([a, b], k) => {
          const p = P.get(a), q = P.get(b)
          if (!p || !q) return null
          const dx = q.x - p.x, dy = q.y - p.y, L = Math.hypot(dx, dy) || 1
          return <line key={k} x1={p.x + (dx / L) * 22} y1={p.y + (dy / L) * 22} x2={q.x - (dx / L) * 24} y2={q.y - (dy / L) * 24} stroke="#ffcc33" strokeWidth={2} markerEnd={directed ? 'url(#exp-arr)' : undefined} />
        })}
        {nodes.map((n) => { const p = P.get(n)!; return <g key={n}><rect x={p.x - 20} y={p.y - 14} width={40} height={28} fill={hl.includes(n) ? '#ffcc33' : '#0f172a'} stroke="#cbd5e1" strokeWidth={2} /><text x={p.x} y={p.y + 5} textAnchor="middle" fontSize="12" fontWeight="700" fill={hl.includes(n) ? '#1a1200' : '#f8fafc'}>{n}</text></g> })}
      </svg>
    </div>
  )
}

export function VisualView({ v }: { v: Visual }) {
  switch (v.kind) {
    case 'table': return <Table table={v.table} hlRows={v.hlRows} hlCols={v.hlCols} />
    case 'code': return <pre className="code"><code dangerouslySetInnerHTML={{ __html: highlight(v.code, v.lang) }} /></pre>
    case 'md': return <div className="q-explain" style={{ marginTop: 0 }}><Md src={v.md} /></div>
    case 'bptree': return <BptView root={buildTree(v)} m={v.m} />
    case 'graph': return <StrGraph nodes={v.nodes} edges={v.edges} directed={v.directed} hl={v.hl} />
    case 'erd': return <div className="svg-wrap" style={{ padding: 8 }}><RelSvg a={v.a} b={v.b} name={v.name} ma={v.ma} mb={v.mb} attrsA={v.attrsA} attrsB={v.attrsB} /></div>
    case 'hash': return <HashTable st={hashState(v.n, v.method, v.keys)} />
    case 'json': return <pre className="code" style={{ maxHeight: 280, overflow: 'auto' }}><code>{JSON.stringify(v.value, null, 2)}</code></pre>
    case 'schedule': return <div className="row" style={{ gap: 4 }}>{parseSchedule(v.ops).map((o, i) => <span key={i} className="tag" style={{ fontFamily: 'var(--f-code)', background: o.k === 'w' ? 'var(--bad-soft)' : o.k === 'r' ? 'rgba(34,211,238,.12)' : undefined }}>{opText(o)}</span>)}</div>
  }
}

// ---------------------------------------------------------------- challenge switch
export function Challenge({ b, solved, onResult, uid }: { b: ChallengeBeat; solved: boolean; onResult: ResultFn; uid: string }) {
  const props = { solved, onResult, uid }
  switch (b.t) {
    case 'choice': return <ChoiceCh b={b} {...props} />
    case 'multi': return <MultiCh b={b} {...props} />
    case 'sort': return <SortCh b={b} {...props} />
    case 'order': return <OrderCh b={b} {...props} />
    case 'match': return <MatchCh b={b} {...props} />
    case 'pick': return <PickCh b={b} {...props} />
    case 'fill': return <FillCh b={b} {...props} />
    case 'num': return <NumCh b={b} {...props} />
    case 'sql': return <SqlCh b={b} {...props} />
    case 'ra': return <RaCh b={b} {...props} />
    case 'path': return <PathCh b={b} {...props} />
    case 'slot': return <SlotCh b={b} {...props} />
    case 'key': return <KeyCh b={b} {...props} />
    case 'edges': return <EdgesCh b={b} {...props} />
    case 'xpath': return <XPathCh b={b} {...props} />
    case 'closure': return <ClosureCh b={b} {...props} />
    case 'xquery': return <XQueryCh b={b} {...props} />
    case 'jsonpath': return <JsonPathCh b={b} {...props} />
    case 'find': return <FindCh b={b} {...props} />
  }
}

interface P<T extends ChallengeBeat['t']> { b: Extract<ChallengeBeat, { t: T }>; solved: boolean; onResult: ResultFn; uid: string }

function ChoiceCh({ b, solved, onResult, uid }: P<'choice'>) {
  const order = useMemo(() => shuffle(b.options.map((_, i) => i), seedOf(uid)), [b, uid])
  const [tried, setTried] = useState<number[]>([])
  const [left, setLeft] = useState(b.timer || 0)
  useEffect(() => {
    if (!b.timer || solved) return
    if (left <= 0) { onResult(false, 'Too slow! The trap snapped shut. Think fast, but think right.'); setLeft(b.timer); return }
    const t = setTimeout(() => setLeft((x) => x - 1), 1000)
    return () => clearTimeout(t)
  }, [left, solved, b.timer]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div>
      {b.timer ? <div className="row" style={{ marginBottom: 8 }}><span className={'timer' + (left <= 3 ? ' low' : '')}>⏱ {left}s</span><div className="bar" style={{ flex: 1 }}><i style={{ width: `${(100 * left) / b.timer}%`, background: left <= 3 ? 'var(--red)' : 'var(--gold)' }} /></div></div> : null}
      <div className="opts">
        {order.map((i, k) => {
          const o = b.options[i]
          const cls = solved && o.correct ? 'opt good' : tried.includes(i) ? 'opt badc' : 'opt'
          return (
            <button key={i} className={cls} disabled={solved || tried.includes(i)} onClick={() => { if (o.correct) onResult(true, o.reply); else { setTried((t) => [...t, i]); onResult(false, o.reply) } }}>
              <span className="k">{String.fromCharCode(65 + k)}</span><span>{inline(o.text)}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function MultiCh({ b, solved, onResult, uid }: P<'multi'>) {
  const order = useMemo(() => shuffle(b.options.map((_, i) => i), seedOf(uid)), [b, uid])
  const [sel, setSel] = useState<number[]>([])
  const check = () => { const ok = sel.length === b.answer.length && b.answer.every((a) => sel.includes(a)); onResult(ok, ok ? b.explain : `Not quite: ${sel.filter((x) => !b.answer.includes(x)).length} wrong pick(s) and ${b.answer.filter((x) => !sel.includes(x)).length} missing. Check each option again.`) }
  return (
    <div>
      <div className="small muted" style={{ marginBottom: 6 }}>Select all that apply.</div>
      <div className="opts">
        {order.map((i) => {
          const on = sel.includes(i)
          const cls = solved ? (b.answer.includes(i) ? 'opt good' : on ? 'opt badc' : 'opt') : on ? 'opt sel' : 'opt'
          return <button key={i} className={cls} disabled={solved} onClick={() => setSel((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]))}><span className="k">{on ? '☑' : '☐'}</span><span>{inline(b.options[i])}</span></button>
        })}
      </div>
      {!solved && <CheckBtn disabled={!sel.length} onClick={check} />}
    </div>
  )
}

function CheckBtn({ onClick, disabled, label = 'Check' }: { onClick: () => void; disabled?: boolean; label?: string }) {
  return <div className="q-actions"><button className="btn primary" disabled={disabled} onClick={onClick}>{label}</button></div>
}

function SortCh({ b, solved, onResult, uid }: P<'sort'>) {
  const order = useMemo(() => shuffle(b.items.map((_, i) => i), seedOf(uid)), [b, uid])
  const [place, setPlace] = useState<Record<number, number>>({})
  const [sel, setSel] = useState<number | null>(null)
  const [wrong, setWrong] = useState<number[]>([])
  const put = (bin: number) => { if (sel === null || solved) return; setPlace((p) => ({ ...p, [sel]: bin })); setWrong((w) => w.filter((x) => x !== sel)); setSel(null) }
  const check = () => {
    const bad = b.items.map((it, i) => (place[i] === it.bin ? -1 : i)).filter((i) => i >= 0)
    setWrong(bad)
    onResult(bad.length === 0, bad.length ? `${bad.length} item${bad.length > 1 ? 's are' : ' is'} in the wrong place (marked red). Move them and check again.` : b.explain)
  }
  const unplaced = order.filter((i) => place[i] === undefined)
  return (
    <div>
      <div className="small muted">Tap an item, then tap the bin it belongs in.</div>
      <div style={{ margin: '8px 0', minHeight: 42 }}>{unplaced.map((i) => <button key={i} className={'exp-token' + (sel === i ? ' sel' : '')} onClick={() => setSel(i)}>{inline(b.items[i].text)}</button>)}{!unplaced.length && <span className="small muted">All items placed.</span>}</div>
      <div className="exp-bins">
        {b.bins.map((bn, k) => (
          <div key={k} className={'exp-bin' + (sel !== null ? ' target' : '')} onClick={() => put(k)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && put(k)}>
            <h4>{bn}</h4>
            {order.filter((i) => place[i] === k).map((i) => <button key={i} className={'exp-token' + (solved ? ' good' : wrong.includes(i) ? ' badc' : sel === i ? ' sel' : '')} onClick={(e) => { e.stopPropagation(); if (!solved) setSel(i) }}>{inline(b.items[i].text)}</button>)}
          </div>
        ))}
      </div>
      {!solved && <CheckBtn disabled={unplaced.length > 0} onClick={check} />}
    </div>
  )
}

function OrderCh({ b, solved, onResult, uid }: P<'order'>) {
  const [items, setItems] = useState(() => { let s = shuffle(b.items, seedOf(uid)); if (s.every((x, i) => x === b.items[i])) s = [...s].reverse(); return s })
  const move = (i: number, d: number) => setItems((a) => { const c = [...a]; [c[i], c[i + d]] = [c[i + d], c[i]]; return c })
  const check = () => { const ok = items.every((x, i) => x === b.items[i]); onResult(ok, ok ? b.explain : `${items.filter((x, i) => x !== b.items[i]).length} step(s) are out of place. Rearrange and try again.`) }
  return (
    <div>
      <div className="order-list">
        {items.map((it, i) => (
          <div key={it} className="order-item" style={solved ? { borderColor: 'var(--green)' } : undefined}>
            <div className="mv"><button disabled={solved || i === 0} onClick={() => move(i, -1)} aria-label="Move up">▲</button><button disabled={solved || i === items.length - 1} onClick={() => move(i, 1)} aria-label="Move down">▼</button></div>
            <span className="px-font" style={{ fontSize: '.55rem', color: 'var(--gold)' }}>{i + 1}</span><span>{inline(it)}</span>
          </div>
        ))}
      </div>
      {!solved && <CheckBtn onClick={check} />}
    </div>
  )
}

function MatchCh({ b, solved, onResult, uid }: P<'match'>) {
  const rights = useMemo(() => shuffle([...new Set(b.pairs.map((p) => p[1]))], seedOf(uid)), [b, uid])
  const [ans, setAns] = useState<string[]>(b.pairs.map(() => ''))
  const check = () => { const bad = b.pairs.filter((p, i) => ans[i] !== p[1]).length; onResult(bad === 0, bad ? `${bad} match${bad > 1 ? 'es are' : ' is'} wrong. Try again.` : b.explain) }
  return (
    <div>
      {b.pairs.map(([l], i) => (
        <div className="match-row" key={i}>
          <div>{inline(l)}</div>
          <select value={ans[i]} disabled={solved} onChange={(e) => setAns((a) => a.map((x, j) => (j === i ? e.target.value : x)))} aria-label={'Match for ' + l} style={solved ? { borderColor: 'var(--green)' } : undefined}>
            <option value="">Choose…</option>{rights.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
      ))}
      {!solved && <CheckBtn disabled={ans.some((a) => !a)} onClick={check} />}
    </div>
  )
}

function PickCh({ b, solved, onResult }: P<'pick'>) {
  const key = (x: number | [number, number]) => (Array.isArray(x) ? x.join(',') : String(x))
  const want = new Set(b.answer.map(key))
  const [sel, setSel] = useState<Set<string>>(new Set())
  const [shown, setShown] = useState(false)
  const toggle = (k: string) => { if (solved) return; setShown(false); setSel((s) => { const n = new Set(s); n.has(k) ? n.delete(k) : n.add(k); return n }) }
  const cls = (k: string) => (solved || shown ? (want.has(k) ? (sel.has(k) ? 'good' : shown ? 'badc' : undefined) : sel.has(k) ? 'badc' : undefined) : sel.has(k) ? 'on' : undefined)
  const check = () => { const ok = sel.size === want.size && [...want].every((k) => sel.has(k)); setShown(!ok); onResult(ok, ok ? b.explain : `Not quite: green = correct picks, red = wrong or missed. Adjust your selection.`) }
  return (
    <div>
      <div className="small muted" style={{ marginBottom: 6 }}>Click to select {b.mode === 'rows' ? 'rows' : b.mode === 'cols' ? 'column headers' : 'cells'}.</div>
      <Table table={b.table}
        onCell={b.mode === 'cols' ? undefined : (r, c) => toggle(b.mode === 'rows' ? String(r) : `${r},${c}`)}
        onHead={b.mode === 'cols' ? (c) => toggle(String(c)) : undefined}
        cellClass={(r, c) => (b.mode === 'cols' ? (r === -1 ? cls(String(c)) : undefined) : b.mode === 'rows' ? (r >= 0 ? cls(String(r)) : undefined) : r >= 0 ? cls(`${r},${c}`) : undefined)} />
      {!solved && <CheckBtn disabled={!sel.size} onClick={check} />}
    </div>
  )
}

function FillCh({ b, solved, onResult }: P<'fill'>) {
  const [v, setV] = useState('')
  const check = () => { const ok = b.accept.some((a) => normText(a) === normText(v)); onResult(ok, ok ? b.explain : `“${v}” isn’t it. Think it through and try again.`) }
  return <div className="row"><input type="text" value={v} disabled={solved} placeholder={b.placeholder || 'Your answer'} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && v.trim() && !solved && check()} style={{ flex: 1, maxWidth: 420 }} aria-label="Answer" />{!solved && <button className="btn primary" disabled={!v.trim()} onClick={check}>Check</button>}</div>
}

function NumCh({ b, solved, onResult }: P<'num'>) {
  const [v, setV] = useState('')
  const check = () => { const n = Number(v.replace(/,/g, '')); const ok = !isNaN(n) && Math.abs(n - b.answer) <= (b.tol ?? 1e-9); onResult(ok, ok ? b.explain : `${v} is not right. Recount carefully.`) }
  return <div className="row"><input type="text" inputMode="decimal" value={v} disabled={solved} placeholder="Number" onChange={(e) => setV(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && v.trim() && !solved && check()} style={{ width: 160 }} aria-label="Answer" />{b.unit && <span className="muted">{b.unit}</span>}{!solved && <button className="btn primary" disabled={!v.trim()} onClick={check}>Check</button>}</div>
}

function SqlCh({ b, solved, onResult }: P<'sql'>) {
  const [sql, setSql] = useState(b.starter || '')
  const [res, setRes] = useState<RunResult | null>(null)
  const db = useRef<Database | null>(null)
  const exec = async () => { if (!db.current) db.current = await createDb(b.dataset); setRes(run(db.current, sql)) }
  const submit = async () => {
    const mine = await createDb(b.dataset), ref = await createDb(b.dataset)
    const a = run(mine, sql), r = run(ref, b.solution)
    setRes(a)
    if (a.error) onResult(false, `Your SQL raised an error: ${a.note || a.error}`)
    else { const v = sameResult(a.sets[a.sets.length - 1], r.sets[r.sets.length - 1], b.ordered); onResult(v.ok, v.ok ? b.explain : `The door stays shut. ${v.why || ''}${b.hint ? ' Hint: ' + b.hint : ''}`) }
    mine.close(); ref.close()
  }
  return (
    <div>
      <CodeEditor value={sql} onChange={setSql} onRun={exec} minRows={3} label="SQL" bar={<><span className="tag acc">SQL · {b.dataset}</span><span className="spacer" /><button className="btn sm" onClick={exec}>▶ Run</button>{!solved && <button className="btn sm primary" disabled={!sql.trim()} onClick={submit}>✔ Submit</button>}</>} />
      {res && <ResultView res={res} />}
    </div>
  )
}

function RaCh({ b, solved, onResult }: P<'ra'>) {
  const [expr, setExpr] = useState(b.starter || '')
  const [steps, setSteps] = useState<ReturnType<typeof evaluate>['steps'] | null>(null)
  const [err, setErr] = useState('')
  const evalIt = async (): Promise<Rel | null> => {
    try { const db = await loadRelations(); const r = evaluate(parseRa(expr), db); setSteps(r.steps); setErr(''); return r.result } catch (e) { setErr((e as Error).message); setSteps(null); return null }
  }
  const check = async () => {
    const mine = await evalIt()
    if (!mine) { onResult(false, 'That expression does not evaluate yet: fix the error shown.'); return }
    const ref = evaluate(parseRa(b.solution), await loadRelations()).result
    const ok = sameRel(mine, ref)
    onResult(ok, ok ? b.explain : 'The relation you produced is not the one the guardian asked for. Compare its degree and cardinality with the question.')
  }
  return (
    <div>
      <CodeEditor value={expr} onChange={setExpr} lang="ra" minRows={1} onRun={() => evalIt()} label="Relational algebra" bar={<><span className="tag acc">σ[pred](R) · π[a,b](R) · R ⋈ S · R ⋈[p] S · ∪ − ∩ × ÷</span><span className="spacer" /><button className="btn sm" onClick={() => evalIt()}>▶ Evaluate</button>{!solved && <button className="btn sm primary" disabled={!expr.trim()} onClick={check}>✔ Check</button>}</>} />
      <div className="row" style={{ gap: 4, marginBottom: 6 }}>{['σ[]()', 'π[]()', ' ⋈ ', ' ⋈[] ', ' ∪ ', ' − ', ' ∩ ', ' × ', ' ÷ ', ' ⟕ ', ' ▷[] '].map((s) => <button key={s} className="btn sm" onClick={() => setExpr((e) => e + s)}>{s.trim()}</button>)}</div>
      {err && <div className="res-note">⚠️ {err}</div>}
      {steps && <Pipeline steps={steps.length > 3 ? steps.slice(-3) : steps} />}
    </div>
  )
}

function PathCh({ b, solved, onResult }: P<'path'>) {
  const root = useMemo(() => buildTree(b.tree), [b.tree])
  const truth = useMemo(() => new BPlusTree(b.tree.m, root).path(b.key).nodes.map((n) => n.id), [root, b.tree.m, b.key])
  const [picked, setPicked] = useState<number[]>([])
  const click = (n: BNode) => {
    if (solved) return
    if (truth[picked.length] !== n.id) { onResult(false, `Page [${n.keys.join(' | ')}] is not the next page on the path to ${b.key}. Compare ${b.key} with the separators: equality goes right.`); return }
    const next = [...picked, n.id]
    setPicked(next)
    if (next.length === truth.length) onResult(true, b.explain)
  }
  return (
    <div>
      <div className="small muted" style={{ marginBottom: 6 }}>Click the pages a search for <b className="mono">{b.key}</b> reads, starting at the root ({picked.length}/{truth.length}).</div>
      <BptView root={root} m={b.tree.m} onNode={click} picked={picked} />
    </div>
  )
}

function SlotCh({ b, solved, onResult }: P<'slot'>) {
  const st = useMemo(() => hashState(b.n, b.method, b.keys), [b])
  const target = useMemo(() => { const clone: HashState = { ...st, slots: st.slots.map((x) => [...x]) }; return hashInsert(clone, b.key).slot }, [st, b.key])
  const [pick, setPick] = useState<number | null>(null)
  return (
    <div>
      <div className="small muted" style={{ marginBottom: 6 }}>Where will <b className="mono">{String(b.key)}</b> be stored? Click its slot.</div>
      <div style={{ display: 'grid', gap: 4 }}>
        {st.slots.map((slot, i) => (
          <button key={i} className={'exp-token' + (solved && i === target ? ' good' : pick === i && !solved ? ' badc' : '')} style={{ display: 'flex', width: '100%', margin: 0 }} disabled={solved}
            onClick={() => { setPick(i); onResult(i === target, i === target ? b.explain : `Not slot ${i}. Recompute the hash${b.method !== 'chaining' ? ' and follow the probe sequence past occupied slots' : ''}.`) }}>
            <span className="mono" style={{ width: 28, color: 'var(--gold)' }}>{i}</span>
            <span className="mono">{slot.length ? slot.map(String).join(' → ') : '—'}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

const parseFds = (fds: string[]): FD[] => fds.map((f) => { const [l, r] = f.split(/->|→/); return { lhs: l.split(',').map((s) => s.trim()).filter(Boolean), rhs: r.split(',').map((s) => s.trim()).filter(Boolean) } })

function KeyCh({ b, solved, onResult }: P<'key'>) {
  const fds = useMemo(() => parseFds(b.fds), [b.fds])
  const [sel, setSel] = useState<string[]>([])
  const check = () => {
    const keys = candidateKeys(b.attrs, fds)
    const ok = keys.some((k) => k.length === sel.length && k.every((a) => sel.includes(a)))
    onResult(ok, ok ? b.explain : isSuperkey(sel, b.attrs, fds) ? `{${sel.join(', ')}} is a superkey but not minimal: an attribute can be dropped.` : `{${sel.join(', ')}} does not determine every attribute. Use the dependencies.`)
  }
  return (
    <div>
      <div className="q-explain" style={{ marginTop: 0, marginBottom: 8 }}><b>R({b.attrs.join(', ')})</b><div className="mono small">{b.fds.join(' · ')}</div></div>
      <div>{b.attrs.map((a) => <span key={a} className={'attr-chip' + (sel.includes(a) ? ' on' : '')} onClick={() => !solved && setSel((s) => (s.includes(a) ? s.filter((x) => x !== a) : [...s, a]))} role="checkbox" aria-checked={sel.includes(a)} tabIndex={0}>{a}</span>)}</div>
      {!solved && <CheckBtn disabled={!sel.length} onClick={check} />}
    </div>
  )
}

function EdgesCh({ b, solved, onResult }: P<'edges'>) {
  const ops = useMemo(() => parseSchedule(b.schedule), [b.schedule])
  const nodes = [...new Set(ops.map((o) => o.t))].sort()
  const truth = useMemo(() => [...precedence(ops).keys()], [ops])
  const [mine, setMine] = useState<string[]>([])
  const check = () => { const ok = truth.length === mine.length && truth.every((e) => mine.includes(e)); onResult(ok, ok ? b.explain : 'The edges are not right yet. An edge Ti → Tj needs a conflicting pair (same item, different transactions, at least one write) where Ti acts first.') }
  return (
    <div>
      <VisualView v={{ kind: 'schedule', ops: b.schedule }} />
      <div className="small muted" style={{ margin: '8px 0 4px' }}>Toggle the edges of the precedence graph:</div>
      <div className="row" style={{ gap: 4 }}>{nodes.flatMap((a) => nodes.filter((x) => x !== a).map((x) => `${a}>${x}`)).map((e) => <button key={e} className={'btn sm' + (mine.includes(e) ? ' primary' : '')} disabled={solved} onClick={() => setMine((m) => (m.includes(e) ? m.filter((x) => x !== e) : [...m, e]))}>T{e.replace('>', ' → T')}</button>)}</div>
      {solved && <StrGraph nodes={nodes.map((n) => 'T' + n)} edges={truth.map((e) => e.split('>').map((n) => 'T' + n) as [string, string])} directed />}
      {!solved && <CheckBtn onClick={check} />}
    </div>
  )
}

function XPathCh({ b, solved, onResult }: P<'xpath'>) {
  const [expr, setExpr] = useState('')
  const [out, setOut] = useState<XPathOut | null>(null)
  const [err, setErr] = useState('')
  const doc = useMemo(() => parseXml(b.doc).doc, [b.doc])
  const evalIt = () => { if (!doc) return null; try { const r = xpath(doc, expr); setOut(r); setErr(''); return r } catch (e) { setErr((e as Error).message); setOut(null); return null } }
  const check = () => {
    const r = evalIt()
    if (!r || !doc) { onResult(false, 'That path does not evaluate. Check the syntax.'); return }
    const want = xpath(doc, b.solution)
    const same = r.kind === want.kind && (r.kind === 'value' ? r.value === (want as typeof r).value : r.items.join('\u0001') === (want as typeof r).items.join('\u0001'))
    onResult(same, same ? b.explain : 'Those are not the nodes the scroll describes. Look at the steps, predicates and @attributes again.')
  }
  return (
    <div>
      <pre className="code" style={{ maxHeight: 220, overflow: 'auto' }}><code dangerouslySetInnerHTML={{ __html: highlight(b.doc, 'xml') }} /></pre>
      <div className="row"><input type="text" value={expr} onChange={(e) => setExpr(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && expr.trim() && evalIt()} placeholder="/root/child[@id='x']" style={{ flex: 1, fontFamily: 'var(--f-code)' }} aria-label="XPath" disabled={solved} /><button className="btn sm" onClick={evalIt} disabled={!expr.trim()}>▶ Evaluate</button>{!solved && <button className="btn sm primary" disabled={!expr.trim()} onClick={check}>✔ Check</button>}</div>
      {err && <div className="res-note">⚠️ {err}</div>}
      {out && <div className="q-explain mono small">{out.kind === 'value' ? '= ' + out.value : out.items.length ? out.items.join('\n') : '(empty: no nodes)'}</div>}
    </div>
  )
}

function ClosureCh({ b, solved, onResult }: P<'closure'>) {
  const fds = useMemo(() => parseFds(b.fds), [b.fds])
  const truth = useMemo(() => closure(b.start, fds), [b.start, fds])
  const [sel, setSel] = useState<string[]>([...b.start])
  const check = () => {
    const ok = truth.size === sel.length && sel.every((a) => truth.has(a))
    const missing = [...truth].filter((a) => !sel.includes(a)), extra = sel.filter((a) => !truth.has(a))
    onResult(ok, ok ? b.explain : extra.length ? `{${extra.join(', ')}} cannot be reached from {${b.start.join(', ')}} with these dependencies.` : `Keep firing dependencies: ${missing.length} more attribute(s) can be reached.`)
  }
  return (
    <div>
      <div className="q-explain" style={{ marginTop: 0, marginBottom: 8 }}><b>R({b.attrs.join(', ')})</b><div className="mono small">{b.fds.join(' · ')}</div><div className="small" style={{ marginTop: 4 }}>Find <b className="mono">{'{' + b.start.join(', ') + '}'}⁺</b>: start with these, then add the right side of every FD whose left side you already have.</div></div>
      <div>{b.attrs.map((a) => <span key={a} className={'attr-chip' + (sel.includes(a) ? ' on' : '')} onClick={() => !solved && !b.start.includes(a) && setSel((x) => (x.includes(a) ? x.filter((y) => y !== a) : [...x, a]))} role="checkbox" aria-checked={sel.includes(a)} tabIndex={0} style={b.start.includes(a) ? { outline: '2px dashed var(--cyan)', outlineOffset: 2 } : undefined}>{a}</span>)}</div>
      {!solved && <CheckBtn onClick={check} />}
    </div>
  )
}

function XQueryCh({ b, solved, onResult }: P<'xquery'>) {
  const [q, setQ] = useState(b.starter || '')
  const [out, setOut] = useState<{ out: string[]; trace: string[] } | null>(null)
  const [err, setErr] = useState('')
  const doc = useMemo(() => parseXml(b.doc).doc, [b.doc])
  const evalIt = () => { if (!doc) return null; try { const r = flwor(doc, q); setOut(r); setErr(''); return r } catch (e) { setErr((e as Error).message); setOut(null); return null } }
  const check = () => {
    const r = evalIt()
    if (!r || !doc) { onResult(false, 'That FLWOR expression does not run yet. Fix the error shown.'); return }
    const want = flwor(doc, b.solution).out
    const ok = r.out.length === want.length && r.out.every((x, i) => x.replace(/\s+/g, ' ').trim() === want[i].replace(/\s+/g, ' ').trim())
    onResult(ok, ok ? b.explain : `Your query returned ${r.out.length} item(s); the scroll expects ${want.length}. Check the for path, the where filter, the order and the return.`)
  }
  return (
    <div>
      <pre className="code" style={{ maxHeight: 200, overflow: 'auto' }}><code dangerouslySetInnerHTML={{ __html: highlight(b.doc, 'xml') }} /></pre>
      <CodeEditor value={q} onChange={setQ} lang="xquery" minRows={4} onRun={() => evalIt()} label="XQuery" bar={<><span className="tag acc">for $x in /path · let · where · order by · return</span><span className="spacer" /><button className="btn sm" onClick={() => evalIt()}>▶ Run</button>{!solved && <button className="btn sm primary" disabled={!q.trim()} onClick={check}>✔ Check</button>}</>} />
      {err && <div className="res-note">⚠️ {err}</div>}
      {out && <div className="q-explain mono small" style={{ whiteSpace: 'pre-wrap' }}>{out.out.length ? out.out.join('\n') : '(no results)'}<div className="muted" style={{ marginTop: 6 }}>{out.trace.join(' · ')}</div></div>}
    </div>
  )
}

function JsonPathCh({ b, solved, onResult }: P<'jsonpath'>) {
  const [p, setP] = useState(b.starter || '$')
  const [out, setOut] = useState<unknown[] | null>(null)
  const [err, setErr] = useState('')
  const evalIt = () => { try { const r = jsonPath(b.doc, p); setOut(r); setErr(''); return r } catch (e) { setErr((e as Error).message); setOut(null); return null } }
  const check = () => {
    const r = evalIt()
    if (!r) { onResult(false, 'That path does not evaluate. Paths start with $ and use .member and [*] or [n].'); return }
    const ok = JSON.stringify(r) === JSON.stringify(jsonPath(b.doc, b.solution))
    onResult(ok, ok ? b.explain : 'Those are not the values the map points to. Check each member name and where you need [*].')
  }
  return (
    <div>
      <VisualView v={{ kind: 'json', value: b.doc }} />
      <div className="row"><input type="text" value={p} onChange={(e) => setP(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && evalIt()} style={{ flex: 1, fontFamily: 'var(--f-code)' }} aria-label="JSON path" disabled={solved} /><button className="btn sm" onClick={evalIt}>▶ Evaluate</button>{!solved && <button className="btn sm primary" onClick={check}>✔ Check</button>}</div>
      {err && <div className="res-note">⚠️ {err}</div>}
      {out && <div className="q-explain mono small">{out.length ? out.map((x) => JSON.stringify(x)).join('\n') : '(empty)'}</div>}
    </div>
  )
}

function FindCh({ b, solved, onResult }: P<'find'>) {
  const [f, setF] = useState(b.starter || '{ }')
  const [hits, setHits] = useState<number[] | null>(null)
  const [err, setErr] = useState('')
  const evalIt = () => {
    try { const filter = JSON.parse(f); const r = b.collection.map((d, i) => (matches(d, filter) ? i : -1)).filter((i) => i >= 0); setHits(r); setErr(''); return r }
    catch (e) { setErr((e as Error).message); setHits(null); return null }
  }
  const check = () => {
    const r = evalIt()
    if (!r) { onResult(false, 'That filter is not valid JSON yet. Keys and string values need double quotes.'); return }
    const want = b.collection.map((d, i) => (matches(d, JSON.parse(b.solution)) ? i : -1)).filter((i) => i >= 0)
    const ok = r.length === want.length && r.every((x, i) => x === want[i])
    onResult(ok, ok ? b.explain : `Your filter matched ${r.length} document(s); the right filter matches ${want.length}.`)
  }
  return (
    <div>
      <VisualView v={{ kind: 'json', value: b.collection }} />
      <CodeEditor value={f} onChange={setF} lang="json" minRows={2} onRun={() => evalIt()} label="find() filter" bar={<><span className="tag acc">db.collection.find( filter )</span><span className="spacer" /><button className="btn sm" onClick={() => evalIt()}>▶ Find</button>{!solved && <button className="btn sm primary" onClick={check}>✔ Check</button>}</>} />
      {err && <div className="res-note">⚠️ {err}</div>}
      {hits && <div className="q-explain mono small">{hits.length ? hits.map((i) => JSON.stringify(b.collection[i])).join('\n') : '(no documents match)'}</div>}
    </div>
  )
}
