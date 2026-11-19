// Registry: every file in src/content/expeditions exports one Level (auto-discovered).
import type { Level, Sublevel } from './types'
import { WORLDS } from './worlds'
import type { Save } from '../game/store'

const mods = import.meta.glob('../content/expeditions/*.ts', { eager: true }) as Record<string, { default: Level }>

export const LEVELS: Level[] = Object.values(mods)
  .map((m) => m.default)
  .filter(Boolean)
  .sort((a, b) => WORLDS.findIndex((w) => w.realm === a.realm) - WORLDS.findIndex((w) => w.realm === b.realm) || a.order - b.order)

export const levelsOf = (realm: string) => LEVELS.filter((l) => l.realm === realm)

/** All sublevels of a world in play order. */
export function sublevelsOf(realm: string): { level: Level; sub: Sublevel; idx: number }[] {
  const out: { level: Level; sub: Sublevel; idx: number }[] = []
  levelsOf(realm).forEach((level) => level.sublevels.forEach((sub) => out.push({ level, sub, idx: out.length })))
  return out
}

export function findSublevel(id: string) {
  for (const level of LEVELS) {
    const i = level.sublevels.findIndex((s) => s.id === id)
    if (i >= 0) return { level, sub: level.sublevels[i], index: i }
  }
  return undefined
}

export function worldProgress(realm: string, s: Save) {
  const subs = sublevelsOf(realm)
  const done = subs.filter((x) => s.exp[x.sub.id]).length
  const stars = subs.reduce((a, x) => a + (s.exp[x.sub.id]?.stars || 0), 0)
  return { done, total: subs.length, stars, maxStars: subs.length * 3, pct: subs.length ? done / subs.length : 0 }
}

export function worldOpen(realm: string, s: Save) {
  if (s.settings.freeRoam) return true
  const i = WORLDS.findIndex((w) => w.realm === realm)
  if (i <= 0) return true
  const prev = worldProgress(WORLDS[i - 1].realm, s)
  return prev.total === 0 || prev.pct >= 0.5
}

/** A sublevel is playable when its world is open and the previous sublevel in the world is cleared. */
export function sublevelOpen(id: string, s: Save) {
  const f = findSublevel(id)
  if (!f) return false
  if (!worldOpen(f.level.realm, s)) return false
  if (s.settings.freeRoam) return true
  const subs = sublevelsOf(f.level.realm)
  const i = subs.findIndex((x) => x.sub.id === id)
  return i <= 0 || !!s.exp[subs[i - 1].sub.id]
}

/** The next sublevel to play across the whole expedition. */
export function nextSublevel(s: Save) {
  for (const w of WORLDS) {
    if (!worldOpen(w.realm, s)) break
    const sub = sublevelsOf(w.realm).find((x) => !s.exp[x.sub.id])
    if (sub) return sub
  }
  return undefined
}

export function nextAfter(id: string) {
  const f = findSublevel(id)
  if (!f) return undefined
  const subs = sublevelsOf(f.level.realm)
  const i = subs.findIndex((x) => x.sub.id === id)
  return subs[i + 1]
}

/** Every history relic in the expedition, in play order. */
export function allRelics() {
  const out: { id: string; title: string; year?: string; text: string; realm: string; sub: string }[] = []
  for (const level of LEVELS) for (const sub of level.sublevels) for (const b of sub.beats) {
    if (b.t === 'relic') out.push({ id: sub.id + ':' + b.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), title: b.title, year: b.year, text: b.text, realm: level.realm, sub: sub.id })
  }
  return out
}
