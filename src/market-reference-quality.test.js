import test from "node:test";
import assert from "node:assert/strict";
import { evaluateBtcReferenceQuality } from "./market-reference-quality.js";

const snapshot = (now) => ({
  generatedAt: new Date(now - 1000).toISOString(),
  lastPrice: 50000,
  bid: 49999,
  ask: 50001,
  coinbaseBtcUsd: {
    price: 50010,
    time: new Date(now - 1500).toISOString()
  }
});

test("accepts a fresh, internally consistent cross-exchange reference snapshot", () => {
  const now = Date.now();
  const result = evaluateBtcReferenceQuality(snapshot(now), { now });
  assert.equal(result.ok, true);
  assert.equal(result.status, "PASSED");
  assert.equal(result.blockers.length, 0);
});

test("blocks stale reference snapshots", () => {
  const now = Date.now();
  const data = snapshot(now);
  data.generatedAt = new Date(now - 60_000).toISOString();
  const result = evaluateBtcReferenceQuality(data, { now });
  assert.equal(result.ok, false);
  assert.ok(result.blockers.some(item => item.includes("stale")));
});

test("blocks invalid or crossed bid/ask", () => {
  const now = Date.now();
  const data = snapshot(now);
  data.bid = 50002;
  const result = evaluateBtcReferenceQuality(data, { now });
  assert.equal(result.ok, false);
  assert.ok(result.blockers.includes("Binance reference price or bid/ask is invalid"));
});

test("blocks excessive Binance versus Coinbase price divergence", () => {
  const now = Date.now();
  const data = snapshot(now);
  data.coinbaseBtcUsd.price = 50300;
  const result = evaluateBtcReferenceQuality(data, { now });
  assert.equal(result.ok, false);
  assert.ok(result.blockers.some(item => item.includes("diverge beyond")));
});

test("blocks an invalid or unusually wide Binance book midpoint", () => {
  const now = Date.now();
  const data = snapshot(now);
  data.bid = 49800;
  data.ask = 50200;
  const result = evaluateBtcReferenceQuality(data, { now });
  assert.equal(result.ok, false);
  assert.ok(result.blockers.some(item => item.includes("spread exceeds")));
});

test("missing snapshot fails closed", () => {
  const result = evaluateBtcReferenceQuality(null);
  assert.equal(result.ok, false);
  assert.equal(result.status, "UNAVAILABLE");
});

test("blocks missing Coinbase cross-exchange reference", () => {
  const now = Date.now();
  const data = snapshot(now);
  data.coinbaseBtcUsd = null;
  const result = evaluateBtcReferenceQuality(data, { now });
  assert.equal(result.ok, false);
  assert.ok(result.blockers.includes("Coinbase cross-exchange reference is unavailable"));
});
