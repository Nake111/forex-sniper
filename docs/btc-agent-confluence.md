# BTCUSD correlation-aware agent confluence

The BTCUSD report compares the existing local specialist, Gemini and external
strategy-research panels. These panels can reuse the same closed candles and
market snapshot, so their agreement is descriptive and is not treated as three
independent market samples or as a probability.

The report now distinguishes:
- `CONFLICT`: directional reviewer families disagree.
- `PARTIAL_PANEL_DIRECTION`: fewer than all three families return the same direction.
- `PANEL_CONFLUENCE_UNVERIFIED`: all reviewer families align, but independent market or BTC quality checks have not passed.
- `VALIDATED_RESEARCH_CONFLUENCE`: all reviewer families align and the market-intelligence review plus BTC signal-quality gate approve the same direction.

Even the last state is not a trade approval. Existing quote freshness, spread/ATR,
Coinbase short-term tape, spot/futures CVD, funding/open interest, M5 entry,
minimum 1:2 R:R, out-of-sample and forward-paper gates remain authoritative.
The module has zero signal weight and cannot change the candidate or place orders.
