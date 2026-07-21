import { readFileSync, writeFileSync, existsSync } from 'fs'
import { resolve } from 'path'

const DATA_FILE = resolve('.data/portfolio.json')

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { id } = body

  if (!existsSync(DATA_FILE)) {
    throw createError({ statusCode: 404, message: 'No projects found' })
  }

  let projects = JSON.parse(readFileSync(DATA_FILE, 'utf-8'))
  projects = projects.filter((p: any) => p.id !== id)
  writeFileSync(DATA_FILE, JSON.stringify(projects, null, 2))

  return { success: true }
})
