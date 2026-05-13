// House Games — scaffold.
//
// Phase D placeholder. Real launcher + game modules land after Card Pack
// proves the platform contract. This shell just stakes out the namespace
// (com.philtullai.housegames) and verifies the platform import path works.

import type { Game } from 'even-card-platform'

declare const __APP_VERSION__: string

const root = document.querySelector<HTMLDivElement>('#app')
if (!root) throw new Error('App root missing')

root.innerHTML = `
  <main style="font-family: system-ui; padding: 1rem; max-width: 720px; margin: 0 auto; color: #232323; overflow-x: hidden;">
    <h1 style="margin: 0 0 .25rem 0;">House Games <span style="font-size: .55em; color: #7b7b7b; font-weight: 400;">v${__APP_VERSION__}</span></h1>
    <p style="color: #7b7b7b; margin: 0 0 1rem 0;">Four casino games. Vs the house, on the glasses.</p>
    <p>Phase D placeholder — not yet playable. Builds after Card Pack ships.</p>
  </main>
`

void ({} as Game | undefined)
