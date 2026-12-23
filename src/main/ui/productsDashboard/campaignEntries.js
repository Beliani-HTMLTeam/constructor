import { parseCampaignDate } from '@/main/ui/manageProducts/format.js';
import { resolveSavedEntry } from '@/main/ui/manageProducts/storage.js';

const timeOf = (campaign) => parseCampaignDate(campaign?.date)?.getTime() ?? 0;

export function listCampaignEntries({ campaigns, index, showAll }) {
  const entryById = new Map(index.map((entry) => [String(entry?.campaign_id), entry]));
  const loaded = campaigns
    .filter((campaign) => !campaign.isArchive || entryById.has(String(campaign.startId)))
    .map((campaign) => ({
      id: String(campaign.startId),
      campaign,
      entry: entryById.get(String(campaign.startId)) ?? null,
      savedEntry: resolveSavedEntry(index, campaign.startId),
    }))
    .sort((a, b) => timeOf(b.campaign) - timeOf(a.campaign));

  if (!showAll) return loaded;

  const loadedIds = new Set(campaigns.map((campaign) => String(campaign.startId)));
  const notLoaded = [...entryById]
    .filter(([id]) => !loadedIds.has(id))
    .map(([id, entry]) => ({ id, campaign: null, entry, savedEntry: resolveSavedEntry(index, id) }));

  return [...loaded, ...notLoaded];
}
