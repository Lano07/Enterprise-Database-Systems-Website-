import { memo } from 'react'
// Pixel-art engine: sprites are written as text grids (one character per pixel) and rendered
// to crisp SVG rects. Everything visual in DBQuest's retro skin is drawn here, with no image files.
import type { CSSProperties } from 'react'

export interface Sprite { rows: string[]; pal: Record<string, string> }

/** Merge horizontal runs of one colour into single rects so sprites stay light. */
function rects(sp: Sprite) {
  const out: { x: number; y: number; w: number; c: string }[] = []
  sp.rows.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const ch = row[x]
      const c = sp.pal[ch]
      if (!c || ch === '.') { x++; continue }
      let w = 1
      while (x + w < row.length && row[x + w] === ch) w++
      out.push({ x, y, w, c })
      x += w
    }
  })
  return out
}

const cache = new Map<Sprite, ReturnType<typeof rects>>()

export const Px = memo(function Px({ sprite, size = 24, title, style, className }: { sprite: Sprite; size?: number; title?: string; style?: CSSProperties; className?: string }) {
  let r = cache.get(sprite)
  if (!r) { r = rects(sprite); cache.set(sprite, r) }
  const w = Math.max(...sprite.rows.map((s) => s.length))
  const h = sprite.rows.length
  return (
    <svg className={'px ' + (className || '')} viewBox={`0 0 ${w} ${h}`} width={(size * w) / Math.max(w, h)} height={(size * h) / Math.max(w, h)} shapeRendering="crispEdges" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title} style={style}>
      {title && <title>{title}</title>}
      {r.map((q, i) => <rect key={i} x={q.x} y={q.y} width={q.w} height={1} fill={q.c} />)}
    </svg>
  )
})

