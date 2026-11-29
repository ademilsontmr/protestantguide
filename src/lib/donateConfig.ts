/** Secure donation checkout URLs (Stripe Checkout via /api/donate + PayPal). */
/** Server route that opens a Stripe Checkout for price_1UhHoyQVTLesvEF7FqDhlRwm (donor picks the amount). */
export const DONATE_STRIPE_URL =
  import.meta.env.VITE_DONATE_STRIPE_URL ??
  "/api/donate";

export const DONATE_PAYPAL_URL =
  import.meta.env.VITE_DONATE_PAYPAL_URL ??
  "https://www.paypal.com/ncp/payment/N6Q4HHHM6UESW";
