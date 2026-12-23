import { toast } from 'sonner';

import { isQuotaExceededError } from '@/helpers/isQuotaExceededError.js';
import { findEntry, readProductsIndex, writeProductsIndex } from '@/main/ui/manageProducts/storage.js';

const isEntryOf = (campaignId) => (entry) => String(entry?.campaign_id) === String(campaignId);

export const hasOwnJson = (entry) => Boolean(entry) && !entry.linked_to;

export const findLinkedEntries = (index, sourceId) => index.filter((entry) => entry?.linked_to === String(sourceId));

export function showSaveError(error) {
  console.error(error);
  toast.error(
    isQuotaExceededError(error)
      ? 'LocalStorage is full (10MB). Delete something first.'
      : 'Error during saving products. Check console for details.'
  );
}

function saveIndex(index) {
  try {
    writeProductsIndex(index);
    return true;
  } catch (error) {
    showSaveError(error);
    return false;
  }
}

// keeps everything saved after the removal
function restoreEntries(removed) {
  const current = readProductsIndex();
  const restored = [...current, ...removed.filter((entry) => !findEntry(current, entry.campaign_id))];
  saveIndex(restored.filter((entry) => !entry.linked_to || hasOwnJson(findEntry(restored, entry.linked_to))));
}

function removeEntries(removed, message) {
  const kept = readProductsIndex().filter((entry) => !removed.some(isEntryOf(entry?.campaign_id)));
  if (!saveIndex(kept)) return;
  toast.success(message, { action: { label: 'Undo', onClick: () => restoreEntries(removed) } });
}

export function removeCampaignJson(campaignId) {
  const index = readProductsIndex();
  const entry = findEntry(index, campaignId);
  const linked = findLinkedEntries(index, campaignId);

  if (linked.length === 0) {
    removeEntries([entry], entry.linked_to ? 'Link removed' : 'Saved JSON removed');
    return;
  }

  toast.warning('Other campaigns use this JSON', {
    description: `Linked campaigns: ${linked.map(({ campaign_id }) => campaign_id).join(', ')}`,
    action: {
      label: 'Remove anyway',
      onClick: () => removeEntries([entry, ...linked], 'Saved JSON and its links removed'),
    },
  });
}

export function clearSavedJson() {
  const index = readProductsIndex();
  removeEntries(index, `Saved JSON removed: ${index.length} campaigns`);
}

export function linkCampaign(campaignId, sourceId) {
  const others = readProductsIndex().filter((entry) => !isEntryOf(campaignId)(entry));
  const link = { campaign_id: String(campaignId), linked_to: String(sourceId) };
  if (saveIndex([...others, link])) toast.success('Campaign linked');
}

export function unlinkCampaign(campaignId) {
  const index = readProductsIndex();
  const source = findEntry(index, findEntry(index, campaignId).linked_to);
  const copy = { ...source, campaign_id: String(campaignId) };
  const saved = saveIndex(index.map((entry) => (isEntryOf(campaignId)(entry) ? copy : entry)));
  if (saved) toast.success('Unlinked. This campaign has its own copy now.');
}