const K = '#0b0b14'
// ---------------------------------------------------------------- icons
export const ICONS = {
  heart: { pal: { K, R: '#ff4d6d', W: '#ffd1dc', D: '#c9184a' }, rows: ['.KK...KK.', 'KRRK.KRRK', 'KRWRKRRRK', 'KRRRRRRRK', 'KDRRRRRDK', '.KDRRRDK.', '..KDRDK..', '...KDK...', '....K....'] },
  heartEmpty: { pal: { K, G: '#334155' }, rows: ['.KK...KK.', 'KGGK.KGGK', 'KGGGKGGGK', 'KGGGGGGGK', 'KGGGGGGGK', '.KGGGGGK.', '..KGGGK..', '...KGK...', '....K....'] },
  star: { pal: { K, Y: '#ffd23f', W: '#fff3b0', O: '#e09e00' }, rows: ['....K....', '...KYK...', '...KYK...', 'KKKKWKKKK', 'KYYYYYYOK', '.KYYYYOK.', '.KYYOYYK.', 'KYOK.KYOK', 'KKK...KKK'] },
  starEmpty: { pal: { K, G: '#334155' }, rows: ['....K....', '...KGK...', '...KGK...', 'KKKKGKKKK', 'KGGGGGGGK', '.KGGGGGK.', '.KGGGGGK.', 'KGGK.KGGK', 'KKK...KKK'] },
  coin: { pal: { K, Y: '#ffd23f', W: '#fff3b0', O: '#c27c00' }, rows: ['..KKKK..', '.KYYYYK.', 'KYWYYYOK', 'KYWYOYOK', 'KYWYOYOK', 'KYYYYYOK', '.KOOOOK.', '..KKKK..'] },
  mana: { pal: { K, B: '#38bdf8', W: '#e0f2fe', D: '#0369a1' }, rows: ['...K...', '..KBK..', '..KBK..', '.KBBBK.', 'KBWBBBK', 'KBWBBDK', 'KBBBBDK', '.KDDDK.', '..KKK..'] },
  fire: { pal: { K, R: '#ef4444', O: '#f97316', Y: '#facc15', W: '#fef9c3' }, rows: ['...K....', '..KRK.K.', '..KRRKRK', '.KROORRK', 'KROOYORK', 'KROYYYOK', 'KOYWWYOK', '.KOYYOK.', '..KKKK..'] },
  shield: { pal: { K, S: '#4ade80', H: '#bbf7d0', D: '#15803d' }, rows: ['KKKKKKKK', 'KHSSSSDK', 'KHSSSSDK', 'KHSSSSDK', 'KSSSSSDK', '.KSSSDK.', '.KSSSDK.', '..KSDK..', '...KK...'] },
  link: { pal: { K, S: '#2dd4bf', D: '#0f766e' }, rows: ['.KKK.....', 'KSSSK....', 'KS.SKKKK.', 'KSSSKSSSK', '.KKKKS.SK', '....KSSSK', '.....KKK.'] },
  key: { pal: { K, Y: '#ffd23f', O: '#c27c00' }, rows: ['.KKK......', 'KYYYK.....', 'KY.YKKKKKK', 'KYYYKYYOYK', '.KKK.KK.KK'] },
  lock: { pal: { K, G: '#94a3b8', D: '#475569', Y: '#ffd23f' }, rows: ['..KKKK..', '.KDDDDK.', '.KD..DK.', 'KKKKKKKK', 'KGGGGGGK', 'KGGYYGGK', 'KGGYYGGK', 'KDGGGGDK', 'KKKKKKKK'] },
  skull: { pal: { K, W: '#f1f5f9', G: '#94a3b8' }, rows: ['.KKKKKK.', 'KWWWWWWK', 'KWKKWKKK', 'KWKKWKKK', 'KWWWWWGK', '.KWKKWK.', '.KWWWGK.', '..KKKK..'] },
  chest: { pal: { K, B: '#a16207', D: '#713f12', Y: '#ffd23f' }, rows: ['.KKKKKKKK.', 'KBBBBBBBBK', 'KDYDDDDYDK', 'KKKKYYKKKK', 'KBBBYYBBBK', 'KBYBBBBYBK', 'KDDDDDDDDK', 'KKKKKKKKKK'] },
  scroll: { pal: { K, P: '#fde68a', D: '#d4a24c', L: '#92400e' }, rows: ['.KKKKKKKK.', 'KPPPPPPPDK', 'KPLLLLLPDK', 'KPPPPPPPDK', 'KPLLLLPPDK', 'KPPPPPPPDK', 'KPLLLPPPDK', 'KDDDDDDDDK', '.KKKKKKKK.'] },
  book: { pal: { K, B: '#3b82f6', W: '#e2e8f0', D: '#1d4ed8' }, rows: ['KKKKKKK.', 'KBBBBBDK', 'KBWWWBDK', 'KBBBBBDK', 'KBWWBBDK', 'KBBBBBDK', 'KDDDDDDK', 'KWWWWWWK', 'KKKKKKKK'] },
  sword: { pal: { K, W: '#e2e8f0', G: '#94a3b8', Y: '#ffd23f', B: '#7c2d12' }, rows: ['.......KK', '......KWK', '.....KWGK', '....KWGK.', '.K.KWGK..', '.KKWGK...', '..KYK....', '.KBKK....', 'KBK......'] },
  trophy: { pal: { K, Y: '#ffd23f', W: '#fff3b0', O: '#c27c00' }, rows: ['KKKKKKKKK', 'KYWYYYYOK', 'KYWYYYYOK', '.KYYYYOK.', '..KYYOK..', '...KYK...', '...KOK...', '..KKKKK..', '.KYYYYOK.', '.KKKKKKK.'] },
  bolt: { pal: { K, Y: '#ffd23f', W: '#fff3b0' }, rows: ['...KKKK', '..KYYK.', '.KYWK..', 'KYYYYYK', '.KKYYK.', '..KYK..', '.KYK...', 'KYK....', 'KK.....'] },
  gem: { pal: { K, C: '#a78bfa', W: '#ede9fe', D: '#6d28d9' }, rows: ['..KKKK..', '.KWCCDK.', 'KWCCCCDK', 'KCCCCCDK', '.KCCCDK.', '..KCDK..', '...KK...'] },
  pin: { pal: { K, R: '#f43f5e', W: '#ffe4e6' }, rows: ['.KKKKK.', 'KRRRRRK', 'KRWWWRK', 'KRWWWRK', 'KRRRRRK', '.KRRRK.', '..KRK..', '..KRK..', '...K...'] },
  check: { pal: { K, G: '#4ade80' }, rows: ['......KK', '.....KGK', 'KK..KGK.', 'KGKKGK..', '.KGGK...', '..KK....'] },
  cross: { pal: { K, R: '#f87171' }, rows: ['KK...KK', 'KRK.KRK', '.KRKRK.', '..KRK..', '.KRKRK.', 'KRK.KRK', 'KK...KK'] },
  compass: { pal: { K, Y: '#ffd23f', R: '#ef4444', W: '#f1f5f9', G: '#64748b' }, rows: ['..KKKKK..', '.KWWWWWK.', 'KWWWRWWWK', 'KWWWRWWWK', 'KGWWYWWGK', 'KWWGGGWWK', 'KWWWGWWWK', '.KWWWWWK.', '..KKKKK..'] },
  torch: { pal: { K, R: '#ef4444', O: '#f97316', Y: '#facc15', B: '#78350f' }, rows: ['..K..', '.KRK.', '.KOK.', 'KOYOK', 'KYYYK', '.KKK.', '.KBK.', '.KBK.', '.KBK.', '.KKK.'] },
  map: { pal: { K, P: '#fde68a', D: '#d4a24c', R: '#ef4444', G: '#65a30d' }, rows: ['KKKKKKKKKK', 'KPPGGPPPDK', 'KPGGPPRPDK', 'KPPPPRPPDK', 'KPPRRPPGDK', 'KPRPPPGGDK', 'KDDDDDDDDK', 'KKKKKKKKKK'] },
  flag: { pal: { K, R: '#ef4444', W: '#fca5a5', G: '#94a3b8' }, rows: ['KKKKKK.', 'KRRWRRK', 'KRRRRK.', 'KRRRRRK', 'KKKKKK.', 'K......', 'K......', 'K......', 'KK.....'] },
  gear: { pal: { K, G: '#94a3b8', D: '#475569' }, rows: ['...KK...', '.K.KK.K.', '.KKGGKK.', 'KKGDDGKK', 'KKGDDGKK', '.KKGGKK.', '.K.KK.K.', '...KK...'] },
  bug: { pal: { K, G: '#4ade80', D: '#166534', W: '#f0fdf4' }, rows: ['.K....K.', '..K..K..', '.KGGGGK.', 'KGWGGWGK', 'KGGGGGGK', 'KDGGGGDK', '.KDDDDK.', 'K.K..K.K'] },
  quill: { pal: { K, W: '#f1f5f9', G: '#94a3b8', B: '#1e293b' }, rows: ['......KK', '.....KWK', '....KWGK', '...KWGK.', '..KWGK..', '.KWGK...', '.KBK....', 'KBK.....'] },
  hourglass: { pal: { K, Y: '#fde68a', B: '#a16207' }, rows: ['KKKKKK', 'KBBBBK', '.KYYK.', '..KK..', '..KK..', '.KYYK.', 'KYYYYK', 'KKKKKK'] },
} satisfies Record<string, Sprite>

