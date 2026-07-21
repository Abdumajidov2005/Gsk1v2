import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs'
import { resolve } from 'path'

const DATA_FILE = resolve('.data/portfolio.json')

function ensureDataDir() {
  const dir = resolve('.data')
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true })
}

function getProjects() {
  ensureDataDir()
  if (!existsSync(DATA_FILE)) return []
  try {
    return JSON.parse(readFileSync(DATA_FILE, 'utf-8'))
  } catch {
    return []
  }
}

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { title, description, category, image, year } = body

  if (!title) {
    throw createError({ statusCode: 400, message: 'Title is required' })
  }

  const project = {
    id: Date.now(),
    title,
    description: description || '',
    category: category || 'residential',
    image: image || '',
    year: year || new Date().getFullYear().toString(),
  }

  const projects = getProjects()
  projects.push(project)
  writeFileSync(DATA_FILE, JSON.stringify(projects, null, 2))

  return project
})
