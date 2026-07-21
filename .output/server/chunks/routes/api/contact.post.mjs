import { c as defineEventHandler, r as readBody, e as createError, u as useRuntimeConfig } from '../../_/nitro.mjs';
import { existsSync, readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

const DATA_FILE = resolve(".data/applications.json");
function ensureDataDir() {
  const dir = resolve(".data");
  if (!existsSync(dir)) {
    const { mkdirSync } = require("fs");
    mkdirSync(dir, { recursive: true });
  }
}
function getApplications() {
  ensureDataDir();
  if (!existsSync(DATA_FILE)) return [];
  try {
    return JSON.parse(readFileSync(DATA_FILE, "utf-8"));
  } catch {
    return [];
  }
}
function saveApplications(apps) {
  ensureDataDir();
  writeFileSync(DATA_FILE, JSON.stringify(apps, null, 2));
}
const contact_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { name, email, phone, message } = body;
  if (!name || !email || !message) {
    throw createError({ statusCode: 400, message: "Missing required fields" });
  }
  const application = {
    id: Date.now().toString(),
    name,
    email,
    phone: phone || "",
    message,
    date: (/* @__PURE__ */ new Date()).toISOString(),
    status: "new"
  };
  const apps = getApplications();
  apps.unshift(application);
  saveApplications(apps);
  const config = useRuntimeConfig();
  if (config.smtpHost) {
    try {
      const nodemailer = await import('nodemailer');
      const transporter = nodemailer.default.createTransport({
        host: config.smtpHost,
        port: parseInt(config.smtpPort),
        secure: parseInt(config.smtpPort) === 465,
        auth: {
          user: config.smtpUser,
          pass: config.smtpPass
        }
      });
      await transporter.sendMail({
        from: config.emailFrom,
        to: config.emailTo,
        subject: `\u041D\u043E\u0432\u0430\u044F \u0437\u0430\u044F\u0432\u043A\u0430 \u043E\u0442 ${name} \u2014 GSK1`,
        html: `
          <h2>\u041D\u043E\u0432\u0430\u044F \u0437\u0430\u044F\u0432\u043A\u0430 \u0441 \u0441\u0430\u0439\u0442\u0430 GSK1</h2>
          <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
            <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">\u0418\u043C\u044F</td><td style="padding: 8px; border: 1px solid #ddd;">${name}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Email</td><td style="padding: 8px; border: 1px solid #ddd;">${email}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">\u0422\u0435\u043B\u0435\u0444\u043E\u043D</td><td style="padding: 8px; border: 1px solid #ddd;">${phone || "\u2014"}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435</td><td style="padding: 8px; border: 1px solid #ddd;">${message}</td></tr>
          </table>
          <p style="color: #888; margin-top: 16px;">\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E \u0441 \u0441\u0430\u0439\u0442\u0430 aogsk.ru</p>
        `
      });
    } catch (e) {
      console.error("Email send error:", e);
    }
  }
  return { success: true, id: application.id };
});

export { contact_post as default };
//# sourceMappingURL=contact.post.mjs.map
