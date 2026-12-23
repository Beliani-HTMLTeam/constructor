import React from 'react';
import { createRoot } from 'react-dom/client';
import JSConfetti from 'js-confetti';
import { getDOMElements } from '@/utils/domUtils.js';
import { setState, getState, subscribeState } from '@/main/state/appState.js';
import { loadCampaignProducts } from '@/main/products/campaignProducts.js';
import { UpperSelects } from '@/main/ui/UpperSelects';
import { PurgeSelect } from '@/main/ui/PurgeSelect';
import { ProductsBadge } from '@/main/ui/ProductsBadge';
import { ProductEditor } from '@/main/ui/productEditor/index.jsx';
import { ProductsDashboard } from '@/main/ui/productsDashboard/index.jsx';
import { setupDeviceBar } from '@/main/ui/deviceBar.js';

import {
  setupProductsHandler,
  setupCopyTemplateHandler,
  setupDownloadEmlHandler,
  setupOutlookPreviewHandler,
  setupOpenCampaignHandler,
  setupOpenIssueHandler,
  setupOpenFigmaHandler,
  setupOpenLPHandler,
  setupNewCampaignHandler,
  setupPurgeDynamicSpreadsheetHandler,
  setupRedirectCheckHandler,
} from '@/main/ui/buttonHandlers.js';

const reactRoots = new Map();

function mountReact(containerId, element) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (!reactRoots.has(containerId)) reactRoots.set(containerId, createRoot(container));
  reactRoots.get(containerId).render(element);
}

export function initApp({ scopes, initialScope, campaigns, shops, config, onScopeChange }) {
  const jsConfetti = new JSConfetti();
  const domElements = getDOMElements();

  setState('config', config);
  setState('scopes', scopes || []);
  setState('scope', initialScope || null);
  setState('campaigns', campaigns || []);
  setState('shops', shops || []);

  subscribeState((key, value) => {
    if (key === 'selectedCampaign') loadCampaignProducts(value);
  });

  mountReact('upper-selects-root', <UpperSelects onScopeChange={onScopeChange} />);
  mountReact('purge-select-root', <PurgeSelect />);
  mountReact('products-badge-root', <ProductsBadge />);
  mountReact('products-dashboard-root', <ProductsDashboard />);
  // it writes to campaign files, which only the dev server can do
  if (import.meta.env.DEV) mountReact('product-editor-root', <ProductEditor />);

  // Setup button handlers
  setupButtonListeners(domElements, { campaigns, jsConfetti });
}

function setupButtonListeners(elements, { campaigns, jsConfetti }) {
  setupProductsHandler(elements);
  setupDeviceBar(elements, setState);
  // setupNewCampaignHandler(elements, campaigns);
  setupCopyTemplateHandler(elements, getState, jsConfetti);
  setupDownloadEmlHandler(elements, getState);
  setupOutlookPreviewHandler(elements);
  setupOpenCampaignHandler(elements, getState);
  setupOpenIssueHandler(elements, getState);
  setupOpenFigmaHandler(elements, getState);
  setupOpenLPHandler(elements, getState);
  setupPurgeDynamicSpreadsheetHandler(elements);
  setupRedirectCheckHandler(elements);
}
