import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

import { getLoadedRows } from '@/main/products/campaignProducts.js';
import { buildProductRows } from '@/main/ui/productsDashboard/productRows.js';
import { Icon } from '@/main/ui/productsDashboard/Icon.jsx';

import { ChangeReview } from './ChangeReview.jsx';
import { ProductPicker } from './ProductPicker.jsx';

const describeProduct = (id) => {
  const row = buildProductRows(getLoadedRows()).find((product) => product.id === id);
  return row?.name ? `${row.name} (${id})` : id;
};

const getTitle = ({ productId, swapWithId }) =>
  swapWithId
    ? `Swap ${describeProduct(productId)} with ${describeProduct(swapWithId)}`
    : `Replace ${describeProduct(productId)}`;

export function EditDialog({ campaign, productId, swapWithId, onSwap, onClose }) {
  const [replacements, setReplacements] = useState(() =>
    swapWithId ? { [productId]: swapWithId, [swapWithId]: productId } : null
  );

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);

  const title = getTitle({ productId, swapWithId });

  return createPortal(
    <div
      className="products-dashboard"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="products-dashboard__window product-editor" role="dialog" aria-modal="true" aria-label={title}>
        <header className="products-dashboard__header">
          <h2>{title}</h2>
          <button type="button" className="is-icon" aria-label="Close" onClick={onClose}>
            <Icon name="x" size={18} />
          </button>
        </header>

        <div className="product-editor__body">
          {replacements ? (
            <ChangeReview
              campaign={campaign}
              replacements={replacements}
              onBack={swapWithId ? onClose : () => setReplacements(null)}
              onSaved={onClose}
            />
          ) : (
            <>
              <div className="products-dashboard__buttons">
                <button type="button" onClick={onSwap}>
                  <Icon name="arrow-left-right" />
                  Swap with another tile
                </button>
              </div>
              <ProductPicker currentId={productId} onPick={(id) => setReplacements({ [productId]: id })} />
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
