import { d as defineEventHandler, r as readBody, c as createError, a as useRuntimeConfig } from '../../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';

const auth_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  const config = useRuntimeConfig();
  if (body.password === config.adminPassword) {
    return { success: true };
  }
  throw createError({ statusCode: 401, message: "Invalid password" });
});

export { auth_post as default };
//# sourceMappingURL=auth.post.mjs.map
