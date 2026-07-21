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

const portfolio_delete = defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { id } = body;
  const projects = readJsonFile("portfolio.json");
  if (!projects.length) {
    throw createError({ statusCode: 404, message: "No projects found" });
  }
  const filtered = projects.filter((p) => p.id !== id);
  writeJsonFile("portfolio.json", filtered);
  return { success: true };
});

export { portfolio_delete as default };
//# sourceMappingURL=portfolio.delete.mjs.map
