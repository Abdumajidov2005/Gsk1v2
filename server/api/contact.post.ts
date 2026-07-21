import { readFileSync, writeFileSync, existsSync } from 'fs'
import { resolve } from 'path'

const DATA_FILE = resolve('.data/applications.json')

function ensureDataDir() {
  const dir = resolve('.data')
  if (!existsSync(dir)) {
    const { mkdirSync } = require('fs')
    mkdirSync(dir, { recursive: true })
  }
}

function getApplications() {
  ensureDataDir()
  if (!existsSync(DATA_FILE)) return []
  try {
    return JSON.parse(readFileSync(DATA_FILE, 'utf-8'))
  } catch {
    return []
  }
}

function saveApplications(apps: any[]) {
  ensureDataDir()
  writeFileSync(DATA_FILE, JSON.stringify(apps, null, 2))
}

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { name, email, phone, message } = body

  if (!name || !email || !message) {
    throw createError({ statusCode: 400, message: 'Missing required fields' })
  }

  const application = {
    id: Date.now().toString(),
    name,
    email,
    phone: phone || '',
    message,
    date: new Date().toISOString(),
    status: 'new',
  }

  // Save to file
  const apps = getApplications()
  apps.unshift(application)
  saveApplications(apps)

  // Send email notification
  const config = useRuntimeConfig()
  if (config.smtpHost) {
    try {
      const nodemailer = await import('nodemailer')
      const transporter = nodemailer.default.createTransport({
        host: config.smtpHost,
        port: parseInt(config.smtpPort),
        secure: parseInt(config.smtpPort) === 465,
        auth: {
          user: config.smtpUser,
          pass: config.smtpPass,
        },
      })

      await transporter.sendMail({
        from: config.emailFrom,
        to: config.emailTo,
        subject: `Новая заявка от ${name} — GSK1`,
        html: `
          <h2>Новая заявка с сайта GSK1</h2>
          <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
            <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Имя</td><td style="padding: 8px; border: 1px solid #ddd;">${name}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Email</td><td style="padding: 8px; border: 1px solid #ddd;">${email}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Телефон</td><td style="padding: 8px; border: 1px solid #ddd;">${phone || '—'}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Сообщение</td><td style="padding: 8px; border: 1px solid #ddd;">${message}</td></tr>
          </table>
          <p style="color: #888; margin-top: 16px;">Отправлено с сайта aogsk.ru</p>
        `,
      })
    } catch (e) {
      console.error('Email send error:', e)
    }
  }

  return { success: true, id: application.id }
})
