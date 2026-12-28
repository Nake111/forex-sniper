const side = value => value === "BUY" || value === "BULLISH" ? "BUY"
  : value === "SELL" || value === "BEARISH" ? "SELL" : "HOLD";

function summarize(name, values, evidence = {}) {
  const normalized = values.map(side);
  const buy = normalized.filter(value => value === "BUY").length;
  const sell = normalized.filter(value => value === "SELL").length;
  const direction = buy > sell && buy > 0 ? "BUY" : sell > buy && sell > 0 ? "SELL" : null;
  return { name, sampleSize: normalized.length, buy, sell, hold: normalized.length - buy - sell, direction, evidence };
}

/**
 * Correlation-aware BTC research summary. Strategy implementations and
 * timeframes reuse the same underlying candles; they are grouped into layers,
 * never presented as statistically independent votes or trade approval.
 */
export function buildBtcAgentMixture({
  legacySignal = "HOLD", donchianSignal = "HOLD", combinedSignal = "HOLD",
  results = {}, freshness = {}, referenceQuality = null, onlineMarket = null, plan = null
} = {}) {
  const strategy = summarize("correlated_strategy_family",
    [legacySignal, donchianSignal, combinedSignal],
    { members: ["legacy_smc", "donchian", "combined"], correlation: "HIGH_SHARED_CANDLE_INPUTS" });

  const m15 = results.M15 ?? {};
  const h1 = results.H1 ?? {};
  const m5 = results.M5 ?? {};
  const timeframeSide = frame => {
    const bull = Number(frame.bullishVotes ?? 0);
    const bear = Number(frame.bearishVotes ?? 0);
    return bull > bear ? "BUY" : bear > bull ? "SELL" : "HOLD";
  };
  const m15Side = timeframeSide(m15);
  const h1Side = timeframeSide(h1);
  const htf = summarize("higher_timeframe_context", [m15Side, h1Side], {
    members: ["M15", "H1"], rule: "M15 and H1 must agree", correlation: "SHARED_MARKET_CANDLES"
  });
  const entry = summarize("entry_timeframe_context", [timeframeSide(m5)], {
    members: ["M5"], role: "timing_only_not_trend_authority"
  });

  const conflicts = [];
  if (strategy.direction && htf.direction && strategy.direction !== htf.direction) {
    conflicts.push("Strategy-family direction conflicts with M15/H1 context");
  }
  if (m15Side && h1Side && m15Side !== h1Side) {
    conflicts.push("M15 and H1 timeframe directions conflict");
  }
  if (htf.direction && entry.direction && htf.direction !== entry.direction) {
    conflicts.push("M5 entry timing conflicts with higher-timeframe direction");
  }
  if (strategy.direction && entry.direction && strategy.direction !== entry.direction) {
    conflicts.push("M5 entry timing conflicts with strategy-family direction");
  }

  const allAligned = strategy.direction && htf.direction &&
    strategy.direction === htf.direction &&
    entry.direction === htf.direction && conflicts.length === 0;
  const dataBlocked = freshness.ok !== true || referenceQuality?.ok !== true;
  const status = conflicts.length ? "CONFLICT"
    : dataBlocked ? "BLOCKED_BY_DATA_QUALITY"
      : allAligned ? "THREE_LAYER_CONFLUENCE"
        : "INSUFFICIENT_LAYER_ALIGNMENT";

  const blockers = [
    ...(freshness.ok === true ? [] : freshness.reasons ?? ["Candle freshness not verified"]),
    ...(referenceQuality?.ok === true ? [] : referenceQuality?.blockers ?? ["Reference market quality not verified"]),
    ...conflicts
  ];

  return {
    schemaVersion: 2,
    generatedAt: new Date().toISOString(),
    market: "BTCUSD",
    mode: "PAPER_RESEARCH_ONLY",
    source: "Existing deterministic strategy and timeframe analyses",
    layers: { strategyFamily: strategy, higherTimeframe: htf, entryTiming: entry },
    mixture: {
      status,
      researchDirection: allAligned && !dataBlocked ? strategy.direction : null,
      correlatedStrategyPanels: 3,
      directionalLayerCount: [strategy, htf, entry].filter(layer => layer.direction).length,
      conflicts
    },
    independentContext: {
      freshness: { ok: freshness.ok === true, reasons: freshness.reasons ?? [] },
      referenceQuality: referenceQuality ?? { ok: false, status: "UNAVAILABLE", blockers: ["Reference quality check unavailable"] },
      onlineMarketAvailable: Boolean(onlineMarket),
      planAvailable: Boolean(plan)
    },
    limitations: [
      "Strategy panels share the same candle inputs and are correlated, not independent votes.",
      "M5/M15/H1 are nested timeframes from the same venue and are not independent samples.",
      "Three-layer confluence is descriptive, not a probability, profitability estimate, or trade approval.",
      "Only the combined signal and independent execution/risk gates can determine paper-trade approval."
    ],
    blockers,
    safety: {
      signalWeight: 0,
      canChangeCandidate: false,
      canApproveTrade: false,
      canPlaceOrders: false,
      finalAuthority: "EXISTING_COMBINED_SIGNAL_AND_TRADE_PLAN_GATES"
    }
  };
}
