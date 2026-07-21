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

const portfolio_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { title, description, category, image, year } = body;
  if (!title) {
    throw createError({ statusCode: 400, message: "Title is required" });
  }
  const project = {
    id: Date.now(),
    title,
    description: description || "",
    category: category || "residential",
    image: image || "",
    year: year || (/* @__PURE__ */ new Date()).getFullYear().toString()
  };
  const projects = readJsonFile("portfolio.json");
  projects.push(project);
  writeJsonFile("portfolio.json", projects);
  return project;
});

export { portfolio_post as default };
//# sourceMappingURL=portfolio.post.mjs.map
