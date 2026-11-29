export function formatBDT(amount: number): string {
  return `৳${amount.toLocaleString('en-US')}`;
}

export function getOpenLibraryCover(isbn: string): string {
  const cleanIsbn = isbn.replace(/[^0-9Xx]/g, '');
  if (!cleanIsbn) return '';
  return `https://covers.openlibrary.org/b/isbn/${cleanIsbn}-L.jpg?default=false`;
}

export function calculateDeliveryCharge(
  subtotal: number,
  hasFreeDeliveryBook: boolean,
  division: string
): number {
  if (subtotal === 0) return 0;
  if (hasFreeDeliveryBook || subtotal >= 1200) return 0;
  if (division === 'ঢাকা') return 50;
  return 90;
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trim()}...`;
}
