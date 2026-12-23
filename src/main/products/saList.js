import { fetchSaList } from './extensionBridge.js';

const ERROR_MESSAGES = {
  'no-extension': 'Prolo extension not found, so SA details are not available.',
  outdated: 'Update the Prolo extension to see products from SA details.',
  'no-sa-list': 'The issue of this campaign has no "SA Details link".',
  'session-expired': 'Prologistics session expired. Log in there, then open this window again.',
  disconnected: 'Prolo extension was reloaded or stopped. Reload this page.',
  timeout: 'Prolo extension stopped answering. Reload this page and try again.',
};

const lists = new Map();
const pendingLoads = new Map();

// the last known list, shown while a fresh one is loading
export const getKnownSaList = (campaign) => lists.get(campaign.issueCardId) ?? [];

export const getSaListLoadStart = (campaign) => pendingLoads.get(campaign.issueCardId)?.startedAt ?? Date.now();

async function requestSaList(campaign) {
  try {
    const items = await fetchSaList(campaign.issueCardId);
    lists.set(campaign.issueCardId, items);
    return { items, error: null };
  } catch (error) {
    console.error(error);
    return { items: getKnownSaList(campaign), error: ERROR_MESSAGES[error.code] ?? 'SA details were not loaded.' };
  } finally {
    pendingLoads.delete(campaign.issueCardId);
  }
}

// resolves to { items: [{ id, name, picture }], error }; Prologistics needs about 10 s for a list
export async function loadSaList(campaign) {
  const { issueCardId } = campaign;
  if (!issueCardId) return { items: [], error: 'This campaign has no issueCardId.' };

  if (!pendingLoads.has(issueCardId)) {
    pendingLoads.set(issueCardId, { startedAt: Date.now(), result: requestSaList(campaign) });
  }
  return pendingLoads.get(issueCardId).result;
}
