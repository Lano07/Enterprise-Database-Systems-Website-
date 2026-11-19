import { REALMS } from '../content/realms'
import { ALL_LESSONS, ALL_QUESTIONS, ALL_SQL } from '../content'
import { levelOf, setName, titleOf, useSave } from '../game/store'
import { bossReady, dueCounts, isUnlocked, maintenanceTopics, nextLesson, realmProgress, topicName, weakTopics } from '../game/progress'
import { realmById } from '../content/realms'
import { useState } from 'react'
import { Scene, WorldMap } from '../ui/scenes'
import { Icon, REALM_ICON } from '../ui/pixel'
import { LEVELS, nextSublevel } from '../expedition'
import { useMapNodes } from './Expedition'

export function Home() {
  const s = useSave()
  const lv = levelOf(s.xp)
  const nl = nextLesson(s)
  const due = dueCounts(s)
  const maint = maintenanceTopics(s)
  const weak = weakTopics(s).slice(0, 1)[0]
  const started = Object.keys(s.lessons).length > 0 || Object.keys(s.exp).length > 0
  const [nm, setNm] = useState('')
  const examDays = s.settings.examDate ? Math.ceil((new Date(s.settings.examDate + 'T09:00').getTime() - Date.now()) / 86400000) : null
  const nextSub = nextSublevel(s)
  const nodes = useMapNodes()
  const subsTotal = LEVELS.reduce((a, l) => a + l.sublevels.length, 0)

  return (
    <div className="page wide">
      <section className="hero">
        <div className="hero-main">
          <Scene id="archive" height="100%" />
          <div className="hero-copy">
            <span className="pill">COMP2605 · Enterprise Database Systems</span>
            <h1>{s.name ? `Welcome back, ${s.name}.` : started ? 'Welcome back, Rook.' : 'Every database has a story. Go find it.'}</h1>
            <p>
              A pixel-art treasure hunt through ten ruined archives. Recover the Relational Codex by actually <i>using</i> every idea in the course,
              from keys and relational algebra to B+ trees, locking, SQL, XML and NoSQL, before the Null Syndicate wipes it all to NULL.
            </p>
            {!s.name && !started && (
              <form className="row" style={{ marginBottom: 12 }} onSubmit={(e) => { e.preventDefault(); if (nm.trim()) setName(nm.trim()) }}>
                <input type="text" placeholder="Your explorer name (optional)" value={nm} onChange={(e) => setNm(e.target.value)} aria-label="Your name" />
                <button className="btn" type="submit">Save</button>
              </form>
            )}
            <div className="row">
              {nextSub ? <a className="btn primary xl" href={`#/play/${nextSub.sub.id}`}>▶ {Object.keys(s.exp).length ? 'Continue the expedition' : 'Start the expedition'}</a>
                : <a className="btn primary xl" href="#/expedition">▶ Expedition map</a>}
              {nl ? <a className="btn" href={`#/lesson/${nl.id}`}>📖 {started ? 'Next lesson' : 'Read lesson 1'}</a> : <a className="btn" href="#/exam">Exam Arena</a>}
            </div>
          </div>
        </div>
        <div className="card" style={{ display: 'grid', gap: 10, alignContent: 'start' }}>
          <div className="row"><b style={{ fontFamily: 'var(--f-px)', fontSize: '.7rem', color: 'var(--gold)' }}>LV {lv.level}</b><span className="muted" style={{ fontWeight: 800 }}>{titleOf(lv.level)}</span></div>
          <div className="bar"><i style={{ width: `${(100 * lv.into) / lv.need}%` }} /></div>
          <div className="small muted">{lv.need - lv.into} XP to level {lv.level + 1} · {s.xp} XP total · best combo {s.bestCombo}</div>
          {examDays !== null && examDays >= 0 && <div className="tag warn" style={{ justifySelf: 'start' }}>Final exam in {examDays} day{examDays === 1 ? '' : 's'}</div>}
          <div className="quest-list">
            {(due.questions > 0 || due.cards > 0) && (
              <a className="quest" href={due.questions ? '#/practice?due=1' : '#/cards'}>
                <span className="qi"><Icon name="hourglass" size={18} /></span><span className="qt"><b>Spaced-repetition reviews due</b><span>{due.questions} question{due.questions === 1 ? '' : 's'} · {due.cards} flashcard{due.cards === 1 ? '' : 's'}</span></span>
              </a>
            )}
            {weak && (
              <a className="quest" href="#/raid">
                <span className="qi"><Icon name="sword" size={18} /></span><span className="qt"><b>Weakness Raid: {topicName(weak.topic)}</b><span>{Math.round(weak.acc * 100)}% accuracy in {realmById(weak.realm)?.short}. Target: 90%</span></span>
              </a>
            )}
            <a className="quest" href="#/bounty"><span className="qi"><Icon name="bug" size={18} /></span><span className="qt"><b>Daily Bug Bounty</b><span>60-second time attack · best {s.bounty.best}</span></span></a>
            <a className="quest" href="#/tools"><span className="qi"><Icon name="gear" size={18} /></span><span className="qt"><b>Simulators</b><span>Plug in your own values: B+ trees, hashing, FDs, schedules, query plans</span></span></a>
            <a className="quest" href="#/campaigns"><span className="qi"><Icon name="map" size={18} /></span><span className="qt"><b>Case-study campaigns</b><span>DreamHome, the Academic DB, LibBook, the sports club and more</span></span></a>
          </div>
        </div>
      </section>

      {maint.length > 0 && (
        <div className="maint" style={{ marginTop: 14 }}>
          <Icon name="gear" size={26} />
          <div style={{ flex: 1, minWidth: 200 }}>
            <b>Database Maintenance required.</b> Your statistics are going stale on {maint.slice(0, 3).map((m) => topicName(m.topic)).join(', ')}{maint.length > 3 ? ` and ${maint.length - 3} more` : ''}.
            Like a DBA updating optimizer statistics, run a quick refresh before retention drops further.
          </div>
          <a className="btn" href={`#/practice?realm=${maint[0].realm}&topic=${maint[0].topic}`}>Run maintenance</a>
        </div>
      )}

      <div className="sec-h">
        <h2><Icon name="compass" size={22} /> Expedition map</h2>
        <a className="btn sm" href="#/expedition">Open the expedition ▶</a>
      </div>
      <WorldMap nodes={nodes} />
      <p className="muted small" style={{ margin: '8px 2px 0' }}>{LEVELS.length} story levels · {subsTotal} interactive sublevels. Each world is one course topic, each level one subtopic, and every sublevel makes you <b>do</b> the idea: sort, trace, build, query.</p>

      <div className="sec-h">
        <h2><Icon name="book" size={22} /> Classic campaign</h2>
        <span className="muted small">{ALL_LESSONS.length} lessons · {ALL_QUESTIONS.length} challenges · {ALL_SQL.length} SQL quests · 10 bosses</span>
      </div>
      <div className="map">
        {REALMS.map((r) => {
          const p = realmProgress(r.id, s)
          const open = isUnlocked(r.id, s)
          return (
            <a key={r.id} className={'realm-node' + (open ? '' : ' locked')} href={`#/realm/${r.id}`} style={{ ['--rc' as string]: r.color }}>
              <div className="rn-top">
                <div className="rn-ic"><Icon name={open ? REALM_ICON[r.id] || 'book' : 'lock'} size={26} /></div>
                <div>
                  <div className="rn-n">REALM {r.n}</div>
                  <h3>{r.title}</h3>
                </div>
              </div>
              <p>{r.story}</p>
              <div className="rn-foot">
                <span>{p.done}/{p.total}</span>
                <div className="bar"><i style={{ width: `${p.pct * 100}%` }} /></div>
                <span className={'boss-chip' + (p.boss?.beaten ? ' won' : '')}>{p.boss?.beaten ? '👑 Boss defeated' : bossReady(r.id, s) && open ? '⚔️ Boss ready' : '💀 ' + r.boss.name}</span>
              </div>
            </a>
          )
        })}
      </div>

      <div className="sec-h"><h2><Icon name="trophy" size={22} /> Ways to play</h2></div>
      <div className="grid">
        <a className="card" href="#/expedition"><h3><Icon name="compass" /> Expedition</h3><p>Story mode. Cutscenes, a crew, history relics, and a hands-on challenge every few lines. 3 hearts, 3 stars.</p></a>
        <a className="card" href="#/learn"><h3><Icon name="book" /> Lessons</h3><p>The full written notes for every topic, each section followed by a check. Every SQL example runs live.</p></a>
        <a className="card" href="#/arena"><h3><Icon name="quill" /> Sandbox</h3><p>Real SQL on DreamHome and EMP/DEPT, plus relational algebra, XML/XPath and JSON playgrounds.</p></a>
        <a className="card" href="#/bounty"><h3><Icon name="bug" /> Bug Bounty</h3><p>60 seconds, rapid-fire fixes. Anomalies, bad joins, broken locks. How many can you squash?</p></a>
        <a className="card" href="#/exam"><h3><Icon name="sword" /> Bosses &amp; Exam Arena</h3><p>Multi-stage realm bosses, timed mock exams, written answers with marking rubrics, and Weakness Raids.</p></a>
        <a className="card" href="#/tools"><h3><Icon name="gear" /> Simulators</h3><p>Type in your own keys, relations, FDs and schedules and watch the algorithm run step by step.</p></a>
      </div>
    </div>
  )
}
