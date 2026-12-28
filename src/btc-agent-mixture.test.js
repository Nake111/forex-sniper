import test from "node:test";
import assert from "node:assert/strict";
import { buildBtcAgentMixture } from "./btc-agent-mixture.js";

test("reports agreement but cannot approve or change the candidate", () => {
  const result = buildBtcAgentMixture({
    legacySignal: "BUY", donchianSignal: "BUY", combinedSignal: "BUY",
    results: { M5: { bullishVotes: 4, bearishVotes: 1 }, M15: { bullishVotes: 3, bearishVotes: 1 }, H1: { bullishVotes: 3, bearishVotes: 0 } },
    freshness: { ok: true, reasons: [] }, onlineMarket: { source: "public-feed" }, plan: { entry: 50000 }
  });
  assert.equal(result.mixture.status, "MULTI_PANEL_AGREEMENT");
  assert.equal(result.mixture.researchDirection, "BUY");
  assert.equal(result.safety.signalWeight, 0);
  assert.equal(result.safety.canChangeCandidate, false);
  assert.equal(result.safety.canApproveTrade, false);
  assert.equal(result.safety.canPlaceOrders, false);
});

test("exposes conflicting strategies", () => {
  const result = buildBtcAgentMixture({ legacySignal: "BUY", donchianSignal: "SELL", combinedSignal: "HOLD" });
  assert.equal(result.mixture.status, "CONFLICT");
  assert.equal(result.mixture.researchDirection, null);
  assert.equal(result.mixture.disagreement.length, 2);
});

test("stale or unavailable data is reported, not converted to directional consensus", () => {
  const result = buildBtcAgentMixture({ freshness: { ok: false, reasons: ["M5 stale"] }, onlineMarket: null });
  assert.equal(result.mixture.status, "NO_DIRECTIONAL_CONSENSUS");
  assert.deepEqual(result.blockers, ["M5 stale", "Online market snapshot unavailable"]);
});
