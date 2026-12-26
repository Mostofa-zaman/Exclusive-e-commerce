/**
 * Calculate the discounted price for a product.
 * Pure utility (not a React hook) so it can be used anywhere.
 */
export default function calculateDiscount(originalPrice = 0, discountPercentage = 0) {
  const price = Number(originalPrice) || 0;
  const discount = Number(discountPercentage) || 0;
  return price - (price * discount) / 100;
}
