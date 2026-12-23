import React from 'react';

import { MAX_LOCAL_STORAGE_MB } from '@/main/ui/manageProducts/constants.js';
import {
  getEntryStoredSizeMb,
  getLocalStorageUsageMB,
} from '@/main/ui/manageProducts/storage.js';

import { clearSavedJson } from './savedJsonActions.js';
import { SlideToClear } from './SlideToClear.jsx';

export function SavedJson({ index }) {
  if (index.length === 0) return null;

  const jsonMb = index.reduce((sum, entry) => sum + getEntryStoredSizeMb(entry), 0);

  return (
    <div className="products-dashboard__storage">
      <div>
        <strong>Saved JSON</strong>
        <span>
          {index.length} campaigns · {jsonMb.toFixed(1)} MB
        </span>
      </div>
      <meter
        min={0}
        max={MAX_LOCAL_STORAGE_MB}
        value={getLocalStorageUsageMB()}
        title={`Browser storage: ${getLocalStorageUsageMB().toFixed(1)} of ${MAX_LOCAL_STORAGE_MB} MB`}
      />
      <SlideToClear label="Slide to clear" onClear={clearSavedJson} />
    </div>
  );
}
