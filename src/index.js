const PLACE_ID = "ChIJbY6osJ8noY8Rmst2t4ZMqGQ";
const TTL = 86400;
const cacheKey = new Request(`https://soda-kachi-cache.invalid/api/reviews/${PLACE_ID}`);

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": `public, max-age=${TTL}`, "access-control-allow-origin": "*", ...headers } });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/reviews") {
      if (request.method !== "GET") return json({ error: "Method not allowed" }, 405, { allow: "GET" });
      const cache = caches.default;
      const cached = await cache.match(cacheKey);
      if (cached) return cached;
      if (!env.GOOGLE_PLACES_API_KEY) return json({ reviews: [], rating: null, userRatingCount: null, source: "fallback" }, 503, { "cache-control": "no-store" });
      try {
        const upstream = await fetch(`https://places.googleapis.com/v1/places/${PLACE_ID}?languageCode=es`, { headers: { "X-Goog-Api-Key": env.GOOGLE_PLACES_API_KEY, "X-Goog-FieldMask": "rating,userRatingCount,reviews" } });
        if (!upstream.ok) return json({ reviews: [], rating: null, userRatingCount: null }, 502, { "cache-control": "no-store" });
        const place = await upstream.json();
        const data = { rating: place.rating ?? null, userRatingCount: place.userRatingCount ?? null, reviews: (place.reviews || []).map((r) => ({ author: r.authorAttribution?.displayName || "Cliente de Google", rating: r.rating || 0, text: r.text?.text || r.originalText?.text || "", relativeTime: r.relativePublishTimeDescription || "", googleMapsUri: r.googleMapsUri || "https://maps.app.goo.gl/WiMUB1LMQCdTKudz8" })).filter((r) => r.text) };
        const response = json(data); await cache.put(cacheKey, response.clone()); return response;
      } catch { return json({ reviews: [], rating: null, userRatingCount: null }, 502, { "cache-control": "no-store" }); }
    }
    return env.ASSETS.fetch(request);
  }
};
