const side = value => value === "BUY" || value === "BULLISH" ? "BUY"
  : value === "SELL" || value === "BEARISH" ? "SELL" : "HOLD";

function panel(name, votes, details = {}) {
  const normalized = votes.map(side);
  const buy = normalized.filter(v => v === "BUY").length;
  const sell = normalized.filter(v => v === "SELL").length;
  const hold = normalized.length - buy - sell;
  return {
    name, sampleSize: normalized.length, buy, sell, hold,
    direction: buy > sell && buy > 0 ? "BUY" : sell > buy && sell > 0 ? "SELL" : null,
    evidence: details
  };
}

/**
 * BTCUSD Mixture-of-Agents-style research observer.
 * Independent strategy families are reported side-by-side; no weighted vote
 * can replace the existing combined engine or trade approval.
 */
export function buildBtcAgentMixture({
  legacySignal = "HOLD", donchianSignal = "HOLD", combinedSignal = "HOLD",
  results = {}, freshness = {}, onlineMarket = null, plan = null
} = {}) {
  const frames = ["M5", "M15", "H1"].map(tf => {
    const frame = results[tf] ?? {};
    const bull = Number(frame.bullishVotes ?? 0);
    const bear = Number(frame.bearishVotes ?? 0);
    return panel(tf + "_technical_specialist",
      [bull > bear ? "BUY" : bear > bull ? "SELL" : "HOLD"],
      { bullishVotes: bull, bearishVotes: bear, close: frame.close ?? null,
        ema20: frame.ema20 ?? null, ema50: frame.ema50 ?? null,
        ema200: frame.ema200 ?? null, rsi14: frame.rsi14 ?? null,
        macd: frame.macd ?? null, macdSignal: frame.macdSignal ?? null,
        bos: frame.structure?.bos ?? null, sweep: frame.structure?.liquiditySweep ?? null }
    );
  });
  const panels = [
    panel("legacy_smc_strategy", [legacySignal], { source: "evaluateSignal" }),
    panel("donchian_breakout_strategy", [donchianSignal], { source: "evaluateDonchianSignal" }),
    panel("combined_multi_factor_strategy", [combinedSignal], { source: "evaluateCombinedSignal" }),
    ...frames
  ];
  const active = panels.filter(p => p.direction);
  const buy = active.filter(p => p.direction === "BUY").length;
  const sell = active.filter(p => p.direction === "SELL").length;
  const unique = [...new Set(active.map(p => p.direction))];
  const status = unique.length > 1 ? "CONFLICT"
    : active.length >= 2 ? "MULTI_PANEL_AGREEMENT"
      : active.length === 1 ? "SINGLE_PANEL_ONLY" : "NO_DIRECTIONAL_CONSENSUS";
  const missingChecks = [];
  if (freshness.ok !== true) missingChecks.push(...(freshness.reasons ?? ["Candle freshness not verified"]));
  if (!onlineMarket) missingChecks.push("Online market snapshot unavailable");
  return {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    market: "BTCUSD",
    mode: "PAPER_RESEARCH_ONLY",
    source: "Local deterministic strategy specialists; no new LLM provider or API key",
    panels,
    mixture: {
      status,
      researchDirection: unique.length === 1 ? unique[0] : null,
      buyPanels: buy, sellPanels: sell,
      agreementRatio: active.length ? Number((Math.max(buy, sell) / active.length).toFixed(3)) : null,
      disagreement: unique.length > 1 ? active.map(p => ({ panel: p.name, direction: p.direction })) : []
    },
    independentContext: {
      freshness: { ok: freshness.ok === true, reasons: freshness.reasons ?? [] },
      onlineMarketAvailable: Boolean(onlineMarket),
      planAvailable: Boolean(plan)
    },
    limitations: [
      "Strategy panels share the same candle inputs and are not statistically independent.",
      "Agreement is not a probability, profitability estimate, or trade approval.",
      "Unavailable market context or stale candles are exposed, never treated as positive evidence."
    ],
    safety: {
      signalWeight: 0,
      canChangeCandidate: false,
      canApproveTrade: false,
      canPlaceOrders: false,
      finalAuthority: "EXISTING_COMBINED_SIGNAL_AND_TRADE_PLAN_GATES"
    },
    blockers: missingChecks
  };
}
