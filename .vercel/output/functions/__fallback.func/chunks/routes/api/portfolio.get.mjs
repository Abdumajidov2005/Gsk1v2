import { d as defineEventHandler } from '../../_/nitro.mjs';
import { r as readJsonFile } from '../../_/storage.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'fs';
import 'path';

const portfolio_get = defineEventHandler(() => {
  return readJsonFile("portfolio.json");
});

export { portfolio_get as default };
//# sourceMappingURL=portfolio.get.mjs.map
