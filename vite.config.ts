import { defineConfig } from 'vite'
import path from 'path'
import react from '@vitejs/plugin-react'
import { agentReadable } from './scripts/vite-plugin-agent-readable.mjs'

export default defineConfig({
  plugins: [
    react(),
    // llms.txt, SEO/OG meta and a static HTML copy of the CV, from cv-data.jsx
    agentReadable(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
