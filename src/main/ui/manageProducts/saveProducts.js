import { normalizeProducts } from '@/utils/normalizeProducts.js';

import {
  compressProductsForStorage,
  estimateUncompressedMb,
  readProductsIndex,
  writeProductsIndex,
} from './storage.js';

export function saveCampaignProducts({ campaignId, rawProducts }) {
  if (!Array.isArray(rawProducts)) throw new TypeError('Products JSON must be an array.');

  const targetId = String(campaignId);
  const count = rawProducts.length;
  const normalizedCount = normalizeProducts(rawProducts).length;

  const index = readProductsIndex();
  const isTarget = (entry) => String(entry?.campaign_id) === targetId;
  const existingEntry = index.find(isTarget);

  const nextEntry = {
    ...existingEntry,
    campaign_id: targetId,
    linked_to: undefined,
    meta: {
      ...existingEntry?.meta,
      count,
      uncompressed_mb: estimateUncompressedMb(rawProducts),
      normalized_count: normalizedCount,
      stored_at: new Date().toISOString(),
    },
    products: compressProductsForStorage(rawProducts),
  };

  writeProductsIndex(existingEntry ? index.map((entry) => (isTarget(entry) ? nextEntry : entry)) : [...index, nextEntry]);

  return { count, normalizedCount };
}
