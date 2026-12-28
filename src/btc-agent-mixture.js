const VALID = new Set(["BUY", "SELL", "HOLD"]);
const directional = value => value === "BUY" || value === "SELL";
const normalize = value => value === "BULLISH" ? "BUY" : value === "BEARISH" ? "SELL" : VALID.has(value) ? value : "HOLD";

function summarizePanel(name, agents, status = "AVAILABLE") {
  const rows = Array.isArray(agents) ? agents : [];
  if (!rows.length) return { name, status: status === "AVAILABLE" ? "UNAVAILABLE" : status, sampleSize: 0, buy: 0, sell: 0, hold: 0, direction: null, evidence: [] };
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
 * Mixture-of-agents inspired BTC research aggregator.
 * It compares independent source families, exposes disagreement and missing
 * panels, and is deliberately unable to vote, approve, or change the signal.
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
  const mixtureStatus = directions.length > 1 ? "CONFLICT"
    : directionalFamilies.length >= 2 ? "CROSS_PANEL_AGREEMENT"
      : directionalFamilies.length === 1 ? "SINGLE_PANEL_ONLY"
        : "NO_DIRECTIONAL_CONSENSUS";

  const result = {
    schemaVersion: 1,
    generatedAt,
    market: "BTCUSD",
    mode: "PAPER_RESEARCH_ONLY",
    candidate: normalize(candidate),
    sourcePanels: families,
    mixture: {
      status: mixtureStatus,
      researchDirection: directions.length === 1 ? directions[0] : null,
      availablePanels: families.filter(panel => panel.sampleSize > 0).length,
      directionalPanels: directionalFamilies.length,
      agreementRatio: directionalFamilies.length
        ? Number((directionalFamilies.filter(panel => panel.direction === directions[0]).length / directionalFamilies.length).toFixed(3))
        : null,
      disagreement: directions.length > 1
        ? directionalFamilies.map(panel => ({ panel: panel.name, direction: panel.direction })) : []
    },
    independentChecks: {
      marketIntelligence: {
        status: marketReview?.approved === true ? "APPROVED_FOR_REVIEW" : "NOT_APPROVED",
        direction: normalize(marketReview?.direction),
        blockers: (marketReview?.blockers ?? []).slice(0, 8).map(String)
      },
      btcSignalQuality: {
        status: btcSignalQuality?.approved === true ? "PASSED" : btcSignalQuality ? "BLOCKED" : "UNAVAILABLE",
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
      "Panel agreement is descriptive, not a probability or profitability estimate.",
      "A panel with HOLD or missing output is not counted as directional agreement.",
      "Cloud or external-agent failure never creates a BUY or SELL.",
      "Order-flow, quote freshness, spread, calendar, entry trigger, OOS and risk gates remain independent."
    ],
    safety: {
      signalWeight: 0,
      canChangeCandidate: false,
      canApproveTrade: false,
      canPlaceOrders: false,
      finalAuthority: "EXISTING_FOREX_SNIPER_APPROVAL_CHAIN"
    }
  };
  return result;
}
