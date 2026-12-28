const finite = Number.isFinite;

export function evaluateBtcReferenceQuality(snapshot, {
  now = Date.now(),
  maxAgeMs = 30_000,
  maxBookDeviationPct = 0.20,
  maxSpreadPct = 0.05,
  maxVenueDeviationPct = 0.35
} = {}) {
  const blockers = [];
  if (!snapshot || typeof snapshot !== "object") {
    return { ok: false, status: "UNAVAILABLE", blockers: ["Reference market snapshot unavailable"], metrics: {} };
  }

  const generatedAt = Date.parse(snapshot.generatedAt ?? "");
  const ageMs = Number.isFinite(generatedAt) ? now - generatedAt : Infinity;
  if (!finite(ageMs) || ageMs < 0 || ageMs > maxAgeMs) {
    blockers.push("Reference market snapshot is stale or has an invalid timestamp");
  }

  const last = Number(snapshot.lastPrice);
  const bid = Number(snapshot.bid);
  const ask = Number(snapshot.ask);
  const spread = ask - bid;
  if (![last, bid, ask].every(finite) || last <= 0 || bid <= 0 || ask <= 0 || bid > ask) {
    blockers.push("Binance reference price or bid/ask is invalid");
  }

  const spreadPct = finite(last) && last > 0 && finite(spread) ? spread / last * 100 : null;
  if (spreadPct !== null && spreadPct > maxSpreadPct) {
    blockers.push("Binance bid/ask spread exceeds the reference-quality limit");
  }

  const bookMid = finite(bid) && finite(ask) ? (bid + ask) / 2 : NaN;
  const bookDeviationPct = finite(bookMid) && finite(last) && last > 0
    ? Math.abs(bookMid - last) / last * 100 : null;
  if (bookDeviationPct !== null && bookDeviationPct > maxBookDeviationPct) {
    blockers.push("Binance last price diverges too far from the live bid/ask midpoint");
  }

  const venuePrice = Number(snapshot.coinbaseBtcUsd?.price);
  let venueDeviationPct = null;
  if (!snapshot.coinbaseBtcUsd || !finite(venuePrice) || venuePrice <= 0) {
    blockers.push("Coinbase cross-exchange reference is unavailable");
  }
  if (finite(venuePrice) && venuePrice > 0 && finite(last) && last > 0) {
    venueDeviationPct = Math.abs(venuePrice - last) / last * 100;
    if (venueDeviationPct > maxVenueDeviationPct) {
      blockers.push("Binance and Coinbase BTC reference prices diverge beyond the safety threshold");
    }
  }

  const coinbaseTime = Date.parse(snapshot.coinbaseBtcUsd?.time ?? "");
  const coinbaseAgeMs = Number.isFinite(coinbaseTime) ? now - coinbaseTime : null;
  if (snapshot.coinbaseBtcUsd && (!finite(coinbaseAgeMs) || coinbaseAgeMs < 0 || coinbaseAgeMs > maxAgeMs * 2)) {
    blockers.push("Coinbase cross-check is stale or has an invalid timestamp");
  }

  return {
    ok: blockers.length === 0,
    status: blockers.length === 0 ? "PASSED" : "BLOCKED",
    blockers,
    metrics: {
      snapshotAgeMs: finite(ageMs) ? ageMs : null,
      spread,
      spreadPct,
      bookDeviationPct,
      venueDeviationPct,
      coinbaseAgeMs,
      maxAgeMs,
      maxBookDeviationPct,
      maxSpreadPct,
      maxVenueDeviationPct
    }
  };
}
