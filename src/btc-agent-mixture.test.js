import test from "node:test";
import assert from "node:assert/strict";
import { buildBtcAgentMixture } from "./btc-agent-mixture.js";

const alignedInput = () => ({
  candidate: "BUY",
  deterministicAgents: { agents: [{ name: "trend", direction: "BUY" }, { name: "flow", direction: "BUY" }, { name: "risk", direction: "BUY" }] },
  llm: { status: "COMPLETE", agents: [{ role: "technical", direction: "BUY" }, { role: "risk", direction: "BUY" }] },
  externalAgents: { agents: [{ name: "smc", direction: "BUY" }] },
  quantDesk: { chief: { status: "RESEARCH_COORDINATED", specialistCount: 7, blockedRoles: [] }, safety: { canApproveTrade: false } },
  marketReview: { approved: true, direction: "BUY", blockers: [] },
  btcSignalQuality: { approved: true, direction: "BUY", blockers: [] },
  generatedAt: "2026-12-28T08:00:00.000Z"
});

test("reports validated research confluence only after separate market and BTC quality checks pass", () => {
  const result = buildBtcAgentMixture(alignedInput());
  assert.equal(result.mixture.status, "VALIDATED_RESEARCH_CONFLUENCE");
  assert.equal(result.mixture.panelDirection, "BUY");
  assert.equal(result.mixture.validatedResearchDirection, "BUY");
  assert.equal(result.mixture.panelAgreementRatio, 1);
  assert.equal(result.safety.signalWeight, 0);
  assert.equal(result.safety.canChangeCandidate, false);
  assert.equal(result.safety.canApproveTrade, false);
  assert.equal(result.safety.canPlaceOrders, false);
});

test("panel agreement is explicitly unverified when independent market checks fail", () => {
  const input = alignedInput();
  input.marketReview.approved = false;
  input.btcSignalQuality.approved = false;
  const result = buildBtcAgentMixture(input);
  assert.equal(result.mixture.status, "PANEL_CONFLUENCE_UNVERIFIED");
  assert.equal(result.mixture.panelDirection, "BUY");
  assert.equal(result.mixture.validatedResearchDirection, null);
  assert.equal(result.mixture.missingIndependentChecks.length, 2);
});

test("exposes cross-family disagreement instead of averaging it away", () => {
  const result = buildBtcAgentMixture({
    deterministicAgents: { agents: [{ direction: "BUY" }] },
    llm: { status: "COMPLETE", agents: [{ direction: "SELL" }] },
    externalAgents: { agents: [{ direction: "BUY" }] }
  });
  assert.equal(result.mixture.status, "CONFLICT");
  assert.equal(result.mixture.panelDirection, null);
  assert.equal(result.mixture.disagreement.length, 3);
});

test("missing and HOLD-only panels never become directional consensus", () => {
  const result = buildBtcAgentMixture({
    deterministicAgents: { agents: [{ direction: "HOLD" }] },
    llm: { status: "TIMEOUT", agents: [] },
    externalAgents: { agents: [] }
  });
  assert.equal(result.mixture.status, "NO_DIRECTIONAL_CONSENSUS");
  assert.equal(result.mixture.panelDirection, null);
  assert.equal(result.sourcePanels[1].status, "TIMEOUT");
});

test("normalizes market direction but does not approve unknown BTC quality", () => {
  const result = buildBtcAgentMixture({
    deterministicAgents: { agents: [{ direction: "BUY" }] },
    llm: { status: "COMPLETE", agents: [{ direction: "BUY" }] },
    externalAgents: { agents: [{ direction: "BUY" }] },
    marketReview: { approved: true, direction: "BULLISH" }
  });
  assert.equal(result.independentChecks.marketIntelligence.direction, "BUY");
  assert.equal(result.independentChecks.btcSignalQuality.status, "UNAVAILABLE");
  assert.equal(result.mixture.validatedResearchDirection, null);
  assert.equal(result.safety.canChangeCandidate, false);
});

test("warns that reviewer families can share candle inputs", () => {
  const result = buildBtcAgentMixture(alignedInput());
  assert.match(result.evidenceLineage.independenceWarning, /not equivalent to independent market-data confirmation/);
  assert.equal(result.evidenceLineage.separateValidation.length, 6);
});
