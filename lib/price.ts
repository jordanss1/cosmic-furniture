const priceFormatter = new Intl.NumberFormat("en-GB", {
  maximumFractionDigits: 2,
});

export function formatPrice(price: string): string {
  const normalized = price.trim();

  if (!normalized) return price;

  const numeric = normalized.replace(/[^0-9.-]/g, "");

  if (!numeric) return price;

  const value = Number(numeric);

  if (Number.isNaN(value)) return price;

  return priceFormatter.format(value);
}
