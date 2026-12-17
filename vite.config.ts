import { defineConfig } from 'vite'
import path from 'path'
import { execFileSync } from 'child_process'
import react from '@vitejs/plugin-react'
import { agentReadable } from './scripts/vite-plugin-agent-readable.mjs'
import { latestCo2 } from './scripts/lib/co2.mjs'

// Branch and short commit for the top bar. Netlify checks out a detached HEAD
// and sets BRANCH / COMMIT_REF instead.
function git(...args: string[]): string {
  try {
    return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
  } catch {
    return ''
  }
}
const gitBranch = process.env.BRANCH || git('rev-parse', '--abbrev-ref', 'HEAD').replace(/^HEAD$/, '') || 'main'
const gitSha = (process.env.COMMIT_REF || git('rev-parse', 'HEAD')).slice(0, 7)

export default defineConfig(async () => ({
  define: {
    __GIT_BRANCH__: JSON.stringify(gitBranch),
    __GIT_SHA__: JSON.stringify(gitSha),
    // footer: latest Mauna Loa weekly mean, or null when NOAA can't be reached
    __CO2__: JSON.stringify(await latestCo2()),
  },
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
}))
