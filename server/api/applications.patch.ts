import { readJsonFile, writeJsonFile } from '../utils/storage'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { id, status } = body

  const apps = readJsonFile('applications.json')

  if (!apps.length) {
    throw createError({ statusCode: 404, message: 'No applications found' })
  }

  const app = apps.find((a: any) => a.id === id)

  if (!app) {
    throw createError({ statusCode: 404, message: 'Application not found' })
  }

  app.status = status
  writeJsonFile('applications.json', apps)

  return { success: true }
})
