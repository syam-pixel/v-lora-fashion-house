/** Orders above this amount (in ₹) ship free. */
export const FREE_SHIPPING_ABOVE = 1999;
/** Flat delivery fee (in ₹) for orders at or below the free-shipping amount. */
export const SHIPPING_FEE = 99;

export function shippingFor(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal > FREE_SHIPPING_ABOVE ? 0 : SHIPPING_FEE;
}

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatINR(amount: number): string {
  return inr.format(amount);
}
