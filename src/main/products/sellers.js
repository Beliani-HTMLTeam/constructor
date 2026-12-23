import { sellerToslug } from '@/entities/Product.js';
import { allowedSellers } from '@/utils/normalizeProducts.js';

const MASTER_SELLER = 'Beliani';
const KNOWN_SELLERS = new Set([MASTER_SELLER, ...allowedSellers]);

// null for sellers that the renderer ignores
export function getRowCountry(raw) {
  const seller = String(raw?.saved_params?.username ?? '').replaceAll('.', '').trim();
  if (!KNOWN_SELLERS.has(seller)) return null;
  return seller === MASTER_SELLER ? 'CH' : sellerToslug[seller].toUpperCase();
}

export const getShopCountry = (shop) => (!shop?.slug || shop.slug === 'CHDE' ? 'CH' : shop.slug);
