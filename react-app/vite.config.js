import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { resolve } from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    fs: {
      // Allow serving files from the parent Dar Yemma folder so we can import CSS/images
      allow: [resolve(__dirname, '..')]
    }
  },
  resolve: {
    alias: {
      // Optional alias to refer to original assets
      '@Dar Yemma': resolve(__dirname, '..')
    }
  }
})
