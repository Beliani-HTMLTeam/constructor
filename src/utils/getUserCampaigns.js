const allCampaigns = import.meta.glob('/campaigns/*/*.js', { eager: false });

const campaignPaths = new WeakMap();

export const getCampaignPath = (campaign) => campaignPaths.get(campaign);

export function getAvailableScopes() {
  const scopes = new Set();
  for (const path of Object.keys(allCampaigns)) {
    const match = path.match(/^\/campaigns\/([^/]+)\//);
    if (match) {
      scopes.add(match[1]);
    }
  }
  return Array.from(scopes).sort((a, b) => a.localeCompare(b));
}

export async function getUserCampaigns(targetScope) {
  const resolvedScope = targetScope ?? import.meta.env.VITE_SCOPE;
  if (!resolvedScope || resolvedScope === 'default') {
    return [];
  }

  const entries = Object.entries(allCampaigns).filter(([path]) =>
    path.startsWith(`/campaigns/${resolvedScope}/`)
  );

  return Promise.all(
    entries.map(async ([path, load]) => {
      const { default: exported } = await load();
      const campaign = exported?.toJSON ? exported.toJSON() : exported;
      if (campaign) campaignPaths.set(campaign, path);
      return campaign;
    })
  );
}

