// Procedural pixel-art scenes (192x108 "pixels", scaled up with crisp edges).
// Each world of the Expedition has its own animated backdrop. Deterministic: same scene, same art.
import { memo, useEffect, useRef, useState, type ReactNode } from 'react'

export type SceneId = 'archive' | 'venice' | 'caves' | 'forge' | 'observatory' | 'jungle' | 'andes' | 'sunken' | 'tower' | 'islands' | 'camp' | 'vault'

const W = 192, H = 108

function prng(seed: number) {
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

/** A stepped skyline/ridge polygon (pixel-perfect horizontal and vertical edges). */
function ridge(seed: number, base: number, amp: number, step: number, rough = 0.5) {
  const r = prng(seed)
  let y = base - amp * r()
  let d = `M0 ${H} L0 ${Math.round(y)}`
  for (let x = 0; x <= W; x += step) {
    y = Math.max(base - amp, Math.min(base, y + (r() - 0.5) * amp * rough * 2))
    d += ` H${x} V${Math.round(y)}`
  }
  return d + ` H${W} V${H} Z`
}

function sky(bands: string[], seed = 1) {
  const r = prng(seed)
  const h = Math.ceil(H / bands.length)
  const out: ReactNode[] = []
  bands.forEach((c, i) => {
    out.push(<rect key={'b' + i} x={0} y={i * h} width={W} height={h + 1} fill={c} />)
    if (i > 0) for (let x = 0; x < W; x += 2) if (r() > 0.25) out.push(<rect key={`d${i}-${x}`} x={x + (i % 2)} y={i * h - 1} width={1} height={1} fill={c} />)
  })
  return out
}

function circle(cx: number, cy: number, rad: number, fill: string, key: string) {
  const out: ReactNode[] = []
  for (let y = -rad; y <= rad; y++) {
    const half = Math.floor(Math.sqrt(rad * rad - y * y))
    out.push(<rect key={`${key}_${y}`} x={cx - half} y={cy + y} width={half * 2 + 1} height={1} fill={fill} />)
  }
  return out
}

function stars(seed: number, n: number, maxY: number, color = '#e2e8f0') {
  const r = prng(seed)
  const layers: ReactNode[][] = [[], [], [], []]
  for (let i = 0; i < n; i++) {
    const big = r() > 0.85
    layers[i % 4].push(<rect key={'s' + i} x={Math.floor(r() * W)} y={Math.floor(r() * maxY)} width={big ? 2 : 1} height={big ? 2 : 1} fill={color} />)
  }
  // layer 0 stays steady; the others twinkle out of phase (one animation per layer, not per star)
  return layers.map((l, k) => <g key={'sl' + k} className={k ? 'tw' : undefined} style={k ? { animationDelay: `${k * 0.9}s` } : undefined}>{l}</g>)
}

function particles(kind: 'firefly' | 'ember' | 'bubble' | 'snow' | 'dust', seed: number, n: number) {
  const r = prng(seed)
  const color = { firefly: '#d9f99d', ember: '#fb923c', bubble: '#bae6fd', snow: '#f8fafc', dust: '#fde68a' }[kind]
  const layers: ReactNode[][] = [[], [], []]
  for (let i = 0; i < n; i++) layers[i % 3].push(<rect key={kind + i} x={Math.floor(r() * W)} y={Math.floor(kind === 'snow' ? r() * 40 : 40 + r() * 60)} width={1} height={1} fill={color} />)
  return layers.map((l, k) => <g key={kind + 'l' + k} className={'pt-' + kind} style={{ animationDelay: `${(k * 1.7).toFixed(1)}s`, animationDuration: `${5 + k * 2}s` }}>{l}</g>)
}

function buildings(seed: number, x0: number, x1: number, base: number, body: string, lit: string, maxH = 30) {
  const r = prng(seed)
  const out: ReactNode[] = []
  const flick: ReactNode[] = []
  let x = x0
  let i = 0
  while (x < x1) {
    const w = 6 + Math.floor(r() * 10), h = 10 + Math.floor(r() * maxH)
    out.push(<rect key={'bd' + i} x={x} y={base - h} width={w} height={h} fill={body} />)
    for (let wy = base - h + 3; wy < base - 3; wy += 4) for (let wx = x + 2; wx < x + w - 2; wx += 3) if (r() > 0.55) (r() > 0.8 ? flick : out).push(<rect key={`w${i}-${wx}-${wy}`} x={wx} y={wy} width={1} height={2} fill={lit} />)
    x += w + (r() > 0.6 ? 1 : 0)
    i++
  }
  out.push(<g key={'fl' + seed} className="flicker">{flick}</g>)
  return out
}

function palm(x: number, base: number, trunk: string, leaf: string, key: string) {
  const out: ReactNode[] = []
  for (let i = 0; i < 18; i++) out.push(<rect key={key + 't' + i} x={x + Math.round(Math.sin(i / 6) * 2)} y={base - i} width={2} height={1} fill={trunk} />)
  const top = base - 18, tx = x + Math.round(Math.sin(3) * 2)
  ;[[-7, 2], [-5, 0], [-3, -1], [0, -2], [3, -1], [5, 0], [7, 2], [-6, 4], [6, 4]].forEach(([dx, dy], j) => out.push(<rect key={key + 'l' + j} x={tx + Math.min(dx, 0)} y={top + dy} width={Math.abs(dx) + 1} height={1} fill={leaf} />))
  return out
}

function pyramid(cx: number, base: number, levels: number, stepW: number, stepH: number, c1: string, c2: string, key: string) {
  const out: ReactNode[] = []
  for (let i = 0; i < levels; i++) {
    const w = (levels - i) * stepW * 2
    out.push(<rect key={key + i} x={cx - w / 2} y={base - (i + 1) * stepH} width={w} height={stepH} fill={i % 2 ? c1 : c2} />)
  }
  const top = base - levels * stepH
  out.push(<rect key={key + 'tm'} x={cx - 4} y={top - 6} width={8} height={6} fill={c1} />)
  out.push(<rect key={key + 'dr'} x={cx - 1} y={top - 4} width={2} height={4} fill="#0b0b14" />)
  out.push(<rect key={key + 'st'} x={cx - 2} y={top} width={4} height={levels * stepH} fill={c2} opacity={0.6} />)
  return out
}

function columnsHall(x: number, base: number, w: number, h: number, stone: string, shade: string, key: string) {
  const out: ReactNode[] = [<rect key={key + 'b'} x={x} y={base - 3} width={w} height={3} fill={shade} />]
  for (let cx = x + 2; cx < x + w - 2; cx += 6) out.push(<rect key={key + 'c' + cx} x={cx} y={base - h} width={3} height={h - 3} fill={stone} />, <rect key={key + 'cs' + cx} x={cx + 2} y={base - h} width={1} height={h - 3} fill={shade} />)
  out.push(<rect key={key + 'a'} x={x - 1} y={base - h - 3} width={w + 2} height={3} fill={stone} />)
  for (let i = 0; i < 6; i++) out.push(<rect key={key + 'p' + i} x={x + i * 3} y={base - h - 4 - i} width={w - i * 6} height={1} fill={i % 2 ? shade : stone} />)
  return out
}

function tower(cx: number, base: number, levels: number, c1: string, c2: string, lit: string, key: string) {
  const out: ReactNode[] = []
  let y = base
  for (let i = 0; i < levels; i++) {
    const w = 46 - i * 6, h = 10
    out.push(<rect key={key + i} x={cx - w / 2} y={y - h} width={w} height={h} fill={i % 2 ? c1 : c2} />)
    for (let wx = cx - w / 2 + 3; wx < cx + w / 2 - 3; wx += 5) out.push(<rect key={key + 'w' + i + wx} x={wx} y={y - 6} width={2} height={3} fill={lit} />)
    y -= h
  }
  out.push(<rect key={key + 'sp'} x={cx - 1} y={y - 10} width={2} height={10} fill={c1} />)
  return out
}

function clockTower(cx: number, base: number, key: string) {
  const out: ReactNode[] = [<rect key={key + 'b'} x={cx - 9} y={base - 62} width={18} height={62} fill="#1e1b4b" />, <rect key={key + 'r'} x={cx - 11} y={base - 66} width={22} height={4} fill="#312e81" />]
  for (let i = 0; i < 8; i++) out.push(<rect key={key + 'sp' + i} x={cx - 8 + i} y={base - 74 + i} width={16 - i * 2} height={1} fill="#312e81" />)
  out.push(...circle(cx, base - 50, 7, '#fef3c7', key + 'f'), ...circle(cx, base - 50, 1, '#1e1b4b', key + 'c'))
  out.push(<g key={key + 'hands'} className="spin" style={{ transformOrigin: `${cx}px ${base - 50}px` }}><rect x={cx} y={base - 55} width={1} height={5} fill="#1e1b4b" /></g>)
  out.push(<rect key={key + 'h2'} x={cx} y={base - 50} width={4} height={1} fill="#1e1b4b" />)
  return out
}

function ropeBridge(x0: number, x1: number, y: number, sag: number, c: string, key: string) {
  const out: ReactNode[] = []
  for (let x = x0; x <= x1; x += 2) {
    const t = (x - x0) / (x1 - x0)
    const yy = Math.round(y + sag * 4 * t * (1 - t))
    out.push(<rect key={key + x} x={x} y={yy} width={2} height={1} fill={c} />)
    if (x % 6 === 0) out.push(<rect key={key + 'r' + x} x={x} y={yy - 4} width={1} height={4} fill={c} opacity={0.7} />)
  }
  return out
}

interface Theme { bands: string[]; draw: () => ReactNode[] }
const THEMES: Record<SceneId, Theme> = {
  archive: {
    bands: ['#0b1026', '#111a3b', '#1a2350', '#2a2d63', '#3b2f6e'],
    draw: () => [...stars(11, 70, 50), ...circle(158, 18, 7, '#fef9c3', 'm'), ...circle(161, 16, 6, '#111a3b', 'mc'),
      <path key="r1" d={ridge(3, 78, 14, 4)} fill="#1b1f4a" />, ...buildings(5, 0, 192, 88, '#121633', '#fde68a', 22),
      ...columnsHall(70, 92, 52, 22, '#c7d2fe', '#818cf8', 'ar'), ...palm(20, 98, '#3f2d1d', '#14532d', 'p1'), ...palm(170, 98, '#3f2d1d', '#14532d', 'p2'),
      <rect key="g" x={0} y={92} width={W} height={16} fill="#0f172a" />, <rect key="g2" x={0} y={92} width={W} height={1} fill="#334155" />],
  },
  venice: {
    bands: ['#2e1065', '#6d28d9', '#c026d3', '#f472b6', '#fb923c'],
    draw: () => [...circle(40, 58, 10, '#fde68a', 'sun'), <path key="r" d={ridge(7, 70, 6, 6)} fill="#4c1d95" />,
      ...buildings(9, 0, 192, 80, '#3b0764', '#fbbf24', 34),
      <rect key="w" x={0} y={80} width={W} height={28} fill="#1e3a8a" />, <g key="wvs" className="drift-slow">{Array.from({ length: 30 }, (_, i) => <rect key={'wv' + i} x={(i * 13) % W} y={84 + (i % 6) * 4} width={6} height={1} fill="#93c5fd" opacity={0.6} />)}</g>,
      <rect key="gd" x={120} y={86} width={22} height={3} fill="#0b0b14" />, <rect key="gd2" x={118} y={85} width={2} height={2} fill="#0b0b14" />, <rect key="gp" x={130} y={78} width={1} height={8} fill="#0b0b14" />],
  },
  caves: {
    bands: ['#020617', '#0b1222', '#111827', '#1e1b4b', '#172554'],
    draw: () => {
      const r = prng(21)
      const out: ReactNode[] = []
      for (let x = 0; x < W; x += 4) { const h = 4 + Math.floor(r() * 18); out.push(<rect key={'st' + x} x={x} y={0} width={4} height={h} fill="#1e293b" />, <rect key={'st2' + x} x={x + 1} y={h} width={2} height={Math.floor(h / 3)} fill="#1e293b" />) }
      const glow: ReactNode[] = []
      for (let i = 0; i < 9; i++) { const x = 10 + Math.floor(r() * 170), y = 70 + Math.floor(r() * 20); glow.push(<rect key={'cr' + i} x={x} y={y} width={2} height={5} fill={i % 2 ? '#22d3ee' : '#a78bfa'} />); out.push(<rect key={'cr2' + i} x={x + 2} y={y + 2} width={1} height={3} fill="#67e8f9" />) }
      out.push(<g key="crg" className="flicker">{glow}</g>)
      out.push(<path key="fl" d={ridge(23, 98, 8, 3)} fill="#0f172a" />, ...particles('dust', 25, 18))
      out.push(<rect key="mapw" x={78} y={30} width={36} height={24} fill="#fde68a" opacity={0.85} />, <rect key="mw2" x={80} y={32} width={32} height={20} fill="#fcd34d" opacity={0.5} />, <rect key="mw3" x={84} y={38} width={10} height={1} fill="#92400e" />, <rect key="mw4" x={94} y={38} width={1} height={8} fill="#92400e" />, <rect key="mw5" x={94} y={46} width={12} height={1} fill="#92400e" />, <rect key="mw6" x={104} y={44} width={3} height={3} fill="#dc2626" />)
      return out
    },
  },
  forge: {
    bands: ['#1c0a0a', '#450a0a', '#7f1d1d', '#b91c1c', '#ea580c'],
    draw: () => [<path key="v" d="M60 90 H70 V80 H78 V70 H86 V62 H106 V70 H114 V80 H122 V90 Z" fill="#292524" />, <rect key="lv" className="flicker" x={88} y={60} width={16} height={3} fill="#fb923c" />,
      <rect key="lv2" className="flicker" x={95} y={63} width={2} height={27} fill="#f97316" />, <path key="r" d={ridge(31, 92, 10, 4)} fill="#1c1917" />,
      <rect key="g" x={0} y={94} width={W} height={14} fill="#0c0a09" />, <rect key="lr" className="flicker" x={0} y={98} width={W} height={2} fill="#ea580c" opacity={0.8} />,
      <rect key="an" x={140} y={84} width={18} height={4} fill="#57534e" />, <rect key="an2" x={146} y={88} width={6} height={6} fill="#44403c" />, ...particles('ember', 33, 26)],
  },
  observatory: {
    bands: ['#020617', '#0c1445', '#172554', '#1e3a8a', '#1e40af'],
    draw: () => [...stars(41, 90, 70), ...circle(40, 22, 11, '#f8fafc', 'moon'), ...circle(36, 19, 2, '#cbd5e1', 'cr1'), ...circle(44, 26, 1, '#cbd5e1', 'cr2'),
      ...buildings(43, 0, 192, 96, '#0f172a', '#fcd34d', 18), ...clockTower(120, 96, 'ct'), <rect key="g" x={0} y={96} width={W} height={12} fill="#020617" />],
  },
  jungle: {
    bands: ['#052e16', '#14532d', '#166534', '#3f6212', '#65a30d'],
    draw: () => [...circle(150, 30, 9, '#fef08a', 'sun'), <path key="r" d={ridge(51, 72, 16, 3)} fill="#064e3b" />,
      ...pyramid(96, 92, 7, 5, 5, '#78716c', '#57534e', 'py'),
      <path key="t1" d={ridge(53, 86, 12, 2, 0.8)} fill="#14532d" />, ...palm(18, 100, '#422006', '#15803d', 'jp1'), ...palm(176, 100, '#422006', '#15803d', 'jp2'),
      <rect key="g" x={0} y={98} width={W} height={10} fill="#052e16" />, ...particles('firefly', 55, 22)],
  },
  andes: {
    bands: ['#0c4a6e', '#0369a1', '#38bdf8', '#7dd3fc', '#e0f2fe'],
    draw: () => [<path key="m1" d={ridge(61, 60, 30, 3, 0.7)} fill="#475569" />, <path key="m1s" d={ridge(61, 46, 12, 3, 0.7)} fill="#f8fafc" opacity={0.8} />,
      <path key="m2" d="M0 108 V70 H20 V64 H34 V72 H40 V108 Z" fill="#1e293b" />, <path key="m3" d="M152 108 V66 H166 V58 H180 V62 H192 V108 Z" fill="#1e293b" />,
      ...ropeBridge(40, 152, 70, 10, '#78350f', 'br'), ...ropeBridge(40, 152, 82, 6, '#92400e', 'br2'), ...particles('snow', 63, 40)],
  },
  sunken: {
    bands: ['#082f49', '#0c4a6e', '#075985', '#0369a1', '#0e7490'],
    draw: () => [<g key="rays" className="flicker">{Array.from({ length: 6 }, (_, i) => <rect key={'ray' + i} x={20 + i * 30} y={0} width={6} height={90} fill="#7dd3fc" opacity={0.08} />)}</g>,
      ...columnsHall(40, 96, 44, 26, '#94a3b8', '#475569', 'c1'), ...columnsHall(116, 96, 36, 18, '#94a3b8', '#475569', 'c2'),
      <path key="sb" d={ridge(71, 100, 6, 4)} fill="#0f172a" />, <rect key="fish" className="drift" x={60} y={40} width={4} height={2} fill="#fbbf24" />, <rect key="fish2" className="drift-slow" x={140} y={55} width={3} height={2} fill="#f472b6" />,
      ...particles('bubble', 73, 30)],
  },
  tower: {
    bands: ['#431407', '#9a3412', '#ea580c', '#fb923c', '#fde68a'],
    draw: () => [...circle(150, 70, 12, '#fef3c7', 'sun'), <path key="d1" d={ridge(81, 92, 8, 6)} fill="#c2410c" />,
      ...tower(80, 98, 8, '#7c2d12', '#9a3412', '#fde68a', 'tw'), <path key="d2" d={ridge(83, 102, 6, 5)} fill="#9a3412" />, ...particles('dust', 85, 20)],
  },
  islands: {
    bands: ['#1e1b4b', '#4338ca', '#7c3aed', '#db2777', '#f59e0b'],
    draw: () => [...circle(96, 70, 14, '#fde68a', 'sun'), <rect key="sea" x={0} y={76} width={W} height={32} fill="#1e3a8a" />,
      <g key="isw" className="drift-slow">{Array.from({ length: 26 }, (_, i) => <rect key={'w' + i} x={(i * 17) % W} y={80 + (i % 7) * 4} width={8} height={1} fill="#93c5fd" opacity={0.5} />)}</g>,
      <path key="i1" d="M10 80 H16 V76 H30 V74 H40 V76 H48 V80 Z" fill="#14532d" />, ...palm(28, 76, '#422006', '#16a34a', 'ip1'),
      <path key="i2" d="M130 82 H136 V77 H150 V75 H162 V78 H170 V82 Z" fill="#14532d" />, ...palm(150, 75, '#422006', '#16a34a', 'ip2'),
      <rect key="gl" className="drift" x={60} y={30} width={3} height={1} fill="#f8fafc" />, <rect key="gl2" className="drift" x={63} y={29} width={2} height={1} fill="#f8fafc" />],
  },
  camp: {
    bands: ['#020617', '#0b1026', '#111a3b', '#172554', '#1e293b'],
    draw: () => [...stars(91, 80, 60), <path key="r" d={ridge(93, 80, 16, 4)} fill="#0f172a" />, <rect key="g" x={0} y={92} width={W} height={16} fill="#052e16" />,
      <rect key="f1" className="flicker" x={93} y={84} width={6} height={6} fill="#f97316" />, <rect key="f2" className="flicker" x={95} y={80} width={2} height={4} fill="#facc15" />, <rect key="lg" x={88} y={90} width={16} height={2} fill="#78350f" />,
      ...particles('ember', 95, 10)],
  },
  vault: {
    bands: ['#0b0b14', '#111827', '#1f2937', '#111827', '#0b0b14'],
    draw: () => {
      const out: ReactNode[] = []
      for (let y = 0; y < H; y += 6) for (let x = (y / 6) % 2 ? 0 : 6; x < W; x += 12) out.push(<rect key={`v${x}-${y}`} x={x} y={y} width={11} height={5} fill="#1f2937" />)
      out.push(...circle(96, 54, 22, '#a16207', 'door'), ...circle(96, 54, 18, '#ca8a04', 'door2'), ...circle(96, 54, 4, '#713f12', 'hub'))
      for (let i = 0; i < 8; i++) out.push(<rect key={'sp' + i} x={95} y={34 + i * 5} width={2} height={3} fill="#713f12" />)
      return out
    },
  },
}

// The artwork for each scene is generated once and reused; React never re-renders it.
const ART = new Map<SceneId, ReactNode>()
const SceneArt = memo(function SceneArt({ id }: { id: SceneId }) {
  let art = ART.get(id)
  if (!art) {
    const t = THEMES[id] || THEMES.camp
    art = <>{sky(t.bands, id.length * 7)}{t.draw()}</>
    ART.set(id, art)
  }
  return <svg className="scene-svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges" aria-hidden>{art}</svg>
})

/** still: no animation (thumbnails). Animated scenes pause automatically while off-screen. */
export function Scene({ id, height = 220, children, className, still }: { id: SceneId; height?: number | string; children?: ReactNode; className?: string; still?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [onScreen, setOnScreen] = useState(true)
  useEffect(() => {
    if (still || !ref.current || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { rootMargin: '80px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [still])
  return (
    <div ref={ref} className={'scene ' + (still ? 'scene-still ' : onScreen ? '' : 'scene-paused ') + (className || '')} style={{ height }}>
      <SceneArt id={id} />
      <div className="scene-vignette" />
      {children && <div className="scene-content">{children}</div>}
    </div>
  )
}

// ---------------------------------------------------------------- the expedition world map
export interface MapNode { id: string; label: string; n: number; x: number; y: number; open: boolean; done: boolean; current: boolean; color: string; href: string }

export function WorldMap({ nodes }: { nodes: MapNode[] }) {
  const r = prng(7)
  const islands: ReactNode[] = []
  nodes.forEach((n, i) => {
    const w = 18 + (i % 3) * 4
    islands.push(<path key={'is' + i} d={`M${n.x - w} ${n.y + 4} H${n.x - w + 3} V${n.y + 1} H${n.x - w + 8} V${n.y - 2} H${n.x + w - 8} V${n.y + 1} H${n.x + w - 3} V${n.y + 4} H${n.x + w} V${n.y + 7} H${n.x - w} Z`} fill={n.open ? '#166534' : '#334155'} />,
      <rect key={'sh' + i} x={n.x - w} y={n.y + 7} width={w * 2} height={2} fill={n.open ? '#fde68a' : '#475569'} opacity={0.8} />)
  })
  const route = nodes.map((n, i) => (i ? 'L' : 'M') + n.x + ' ' + n.y).join(' ')
  return (
    <div className="worldmap">
      <svg viewBox={`0 0 ${W * 2} ${H * 1.4}`} preserveAspectRatio="xMidYMid meet" shapeRendering="crispEdges" role="img" aria-label="Expedition map">
        <rect x={0} y={0} width={W * 2} height={H * 1.4} fill="#0b2a5b" />
        <g className="drift-slow">{Array.from({ length: 140 }, (_, i) => <rect key={'wv' + i} x={Math.floor(r() * W * 2)} y={Math.floor(r() * H * 1.4)} width={3 + Math.floor(r() * 4)} height={1} fill="#1d4f91" />)}</g>
        {islands}
        <path d={route} fill="none" stroke="#fde68a" strokeWidth={1} strokeDasharray="2 2" opacity={0.9} />
        {nodes.map((n) => (
          <a key={n.id} href={n.href} className={'map-node' + (n.open ? '' : ' locked')} aria-label={`World ${n.n}: ${n.label}${n.open ? '' : ' (locked)'}`}>
            <rect x={n.x - 6} y={n.y - 6} width={12} height={12} fill={n.done ? '#ffd23f' : n.open ? n.color : '#475569'} stroke="#0b0b14" strokeWidth={1.5} />
            <text x={n.x} y={n.y + 3} textAnchor="middle" fontSize="8" fontFamily="'Press Start 2P', monospace" fill="#0b0b14">{n.open ? n.n : '?'}</text>
            <text className="map-label" x={n.x} y={n.y + 18} textAnchor="middle" fontSize="6.5" fontFamily="'Press Start 2P', monospace" fill={n.open ? '#f8fafc' : '#94a3b8'}>{n.label}</text>
            {n.current && <g className="bob"><rect x={n.x - 3} y={n.y - 19} width={6} height={6} fill="#14b8a6" stroke="#0b0b14" /><rect x={n.x - 1} y={n.y - 13} width={2} height={4} fill="#0b0b14" /></g>}
          </a>
        ))}
        {Array.from({ length: 5 }, (_, i) => <g key={'cl' + i} className="drift" style={{ animationDelay: `${i * 3}s` }}><rect x={20 + i * 75} y={10 + (i % 2) * 120} width={18} height={4} fill="#f8fafc" opacity={0.18} /><rect x={24 + i * 75} y={7 + (i % 2) * 120} width={10} height={3} fill="#f8fafc" opacity={0.18} /></g>)}
      </svg>
    </div>
  )
}
