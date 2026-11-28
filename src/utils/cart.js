export const CART_STORAGE_KEY = 'morrow-bakehouse-cart-v1';
export const MAX_CART_QUANTITY = 99;

export function normalizeCartQuantity(quantity) {
  const parsedQuantity = Math.floor(Number(quantity));
  if (!Number.isFinite(parsedQuantity)) return 1;
  return Math.min(MAX_CART_QUANTITY, Math.max(1, parsedQuantity));
}

export function isUnavailableProduct(product) {
  if (!product || product.available === false) return true;
  const availability = String(product.availability ?? '').trim().toLocaleLowerCase('en-NG');
  return /\b(?:sold[\s-]*out|unavailable|out[\s-]+of[\s-]+stock|not[\s-]+available)\b/.test(availability);
}

export function sanitizeCartItems(items) {
  if (!Array.isArray(items)) return [];

  const lines = [];
  const lineIndexes = new Map();

  for (const item of items) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue;

    const id = String(item.id ?? '').trim();
    const name = typeof item.name === 'string' ? item.name.trim() : '';
    const price = Number(item.price);
    const quantity = Number(item.quantity);
    const cartLineId = String(item.cartLineId ?? id).trim();

    if (!id || !name || !cartLineId || !Number.isFinite(price) || price < 0 || !Number.isFinite(quantity) || quantity < 1) continue;

    const normalizedLine = {
      ...item,
      id,
      name,
      price,
      cartLineId,
      quantity: normalizeCartQuantity(quantity),
    };
    const existingIndex = lineIndexes.get(cartLineId);

    if (existingIndex === undefined) {
      lineIndexes.set(cartLineId, lines.length);
      lines.push(normalizedLine);
    } else {
      const existingLine = lines[existingIndex];
      lines[existingIndex] = {
        ...existingLine,
        quantity: normalizeCartQuantity(existingLine.quantity + normalizedLine.quantity),
      };
    }
  }

  return lines;
}

export function calculateCartTotals(items) {
  return (items ?? []).reduce(
    (totals, item) => ({
      itemCount: totals.itemCount + item.quantity,
      subtotal: totals.subtotal + item.price * item.quantity,
    }),
    { itemCount: 0, subtotal: 0 },
  );
}

export function readStoredCart() {
  if (typeof window === 'undefined') return [];

  try {
    const storedItems = window.localStorage.getItem(CART_STORAGE_KEY);
    return storedItems ? sanitizeCartItems(JSON.parse(storedItems)) : [];
  } catch {
    return [];
  }
}