export type IconName = keyof typeof ICONS
/** Pixel icon for each realm (used on the map, realm pages and lesson lists). */
export const REALM_ICON: Record<string, IconName> = { r1: 'book', r2: 'scroll', r3: 'map', r4: 'fire', r5: 'compass', r6: 'key', r7: 'lock', r8: 'quill', r9: 'flag', r10: 'gem' }
export function Icon({ name, size = 18, title, style, className }: { name: IconName; size?: number; title?: string; style?: CSSProperties; className?: string }) {
  return <Px sprite={ICONS[name]} size={size} title={title} style={style} className={className} />
}

// ---------------------------------------------------------------- character portraits (16x16)
const SK = '#f2c39b', SH = '#c98e6a', MO = '#b5524c', EY = '#111827'
export const PORTRAITS = {
  // Rook, the rookie data archaeologist (the player's voice)
  rook: { pal: { H: '#6b3f1d', h: '#4a2a12', S: SK, s: SH, E: EY, W: '#ffffff', M: MO, T: '#14b8a6', t: '#0f766e', J: '#d6a35c', j: '#a0743a' }, rows: [
    '................', '.....HHHHHH.....', '....HHHHHHHHh...', '...hHHHHHHHHHh..', '...HHSSSSSSHHh..', '...HSSSSSSSSHh..', '...SSEWSSEWSS...', '...SSSSSSSSSS...',
    '....SSSsSSSS....', '....SSSMMSSS....', '.....sSSSSs.....', '...TTTTTTTTTT...', '..JJtTTTTTTtJJ..', '.JJJJJJTtJJJJJj.', '.JJJJJJJJJJJJJj.', '.jJJJJJJJJJJJJj.'] },
  // Dr. Elias Grant, veteran archaeologist and mentor
  grant: { pal: { B: '#7c4a1e', b: '#4e2d10', G: '#cbd5e1', g: '#94a3b8', S: SK, s: SH, E: EY, W: '#ffffff', M: MO, C: '#4d7c0f', c: '#365314', L: '#f8fafc' }, rows: [
    '................', '....BBBBBBBB....', '...BBBBBBBBBB...', '.bbbbbbbbbbbbbb.', '...gSSSSSSSSg...', '...gSSSSSSSSg...', '...SSEWSSEWSS...', '...SSSSSSSSSS...',
    '...gSSSsSSSSg...', '...GGGGGGGGGG...', '....GGGMMGGG....', '.....gGGGGg.....', '..CCCCLLLLCCCC..', '.CCCCCLLLLCCCCc.', '.CCCCCCCCCCCCCc.', '.cCCCCCCCCCCCCc.'] },
  // Juno Park, comms and tech genius
  juno: { pal: { P: '#a855f7', p: '#7e22ce', K: '#1f2937', S: SK, s: SH, E: EY, W: '#ffffff', M: MO, R: '#ec4899', r: '#be185d', Y: '#facc15' }, rows: [
    '................', '....PPPPPPPP....', '...PPPPPPPPPP...', '..PPPPPPPPPPPp..', '..PPSSSSSSSSPp..', '..KPSSSSSSSSPK..', '..KSSEWSSEWSSK..', '..KSSSSSSSSSSK..',
    '..PPSSSsSSSSPp..', '..YKSSSMMSSSPp..', '...KK.SSSS.p....', '....RRRRRRRR....', '..RRRRRRRRRRRR..', '.RRRRRrRRrRRRRr.', '.RRRRRRRRRRRRRr.', '.rRRRRRRRRRRRRr.'] },
  // Silas Vane, head of the Null Syndicate
  vane: { pal: { H: '#111827', h: '#374151', S: '#e8b48e', s: '#b98361', G: '#0b0b14', M: '#7f1d1d', D: '#1f2937', d: '#111827', W: '#f1f5f9', R: '#dc2626' }, rows: [
    '................', '.....HHHHHHH....', '....HHHHHHHHHh..', '...HHHHHHHHHHh..', '...HSSSSSSSSHh..', '...HSSSSSSSSS...', '...GGGGGGGGGG...', '...SGGGSSGGGS...',
    '...SSSSsSSSSS...', '....SSSMMSSS....', '.....sSSSSs.....', '...DDDWWWWDDD...', '..DDDDWRRWDDDD..', '.DDDDDWRRWDDDDd.', '.DDDDDDRRDDDDDd.', '.dDDDDDDDDDDDDd.'] },
  // The Archivist, guardian spirit of the Order of the Index
  archivist: { pal: { C: '#1e3a8a', c: '#172554', G: '#22d3ee', g: '#a5f3fc', D: '#0f172a', Y: '#facc15' }, rows: [
    '......CCCC......', '....CCCCCCCC....', '...CCCCCCCCCC...', '..CCCcccccCCCC..', '..CCcDDDDDcCCC..', '..CCDDDDDDDcCC..', '..CcDgGDDgGDcC..', '..CcDDDDDDDDcC..',
    '..CcDDDDDDDDcC..', '..CCcDDDDDDcCC..', '..CCCcDDDDcCCC..', '.CCCCCcccCCCCCC.', '.CCCCCCYYCCCCCc.', 'CCCCCCCYYCCCCCCc', 'CCCCCCCCCCCCCCCc', 'cCCCCCCCCCCCCCCc'] },
} satisfies Record<string, Sprite>

