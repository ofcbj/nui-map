import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const PLACE_IDS_FILE = fileURLToPath(new URL('./src/data/place-ids.json', import.meta.url))

/**
 * 개발 서버 전용: #places 화면에서 확정한 가게 ↔ Google place_id 매칭을
 * src/data/place-ids.json 에 저장한다. 빌드 결과물에는 들어가지 않는다.
 */
function placeIdsWriter(): Plugin {
  return {
    name: 'nui-map-place-ids-writer',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__dev/place-ids', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end()
          return
        }
        let body = ''
        req.on('data', (chunk) => (body += chunk))
        req.on('end', () => {
          try {
            const data = JSON.parse(body)
            if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('object expected')
            for (const [id, v] of Object.entries(data)) {
              const entry = v as { place_id?: unknown }
              if (!/^[a-z0-9-]+$/.test(id) || typeof entry?.place_id !== 'string') {
                throw new Error(`invalid entry: ${id}`)
              }
            }
            const sorted = Object.fromEntries(Object.entries(data).sort(([a], [b]) => a.localeCompare(b)))
            writeFileSync(PLACE_IDS_FILE, JSON.stringify(sorted, null, 2) + '\n')
            res.end('ok')
          } catch (e) {
            res.statusCode = 400
            res.end(String(e))
          }
        })
      })
    },
  }
}

// GitHub Pages(https://<user>.github.io/nui-map/) 기준. 개발 서버도 같은 경로를 쓴다.
// Google Maps 키의 사이트 제한에 localhost:5173 이 들어 있어서 포트는 5173으로 고정한다.
export default defineConfig(() => ({
  plugins: [react(), placeIdsWriter()],
  base: '/nui-map/',
  server: { port: 5173, strictPort: true },
}))
