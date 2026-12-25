const DEFAULT_PRODUCT_ID = "prod_Vij9E0T8eRYEI9";
const DEFAULT_PRICE_ID = "price_1UhHhfQVTLesvEF7YiwZ3hHk";

/** Stripe IDs of the paid quiz. Server-side only: never take them from the request. */
export function quizProduct(env) {
  return {
    priceId: (env && env.STRIPE_PRICE_ID) || DEFAULT_PRICE_ID,
    productId: (env && env.STRIPE_PRODUCT_ID) || DEFAULT_PRODUCT_ID,
  };
}
