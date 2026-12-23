import { computeValue } from '@/helpers/computeValue.js';

const PRODUCT_ID_KEYS = new Set(['id', 'productId', 'imageProductId']);
const PRODUCT_ID_PATTERN = /^\d{4,}$/;

export function collectCampaignProductIds(campaign) {
  const ids = new Set();
  const visited = new Set();

  const visit = (node) => {
    if (!node || typeof node !== 'object' || visited.has(node)) return;
    visited.add(node);

    for (const [key, value] of Object.entries(node)) {
      if (PRODUCT_ID_KEYS.has(key) && PRODUCT_ID_PATTERN.test(String(value))) ids.add(String(value));
      else visit(value);
    }
  };

  visit(campaign.templates);
  return ids;
}

export function collectCampaignPictures(campaign) {
  const pictures = new Map();
  const visited = new Set();

  const visit = (node) => {
    if (!node || typeof node !== 'object' || visited.has(node)) return;
    visited.add(node);

    const id = String(node.id);
    if (PRODUCT_ID_PATTERN.test(id) && node.src && !pictures.has(id)) {
      const src = computeValue(node.src);
      pictures.set(id, src.src ?? src);
    }
    Object.values(node).forEach(visit);
  };

  visit(campaign.templates);
  return pictures;
}
