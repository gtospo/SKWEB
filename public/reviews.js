const host = document.querySelector("[data-reviews]");
const mapsUrl = "https://maps.app.goo.gl/WiMUB1LMQCdTKudz8";
const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const initials = (name) => String(name || "Cliente").trim().split(/\s+/).slice(0, 2).map((part) => part[0] || "").join("").toUpperCase();
function render(reviews) {
  if (!host) return;
  const items = (Array.isArray(reviews) ? reviews : []).filter((r) => r && r.author && r.text);
  if (!items.length) { host.innerHTML = '<p class="review-empty">Aún no hay reseñas disponibles aquí. <a href="' + mapsUrl + '" target="_blank" rel="noopener noreferrer">Ver opiniones en Google Maps</a>.</p>'; return; }
  const cards = items.map((r) => `<article class="review-card"><span class="review-avatar" aria-hidden="true">${esc(initials(r.author))}</span><h3>${esc(r.author)}</h3><p class="review-stars" aria-label="${esc(r.rating)} de 5 estrellas">${"★".repeat(Math.max(0, Math.min(5, Number(r.rating) || 0)))}</p><p class="review-text">${esc(r.text)}</p><time>${esc(r.relativeTime || "")}</time><a href="${mapsUrl}" target="_blank" rel="noopener noreferrer">Ver en Google Maps</a></article>`).join("");
  host.innerHTML = `<div class="review-marquee"><div class="review-group">${cards}</div><div class="review-group" aria-hidden="true">${cards}</div></div>`;
}
async function loadReviews() {
  if (!host) return;
  try { const response = await fetch("/api/reviews", { headers: { Accept: "application/json" } }); if (!response.ok) throw new Error("Reviews unavailable"); const data = await response.json(); render(data.reviews); }
  catch { try { const response = await fetch("/reviews-fallback.json"); render((await response.json()).reviews); } catch { render([]); } }
}
loadReviews();
