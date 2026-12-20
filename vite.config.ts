import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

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
})
