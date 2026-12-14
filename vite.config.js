import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite configuration - the react plugin lets us write JSX.
export default defineConfig({
  plugins: [react()],
})
