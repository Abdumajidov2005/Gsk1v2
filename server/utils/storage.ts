import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs'
import { join } from 'path'

// Vercel serverless muhitida faqat /tmp papkaga yozish mumkin
// Lokal developmentda .data papka ishlatiladi
function getDataDir(): string {
  if (process.env.VERCEL) {
    return '/tmp'
  }
  const dir = join(process.cwd(), '.data')
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true })
  }
  return dir
}

export function getDataFilePath(filename: string): string {
  return join(getDataDir(), filename)
}

export function readJsonFile<T = any[]>(filename: string, fallback: T = [] as T): T {
  const filepath = getDataFilePath(filename)
  if (!existsSync(filepath)) return fallback
  try {
    return JSON.parse(readFileSync(filepath, 'utf-8'))
  } catch {
    return fallback
  }
}

export function writeJsonFile(filename: string, data: any): void {
  const filepath = getDataFilePath(filename)
  const dir = getDataDir()
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true })
  }
  writeFileSync(filepath, JSON.stringify(data, null, 2))
}
