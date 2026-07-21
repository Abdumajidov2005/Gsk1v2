import { readJsonFile } from '../utils/storage'

export default defineEventHandler(() => {
  return readJsonFile('applications.json')
})
