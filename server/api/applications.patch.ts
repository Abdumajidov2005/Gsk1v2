import { readFileSync, writeFileSync, existsSync } from 'fs'
import { resolve } from 'path'

const DATA_FILE = resolve('.data/applications.json')

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { id, status } = body

  if (!existsSync(DATA_FILE)) {
    throw createError({ statusCode: 404, message: 'No applications found' })
  }

  const apps = JSON.parse(readFileSync(DATA_FILE, 'utf-8'))
  const app = apps.find((a: any) => a.id === id)

  if (!app) {
    throw createError({ statusCode: 404, message: 'Application not found' })
  }

  app.status = status
  writeFileSync(DATA_FILE, JSON.stringify(apps, null, 2))

  return { success: true }
})
