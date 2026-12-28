import test from "node:test";
import assert from "node:assert/strict";
import { buildBtcAgentMixture } from "./btc-agent-mixture.js";

function context(direction = "BUY") {
  const bull = direction === "BUY";
  const votes = bull ? { bullishVotes: 4, bearishVotes: 1 } : { bullishVotes: 1, bearishVotes: 4 };
  return {
    M5: votes, M15: votes, H1: votes
  };
}

test("requires strategy, M15/H1 and M5 layers to align", () => {
  const result = buildBtcAgentMixture({
    legacySignal: "BUY", donchianSignal: "BUY", combinedSignal: "BUY",
    results: context("BUY"), freshness: { ok: true, reasons: [] },
    referenceQuality: { ok: true, blockers: [] }, onlineMarket: { source: "public-feed" },
    plan: { entry: 50000 }
  });
  assert.equal(result.mixture.status, "THREE_LAYER_CONFLUENCE");
  assert.equal(result.mixture.researchDirection, "BUY");
  assert.equal(result.mixture.correlatedStrategyPanels, 3);
  assert.equal(result.safety.signalWeight, 0);
  assert.equal(result.safety.canChangeCandidate, false);
  assert.equal(result.safety.canApproveTrade, false);
  assert.equal(result.safety.canPlaceOrders, false);
});

test("does not mistake correlated strategy votes for independent agreement", () => {
  const result = buildBtcAgentMixture({
    legacySignal: "BUY", donchianSignal: "BUY", combinedSignal: "BUY",
    results: { M5: { bullishVotes: 4, bearishVotes: 1 }, M15: { bullishVotes: 4, bearishVotes: 1 }, H1: { bullishVotes: 1, bearishVotes: 4 } }
  });
  assert.equal(result.mixture.status, "CONFLICT");
  assert.equal(result.mixture.researchDirection, null);
  assert.ok(result.blockers.some(item => item.includes("M15 and H1")));
});

test("M5 is timing only and cannot override bearish higher-timeframe context", () => {
  const result = buildBtcAgentMixture({
    legacySignal: "SELL", donchianSignal: "SELL", combinedSignal: "SELL",
    results: {
      M5: { bullishVotes: 4, bearishVotes: 0 },
      M15: { bullishVotes: 1, bearishVotes: 4 },
      H1: { bullishVotes: 0, bearishVotes: 4 }
    }
  });
  assert.equal(result.mixture.status, "CONFLICT");
  assert.equal(result.mixture.researchDirection, null);
});

test("missing freshness or reference quality is explicitly blocked", () => {
  const result = buildBtcAgentMixture({
    legacySignal: "BUY", donchianSignal: "BUY", combinedSignal: "BUY",
    results: context("BUY"), freshness: { ok: false, reasons: ["M5 stale"] },
    referenceQuality: { ok: false, blockers: ["Reference snapshot stale"] }
  });
  assert.equal(result.mixture.status, "BLOCKED_BY_DATA_QUALITY");
  assert.equal(result.mixture.researchDirection, null);
  assert.deepEqual(result.blockers, ["M5 stale", "Reference snapshot stale"]);
});
