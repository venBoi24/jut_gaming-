import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

function manualVendorChunk(id: string): string | undefined {
  const normalizedId = id.replace(/\\/g, '/')
  const modulesIndex = normalizedId.lastIndexOf('/node_modules/')
  if (modulesIndex === -1) return undefined

  const packagePath = normalizedId.slice(modulesIndex + '/node_modules/'.length)
  if (packagePath.startsWith('@supabase/')) return 'supabase-vendor'
  if (
    packagePath.startsWith('framer-motion/')
    || packagePath.startsWith('gsap/')
    || packagePath.startsWith('motion-dom/')
    || packagePath.startsWith('motion-utils/')
  ) return 'animation-vendor'
  if (
    packagePath.startsWith('react-router-dom/')
    || packagePath.startsWith('react-router/')
    || packagePath.startsWith('@remix-run/router/')
  ) return 'router-vendor'
  if (
    packagePath.startsWith('react/')
    || packagePath.startsWith('react-dom/')
    || packagePath.startsWith('scheduler/')
  ) return 'react-vendor'
  return undefined
}

const jfifMimeType: Plugin = {
  name: 'jfif-mime-type',
  configureServer(server) {
    server.middlewares.use((request, response, next) => {
      const requestUrl = 'url' in request ? request.url : undefined
      if (
        typeof requestUrl === 'string' &&
        requestUrl.split('?')[0].toLowerCase().endsWith('.jfif')
      ) {
        response.setHeader('Content-Type', 'image/jpeg')
      }

      next()
    })
  },
}

export default defineConfig({
  plugins: [react(), jfifMimeType],
  build: {
    rollupOptions: {
      output: {
        manualChunks: manualVendorChunk,
      },
    },
  },
})
