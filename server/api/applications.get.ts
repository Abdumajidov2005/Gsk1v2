import { readFileSync, existsSync } from 'fs'
import { resolve } from 'path'

const DATA_FILE = resolve('.data/applications.json')

export default defineEventHandler(() => {
  if (!existsSync(DATA_FILE)) return []
  try {
    return JSON.parse(readFileSync(DATA_FILE, 'utf-8'))
  } catch {
    return []
  }
})
