/** Stripe catalog — Protestant Faith Assessment (SmartX Digital / Protestant Guide). */
export const STRIPE_FAITH_QUIZ = {
  productId: import.meta.env.VITE_STRIPE_PRODUCT_ID ?? "prod_Vij9E0T8eRYEI9",
  priceId: import.meta.env.VITE_STRIPE_PRICE_ID ?? "price_1UhHhfQVTLesvEF7YiwZ3hHk",
  publishableKey: import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY ?? "",
  amountUsd: 15.9,
  currency: "usd" as const,
  name: "Protestant Guide - Personalized Spiritual Growth (Full Results)",
  description:
    "Personalized Protestant faith profile: biblical knowledge, Christian beliefs, and spiritual growth—with full quiz results and PDF guide.",
};

export const QUIZ_PRODUCT_KEY = "protestant_faith_test";
export const QUIZ_TEST_TYPE = "protestant_faith";

/** Paths used in Stripe Payment Link after-completion and cancel URLs (Dashboard). */
export const STRIPE_POST_PAYMENT_PATH = "/payment-success";
export const STRIPE_CHECKOUT_CANCEL_PATH = "/checkout";

/** Stripe Payment Link — set After payment → Redirect to absoluteUrl(STRIPE_POST_PAYMENT_PATH). */
export const STRIPE_PAYMENT_LINK_URL =
  import.meta.env.VITE_STRIPE_PAYMENT_LINK_URL ?? "";

export function buildStripePaymentLink(customerEmail?: string): string {
  if (!STRIPE_PAYMENT_LINK_URL) {
    throw new Error(
      "Set VITE_STRIPE_PAYMENT_LINK_URL in .env (Stripe → Payment Links → your link URL)."
    );
  }
  const url = new URL(STRIPE_PAYMENT_LINK_URL);
  if (customerEmail) {
    url.searchParams.set("prefilled_email", customerEmail);
  }
  return url.toString();
}
