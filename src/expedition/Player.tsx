// The Expedition player: a pixel-art cutscene engine with typewriter dialogue, portraits,
// field-journal notes, history relics and graded challenges. 3 hearts per sublevel; stars = hearts left.
import { useEffect, useMemo, useRef, useState } from 'react'
import type { Beat, Who } from './types'
import { findSublevel, nextAfter, sublevelOpen, sublevelsOf } from './index'
import { worldOf } from './worlds'
import { Challenge, VisualView, type ChallengeBeat, type ResultFn } from './beats'
import { Scene } from '../ui/scenes'
import { CHARACTERS, Icon, Portrait } from '../ui/pixel'
import { Md, inline } from '../engine/md'
import { awardRelic, completeSublevel, recordExpAnswer, useSave } from '../game/store'
import { lessonById } from '../content'
import { realmById } from '../content/realms'

const TALK = new Set(['scene', 'say', 'narrate'])
const STORY = new Set(['scene', 'say', 'narrate', 'journal', 'relic', 'show'])
const isChallenge = (b?: Beat) => !!b && !STORY.has(b.t)
const plain = (s: string) => s.replace(/\*\*|`/g, '').replace(/(^|[\s(“"'—])\*(?=\S)/g, '$1').replace(/(?<=[A-Za-z.!?,])\*(?=[\s.,;:!?)]|$)/g, '')
const whoOf = (b?: Beat): Who | undefined => (!b ? undefined : b.t === 'say' ? b.who : isChallenge(b) || b.t === 'show' ? (b as { who?: Who }).who : undefined)
export const relicId = (sub: string, title: string) => sub + ':' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export function PlayPage({ id }: { id: string }) {
  const s = useSave()
  const f = findSublevel(id)
  if (!f) return <div className="page"><h1 className="title">Lost in the ruins</h1><p>That sublevel does not exist. <a href="#/expedition">Back to the expedition map</a>.</p></div>
  if (!sublevelOpen(id, s)) {
    return (
      <div className="page narrow">
        <h1 className="title"><Icon name="lock" size={28} /> Sealed passage</h1>
        <p className="lede">This chamber is still sealed. Clear the sublevel before it first (or switch on <a href="#/settings">Free Roam</a>).</p>
        <a className="btn primary" href={`#/expedition/${f.level.realm}`}>Back to {worldOf(f.level.realm)?.place}</a>
      </div>
    )
  }
  return <Player key={id} id={id} />
}

