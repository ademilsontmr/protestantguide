// GET /api/donate -> creates a Stripe Checkout Session for the donation price
// (customer chooses the amount) and redirects the donor to Stripe.
const SITE = "https://protestantguide.com";
const DEFAULT_PRODUCT_ID = "prod_VijHEENR20RMnm";
const DEFAULT_PRICE_ID = "price_1UhHoyQVTLesvEF7FqDhlRwm";

export async function onRequestGet(context) {
  const env = context.env || {};
  const fallback = `${SITE}/donate/`;
  const secret = env.STRIPE_SECRET_KEY;
  if (!secret) return Response.redirect(fallback, 303);

  const params = new URLSearchParams();
  params.set("mode", "payment");
  // The site is in English only; without this Stripe follows the browser language.
  params.set("locale", "en");
  params.set("line_items[0][quantity]", "1");
  params.set("line_items[0][price]", env.STRIPE_DONATION_PRICE_ID || DEFAULT_PRICE_ID);
  params.set("submit_type", "donate");
  params.set("cancel_url", fallback);
  params.set("metadata[site]", SITE);
  params.set("metadata[product_id]", env.STRIPE_DONATION_PRODUCT_ID || DEFAULT_PRODUCT_ID);
  params.set("metadata[kind]", "donation");
  const successUrl = `${SITE}/donate/?thanks=1`;
  const body = `${params.toString()}&success_url=${encodeURIComponent(successUrl)}`;

  try {
    const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secret}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body,
    });
    const data = await res.json();
    if (!res.ok || !data.url) return Response.redirect(fallback, 303);
    return new Response(null, {
      status: 303,
      headers: { Location: data.url, "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
    });
  } catch {
    return Response.redirect(fallback, 303);
  }
}
