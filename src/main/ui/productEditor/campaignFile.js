import { getCampaignPath } from '@/utils/getUserCampaigns.js';

async function requestReplacement({ campaign, replacements, save }) {
  const response = await fetch('/api/replace-product-ids', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ campaignPath: getCampaignPath(campaign), replacements, save }),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result;
}

export const previewReplacement = (options) => requestReplacement({ ...options, save: false });

export const saveReplacement = (options) => requestReplacement({ ...options, save: true });
