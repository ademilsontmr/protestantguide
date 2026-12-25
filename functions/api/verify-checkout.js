import { quizProduct } from "../_shared/quizProduct.js";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

export async function onRequestGet(context) {
  try {
    const secret = context.env && context.env.STRIPE_SECRET_KEY;
    if (!secret) {
      return json({ paid: false, error: "STRIPE_SECRET_KEY is not configured for this deployment." }, 500);
    }

    const sessionId = new URL(context.request.url).searchParams.get("session_id") || "";
    if (!sessionId.startsWith("cs_")) {
      return json({ paid: false, error: "Missing checkout session." }, 400);
    }

    const stripeRes = await fetch(
      `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}?expand[]=line_items`,
      { headers: { Authorization: `Bearer ${secret}` } }
    );
    const data = await stripeRes.json();
    if (!stripeRes.ok) {
      // 424, not 502: Cloudflare replaces the body of a 502 with its own error page.
      return json({ paid: false, error: (data.error && data.error.message) || "Could not verify payment." }, 424);
    }

    // The product check also accepts sessions paid before a price change.
    const { priceId, productId } = quizProduct(context.env);
    const items = (data.line_items && data.line_items.data) || [];
    const isQuiz = items.some(({ price }) => price && (price.id === priceId || price.product === productId));
    if (!isQuiz) {
      return json({ paid: false, error: "This payment is not for the faith quiz." });
    }

    // status "complete" is not enough: delayed payment methods complete checkout before the money arrives.
    const paid = data.payment_status === "paid" || data.payment_status === "no_payment_required";
    if (!paid && data.status === "complete") {
      return json({ paid: false, error: "Your payment is still processing. Please check again later; there is no need to pay again." });
    }
    return json({ paid });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Verify function failed.";
    return json({ paid: false, error: message }, 500);
  }
}
