import { Scene, WorldMap, type MapNode } from '../ui/scenes'
import { CHARACTERS, Icon, Portrait } from '../ui/pixel'
import { WORLDS, worldOf } from '../expedition/worlds'
import { allRelics, levelsOf, LEVELS, nextSublevel, sublevelOpen, sublevelsOf, worldOpen, worldProgress } from '../expedition'
import { realmById } from '../content/realms'
import { useSave } from '../game/store'

function Stars({ n, size = 14 }: { n: number; size?: number }) {
  return <span className="stars" aria-label={`${n} of 3 stars`}>{[0, 1, 2].map((k) => <Icon key={k} name={k < n ? 'star' : 'starEmpty'} size={size} />)}</span>
}

export function useMapNodes(): MapNode[] {
  const s = useSave()
  const next = nextSublevel(s)
  return WORLDS.map((w) => {
    const p = worldProgress(w.realm, s)
    const open = worldOpen(w.realm, s)
    return { id: w.realm, label: w.short, n: w.n, x: w.map.x, y: w.map.y, open, done: p.total > 0 && p.done === p.total, current: next?.level.realm === w.realm, color: realmById(w.realm)?.color || '#22d3ee', href: open ? `#/expedition/${w.realm}` : '#/expedition' }
  })
}

export function ExpeditionHome() {
  const s = useSave()
  const nodes = useMapNodes()
  const next = nextSublevel(s)
  const totalSubs = LEVELS.reduce((a, l) => a + l.sublevels.length, 0)
  const cleared = Object.keys(s.exp).filter((k) => LEVELS.some((l) => l.sublevels.some((x) => x.id === k))).length
  const stars = Object.values(s.exp).reduce((a, e) => a + e.stars, 0)
  const relics = allRelics()
  const got = relics.filter((r) => s.relics[r.id])

  return (
    <div className="page wide">
      <section className="hero-main" style={{ minHeight: 360, marginBottom: 16 }}>
        <Scene id="camp" height="100%" />
        <div className="hero-copy">
          <span className="pill">Expedition mode</span>
          <h1>The Relational Codex</h1>
          <p>
            Centuries ago the Order of the Index split the Relational Codex into ten fragments and hid them in ruins around the world.
            Silas Vane and the Null Syndicate want it, to turn every value in every database into NULL. Each fragment opens only for someone who
            <i> understands</i> the idea it guards. Grab your journal, Rook.
          </p>
          <div className="row">
            {next ? <a className="btn primary xl" href={`#/play/${next.sub.id}`}>{cleared ? 'Continue' : 'Begin'}: {next.sub.title} ▶</a> : totalSubs ? <span className="tag ok px">ALL FRAGMENTS RECOVERED</span> : null}
            <span className="chip" style={{ color: '#f1f5f9' }}><Icon name="flag" size={16} /> <b>{cleared}/{totalSubs}</b></span>
            <span className="chip" style={{ color: '#f1f5f9' }}><Icon name="star" size={16} /> <b>{stars}</b></span>
            <span className="chip" style={{ color: '#f1f5f9' }}><Icon name="chest" size={16} /> <b>{got.length}/{relics.length}</b></span>
          </div>
        </div>
      </section>

      <WorldMap nodes={nodes} />

      <div className="sec-h"><h2><Icon name="compass" size={22} /> Ten worlds, ten fragments</h2><span className="muted small">Each world is one course topic. Clear half of a world to open the next (or turn on Free Roam in settings).</span></div>
      <div className="grid">
        {WORLDS.map((w) => {
          const p = worldProgress(w.realm, s)
          const open = worldOpen(w.realm, s)
          const r = realmById(w.realm)
          return (
            <a key={w.realm} className={'card' + (open ? '' : ' locked')} href={open ? `#/expedition/${w.realm}` : undefined} style={{ padding: 0, overflow: 'hidden', opacity: open ? 1 : 0.6 }} aria-disabled={!open}>
              <Scene id={w.scene} height={96} still />
              <div style={{ padding: '12px 14px 14px' }}>
                <div className="eyebrow" style={{ color: r?.color }}>WORLD {w.n} · {r?.short.toUpperCase()}</div>
                <h3 style={{ margin: '6px 0 4px' }}>{open ? null : <Icon name="lock" size={16} />} {w.place}</h3>
                <p className="small" style={{ margin: '0 0 10px' }}>{w.tagline}</p>
                <div className="row small" style={{ gap: 8 }}>
                  <div className="bar" style={{ flex: 1 }}><i style={{ width: `${p.pct * 100}%`, background: r?.color }} /></div>
                  <span className="muted" style={{ fontWeight: 800 }}>{p.done}/{p.total}</span>
                  <span className="row" style={{ gap: 3 }}><Icon name="star" size={13} /><b>{p.stars}</b></span>
                </div>
              </div>
            </a>
          )
        })}
      </div>

      <div className="sec-h"><h2><Icon name="scroll" size={22} /> The crew</h2></div>
      <div className="grid g3">
        {(['rook', 'grant', 'juno', 'archivist', 'vane'] as const).map((w) => (
          <div key={w} className="card row" style={{ flexWrap: 'nowrap', alignItems: 'center' }}>
            <Portrait who={w} size={52} />
            <div style={{ minWidth: 0 }}><b style={{ color: CHARACTERS[w].color, fontFamily: 'var(--f-head)', fontSize: '1.08rem' }}>{CHARACTERS[w].name}</b><div className="small muted">{CHARACTERS[w].role}</div></div>
          </div>
        ))}
      </div>

      <div className="sec-h"><h2><Icon name="chest" size={22} /> Relic collection</h2><span className="muted small">Real moments from database history, found along the way · {got.length}/{relics.length}</span></div>
      {relics.length === 0 ? <div className="empty">No relics charted yet.</div> : (
        <div className="badge-grid">
          {relics.map((r) => s.relics[r.id] ? (
            <div key={r.id} className="badge" title={r.text}><span className="bi"><Icon name="gem" size={26} /></span><div><b>{r.title}</b><span>{r.year ? r.year + ' · ' : ''}World {worldOf(r.realm)?.n}</span></div></div>
          ) : (
            <div key={r.id} className="badge off"><span className="bi"><Icon name="lock" size={26} /></span><div><b>???</b><span>World {worldOf(r.realm)?.n}</span></div></div>
          ))}
        </div>
      )}
    </div>
  )
}

