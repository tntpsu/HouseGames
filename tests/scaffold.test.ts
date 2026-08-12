// House Games is a scaffold — 22 lines of placeholder DOM, no games yet. There
// is deliberately no gameplay coverage here; there is no gameplay.
//
// What IS worth guarding is the scaffold's own load-bearing claims, because
// each of them can rot silently between now and Phase D:
//
//  1. The platform symlink. src/main.ts only does `import type { Game }`, which
//     TypeScript erases entirely — so a broken `file:../even-card-platform`
//     link would NOT fail typecheck or the Vite build today, despite the file's
//     comment claiming it "verifies the platform import path works". Importing
//     real values here is what actually exercises the link.
//  2. Manifest parity. There is no scripts/lint-app-json.mjs in this repo (the
//     `pack` script references one that doesn't exist), so nothing else checks
//     that app.json and package.json agree — and the portal rejects mismatches.
//  3. Copy-paste identity. This scaffold was cloned from a sibling pack, and
//     the documented failure mode is shipping with the donor's name still in
//     app.json or index.html.

import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { describe, expect, it } from 'vitest'

import { Runtime, Launcher, composeGlassesFrame, SUIT_GLYPH, freshDeck } from 'even-card-platform'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const readJson = (name: string) => JSON.parse(readFileSync(join(ROOT, name), 'utf-8'))

describe('platform link', () => {
  // These are value imports on purpose — a type-only import proves nothing at
  // runtime, which is exactly the gap in src/main.ts.
  it('resolves even-card-platform to real runtime values, not just types', () => {
    expect(typeof Runtime).toBe('function')
    expect(typeof Launcher).toBe('function')
    expect(typeof composeGlassesFrame).toBe('function')
  })

  it('reaches the platform card primitives the games will need', () => {
    expect(freshDeck()).toHaveLength(52)
    expect(SUIT_GLYPH).toMatchObject({ '♠': expect.any(String) })
  })
})

describe('manifest', () => {
  it('keeps app.json and package.json on the same version', () => {
    // The portal rejects a build whose manifest version disagrees.
    expect(readJson('app.json').version).toBe(readJson('package.json').version)
  })

  it('claims the House Games namespace, not a donor pack\'s', () => {
    const app = readJson('app.json')
    expect(app.package_id).toBe('com.philtullai.housegames')
    expect(app.name).toBe('House Games')
  })

  it('declares no permissions — nothing here needs any', () => {
    expect(readJson('app.json').permissions).toEqual([])
  })
})

describe('phone shell', () => {
  const html = readFileSync(join(ROOT, 'index.html'), 'utf-8')

  it('titles itself House Games, not a scaffold leftover', () => {
    // Every card game in this workspace initially shipped with the donor
    // repo's <title>. Cheap to assert, embarrassing to miss.
    expect(html).toMatch(/<title>House Games<\/title>/)
    expect(html).not.toMatch(/Lyrics Glow|Card Pack/i)
  })

  it('keeps the overflow-x safety net on the main wrapper', () => {
    // Phone layout that scrolls sideways is a hard reject. The wrapper lives
    // in main.ts here rather than index.html.
    const main = readFileSync(join(ROOT, 'src/main.ts'), 'utf-8')
    expect(main).toMatch(/overflow-x:\s*hidden/)
  })
})
