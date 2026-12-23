import React, { useEffect, useMemo, useState } from 'react';

import { fetchProduct, getCampaignIds, getLoadedRows, isUnknownProduct, loadFromCache } from '@/main/products/campaignProducts.js';
import { getState } from '@/main/state/appState.js';
import { buildProductRows } from '@/main/ui/productsDashboard/productRows.js';
import { matchesSearch } from '@/main/ui/productsDashboard/productView.js';

const PRODUCT_ID = /^\d{4,}$/;
const MAX_RESULTS = 50;

export function ProductPicker({ currentId, onPick }) {
  const [search, setSearch] = useState('');
  const [version, setVersion] = useState(0);
  const [fetching, setFetching] = useState(false);

  const refresh = () => setVersion((previous) => previous + 1);

  useEffect(() => {
    loadFromCache([...new Set(getState('campaigns').flatMap(getCampaignIds))]).then(refresh);
  }, []);

  const rows = useMemo(() => buildProductRows(getLoadedRows()), [version]);
  const results = rows.filter((row) => row.id !== currentId && matchesSearch(row, search)).slice(0, MAX_RESULTS);
  const typedId = search.trim();
  const canFetch = PRODUCT_ID.test(typedId) && !rows.some(({ id }) => id === typedId);

  const fetchTyped = async () => {
    setFetching(true);
    await fetchProduct(typedId);
    setFetching(false);
    refresh();
  };

  return (
    <>
      <input
        type="search"
        className="product-editor__search"
        placeholder="Search names, or type a product ID"
        aria-label="Search names, or type a product ID"
        autoFocus
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {canFetch && (
        <div className="products-dashboard__buttons">
          <button type="button" className="is-primary" disabled={fetching} onClick={fetchTyped}>
            {fetching ? 'Fetching…' : `Fetch ${typedId} from Prologistics`}
          </button>
          {isUnknownProduct(typedId) && <span className="products-dashboard__error">Not found in Prologistics</span>}
        </div>
      )}

      <ul className="product-editor__results">
        {results.map((row) => (
          <li key={row.id}>
            <button type="button" onClick={() => onPick(row.id)}>
              <strong>{row.name || 'Unknown product'}</strong>
              <span className="products-dashboard__muted">
                {row.id}
                {row.status === 'inactive' && ' · inactive in some markets'}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {results.length === 0 && !canFetch && <p className="products-dashboard__muted">No products match.</p>}
    </>
  );
}
