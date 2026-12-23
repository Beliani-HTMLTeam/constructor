import React from 'react';

import { Icon } from './Icon.jsx';

const describeFailed = (failed) => failed.map(({ id, message }) => `${id} (${message})`).join(', ');

export function FetchProgress({ done, total }) {
  return (
    <div className="fetch-feedback is-progress">
      <Icon name="refresh-cw" />
      <span>
        Fetching {done} of {total}
      </span>
      <progress value={done} max={total} />
    </div>
  );
}

export function FetchError({ message, onRetry }) {
  return (
    <div className="fetch-feedback is-error">
      <Icon name="triangle-alert" />
      <span>{message}</span>
      <button type="button" onClick={onRetry}>
        Try again
      </button>
    </div>
  );
}

export function FetchResult({ total, failed, changes, onClose }) {
  const hasFailed = failed.length > 0;

  return (
    <div className={`fetch-feedback ${hasFailed ? 'is-warning' : 'is-success'}`}>
      <Icon name={hasFailed ? 'triangle-alert' : 'check'} />
      <span>
        <strong>{hasFailed ? `${total - failed.length} of ${total} products updated` : `${total} products up to date`}</strong>
        {' · '}
        {changes.length === 0 ? 'no price or status changes' : `${changes.length} changes`}
      </span>
      <button type="button" className="is-ghost" aria-label="Dismiss" onClick={onClose}>
        <Icon name="x" />
      </button>
      {changes.length > 0 && (
        <ul>
          {changes.map(({ id, name, country, field, from, to }) => (
            <li key={`${id}-${country}-${field}`}>
              <strong>{name}</strong> {country} {field} <s>{from}</s> {to}
            </li>
          ))}
        </ul>
      )}
      {hasFailed && <p>Failed: {describeFailed(failed)}</p>}
    </div>
  );
}
