import { readJsonFile } from '../utils/storage'

export default defineEventHandler(() => {
  return readJsonFile('portfolio.json')
})
