import React, { useMemo, useState } from 'react';
import { toast } from 'sonner';

import { safeJsonParse } from '@/main/ui/manageProducts/json.js';
import { saveCampaignProducts } from '@/main/ui/manageProducts/saveProducts.js';

import { buildProductRows } from './productRows.js';
import { showSaveError } from './savedJsonActions.js';

function readProductsJson(text) {
  if (!text.trim()) return {};

  const parsed = safeJsonParse(text);
  if (!parsed.ok) return { error: 'This is not valid JSON.' };
  if (!Array.isArray(parsed.value)) return { error: 'Products JSON must be an array.' };

  const productCount = buildProductRows(parsed.value).length;
  if (productCount === 0) return { error: 'No products found in this JSON.' };

  return { rawProducts: parsed.value, productCount };
}

export function ImportPanel({ campaignId, hasSavedJson, onSaved }) {
  const [text, setText] = useState('');
  const [fileName, setFileName] = useState(null);
  const incoming = useMemo(() => readProductsJson(text), [text]);

  const loadFile = async (file) => {
    if (!file) return;
    setText(await file.text());
    setFileName(file.name);
  };

  const clear = () => {
    setText('');
    setFileName(null);
  };

  const save = () => {
    try {
      saveCampaignProducts({ campaignId, rawProducts: incoming.rawProducts });
      toast.success(`Saved ${incoming.productCount} products.`);
      onSaved();
    } catch (error) {
      showSaveError(error);
    }
  };

  return (
    <section
      className="products-dashboard__import"
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        loadFile(event.dataTransfer.files[0]);
      }}
    >
      {fileName ? (
        <p>
          <strong>{fileName}</strong>{' '}
          <button type="button" onClick={clear}>
            Remove
          </button>
        </p>
      ) : (
        <textarea
          placeholder="Paste products JSON or drop products.json here"
          aria-label="Products JSON"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
      )}

      <div className="products-dashboard__buttons">
        <label className="products-dashboard__file">
          Choose file
          <input
            type="file"
            accept=".json,application/json"
            onChange={(event) => {
              loadFile(event.target.files[0]);
              event.target.value = '';
            }}
          />
        </label>
        <button type="button" className="is-primary" disabled={!incoming.rawProducts} onClick={save}>
          Save
        </button>
        {incoming.error && <span className="products-dashboard__error">{incoming.error}</span>}
        {incoming.rawProducts && (
          <span>
            {incoming.productCount} products.
            {hasSavedJson && ' Replaces the JSON saved for this campaign.'}
          </span>
        )}
      </div>
    </section>
  );
}
