import React, { useCallback, useEffect, useMemo, useState } from 'react';

import { getCampaignIds, loadFromCache } from '@/main/products/campaignProducts.js';
import { getState } from '@/main/state/appState.js';
import { PRODUCTS_CHANGED_EVENT, readProductsIndex } from '@/main/ui/manageProducts/storage.js';

import { listCampaignEntries } from './campaignEntries.js';
import { CampaignList } from './CampaignList.jsx';
import { CampaignProducts } from './CampaignProducts.jsx';
import { Icon } from './Icon.jsx';
import { SavedJson } from './SavedJson.jsx';
import './dashboard.scss';

const OPEN_EVENT = 'open-products-dashboard';

export function openProductsDashboard() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

function Dashboard({ onClose }) {
  const [campaigns] = useState(() => getState('campaigns') ?? []);
  const [index, setIndex] = useState(readProductsIndex);
  const [version, setVersion] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [pickedId, setPickedId] = useState(() => String(getState('selectedCampaign')?.startId ?? ''));

  useEffect(() => {
    const refresh = () => {
      setIndex(readProductsIndex());
      setVersion((previous) => previous + 1);
    };
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener(PRODUCTS_CHANGED_EVENT, refresh);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      window.removeEventListener(PRODUCTS_CHANGED_EVENT, refresh);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [onClose]);

  useEffect(() => {
    loadFromCache([...new Set(campaigns.flatMap(getCampaignIds))]).then(() => setVersion((previous) => previous + 1));
  }, [campaigns]);

  const items = useMemo(() => listCampaignEntries({ campaigns, index, showAll }), [campaigns, index, showAll]);
  const picked = items.find((item) => item.id === pickedId) ?? items[0];

  return (
    <div
      className="products-dashboard"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="products-dashboard__window" role="dialog" aria-modal="true" aria-label="Products">
        <header className="products-dashboard__header">
          <h2>Products</h2>
          <button type="button" className="is-icon" aria-label="Close" onClick={onClose}>
            <Icon name="x" size={18} />
          </button>
        </header>

        <div className="products-dashboard__body">
          <CampaignList
            items={items}
            pickedId={picked?.id}
            onPick={setPickedId}
            showAll={showAll}
            onShowAll={setShowAll}
          >
            <SavedJson index={index} />
          </CampaignList>
          <main className="products-dashboard__main">
            {picked ? <CampaignProducts key={picked.id} item={picked} items={items} version={version} /> : <p>No campaigns loaded.</p>}
          </main>
        </div>
      </div>
    </div>
  );
}

export function ProductsDashboard() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  return open ? <Dashboard onClose={close} /> : null;
}
