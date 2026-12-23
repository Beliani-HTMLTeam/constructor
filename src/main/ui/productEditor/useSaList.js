import { useEffect, useState } from 'react';

import { getCampaignIds, loadProducts } from '@/main/products/campaignProducts.js';
import { getKnownSaList, loadSaList } from '@/main/products/saList.js';

export function useSaList(campaign, onProductsLoaded) {
  const [saList, setSaList] = useState(() => ({ items: getKnownSaList(campaign), loading: true, error: null }));

  useEffect(() => {
    let current = true;

    const load = async () => {
      const { items, error } = await loadSaList(campaign);
      if (!current) return;
      setSaList({ items, loading: false, error });

      // their details say which ones are inactive
      const usedIds = getCampaignIds(campaign);
      await loadProducts(items.map(({ id }) => id).filter((id) => !usedIds.includes(id)));
      if (current) onProductsLoaded();
    };

    load();
    return () => {
      current = false;
    };
  }, [campaign, onProductsLoaded]);

  return saList;
}
