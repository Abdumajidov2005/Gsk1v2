import { readJsonFile, writeJsonFile } from '../utils/storage'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { id } = body

  const projects = readJsonFile('portfolio.json')

  if (!projects.length) {
    throw createError({ statusCode: 404, message: 'No projects found' })
  }

  const filtered = projects.filter((p: any) => p.id !== id)
  writeJsonFile('portfolio.json', filtered)

  return { success: true }
})
