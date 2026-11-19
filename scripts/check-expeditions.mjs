// Node-side Expedition checker: loads the TypeScript sources through Vite's SSR loader,
// injects sql.js (with the wasm from node_modules) and runs src/expedition/validate.ts.
// Usage: npm run check:exp            (exit code 1 when problems are found)
//        npm run check:exp -- --world r3   (only print problems for one realm)
import { createServer } from 'vite'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'

const require = createRequire(import.meta.url)
const args = process.argv.slice(2)
const world = args.includes('--world') ? args[args.indexOf('--world') + 1] : null

const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] } })
try {
  const initSqlJs = require('sql.js')
  const wasmDir = dirname(require.resolve('sql.js/dist/sql-wasm.wasm'))
  const sqlMod = await server.ssrLoadModule('/src/engine/sql.ts')
  sqlMod.useSqlModule(initSqlJs({ locateFile: (f) => join(wasmDir, f) }))
  const { validateExpeditions } = await server.ssrLoadModule('/src/expedition/validate.ts')
  const rep = await validateExpeditions({ dom: false })
  const keep = (m) => !world || m.startsWith(world + '-') || m.includes(' ' + world) || m.startsWith('level x-' + world + '-')
  const problems = rep.problems.filter(keep), warnings = rep.warnings.filter(keep)
  console.log(`Expedition: ${rep.levels} levels · ${rep.sublevels} sublevels · ${rep.beats} beats · ${rep.challenges} challenges · ${rep.journals} journals · ${rep.relics} relics`)
  if (warnings.length) console.log(`\n${warnings.length} warning(s):\n  ` + warnings.join('\n  '))
  if (problems.length) { console.log(`\n${problems.length} PROBLEM(S):\n  ` + problems.join('\n  ')); process.exitCode = 1 }
  else console.log('\nNo problems found.')
} finally {
  await server.close()
}
