import { c as defineEventHandler, r as readBody, e as createError } from '../../_/nitro.mjs';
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
const applications_patch = defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { id, status } = body;
  if (!existsSync(DATA_FILE)) {
    throw createError({ statusCode: 404, message: "No applications found" });
  }
  const apps = JSON.parse(readFileSync(DATA_FILE, "utf-8"));
  const app = apps.find((a) => a.id === id);
  if (!app) {
    throw createError({ statusCode: 404, message: "Application not found" });
  }
  app.status = status;
  writeFileSync(DATA_FILE, JSON.stringify(apps, null, 2));
  return { success: true };
});

export { applications_patch as default };
//# sourceMappingURL=applications.patch.mjs.map