function Player({ id }: { id: string }) {
  const { level, sub } = findSublevel(id)!
  const world = worldOf(level.realm)!
  const s = useSave()
  const motion = s.settings.motion
  const beats = sub.beats
  const [run, setRun] = useState(0)
  const [i, setI] = useState(0)
  const [hearts, setHearts] = useState(3)
  const [solved, setSolved] = useState(false)
  const [tries, setTries] = useState(0)
  const [reply, setReply] = useState<{ ok: boolean; text: string } | null>(null)
  const [typed, setTyped] = useState(0)
  const [phase, setPhase] = useState<'play' | 'done' | 'failed'>('play')
  const [fx, setFx] = useState<{ k: 'good' | 'bad'; n: number } | null>(null)
  const [result, setResult] = useState<{ stars: number; xp: number; best: number } | null>(null)
  const relics = useRef(new Map<number, { title: string; isNew: boolean }>())
  const stageRef = useRef<HTMLDivElement>(null)
  const b: Beat | undefined = beats[i]

  const sceneId = useMemo(() => { for (let k = i; k >= 0; k--) { const x = beats[k]; if (x.t === 'scene') return x.scene } return sub.scene }, [i, beats, sub.scene])
  const partner = useMemo<Who>(() => {
    for (let k = i; k >= 0; k--) { const w = whoOf(beats[k]); if (w && w !== 'rook') return w }
    for (let k = i + 1; k < beats.length; k++) { const w = whoOf(beats[k]); if (w && w !== 'rook') return w }
    return 'grant'
  }, [i, beats])
  const talking = b?.t === 'say' ? b.who : undefined
  const chIdx = useMemo(() => beats.map((x, k) => (isChallenge(x) ? k : -1)).filter((k) => k >= 0), [beats])

  const text = b?.t === 'say' || b?.t === 'narrate' ? b.text : ''
  const full = plain(text)
  const shown = motion ? Math.min(typed, full.length) : full.length
  const typing = shown < full.length

  // typewriter
  useEffect(() => {
    if (!motion || typed >= full.length) return
    const t = setTimeout(() => setTyped((n) => n + 2), 18)
    return () => clearTimeout(t)
  }, [typed, full.length, motion])

  // relics are awarded the moment they are revealed
  useEffect(() => {
    if (b?.t === 'relic' && !relics.current.has(i)) relics.current.set(i, { title: b.title, isNew: awardRelic(relicId(sub.id, b.title)) })
  }, [b, i, sub.id])

  // keep the stage in view when the beat changes
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const top = el.getBoundingClientRect().top
    if (top < 0 || top > window.innerHeight * 0.6) window.scrollTo({ top: Math.max(0, top + window.scrollY - 108), behavior: motion ? 'smooth' : 'auto' })
  }, [i, phase, motion])

  const flash = (k: 'good' | 'bad') => {
    setFx((f) => ({ k, n: (f?.n || 0) + 1 }))
    if (k === 'bad' && motion) stageRef.current?.animate?.(
      [{ transform: 'none' }, { transform: 'translate(-6px, 2px)' }, { transform: 'translate(6px, -2px)' }, { transform: 'translate(-4px, 0)' }, { transform: 'translate(4px, 1px)' }, { transform: 'none' }],
      { duration: 360, easing: 'steps(6)' })
  }

  const finish = () => {
    const before = s.exp[sub.id]?.stars ?? 0
    const xp = completeSublevel(sub.id, hearts)
    setResult({ stars: hearts, xp, best: Math.max(before, hearts) })
    setPhase('done')
  }
  const goto = (n: number) => {
    if (n >= beats.length) { finish(); return }
    setI(n); setTyped(0); setSolved(false); setTries(0); setReply(null)
  }
  const advance = () => {
    if (phase !== 'play' || !b) return
    if (isChallenge(b) && !solved) return
    if (typing) { setTyped(full.length); return }
    goto(i + 1)
  }
  const skip = () => { let n = i + 1; while (n < beats.length && TALK.has(beats[n].t)) n++; goto(n) }
  const retry = () => {
    relics.current = new Map()
    setRun((r) => r + 1); setI(0); setHearts(3); setSolved(false); setTries(0); setReply(null); setTyped(0); setResult(null); setPhase('play')
  }

  const onResult: ResultFn = (ok, msg) => {
    if (solved || phase !== 'play') return
    if (ok) {
      setSolved(true); setReply({ ok, text: msg }); flash('good')
      recordExpAnswer(level.realm, sub.topic || level.topic, true, tries === 0)
    } else {
      const h = hearts - 1
      setTries((t) => t + 1); setReply({ ok, text: msg }); flash('bad'); setHearts(h)
      recordExpAnswer(level.realm, sub.topic || level.topic, false, false)
      if (h <= 0) setPhase('failed')
    }
  }

  // keyboard: Enter / Space advance dialogue and continue after a solved challenge
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t.closest('input, textarea, select, button, a, [role=button], [role=checkbox]')) return
      // only claim Enter/Space when they would advance, so Space still scrolls while reading a challenge
      if ((e.key === 'Enter' || e.key === ' ') && phase === 'play' && b && (!isChallenge(b) || solved)) { e.preventDefault(); advance() }
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  })

  const story = !b || TALK.has(b.t)
  const sceneH = phase !== 'play' ? 'clamp(170px, 30vh, 260px)' : story ? 'clamp(230px, 46vh, 400px)' : 'clamp(130px, 22vh, 190px)'
  const lesson = lessonById(level.lesson)
  const subs = sublevelsOf(level.realm)
  const pos = subs.findIndex((x) => x.sub.id === sub.id)
  const next = nextAfter(sub.id)
  const realm = realmById(level.realm)
  const name = (w: Who) => CHARACTERS[w]?.name || ''
  const replyWho: Who = whoOf(b) || partner

  return (
    <div className="exp-shell">
      <div className="crumbs" style={{ marginBottom: 10 }}>
        <a href="#/expedition">Expedition</a><span>›</span><a href={`#/expedition/${level.realm}`}>World {world.n}: {world.place}</a><span>›</span><span>{level.title}</span>
      </div>
      <div ref={stageRef} className="exp-stage">
        <Scene id={sceneId} height={sceneH} className={b?.t === 'scene' && phase === 'play' ? 'cine-bars' : ''}>
          <div className="exp-topbar">
            <div className="exp-hearts" aria-label={`${hearts} of 3 hearts left`}>{[0, 1, 2].map((k) => <Icon key={k} name={k < hearts ? 'heart' : 'heartEmpty'} size={18} />)}</div>
            <div className="exp-obj" title={sub.goal}>{pos + 1}/{subs.length} · {sub.title}</div>
            {chIdx.length > 0 && (
              <div className="exp-dots" aria-label="Challenges">
                {chIdx.map((k) => <i key={k} className={k < i || (k === i && solved) || phase === 'done' ? 'done' : k === i ? 'cur' : ''} />)}
              </div>
            )}
          </div>
          {phase === 'play' && b?.t === 'scene' && b.caption && <div className="exp-caption" key={'c' + i}>{b.caption}</div>}
          {phase === 'play' && story && b?.t !== 'scene' && (
            <div className="exp-cast" aria-hidden>
              <Portrait who="rook" size={80} dim={talking !== 'rook'} className={talking === 'rook' ? 'talk' : ''} />
              <Portrait who={partner} size={80} dim={talking !== partner} className={talking === partner ? 'talk' : ''} />
            </div>
          )}
        </Scene>

        {phase === 'play' && story && b && (
          <>
            <button className="btn sm exp-skip" onClick={skip} title="Skip the dialogue to the next challenge or note">Skip ⏩</button>
            <div className="exp-dialog" onClick={advance} role="button" tabIndex={0} aria-label="Continue" onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); advance() } }}>
              {b.t === 'say' && <div className="exp-name" style={{ color: CHARACTERS[b.who]?.color }}>{name(b.who).toUpperCase()}</div>}
              {b.t === 'narrate' && <div className="exp-name" style={{ color: '#cbd5e1' }}>FIELD LOG</div>}
              {b.t === 'scene' && <div className="exp-name" style={{ color: 'var(--gold)' }}>📍 {world.region.toUpperCase()}</div>}
              <div className={'exp-text' + (b.t === 'narrate' || b.t === 'scene' ? ' narr' : '')} aria-live="polite">
                {b.t === 'scene' ? (b.caption || world.place) : typing ? full.slice(0, shown) : inline(text)}
              </div>
              {!typing && <span className="exp-caret">▼</span>}
            </div>
          </>
        )}

        {phase === 'play' && b?.t === 'journal' && (
          <div className="exp-challenge">
            <div className="exp-journal">
              <Icon name="book" size={40} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <h4>FIELD JOURNAL · {b.title.toUpperCase()}</h4>
                <div className="md"><Md src={b.md} /></div>
              </div>
            </div>
            <div className="q-actions"><button className="btn primary" onClick={advance} autoFocus>Got it ▶</button><span className="muted small">Notes are saved in your journal: <a href={`#/lesson/${level.lesson}`}>full lesson</a></span></div>
          </div>
        )}

        {phase === 'play' && b?.t === 'relic' && (
          <div className="exp-challenge">
            <div className="exp-relic">
              <Icon name="chest" size={48} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <h4>RELIC FOUND · {b.title.toUpperCase()}{b.year ? ` · ${b.year}` : ''}</h4>
                <div>{inline(b.text)}</div>
              </div>
            </div>
            <div className="q-actions"><button className="btn primary" onClick={advance} autoFocus>Pocket it ▶</button><span className="muted small">Relics go into your collection on the expedition map.</span></div>
          </div>
        )}

        {phase === 'play' && b?.t === 'show' && (
          <div className="exp-challenge">
            <div className="row" style={{ alignItems: 'flex-start', gap: 12, flexWrap: 'nowrap', marginBottom: 8 }}>
              {b.who && <Portrait who={b.who} size={40} />}
              <div style={{ flex: 1, minWidth: 0 }}>{b.who && <div className="small" style={{ color: CHARACTERS[b.who]?.color, fontWeight: 800 }}>{name(b.who)}</div>}<div style={{ fontWeight: 700 }}>{inline(b.text)}</div></div>
            </div>
            <VisualView v={b.visual} />
            <div className="q-actions"><button className="btn primary" onClick={advance} autoFocus>Continue ▶</button></div>
          </div>
        )}

        {phase === 'play' && b && isChallenge(b) && (() => {
          const c = b as ChallengeBeat
          return (
            <div className="exp-challenge">
              <div className="ch-head"><Icon name="sword" size={16} /> CHALLENGE {chIdx.indexOf(i) + 1}/{chIdx.length}{tries > 0 && !solved && <span className="tag bad">{tries} miss{tries > 1 ? 'es' : ''}</span>}</div>
              <div className="row" style={{ alignItems: 'flex-start', gap: 12, flexWrap: 'nowrap' }}>
                {c.who && <Portrait who={c.who} size={40} />}
                <div className="ch-prompt" style={{ flex: 1, minWidth: 0 }}>{c.who && <div className="small" style={{ color: CHARACTERS[c.who]?.color, fontWeight: 800 }}>{name(c.who)}</div>}<Md src={c.prompt} /></div>
              </div>
              {c.visual && <VisualView v={c.visual} />}
              <Challenge key={`${sub.id}:${i}:${run}`} b={c} solved={solved} onResult={onResult} uid={`${sub.id}:${i}`} />
              {reply && (
                <div className={'exp-reply ' + (reply.ok ? 'good' : 'bad')} aria-live="polite">
                  <Portrait who={replyWho} size={36} />
                  <div style={{ minWidth: 0 }}>
                    <div className="who" style={{ color: reply.ok ? 'var(--green)' : 'var(--red)' }}>{reply.ok ? '✔ ' : '✖ '}{name(replyWho).toUpperCase()}</div>
                    <div>{inline(reply.text)}</div>
                  </div>
                </div>
              )}
              {solved && c.after && <div style={{ marginTop: 10 }}><div className="small muted" style={{ fontWeight: 800, marginBottom: 4 }}>WHAT HAPPENED</div><VisualView v={c.after} /></div>}
              {solved && <div className="q-actions"><button className="btn primary" onClick={advance} autoFocus>Continue ▶</button></div>}
            </div>
          )
        })()}

        {phase === 'done' && result && (
          <div className="exp-results">
            <div className="eyebrow">SUBLEVEL CLEARED</div>
            <h2>{result.stars === 3 ? 'FLAWLESS!' : result.stars === 2 ? 'WELL DONE!' : 'YOU MADE IT!'}</h2>
            <div className="exp-stars">{[0, 1, 2].map((k) => <span key={k} style={{ animationDelay: `${k * 0.15}s` }}><Icon name={k < result.stars ? 'star' : 'starEmpty'} size={44} /></span>)}</div>
            <p style={{ margin: '0 0 6px', fontWeight: 700 }}>Objective complete: {sub.goal}</p>
            <p className="muted small" style={{ margin: '0 0 12px' }}>{result.xp ? `+${result.xp} XP` : 'No new XP (beat your best star count to earn more)'} · best {result.best}★{relics.current.size ? ' · relics: ' + [...relics.current.values()].map((r) => r.title + (r.isNew ? ' (new)' : '')).join(', ') : ''}</p>
            <div className="row" style={{ justifyContent: 'center' }}>
              {next ? <a className="btn primary xl" href={`#/play/${next.sub.id}`}>Next: {next.sub.title} ▶</a>
                : <a className="btn primary xl" href={`#/boss/${level.realm}`}>⚔ Face the guardian: {realm?.boss.name}</a>}
              <button className="btn" onClick={retry}>↻ Replay</button>
              <a className="btn" href={`#/expedition/${level.realm}`}>World map</a>
            </div>
            {lesson && <p className="small muted" style={{ marginTop: 14 }}>Revise it in writing: <a href={`#/lesson/${lesson.id}`}>{lesson.title}</a></p>}
          </div>
        )}

        {phase === 'failed' && (
          <div className="exp-results">
            <div className="eyebrow" style={{ color: 'var(--red)' }}>OUT OF HEARTS</div>
            <h2 style={{ color: 'var(--red)' }}>THE TRAP SPRINGS!</h2>
            <p style={{ maxWidth: 560, margin: '0 auto 12px' }}>{name('vane')}’s goons close in and you retreat to camp. Every miss is a lesson: read what went wrong, then go again. You can skip the dialogue on the way back.</p>
            {reply && <div className="exp-reply bad" style={{ textAlign: 'left', maxWidth: 640, margin: '0 auto 14px' }}><Portrait who={replyWho} size={36} /><div><div className="who" style={{ color: 'var(--red)' }}>WHAT WENT WRONG</div><div>{inline(reply.text)}</div></div></div>}
            <div className="row" style={{ justifyContent: 'center' }}>
              <button className="btn primary xl" onClick={retry} autoFocus>↻ Try again</button>
              {lesson && <a className="btn" href={`#/lesson/${lesson.id}`}>📖 Study the notes</a>}
              <a className="btn" href={`#/expedition/${level.realm}`}>World map</a>
            </div>
          </div>
        )}
        {fx && <div key={fx.k + fx.n} className={fx.k === 'good' ? 'good-flash' : 'breach-flash'} />}
      </div>
      <p className="muted small" style={{ marginTop: 10, textAlign: 'center' }}><span className="kbd">ENTER</span> continue · <span className="kbd">SPACE</span> skip typing · every challenge feeds your mastery for <i>{realm?.short}</i></p>
    </div>
  )
}
