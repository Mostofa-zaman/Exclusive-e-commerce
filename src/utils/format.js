import calculateDiscount from "@/utils/calculateDiscount";

export const FREE_SHIPPING_THRESHOLD = 140;
export const SHIPPING_FEE = 10;

export const formatPrice = (value) => `$${(Number(value) || 0).toFixed(2)}`;

export const getDiscountedPrice = (product) =>
  calculateDiscount(product?.price, product?.discountPercentage);

export const slugify = (value = "") =>
  String(value)
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const calculateOrderTotals = (items) => {
  const subtotal = items.reduce(
    (sum, item) => sum + getDiscountedPrice(item.product) * item.quantity,
    0
  );
  const shipping =
    items.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  return {
    subtotal,
    shipping,
    total: subtotal + shipping,
    savings: items.reduce(
      (sum, item) =>
        sum + ((item.product?.price || 0) - getDiscountedPrice(item.product)) * item.quantity,
      0
    ),
  };
};
