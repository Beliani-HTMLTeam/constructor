import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';

import { getCampaignIds, getLoadedRows } from '@/main/products/campaignProducts.js';
import { buildProductRows } from '@/main/ui/productsDashboard/productRows.js';

import { previewReplacement, saveReplacement } from './campaignFile.js';

function Conflict({ id, lines }) {
  if (lines.length === 0) {
    return <p>{id} is not written in the campaign file. It may come from the template.</p>;
  }
  return (
    <>
      <p>{id} is in the file more than once. Change the right line by hand:</p>
      <ul className="product-editor__lines">
        {lines.map(({ line, text }) => (
          <li key={line}>
            <b>{line}</b> <code>{text}</code>
          </li>
        ))}
      </ul>
    </>
  );
}

function Changes({ changes }) {
  return (
    <ul className="product-editor__lines">
      {changes.map(({ line, before, after }) => (
        <li key={line}>
          <b>{line}</b>
          <del>{before}</del>
          <ins>{after}</ins>
        </li>
      ))}
    </ul>
  );
}

function getWarnings({ campaign, replacements }) {
  const usedIds = getCampaignIds(campaign);
  const rows = buildProductRows(getLoadedRows());
  const added = Object.values(replacements).filter((id) => !(id in replacements));

  return [
    'Pictures, names and comments in the file stay as they are. Check if the picture needs replacing.',
    ...added.filter((id) => usedIds.includes(id)).map((id) => `${id} is already used in this campaign.`),
    ...rows
      .filter(({ id, status }) => added.includes(id) && status === 'inactive')
      .map(({ id }) => `${id} is inactive in some markets.`),
  ];
}

export function ChangeReview({ campaign, replacements, onBack, onSaved }) {
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    previewReplacement({ campaign, replacements }).then(setResult, (failure) => setError(failure.message));
  }, [campaign, replacements]);

  const save = async () => {
    setSaving(true);
    try {
      const saved = await saveReplacement({ campaign, replacements });
      if (saved.saved) {
        toast.success('Campaign file saved');
        onSaved();
      } else {
        setResult(saved);
      }
    } catch (failure) {
      setError(failure.message);
    }
    setSaving(false);
  };

  const canSave = result?.changes.length > 0;

  return (
    <>
      {error && <p className="products-dashboard__error">{error}</p>}
      {result?.conflicts.map((conflict) => <Conflict key={conflict.id} {...conflict} />)}
      {canSave && (
        <>
          <Changes changes={result.changes} />
          {getWarnings({ campaign, replacements }).map((warning) => (
            <p key={warning} className="products-dashboard__note">
              {warning}
            </p>
          ))}
        </>
      )}

      <div className="products-dashboard__buttons">
        <button type="button" onClick={onBack}>
          Back
        </button>
        <button type="button" className="is-primary" disabled={!canSave || saving} onClick={save}>
          Save to campaign file
        </button>
      </div>
    </>
  );
}
