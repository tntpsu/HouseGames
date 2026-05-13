import { defineConfig } from 'vite'
import pkg from './package.json' with { type: 'json' }

// House Games dev server. Port 5181 — Card Pack already claimed 5180,
// the rest of the workspace cluster runs 5173–5179.
export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
  },
  server: {
    host: '0.0.0.0',
    port: 5181,
  },
})
