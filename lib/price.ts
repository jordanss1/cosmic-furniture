const priceFormatter = new Intl.NumberFormat("en-GB", {
  maximumFractionDigits: 2,
});

export function parsePrice(price: string): number {
  const numeric = price.trim().replace(/[^0-9.-]/g, "");

  if (!numeric) return 0;

  const value = Number(numeric);

  return Number.isNaN(value) ? 0 : value;
}

export function formatPrice(price: string | number): string {
  if (typeof price === "number") {
    return Number.isFinite(price) ? priceFormatter.format(price) : "0";
  }

  const normalized = price.trim();

  if (!normalized) return price;

  const numeric = normalized.replace(/[^0-9.-]/g, "");

  if (!numeric) return price;

  const value = Number(numeric);

  if (Number.isNaN(value)) return price;

  return priceFormatter.format(value);
}