export function WorldPage({ realm }: { realm: string }) {
  const s = useSave()
  const w = worldOf(realm)
  if (!w) return <div className="page"><h1 className="title">Uncharted waters</h1><p><a href="#/expedition">Back to the map</a></p></div>
  const r = realmById(realm)!
  const open = worldOpen(realm, s)
  const p = worldProgress(realm, s)
  const levels = levelsOf(realm)
  const all = sublevelsOf(realm)
  const nextHere = all.find((x) => !s.exp[x.sub.id])
  const prevWorld = WORLDS[w.n - 2]

  return (
    <div className="page">
      <div className="crumbs"><a href="#/expedition">Expedition</a><span>›</span><span>World {w.n}</span></div>
      <div className="exp-world-head" style={{ marginTop: 10 }}>
        <Scene id={w.scene} height="clamp(200px, 32vw, 300px)" />
        <div className="exp-world-copy">
          <div className="eyebrow" style={{ color: r.color }}>WORLD {w.n} · {w.region.toUpperCase()}</div>
          <h1>{w.place}</h1>
          <p>{w.tagline}</p>
        </div>
      </div>
      <div className="row" style={{ marginBottom: 18 }}>
        <span className="tag acc px">{r.title.toUpperCase()}</span>
        <span className="chip"><Icon name="flag" size={16} /> <b>{p.done}/{p.total}</b> sublevels</span>
        <span className="chip"><Icon name="star" size={16} /> <b>{p.stars}/{p.maxStars}</b></span>
        <span className="chip"><Icon name="gem" size={16} /> {w.fragment}</span>
        <span className="spacer" />
        {open && nextHere && <a className="btn primary" href={`#/play/${nextHere.sub.id}`}>{p.done ? 'Continue' : 'Start'}: {nextHere.sub.title} ▶</a>}
        <a className="btn" href={`#/realm/${realm}`}>📖 Classic lessons</a>
      </div>

      {!open && <div className="maint" style={{ marginBottom: 16 }}><Icon name="lock" size={24} /><div style={{ flex: 1 }}><b>This world is still sealed.</b> Clear at least half of World {prevWorld?.n} ({prevWorld?.place}) to open it, or switch on Free Roam in <a href="#/settings">settings</a>.</div></div>}
      {levels.length === 0 && <div className="empty">The cartographers are still charting this world. Use the <a href={`#/realm/${realm}`}>classic lessons</a> for now.</div>}

      {levels.map((lv, li) => {
        const subs = lv.sublevels
        const done = subs.filter((x) => s.exp[x.id]).length
        const st = subs.reduce((a, x) => a + (s.exp[x.id]?.stars || 0), 0)
        const lvOpen = open && sublevelOpen(subs[0]?.id, s)
        return (
          <section key={lv.id} className={'exp-level' + (lvOpen ? '' : ' locked')}>
            <div className="exp-level-h">
              <div className={'exp-level-n' + (done === subs.length && subs.length ? ' full' : done ? ' prog' : '')}>{w.n}.{li + 1}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h3>{lv.title}</h3>
                <div className="small muted">{lv.summary}</div>
              </div>
              <div className="row" style={{ gap: 4, flex: 'none' }}><Icon name="star" size={14} /><b className="small">{st}/{subs.length * 3}</b></div>
            </div>
            <div className="exp-subs">
              {subs.map((x, k) => {
                const ok = open && sublevelOpen(x.id, s)
                const e = s.exp[x.id]
                return (
                  <a key={x.id} className={'exp-sub' + (ok ? '' : ' locked')} href={ok ? `#/play/${x.id}` : undefined} aria-disabled={!ok}>
                    <span className="sn">{w.n}.{li + 1}.{k + 1}</span>
                    <span className="st">{x.title}<span>{x.goal}</span></span>
                    {e ? <Stars n={e.stars} /> : ok ? <span className="tag acc">PLAY ▶</span> : <Icon name="lock" size={16} />}
                  </a>
                )
              })}
            </div>
          </section>
        )
      })}

      {levels.length > 0 && (
        <div className="card row" style={{ marginTop: 20, borderColor: 'var(--red)' }}>
          <span style={{ fontSize: '2rem' }}>💀</span>
          <div style={{ flex: 1, minWidth: 220 }}><b>Guardian of the fragment: {r.boss.name}</b><div className="small muted">{r.boss.title}. “{r.boss.taunt}”</div></div>
          <a className="btn danger" href={`#/boss/${realm}`}>⚔ Boss battle</a>
        </div>
      )}
    </div>
  )
}
