import { readJsonFile, writeJsonFile } from '../utils/storage'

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

  const projects = readJsonFile('portfolio.json')
  projects.push(project)
  writeJsonFile('portfolio.json', projects)

  return project
})
