import React from 'react';

import { readProductsIndex } from '@/main/ui/manageProducts/storage.js';

import { Icon } from './Icon.jsx';
import { findLinkedEntries, hasOwnJson, linkCampaign, unlinkCampaign } from './savedJsonActions.js';

const VARIANT_SUFFIX = /\s+[AB]$/i;

const nameOf = ({ id, campaign }) => campaign?.name ?? `Campaign ${id}`;

// "Sale A" and "Sale B" with the same date
function isOtherVariant(first, second) {
  if (!first || !second || first.date !== second.date || first.name === second.name) return false;
  if (!VARIANT_SUFFIX.test(first.name) || !VARIANT_SUFFIX.test(second.name)) return false;
  return first.name.replace(VARIANT_SUFFIX, '') === second.name.replace(VARIANT_SUFFIX, '');
}

export function JsonLink({ item, items }) {
  const { id, campaign, entry } = item;
  if (!campaign || campaign.products) return null;

  if (entry?.linked_to) {
    const source = items.find((other) => other.id === entry.linked_to) ?? { id: entry.linked_to };
    return (
      <div className="products-dashboard__link">
        <Icon name="link" />
        <span>
          Uses the JSON of <strong>{nameOf(source)}</strong>
        </span>
        <button type="button" onClick={() => unlinkCampaign(id)}>
          Unlink and keep a copy
        </button>
      </div>
    );
  }

  const isSource = findLinkedEntries(readProductsIndex(), id).length > 0;
  const sources = items.filter((other) => other.id !== id && hasOwnJson(other.entry));
  if (isSource || sources.length === 0) return null;

  const suggested = !entry && sources.find((other) => isOtherVariant(campaign, other.campaign));

  return (
    <div className="products-dashboard__link">
      <Icon name="link" />
      <label>
        Use the JSON of{' '}
        <select value="" onChange={(event) => linkCampaign(id, event.target.value)}>
          <option value="" disabled>
            another campaign…
          </option>
          {sources.map((source) => (
            <option key={source.id} value={source.id}>
              {nameOf(source)}
              {source.campaign && ` · ${source.campaign.date}`}
            </option>
          ))}
        </select>
      </label>
      {entry && <span className="products-dashboard__muted">Replaces the JSON saved for this campaign.</span>}
      {suggested && (
        <button type="button" onClick={() => linkCampaign(id, suggested.id)}>
          Link to {nameOf(suggested)}
        </button>
      )}
    </div>
  );
}
