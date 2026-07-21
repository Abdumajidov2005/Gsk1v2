import { d as defineEventHandler, r as readBody, c as createError } from '../../_/nitro.mjs';
import { r as readJsonFile, w as writeJsonFile } from '../../_/storage.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'fs';
import 'path';

const applications_patch = defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { id, status } = body;
  const apps = readJsonFile("applications.json");
  if (!apps.length) {
    throw createError({ statusCode: 404, message: "No applications found" });
  }
  const app = apps.find((a) => a.id === id);
  if (!app) {
    throw createError({ statusCode: 404, message: "Application not found" });
  }
  app.status = status;
  writeJsonFile("applications.json", apps);
  return { success: true };
});

export { applications_patch as default };
//# sourceMappingURL=applications.patch.mjs.map
