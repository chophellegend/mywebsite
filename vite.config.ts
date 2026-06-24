import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/mywebsite/', 
  // Example: if your repo is "my-portfolio", use '/my-portfolio/'
})