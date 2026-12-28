const VALID = new Set(["BUY", "SELL", "HOLD"]);
const directional = value => value === "BUY" || value === "SELL";
const normalize = value => value === "BULLISH" ? "BUY" : value === "BEARISH" ? "SELL" : VALID.has(value) ? value : "HOLD";

function summarizePanel(name, agents, status = "AVAILABLE") {
  const rows = Array.isArray(agents) ? agents : [];
  if (!rows.length) return {
    name, status: status === "AVAILABLE" ? "UNAVAILABLE" : status,
    sampleSize: 0, buy: 0, sell: 0, hold: 0, direction: null, evidence: []
  };
  const votes = rows.map(agent => normalize(agent?.direction ?? agent?.vote ?? agent?.decision));
  const buy = votes.filter(value => value === "BUY").length;
  const sell = votes.filter(value => value === "SELL").length;
  const hold = votes.filter(value => value === "HOLD").length;
  const direction = buy > sell && buy > 0 ? "BUY" : sell > buy && sell > 0 ? "SELL" : null;
  return {
    name, status, sampleSize: rows.length, buy, sell, hold, direction,
    evidence: rows.slice(0, 8).map(agent => ({
      role: String(agent?.name ?? agent?.role ?? "specialist").slice(0, 80),
      direction: normalize(agent?.direction ?? agent?.vote ?? agent?.decision),
      evidence: Array.isArray(agent?.evidence) ? agent.evidence.slice(0, 2).map(item => String(item).slice(0, 160))
        : String(agent?.detail ?? agent?.reason ?? "").slice(0, 160)
    }))
  };
}

/**
 * Correlation-aware reviewer coordinator for BTCUSD.
 * Reviewer families are compared descriptively, not treated as independent
 * market samples. Independent market/quote/order-flow gates remain authoritative.
 */
export function buildBtcAgentMixture({
  candidate = "HOLD", deterministicAgents = {}, llm = {}, externalAgents = {},
  quantDesk = {}, marketReview = {}, btcSignalQuality = null,
  generatedAt = new Date().toISOString()
} = {}) {
  const localPanel = summarizePanel("local_deterministic_specialists", deterministicAgents.agents);
  const cloudPanel = summarizePanel("cloud_llm_specialists", llm.agents,
    llm.status === "COMPLETE" ? "COMPLETE" : llm.status ?? "UNAVAILABLE");
  const externalPanel = summarizePanel("external_strategy_agents", externalAgents.agents,
    externalAgents.agents?.length ? "AVAILABLE" : "UNAVAILABLE");

  const families = [localPanel, cloudPanel, externalPanel];
  const directionalFamilies = families.filter(panel => directional(panel.direction));
  const directions = [...new Set(directionalFamilies.map(panel => panel.direction))];
  const panelConsensus = directionalFamilies.length === families.length && directions.length === 1;
  const panelDirection = panelConsensus ? directions[0] : null;

  const marketDirection = normalize(marketReview?.direction);
  const marketReviewAligned = marketReview?.approved === true &&
    directional(marketDirection) && marketDirection === panelDirection;
  const btcQualityPassed = btcSignalQuality?.approved === true &&
    (btcSignalQuality.direction == null || normalize(btcSignalQuality.direction) === panelDirection);
  const missingIndependentChecks = [];
  if (!marketReviewAligned) missingIndependentChecks.push("Independent market-intelligence review did not approve the same direction");
  if (!btcQualityPassed) missingIndependentChecks.push("BTC quote, order-flow, entry and risk-quality gate did not pass");

  const status = directions.length > 1 ? "CONFLICT"
    : panelConsensus && marketReviewAligned && btcQualityPassed ? "VALIDATED_RESEARCH_CONFLUENCE"
      : panelConsensus ? "PANEL_CONFLUENCE_UNVERIFIED"
        : directionalFamilies.length ? "PARTIAL_PANEL_DIRECTION"
          : "NO_DIRECTIONAL_CONSENSUS";

  return {
    schemaVersion: 2,
    generatedAt,
    market: "BTCUSD",
    mode: "PAPER_RESEARCH_ONLY",
    candidate: normalize(candidate),
    sourcePanels: families,
    mixture: {
      status,
      panelDirection,
      validatedResearchDirection: status === "VALIDATED_RESEARCH_CONFLUENCE" ? panelDirection : null,
      availablePanels: families.filter(panel => panel.sampleSize > 0).length,
      directionalPanels: directionalFamilies.length,
      panelAgreementRatio: directionalFamilies.length
        ? Number((directionalFamilies.filter(panel => panel.direction === directions[0]).length / directionalFamilies.length).toFixed(3))
        : null,
      disagreement: directions.length > 1
        ? directionalFamilies.map(panel => ({ panel: panel.name, direction: panel.direction })) : [],
      missingIndependentChecks
    },
    evidenceLineage: {
      reviewerFamilies: families.map(panel => panel.name),
      sharedMarketInputs: "Reviewers may reuse the same closed candles, indicators and market snapshot.",
      independenceWarning: "Reviewer agreement is not equivalent to independent market-data confirmation or independent statistical samples.",
      separateValidation: ["market-intelligence quote/context review", "BTC spot/futures order flow", "executable bid/ask and spread", "M5 entry trigger", "minimum 1:2 risk/reward", "out-of-sample and paper-performance gates"]
    },
    independentChecks: {
      marketIntelligence: {
        status: marketReviewAligned ? "APPROVED_SAME_DIRECTION" : "NOT_APPROVED",
        direction: marketDirection,
        blockers: (marketReview?.blockers ?? []).slice(0, 8).map(String)
      },
      btcSignalQuality: {
        status: btcQualityPassed ? "PASSED" : btcSignalQuality ? "BLOCKED" : "UNAVAILABLE",
        blockers: (btcSignalQuality?.blockers ?? []).slice(0, 8).map(String)
      },
      quantDesk: {
        status: quantDesk?.chief?.status ?? "UNAVAILABLE",
        specialistCount: Number.isFinite(quantDesk?.chief?.specialistCount) ? quantDesk.chief.specialistCount : 0,
        blockedRoles: (quantDesk?.chief?.blockedRoles ?? []).slice(0, 8),
        authority: quantDesk?.safety?.canApproveTrade === true ? "INVALID_CONFIGURATION" : "RESEARCH_ONLY"
      }
    },
    limitations: [
      "Panel agreement is descriptive, not a probability, confidence percentage, or profitability estimate.",
      "Reviewer families can share candle data and therefore are not assumed statistically independent.",
      "A panel timeout or missing output never counts as directional agreement.",
      "Only the existing Forex Sniper approval chain can approve a paper signal; this observer cannot change its candidate."
    ],
    safety: {
      signalWeight: 0,
      canChangeCandidate: false,
      canApproveTrade: false,
      canPlaceOrders: false,
      finalAuthority: "EXISTING_FOREX_SNIPER_APPROVAL_CHAIN"
    }
  };
}
