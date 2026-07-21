import { c as defineEventHandler } from '../../_/nitro.mjs';
import { existsSync, readFileSync } from 'fs';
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
const applications_get = defineEventHandler(() => {
  if (!existsSync(DATA_FILE)) return [];
  try {
    return JSON.parse(readFileSync(DATA_FILE, "utf-8"));
  } catch {
    return [];
  }
});

export { applications_get as default };
//# sourceMappingURL=applications.get.mjs.map
