const DB_NAME = 'constructor_products';
const STORE_NAME = 'products';

const toPromise = (request) =>
  new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

let database = null;

function openDatabase() {
  if (!database) {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE_NAME, { keyPath: 'id' });
    database = toPromise(request);
  }
  return database;
}

export async function readCachedProducts(ids) {
  const db = await openDatabase();
  const store = db.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME);
  const entries = await Promise.all(ids.map((id) => toPromise(store.get(id))));
  return entries.filter(Boolean);
}

export async function writeCachedProducts(entries) {
  const db = await openDatabase();
  const transaction = db.transaction(STORE_NAME, 'readwrite');
  const store = transaction.objectStore(STORE_NAME);
  entries.forEach((entry) => store.put(entry));

  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
}
