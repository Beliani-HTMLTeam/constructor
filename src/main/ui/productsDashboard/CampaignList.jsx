import React from 'react';

import { countFetchedProducts, getCampaignIds } from '@/main/products/campaignProducts.js';
import { useFavorites } from '@/main/ui/UpperSelects/useFavorites.js';

import { Icon } from './Icon.jsx';
import { removeCampaignJson } from './savedJsonActions.js';
import { SwipeRow } from './SwipeRow.jsx';
import { useAnimatedOrder } from './useAnimatedOrder.js';

function describeProducts(campaign) {
  const total = getCampaignIds(campaign).length;
  if (total === 0) return 'no products';

  const fetched = countFetchedProducts(campaign);
  return fetched === total ? `${total} products` : `${fetched}/${total} fetched`;
}

function CampaignRow({ item, picked, favorite, onPick, onToggleFavorite }) {
  const { id, campaign, entry } = item;

  return (
    <SwipeRow
      aria-pressed={picked}
      title="Drag right: remove saved JSON. Drag left: favorite."
      onClick={() => onPick(id)}
      swipeRight={{
        kind: 'remove',
        icon: 'trash-2',
        label: entry ? 'Remove' : 'No JSON',
        disabled: !entry,
        run: () => removeCampaignJson(id),
      }}
      swipeLeft={{
        kind: 'favorite',
        icon: 'star',
        label: favorite ? 'Unpin' : 'Favorite',
        disabled: !campaign,
        run: () => onToggleFavorite({ value: campaign.startId, label: campaign.name }),
      }}
    >
      <strong>
        {campaign?.name ?? `Campaign ${id}`}
        {favorite && <Icon name="star" size={13} />}
      </strong>
      <span>
        {campaign ? `${campaign.date} · ${describeProducts(campaign)}` : 'not loaded'}
        {entry && (entry.linked_to ? ' · linked JSON' : ' · JSON')}
      </span>
    </SwipeRow>
  );
}

export function CampaignList({ items, pickedId, onPick, showAll, onShowAll, children }) {
  const { favoriteCampaigns, handleToggleFavoriteCampaign } = useFavorites();
  const isFavorite = ({ campaign }) => favoriteCampaigns.includes(campaign?.startId);
  const sortedItems = [...items].sort((a, b) => isFavorite(b) - isFavorite(a));
  const listRef = useAnimatedOrder(sortedItems.map(({ id }) => id).join());

  return (
    <aside className="products-dashboard__campaigns">
      <label className="products-dashboard__show-all">
        <input type="checkbox" checked={showAll} onChange={(event) => onShowAll(event.target.checked)} />
        Show JSON from archive and other scopes
      </label>

      <ul ref={listRef}>
        {sortedItems.map((item) => (
          <li key={item.id} data-id={item.id}>
            <CampaignRow
              item={item}
              picked={item.id === pickedId}
              favorite={isFavorite(item)}
              onPick={onPick}
              onToggleFavorite={handleToggleFavoriteCampaign}
            />
          </li>
        ))}
      </ul>

      {children}
    </aside>
  );
}
