import React, { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';

import { loadSaList } from '@/main/products/saList.js';
import { setPreviewClickHandler } from '@/main/rendering/preview.js';
import { getState, subscribeState } from '@/main/state/appState.js';

import { findClickedProductId } from './clickedProduct.js';
import { EditDialog } from './EditDialog.jsx';
import '@/main/ui/productsDashboard/dashboard.scss';
import './productEditor.scss';

const HINT_TOAST_ID = 'product-editor-hint';

export function ProductEditor() {
  const [active, setActive] = useState(false);
  const [swapFromId, setSwapFromId] = useState(null);
  const [edit, setEdit] = useState(null);

  const close = useCallback(() => setEdit(null), []);

  useEffect(
    () =>
      subscribeState((key) => {
        if (key !== 'selectedCampaign') return;
        setSwapFromId(null);
        setEdit(null);
      }),
    []
  );

  useEffect(() => {
    if (!active) return;

    const pickTile = (event) => {
      event.preventDefault();
      event.stopPropagation();

      const id = findClickedProductId(event.target);
      if (!id) {
        toast.info('No single product here. Click a product picture or name.', { id: HINT_TOAST_ID });
        return;
      }
      if (id === swapFromId) {
        toast.info('This is the same product. Click another one.', { id: HINT_TOAST_ID });
        return;
      }

      toast.dismiss(HINT_TOAST_ID);
      setEdit(swapFromId ? { productId: swapFromId, swapWithId: id } : { productId: id });
      setSwapFromId(null);
    };

    setPreviewClickHandler(pickTile);
    return () => setPreviewClickHandler(null);
  }, [active, swapFromId]);

  const toggle = () => {
    setSwapFromId(null);
    setActive(!active);
    if (active) {
      toast.dismiss(HINT_TOAST_ID);
      return;
    }

    toast.info('Click a product in the preview to change it.', { id: HINT_TOAST_ID });
    // slow to load, so it starts before a product is clicked
    const campaign = getState('selectedCampaign');
    if (campaign?.startId) loadSaList(campaign);
  };

  const startSwap = () => {
    setSwapFromId(edit.productId);
    close();
    toast.info('Click the product to swap it with.', { id: HINT_TOAST_ID, duration: Infinity });
  };

  return (
    <>
      <button
        type="button"
        className={`fab${active ? ' is-active' : ''}`}
        aria-pressed={active}
        aria-label="Edit products in the preview"
        onClick={toggle}
      >
        <span className="fab-label">Edit products in the preview</span>
        <img src="/icons/arrow-left-right.svg" className="svg-icon" alt="" />
      </button>

      {edit && <EditDialog campaign={getState('selectedCampaign')} {...edit} onSwap={startSwap} onClose={close} />}
    </>
  );
}
