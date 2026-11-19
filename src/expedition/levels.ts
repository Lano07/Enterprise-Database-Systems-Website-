// All Expedition levels, bundled into their own chunk (loaded in the background by ./index.ts).
// Every file in src/content/expeditions exports one Level and is discovered automatically.
import type { Level } from './types'
import { WORLDS } from './worlds'

const mods = import.meta.glob('../content/expeditions/*.ts', { eager: true }) as Record<string, { default: Level }>

export const ALL_LEVELS: Level[] = Object.values(mods)
  .map((m) => m.default)
  .filter(Boolean)
  .sort((a, b) => WORLDS.findIndex((w) => w.realm === a.realm) - WORLDS.findIndex((w) => w.realm === b.realm) || a.order - b.order)
