import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const config = JSON.parse(readFileSync(new URL('./src/libs/supabasePublic.json', import.meta.url), 'utf8'))
  const key = env.VITE_SUPABASE_ANON_KEY || config.publicKey
  if (command === 'build' && !key) {
    throw new Error('Missing Supabase public key. Set src/libs/supabasePublic.json publicKey or VITE_SUPABASE_ANON_KEY.')
  }
  return {
    plugins: [react()],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('leaflet')) return 'mapping-engine'
            if (id.includes('node_modules')) return 'vendor'
          },
        },
      },
    },
  }
});
