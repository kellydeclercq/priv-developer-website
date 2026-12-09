import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

/**
 * Serves the Vercel function api/content.ts during `yarn dev`, so local development
 * behaves like production. (On Vercel, files in api/ are deployed as functions.)
 */
function devApi(): Plugin {
  return {
    name: 'dev-api',
    configureServer(server) {
      server.middlewares.use('/api/content', async (_req, res) => {
        const { GET } = (await server.ssrLoadModule('/api/content.ts')) as {
          GET: () => Promise<Response>
        }
        const response = await GET()
        res.statusCode = response.status
        res.setHeader('Content-Type', 'application/json')
        res.end(await response.text())
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Give the dev API function the same VITE_* variables Vercel gives it in production.
  Object.assign(process.env, loadEnv(mode, process.cwd(), 'VITE_'))
  return {
    plugins: [react(), tailwindcss(), devApi()],
  }
})
