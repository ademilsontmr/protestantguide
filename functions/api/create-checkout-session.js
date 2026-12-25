import { quizProduct } from "../_shared/quizProduct.js";

const SITE = "https://protestantguide.com";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

export async function onRequestPost(context) {
  try {
    const secret = context.env && context.env.STRIPE_SECRET_KEY;
    if (!secret) {
      return json({ error: "STRIPE_SECRET_KEY is not configured for this deployment." }, 500);
    }

    const body = await context.request.json().catch(() => ({}));
    const { priceId, productId } = quizProduct(context.env);

    const params = new URLSearchParams();
    params.set("mode", "payment");
    // The site is in English only; without this Stripe follows the browser language.
    params.set("locale", "en");
    params.set("line_items[0][quantity]", "1");
    params.set("line_items[0][price]", priceId);
    params.set("cancel_url", `${SITE}/checkout`);
    params.set("metadata[site]", SITE);
    params.set("metadata[product_id]", productId);

    if (body.email && String(body.email).includes("@")) {
      params.set("customer_email", String(body.email).trim());
    }
    if (body.quizSessionId) {
      params.set("client_reference_id", String(body.quizSessionId).slice(0, 200));
    }

    const successUrl = `${SITE}/payment-success?session_id={CHECKOUT_SESSION_ID}`;
    const encoded =
      params.toString() +
      `&success_url=${encodeURIComponent(successUrl).replace("%7BCHECKOUT_SESSION_ID%7D", "{CHECKOUT_SESSION_ID}")}`;

    const stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secret}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: encoded,
    });

    const data = await stripeRes.json();
    if (!stripeRes.ok || !data.url) {
      const message = (data.error && data.error.message) || "Could not start Stripe checkout.";
      // 424, not 502: Cloudflare replaces the body of a 502 with its own error page.
      return json({ error: message }, 424);
    }

    return json({ url: data.url });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Checkout function failed.";
    return json({ error: message }, 500);
  }
}
