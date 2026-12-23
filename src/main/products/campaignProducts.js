import { toast } from 'sonner';

import {
  PRODUCTS_CHANGED_EVENT,
  getEntryProducts,
  isCompressedProducts,
  readProductsIndex,
  resolveSavedEntry,
} from '@/main/ui/manageProducts/storage.js';
import { normalizeProducts } from '@/utils/normalizeProducts.js';

import { collectCampaignProductIds } from './campaignProductIds.js';
import { fetchFromPrologistics } from './extensionBridge.js';
import { readCachedProducts, writeCachedProducts } from './productCache.js';
import { findProductChanges } from './productChanges.js';

const CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const FETCH_TOAST_ID = 'prologistics-fetch';
const RESULT_TOAST_MS = 7500;

const ERROR_MESSAGES = {
  'no-extension': 'Prolo extension not found. Install or update it, then reload this page.',
  'session-expired': 'Prologistics session expired. Log in there, then fetch again.',
  disconnected: 'Prolo extension was reloaded or stopped. Reload this page.',
  timeout: 'Prolo extension stopped answering. Reload this page and try again.',
};

const loadedProducts = new Map();
const attemptedIds = new Set();
const pendingBatches = new Map();

const isFresh = (product) => Date.now() - product.fetchedAt < CACHE_TTL_MS;

const hasRows = (id) => Boolean(loadedProducts.get(id)?.rows.length);

const needsFetch = (id) => !attemptedIds.has(id) && !(loadedProducts.has(id) && isFresh(loadedProducts.get(id)));

export const getCampaignIds = (campaign) =>
  campaign?.templates && !campaign.products ? [...collectCampaignProductIds(campaign)] : [];

export async function loadFromCache(ids) {
  try {
    const cached = await readCachedProducts(ids.filter((id) => !loadedProducts.has(id)));
    cached.forEach((product) => {
      if (!loadedProducts.has(product.id)) loadedProducts.set(product.id, product);
    });
  } catch (error) {
    console.error('Products cache is not readable:', error);
  }
}

async function saveFetched({ products, failed }) {
  const fetchedAt = Date.now();
  const failedIds = new Set(failed.map(({ id }) => id));
  const complete = [];
  const changes = [];

  for (const { id, rows } of products) {
    if (failedIds.has(id) && hasRows(id)) continue;

    changes.push(...findProductChanges({ id, before: loadedProducts.get(id)?.rows ?? [], after: rows }));

    const product = { id, rows, fetchedAt };
    loadedProducts.set(id, product);
    if (rows.length > 0 && !failedIds.has(id)) complete.push(product);
  }

  try {
    await writeCachedProducts(complete);
  } catch (error) {
    console.error('Products were not cached:', error);
  }

  return changes;
}

export function showFetchResult({ total, failed, changes, error }) {
  const options = { id: FETCH_TOAST_ID, duration: RESULT_TOAST_MS, description: undefined };

  if (error) {
    toast.error('Products were not fetched', { ...options, description: error });
    return;
  }
  if (failed.length > 0) {
    toast.warning(`Fetched ${total - failed.length} of ${total} products`, {
      ...options,
      description: `Failed: ${failed.map(({ id, message }) => `${id} (${message})`).join(', ')}`,
    });
    return;
  }
  toast.success(`Fetched ${total} products`, {
    ...options,
    description: changes.length > 0 ? `${changes.length} changes since the last fetch` : undefined,
  });
}

async function fetchProducts(ids, onProgress) {
  const result = { total: ids.length, failed: [], changes: [], error: null };
  onProgress({ done: 0, total: ids.length });

  try {
    const fetched = await fetchFromPrologistics(ids, onProgress);
    ids.forEach((id) => attemptedIds.add(id));
    result.failed = fetched.failed;
    result.changes = await saveFetched(fetched);
  } catch (error) {
    console.error(error);
    if (error.code === 'no-extension') ids.forEach((id) => attemptedIds.add(id));
    result.error = ERROR_MESSAGES[error.code] ?? 'Unexpected error. Check console for details.';
  }

  window.dispatchEvent(new Event(PRODUCTS_CHANGED_EVENT));
  return result;
}

const showProgressToast = ({ done, total }) =>
  toast.loading(`Fetching products: ${done}/${total}`, { id: FETCH_TOAST_ID });

async function loadMissing(ids) {
  await loadFromCache(ids);
  window.dispatchEvent(new Event(PRODUCTS_CHANGED_EVENT));

  const idsToFetch = ids.filter(needsFetch);
  if (idsToFetch.length > 0) showFetchResult(await fetchProducts(idsToFetch, showProgressToast));
}

export async function loadProducts(ids) {
  const newIds = ids.filter((id) => needsFetch(id) && !pendingBatches.has(id));

  if (newIds.length > 0) {
    const batch = loadMissing(newIds).finally(() => newIds.forEach((id) => pendingBatches.delete(id)));
    newIds.forEach((id) => pendingBatches.set(id, batch));
  }

  await Promise.all(new Set(ids.map((id) => pendingBatches.get(id))));
}

export const areProductsReady = (campaign) => !getCampaignIds(campaign).some(needsFetch);

export const loadCampaignProducts = (campaign) => loadProducts(getCampaignIds(campaign));

export const refreshCampaignProducts = (campaign, onProgress) => fetchProducts(getCampaignIds(campaign), onProgress);

export async function fetchProduct(id) {
  showFetchResult(await fetchProducts([id], showProgressToast));
}

export const getLoadedRows = () => [...loadedProducts.values()].flatMap(({ rows }) => rows);

// Prologistics answered, but it has no such product
export const isUnknownProduct = (id) => loadedProducts.has(id) && !hasRows(id);

// ids written in a template, not in the campaign file, are known only after rendering
export async function loadProductsFoundInRender(campaign, ids) {
  // the fetch before this render failed, asking again would fail the same way
  if (!areProductsReady(campaign)) return false;

  const missingIds = ids.filter((id) => !hasRows(id));
  await loadProducts(missingIds);
  return missingIds.some(hasRows);
}

function toRenderProducts(value) {
  const products = isCompressedProducts(value) ? getEntryProducts({ products: value }) : value;
  if (!Array.isArray(products)) return [];

  const isRaw = products.some((product) => product && typeof product === 'object' && 'saved_params' in product);
  return isRaw ? normalizeProducts(products) : products;
}

export function getRenderProducts(campaign) {
  if (campaign.products) return toRenderProducts(campaign.products);

  const fetched = normalizeProducts(getLoadedRows());
  const saved = toRenderProducts(resolveSavedEntry(readProductsIndex(), campaign.startId)?.products);

  return [...fetched, ...saved.filter((product) => !hasRows(String(product.main_id)))];
}

export function getCampaignRows(campaign, savedEntry) {
  const ids = getCampaignIds(campaign);
  const idsFromJson = new Set(ids.filter((id) => !hasRows(id)));
  const fetched = ids.flatMap((id) => loadedProducts.get(id)?.rows ?? []);
  const saved = getEntryProducts(savedEntry).filter((raw) =>
    idsFromJson.has(String(raw?.saved_params?.master_sa || raw?.id))
  );
  return [...fetched, ...saved];
}

export function getOldestFetch(campaign) {
  const times = getCampaignIds(campaign)
    .filter(hasRows)
    .map((id) => loadedProducts.get(id).fetchedAt);
  return times.length > 0 ? new Date(Math.min(...times)) : null;
}

export const countFetchedProducts = (campaign) => getCampaignIds(campaign).filter(hasRows).length;
