import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT: change the `base` value below to match your GitHub repo name
// e.g. if your repo is github.com/YOUR-USERNAME/ngss-study-hub, set base to '/ngss-study-hub/'
// The GitHub Actions workflow sets this automatically using the repo name, so you usually don't have to touch it.

export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || '/ngss-study-hub/',
})
