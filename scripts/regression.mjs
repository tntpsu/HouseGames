import assert from 'node:assert/strict'

const origin = 'http://127.0.0.1:9899'
const deadline = Date.now() + 15_000
let ready = false
while (!ready && Date.now() < deadline) {
  const response = await fetch(origin + '/api/console', { signal: AbortSignal.timeout(2000) })
  assert.equal(response.ok, true)
  const { entries } = await response.json()
  ready = entries.some(entry => entry.message.includes('[house-games:ready] scaffold'))
  if (!ready) await new Promise(resolve => setTimeout(resolve, 250))
}
assert.equal(ready, true, 'scaffold initialized a G2 page')
const screenshot = await fetch(origin + '/api/screenshot/glasses')
assert.equal(screenshot.ok, true)
const png = Buffer.from(await screenshot.arrayBuffer())
assert.equal(png.readUInt32BE(16), 576)
assert.equal(png.readUInt32BE(20), 288)
console.log('Simulator scaffold boot and framebuffer passed.')
