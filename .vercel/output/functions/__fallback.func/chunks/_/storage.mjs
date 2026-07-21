import { existsSync, readFileSync, mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';

function getDataDir() {
  if (process.env.VERCEL) {
    return "/tmp";
  }
  const dir = join(process.cwd(), ".data");
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
  return dir;
}
function getDataFilePath(filename) {
  return join(getDataDir(), filename);
}
function readJsonFile(filename, fallback = []) {
  const filepath = getDataFilePath(filename);
  if (!existsSync(filepath)) return fallback;
  try {
    return JSON.parse(readFileSync(filepath, "utf-8"));
  } catch {
    return fallback;
  }
}
function writeJsonFile(filename, data) {
  const filepath = getDataFilePath(filename);
  const dir = getDataDir();
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
  writeFileSync(filepath, JSON.stringify(data, null, 2));
}

export { readJsonFile as r, writeJsonFile as w };
//# sourceMappingURL=storage.mjs.map
