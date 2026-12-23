import React, { useCallback, useMemo, useState } from 'react';

import { fetchProduct, getCampaignIds, getLoadedRows, isUnknownProduct } from '@/main/products/campaignProducts.js';
import { getSaListLoadStart } from '@/main/products/saList.js';
import { buildProductRows } from '@/main/ui/productsDashboard/productRows.js';
import { matchesSearch } from '@/main/ui/productsDashboard/productView.js';

import { useSaList } from './useSaList.js';

const PRODUCT_ID = /^\d{4,}$/;

const getInactiveCountries = (row) => row?.markets.filter(({ inactive }) => inactive).map(({ country }) => country) ?? [];

function describeStatus(row) {
  const inactive = getInactiveCountries(row);
  if (inactive.length === 0) return null;
  return inactive.length === row.markets.length ? 'inactive in all markets' : `inactive: ${inactive.join(', ')}`;
}

// Prologistics reports no progress, so the bar runs for the usual loading time and waits near the end
function SaListProgress({ campaign }) {
  const [elapsed] = useState(() => Date.now() - getSaListLoadStart(campaign));

  return (
    <div className="product-editor__loading" role="progressbar" aria-label="Loading SA details">
      <span className="products-dashboard__muted">Loading SA details, about 10 s…</span>
      <div className="product-editor__bar">
        <div style={{ animationDelay: `-${elapsed}ms` }} />
      </div>
    </div>
  );
}

function Choices({ title, products, onPick }) {
  if (products.length === 0) return null;

  return (
    <section>
      <h3>{title}</h3>
      <ul className="product-editor__results">
        {products.map(({ id, name, picture, row }) => (
          <li key={id}>
            <button type="button" onClick={() => onPick(id)}>
              {picture && <img src={picture} alt="" loading="lazy" />}
              <strong>{name || 'Unknown product'}</strong>
              <span className="products-dashboard__muted">{id}</span>
              {describeStatus(row) && <span className="products-dashboard__error">{describeStatus(row)}</span>}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProductPicker({ campaign, onPick }) {
  const [search, setSearch] = useState('');
  const [version, setVersion] = useState(0);
  const [fetching, setFetching] = useState(false);

  const refresh = useCallback(() => setVersion((previous) => previous + 1), []);
  const saList = useSaList(campaign, refresh);

  const rowById = useMemo(() => new Map(buildProductRows(getLoadedRows()).map((row) => [row.id, row])), [version]);
  const usedIds = useMemo(() => new Set(getCampaignIds(campaign)), [campaign]);

  const isInactive = ({ row }) => getInactiveCountries(row).length > 0;

  const fromSaDetails = saList.items
    .filter((item) => !usedIds.has(item.id) && matchesSearch(item, search))
    .map((item) => ({ ...item, row: rowById.get(item.id) }))
    .sort((a, b) => isInactive(a) - isInactive(b));

  const typedId = search.trim();
  const isUsed = usedIds.has(typedId);
  const isOutsideSaDetails = PRODUCT_ID.test(typedId) && !isUsed && !saList.items.some(({ id }) => id === typedId);
  const typedRow = isOutsideSaDetails ? rowById.get(typedId) : undefined;
  const typedProducts = typedRow ? [{ id: typedId, name: typedRow.name, row: typedRow }] : [];
  const canFetch = isOutsideSaDetails && !typedRow;
  const nothingFound = search && !isUsed && !isOutsideSaDetails && fromSaDetails.length === 0;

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

      {saList.loading && <SaListProgress campaign={campaign} />}
      {saList.error && <p className="products-dashboard__note">{saList.error}</p>}
      {!saList.loading && !saList.error && !search && fromSaDetails.length === 0 && (
        <p className="products-dashboard__muted">This campaign already uses every product from SA details.</p>
      )}

      <Choices title="From SA details, not used yet" products={fromSaDetails} onPick={onPick} />
      <Choices title="Not in SA details" products={typedProducts} onPick={onPick} />

      {isUsed && <p className="products-dashboard__muted">This campaign already uses {typedId}.</p>}
      {nothingFound && <p className="products-dashboard__muted">No products match.</p>}
    </>
  );
}
