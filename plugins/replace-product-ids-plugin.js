import fs from 'node:fs/promises';
import path from 'node:path';

import { replaceProductIds } from './replaceProductIds.js';

const CAMPAIGN_PATH = /^\/campaigns\/(?!\.)[^/\\]+\/(?!\.)[^/\\]+\.js$/;
const PRODUCT_ID = /^\d{4,}$/;

async function readJson(request) {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

const isValid = ({ campaignPath, replacements }) =>
  CAMPAIGN_PATH.test(campaignPath) &&
  Object.entries(replacements ?? {}).length > 0 &&
  Object.entries(replacements).every((ids) => ids.every((id) => PRODUCT_ID.test(id)));

// changes product IDs in a campaign file; without `save` it only says what would change
export function replaceProductIdsPlugin() {
  return {
    name: 'replace-product-ids',
    configureServer(server) {
      server.middlewares.use('/api/replace-product-ids', async (request, response, next) => {
        if (request.method !== 'POST') return next();

        const send = (status, body) => {
          response.statusCode = status;
          response.setHeader('Content-Type', 'application/json');
          response.end(JSON.stringify(body));
        };

        try {
          const body = await readJson(request);
          if (!isValid(body)) return send(400, { error: 'Invalid campaign path or product IDs' });

          const filePath = path.join(server.config.root, body.campaignPath);
          const { conflicts, changes, content } = replaceProductIds(await fs.readFile(filePath, 'utf8'), body.replacements);
          const saved = Boolean(body.save) && conflicts.length === 0;
          if (saved) await fs.writeFile(filePath, content, 'utf8');

          send(200, { conflicts, changes, saved });
        } catch (error) {
          console.error('Error replacing product IDs:', error);
          send(500, { error: error.message });
        }
      });
    },
  };
}
