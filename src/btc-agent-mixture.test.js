import test from "node:test";
import assert from "node:assert/strict";
import { buildBtcAgentMixture } from "./btc-agent-mixture.js";

test("reports cross-panel agreement without granting approval authority", () => {
  const result = buildBtcAgentMixture({
    candidate: "BUY",
    deterministicAgents: { agents: [{ name: "trend", direction: "BUY" }, { name: "flow", direction: "BUY" }, { name: "risk", direction: "HOLD" }] },
    llm: { status: "COMPLETE", agents: [{ role: "technical", direction: "BUY" }, { role: "risk", direction: "BUY" }] },
    externalAgents: { agents: [{ name: "smc", direction: "BUY" }] },
    quantDesk: { chief: { status: "RESEARCH_COORDINATED", specialistCount: 7, blockedRoles: [] }, safety: { canApproveTrade: false } },
    marketReview: { approved: true, direction: "BUY", blockers: [] },
    btcSignalQuality: { approved: true, blockers: [] },
    generatedAt: "2026-12-28T08:00:00.000Z"
  });
  assert.equal(result.mixture.status, "CROSS_PANEL_AGREEMENT");
  assert.equal(result.mixture.researchDirection, "BUY");
  assert.equal(result.safety.signalWeight, 0);
  assert.equal(result.safety.canApproveTrade, false);
  assert.equal(result.safety.canPlaceOrders, false);
});

test("exposes cross-family disagreement instead of averaging it away", () => {
  const result = buildBtcAgentMixture({
    deterministicAgents: { agents: [{ direction: "BUY" }] },
    llm: { status: "COMPLETE", agents: [{ direction: "SELL" }] }
  });
  assert.equal(result.mixture.status, "CONFLICT");
  assert.equal(result.mixture.researchDirection, null);
  assert.equal(result.mixture.disagreement.length, 2);
});

test("missing and HOLD-only panels never become directional consensus", () => {
  const result = buildBtcAgentMixture({
    deterministicAgents: { agents: [{ direction: "HOLD" }] },
    llm: { status: "TIMEOUT", agents: [] },
    externalAgents: { agents: [] }
  });
  assert.equal(result.mixture.status, "NO_DIRECTIONAL_CONSENSUS");
  assert.equal(result.mixture.researchDirection, null);
  assert.equal(result.sourcePanels[1].status, "TIMEOUT");
});

test("normalizes market-intelligence direction and fails safe on unknown data", () => {
  const result = buildBtcAgentMixture({ marketReview: { direction: "BULLISH" } });
  assert.equal(result.independentChecks.marketIntelligence.direction, "BUY");
  assert.equal(result.independentChecks.btcSignalQuality.status, "UNAVAILABLE");
  assert.equal(result.safety.canChangeCandidate, false);
});
