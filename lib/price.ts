/** Formats cents the way the design does: 4998 becomes "$49,98". */
export function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(2).replace(".", ",")}`;
}
