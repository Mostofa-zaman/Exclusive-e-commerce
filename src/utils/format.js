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

/** Map promotional sidebar labels to catalog category slugs. */
const CATEGORY_ALIASES = {
  "woman-s-fashion": "womens-dresses",
  "women-s-fashion": "womens-dresses",
  "men-s-fashion": "mens-shirts",
  electronics: "smartphones",
  "home-lifestyle": "furniture",
  medicine: "skin-care",
  "sports-outdoor": "sports-accessories",
  "baby-s-toys": "groceries",
  "groceries-pets": "groceries",
  "health-beauty": "skin-care",
};

export const normalizeCategory = (value = "") => {
  const slug = slugify(value);
  return CATEGORY_ALIASES[slug] || slug;
};

export const calculateOrderTotals = (items) => {
  const subtotal = items.reduce((sum, item) => {
    const product = item.product || item;
    return sum + getDiscountedPrice(product) * (item.quantity || 1);
  }, 0);
  const shipping =
    items.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  return {
    subtotal,
    shipping,
    total: subtotal + shipping,
    savings: items.reduce((sum, item) => {
      const product = item.product || item;
      return (
        sum +
        ((Number(product?.price) || 0) - getDiscountedPrice(product)) *
          (item.quantity || 1)
      );
    }, 0),
  };
};
