import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // This allows any hostname from ngrok's domain
    allowedHosts: ['.ngrok-free.app'] 
  }
})