export type PortraitName = keyof typeof PORTRAITS
export const CHARACTERS: Record<string, { name: string; role: string; color: string; portrait?: PortraitName }> = {
  rook: { name: 'Rook', role: 'You, a rookie data archaeologist', color: '#2dd4bf', portrait: 'rook' },
  grant: { name: 'Dr. Grant', role: 'Veteran archaeologist and your mentor', color: '#a3e635', portrait: 'grant' },
  juno: { name: 'Juno', role: 'Comms, maps and hacking', color: '#e879f9', portrait: 'juno' },
  vane: { name: 'Silas Vane', role: 'Head of the Null Syndicate', color: '#f87171', portrait: 'vane' },
  archivist: { name: 'The Archivist', role: 'Guardian spirit of the Order of the Index', color: '#67e8f9', portrait: 'archivist' },
  narrator: { name: '', role: '', color: '#cbd5e1' },
}

export function Portrait({ who, size = 72, dim, className = '' }: { who: string; size?: number; dim?: boolean; className?: string }) {
  const c = CHARACTERS[who]
  if (!c?.portrait) return null
  return (
    <div className={'portrait' + (dim ? ' dim' : '') + (className ? ' ' + className : '')} style={{ width: size + 12, height: size + 12, borderColor: c.color }}>
      <Px sprite={PORTRAITS[c.portrait]} size={size} title={c.name} />
    </div>
  )
}
