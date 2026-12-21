/**
 * Campbell K9s — GA4 Measurement Protocol proxy (Cloudflare Pages Function)
 *
 * Route:
 *   POST /api/track
 *   Body: { event: "begin_checkout" | "purchase" | "club_signup", ...params }
 *
 * Sends server-side GA4 events so conversions do not depend on GTM container
 * changes. Requires:
 *   GA4_API_SECRET       — Measurement Protocol API secret for the web stream
 *   GA4_MEASUREMENT_ID   — optional; defaults to G-DF93Y2YJV9
 *
 * Without GA4_API_SECRET this endpoint returns 202 with { skipped: true } and
 * does not fail the user action.
 */

const DEFAULT_MEASUREMENT_ID = "G-DF93Y2YJV9";
const ALLOWED_EVENTS = new Set(["begin_checkout", "purchase", "club_signup"]);

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

function cleanString(value, maxLength = 120) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function cleanNumber(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : fallback;
}

function cleanCurrency(value) {
  const currency = cleanString(value, 3).toUpperCase();
  return /^[A-Z]{3}$/.test(currency) ? currency : "USD";
}

function cleanItems(value) {
  if (!Array.isArray(value)) return [];
  return value
    .slice(0, 20)
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const name = cleanString(item.item_name, 120);
      if (!name) return null;
      return {
        item_id: cleanString(item.item_id, 120),
        item_name: name,
        quantity: Math.max(1, Math.min(99, Math.floor(cleanNumber(item.quantity, 1)))),
        price: cleanNumber(item.price, 0),
      };
    })
    .filter(Boolean);
}

function sanitizeEvent(event, body) {
  if (event === "begin_checkout" || event === "purchase") {
    const params = {
      currency: cleanCurrency(body.currency),
      value: cleanNumber(body.value, 0),
      items: cleanItems(body.items),
    };
    if (event === "purchase") {
      params.transaction_id = cleanString(body.transaction_id, 128);
    }
    return params;
  }

  if (event === "club_signup") {
    return {
      transaction_id: cleanString(body.transaction_id, 128),
      value: cleanNumber(body.value, 29),
      currency: cleanCurrency(body.currency),
      plan: cleanString(body.plan, 80) || "Clearer Dogs Club",
      engagement_time_msec: 1,
    };
  }

  return null;
}

function clientIdFromRequest(request) {
  const cookie = request.headers.get("cookie") || "";
  const match = cookie.match(/(?:^|;\s*)_ga=GA\d+\.\d+\.(\d+\.\d+)/);
  if (match?.[1]) return match[1];
  return crypto.randomUUID();
}

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid JSON body" }, 400);
  }

  const event = typeof body?.event === "string" ? body.event : "";
  if (!ALLOWED_EVENTS.has(event)) {
    return json({ error: "Unsupported event" }, 400);
  }

  const params = sanitizeEvent(event, body || {});
  if (!params) return json({ error: "Invalid event parameters" }, 400);

  if (event === "purchase" && !params.transaction_id) {
    return json({ error: "transaction_id is required" }, 400);
  }
  if (event === "club_signup" && !params.transaction_id) {
    return json({ error: "transaction_id is required" }, 400);
  }

  const secret = env?.GA4_API_SECRET;
  if (!secret) {
    // Endpoint is safe to deploy before the secret is configured.
    return json({ ok: false, skipped: true }, 202);
  }

  const measurementId =
    cleanString(env?.GA4_MEASUREMENT_ID, 32) || DEFAULT_MEASUREMENT_ID;
  const endpoint = `https://www.google-analytics.com/mp/collect?measurement_id=${encodeURIComponent(
    measurementId
  )}&api_secret=${encodeURIComponent(secret)}`;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        client_id: clientIdFromRequest(request),
        events: [{ name: event, params }],
      }),
    });
    return json({ ok: response.ok }, response.ok ? 202 : 502);
  } catch {
    return json({ ok: false }, 502);
  }
}
