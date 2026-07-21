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

const DATA_FILE = resolve(".data/portfolio.json");
const portfolio_delete = defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { id } = body;
  if (!existsSync(DATA_FILE)) {
    throw createError({ statusCode: 404, message: "No projects found" });
  }
  let projects = JSON.parse(readFileSync(DATA_FILE, "utf-8"));
  projects = projects.filter((p) => p.id !== id);
  writeFileSync(DATA_FILE, JSON.stringify(projects, null, 2));
  return { success: true };
});

export { portfolio_delete as default };
//# sourceMappingURL=portfolio.delete.mjs.map
