import React, { useEffect, useMemo, useRef, useState } from 'react';

import {
  getCampaignIds,
  getCampaignRows,
  getOldestFetch,
  isUnknownProduct,
  refreshCampaignProducts,
  showFetchResult,
} from '@/main/products/campaignProducts.js';
import { collectCampaignPictures } from '@/main/products/campaignProductIds.js';
import { renderTemplate } from '@/main/rendering/templateRenderer.js';
import { getState, setState } from '@/main/state/appState.js';
import { getEntryProducts } from '@/main/ui/manageProducts/storage.js';

import { FetchError, FetchProgress, FetchResult } from './FetchFeedback.jsx';
import { formatAge } from './formatAge.js';
import { Icon } from './Icon.jsx';
import { ImportPanel } from './ImportPanel.jsx';
import { JsonLink } from './JsonLink.jsx';
import { buildProductRows } from './productRows.js';
import { ProductTable } from './ProductTable.jsx';
import { removeCampaignJson } from './savedJsonActions.js';

const buildRows = ({ campaign, savedEntry }) =>
  campaign
    ? buildProductRows(getCampaignRows(campaign, savedEntry), {
        usedIds: getCampaignIds(campaign),
        pictures: collectCampaignPictures(campaign),
        isUnknown: isUnknownProduct,
      })
    : buildProductRows(getEntryProducts(savedEntry));

export function CampaignProducts({ item, items, version }) {
  const { id, campaign, entry, savedEntry } = item;
  const [importing, setImporting] = useState(false);
  const [progress, setProgress] = useState(null);
  const [result, setResult] = useState(null);
  const visible = useRef(true);

  useEffect(() => {
    visible.current = true;
    return () => {
      visible.current = false;
    };
  }, []);

  const rows = useMemo(() => buildRows({ campaign, savedEntry }), [campaign, savedEntry, version]);
  const idCount = getCampaignIds(campaign).length;
  const removeLabel = entry?.linked_to ? 'Remove the link' : 'Remove the saved JSON of this campaign';
  const oldestFetch = campaign && getOldestFetch(campaign);

  const fetchAgain = async () => {
    setResult(null);
    const fetched = await refreshCampaignProducts(campaign, setProgress);

    if (visible.current) {
      setResult(fetched);
      setProgress(null);
    } else {
      showFetchResult(fetched);
    }
    if (getState('selectedCampaign') === campaign) renderTemplate(getState, setState);
  };

  return (
    <>
      <div className="products-dashboard__campaign-header">
        <div>
          <h3>{campaign?.name ?? `Campaign ${id}`}</h3>
          <span className="products-dashboard__muted" title={oldestFetch?.toLocaleString()}>
            {campaign && `${campaign.date} · ${id} · `}
            {oldestFetch ? `fetched ${formatAge(oldestFetch)}` : 'not fetched from Prologistics'}
          </span>
        </div>
        <div className="products-dashboard__buttons">
          {idCount > 0 && (
            <button type="button" className="is-primary" disabled={Boolean(progress)} onClick={fetchAgain}>
              <Icon name="refresh-cw" />
              {progress ? 'Fetching…' : oldestFetch ? 'Fetch again' : `Fetch ${idCount} products`}
            </button>
          )}
          <button type="button" aria-expanded={importing} onClick={() => setImporting(!importing)}>
            <Icon name={importing ? 'x' : 'upload'} />
            {importing ? 'Close import' : 'Import JSON'}
          </button>
          {entry && (
            <button
              type="button"
              className="is-icon"
              title={removeLabel}
              aria-label={removeLabel}
              onClick={() => removeCampaignJson(id)}
            >
              <Icon name="trash-2" />
            </button>
          )}
        </div>
      </div>

      <div aria-live="polite">
        {progress && <FetchProgress {...progress} />}
        {result?.error && <FetchError message={result.error} onRetry={fetchAgain} />}
        {result && !result.error && <FetchResult {...result} onClose={() => setResult(null)} />}
      </div>

      {campaign?.products && (
        <p className="products-dashboard__note">
          This campaign has products in its own file. The renderer uses only those.
        </p>
      )}
      {!campaign && (
        <p className="products-dashboard__note">
          This campaign is not loaded (archive or another scope). Only its saved JSON is shown.
        </p>
      )}

      <JsonLink item={item} items={items} />

      {importing && <ImportPanel campaignId={id} hasSavedJson={Boolean(savedEntry)} onSaved={() => setImporting(false)} />}

      {rows.length > 0 ? (
        <ProductTable rows={rows} />
      ) : (
        <p className="products-dashboard__empty">No product IDs in this campaign file, so there is nothing to fetch.</p>
      )}
    </>
  );
}
