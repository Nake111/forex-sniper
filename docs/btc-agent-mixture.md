# BTCUSD agent-mixture research observer

This branch is the input branch for `.github/workflows/btcusd-branch-live.yml`.
That workflow checks out `Btcusd`, so this branch-specific observer is wired into
its `src/index.js` report writer.

The design adapts the Mixture-of-Agents pattern from
[awesome-llm-apps](https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/starter_ai_agents/mixture_of_agents):
separate strategy specialists produce explicit outputs, then a coordinator
reports agreement and disagreement without silently averaging conflicts away.

Current specialists are the existing SMC/legacy strategy, Donchian breakout,
combined multi-factor engine, and M5/M15/H1 technical panels. They share candle
inputs, so they are not statistically independent. No cloud LLM provider or
new API key is added to this older BTC branch.

The mixture is research-only with zero signal weight. It cannot change the
combined signal, approve a trade, bypass freshness/entry/risk checks, or place
orders. The existing combined signal remains authoritative.
