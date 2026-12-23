import React, { useState } from 'react';

import { Icon } from './Icon.jsx';
import { formatPrice, getDiscount, getMarket } from './productView.js';

const COPIED_MS = 1500;

const NO_DATA_LABEL = {
  missing: 'Not found in Prologistics',
  idle: 'Not fetched yet',
};

function marketState({ inactive }) {
  if (inactive === undefined) return 'unknown';
  return inactive ? 'inactive' : 'active';
}

function Picture({ src }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) return <span className="products-table__picture" aria-hidden="true" />;
  return <img className="products-table__picture" src={src} alt="" loading="lazy" onError={() => setFailed(true)} />;
}

function CopyId({ id }) {
  const [copied, setCopied] = useState(false);

  const copy = async (event) => {
    event.stopPropagation();
    await navigator.clipboard.writeText(id);
    setCopied(true);
    setTimeout(() => setCopied(false), COPIED_MS);
  };

  return (
    <button type="button" className="products-table__id" title="Copy ID" onClick={copy}>
      {id}
      <Icon name={copied ? 'check' : 'copy'} size={12} />
    </button>
  );
}

function Price({ market }) {
  if (!market) return <span className="products-dashboard__muted">—</span>;
  return (
    <>
      <strong>{formatPrice(market.price, market.country)}</strong>
      {getDiscount(market) > 0 && <s>{formatPrice(market.oldPrice, market.country)}</s>}
    </>
  );
}

function MarketsSummary({ row }) {
  const inactive = row.markets.filter((market) => market.inactive).map(({ country }) => country);
  const notes = [
    inactive.length > 0 && `Inactive: ${inactive.join(', ')}`,
    row.missingMarkets.length > 0 && `No data: ${row.missingMarkets.join(', ')}`,
    row.status === 'unknown' && 'Status unknown (old JSON)',
  ].filter(Boolean);

  return (
    <>
      <span className="products-table__strip" aria-hidden="true">
        {row.markets.map((market) => (
          <i key={market.country} className={`is-${marketState(market)}`} title={market.country} />
        ))}
        {row.missingMarkets.map((country) => (
          <i key={country} className="is-missing" title={country} />
        ))}
      </span>
      <span className={inactive.length + row.missingMarkets.length > 0 ? 'products-table__problem' : undefined}>
        {notes.length > 0 ? notes.join(' · ') : `Active in all ${row.markets.length}`}
      </span>
    </>
  );
}

function MarketCards({ row, country }) {
  return (
    <ul className="products-table__cards">
      {row.markets.map((market) => (
        <li
          key={market.country}
          className={`is-${marketState(market)}`}
          aria-current={market.country === country || undefined}
        >
          <span>
            {market.country}
            {getDiscount(market) > 0 && <em>−{getDiscount(market)}%</em>}
          </span>
          <Price market={market} />
          {market.inactive && <small>inactive</small>}
        </li>
      ))}
    </ul>
  );
}

export function ProductRow({ row, country, expanded, onToggle }) {
  const hasData = row.markets.length > 0;
  const market = getMarket(row, country);
  const discount = getDiscount(market);

  return (
    <>
      <tr className={hasData ? 'is-expandable' : undefined} onClick={hasData ? onToggle : undefined}>
        <td>
          <div className="products-table__product">
            <Picture key={row.picture} src={row.picture} />
            <div>
              <strong>{row.name || 'Unknown product'}</strong>
              <CopyId id={row.id} />
            </div>
          </div>
        </td>
        <td className="products-table__price">
          <Price market={market} />
        </td>
        <td>{discount > 0 && <span className="products-table__discount">−{discount}%</span>}</td>
        <td className="products-table__markets">
          {hasData ? (
            <MarketsSummary row={row} />
          ) : (
            <span className={row.status === 'missing' ? 'products-table__problem' : undefined}>
              {NO_DATA_LABEL[row.status]}
            </span>
          )}
        </td>
        <td>
          {hasData && (
            <button
              type="button"
              className={`is-icon products-table__toggle${expanded ? ' is-open' : ''}`}
              aria-expanded={expanded}
              aria-label={`Prices of ${row.name} in all markets`}
            >
              <Icon name="chevron-down" />
            </button>
          )}
        </td>
      </tr>
      {expanded && (
        <tr>
          <td colSpan={5}>
            <MarketCards row={row} country={country} />
          </td>
        </tr>
      )}
    </>
  );
}
