import { cpSync } from 'node:fs'
cpSync('assets', 'public/assets', { recursive: true })
