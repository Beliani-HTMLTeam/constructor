const PAGE_SOURCE = 'constructor';
const EXTENSION_SOURCE = 'prolo-extension';
// the extension retries a slow product for about a minute before it reports progress
const SILENCE_LIMIT_MS = 90 * 1000;

export class ExtensionError extends Error {
  constructor(code) {
    super(`Prolo extension: ${code}`);
    this.code = code;
  }
}

const isReady = (feature) => document.documentElement.dataset[feature] === 'ready';

function askExtension(request, onProgress) {
  const requestId = crypto.randomUUID();

  return new Promise((resolve, reject) => {
    let silenceTimer;

    const stop = () => {
      clearTimeout(silenceTimer);
      window.removeEventListener('message', onMessage);
    };

    const restartSilenceTimer = () => {
      clearTimeout(silenceTimer);
      silenceTimer = setTimeout(() => {
        stop();
        reject(new ExtensionError('timeout'));
      }, SILENCE_LIMIT_MS);
    };

    const onMessage = ({ source, data }) => {
      if (source !== window || data?.source !== EXTENSION_SOURCE || data.requestId !== requestId) return;

      if (data.type === 'progress') {
        restartSilenceTimer();
        onProgress(data);
        return;
      }

      stop();
      if (data.type === 'done') resolve(data);
      else reject(new ExtensionError(data.code));
    };

    window.addEventListener('message', onMessage);
    restartSilenceTimer();
    window.postMessage({ ...request, source: PAGE_SOURCE, requestId }, window.location.origin);
  });
}

export function fetchFromPrologistics(ids, onProgress) {
  if (!isReady('proloProducts')) return Promise.reject(new ExtensionError('no-extension'));
  return askExtension({ type: 'fetch-products', ids }, onProgress);
}

export async function fetchSaList(issueId) {
  if (!isReady('proloProducts')) throw new ExtensionError('no-extension');
  if (!isReady('proloSaList')) throw new ExtensionError('outdated');
  const { items } = await askExtension({ type: 'fetch-sa-list', issueId });
  return items;
}
