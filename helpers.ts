// helpers.ts — small pure helpers shared by the strategy.
// Every function here is deterministic and side-effect free; the bot
// passes plain numbers in and reads plain numbers out.

export interface FlowTrade {
  slot: number;
  buy: boolean;
  sol: number;
}

// Net SOL that flowed through one curve during the last `width` slots.
// Trades are stored oldest-first, so walk from the newest trade backwards
// and stop as soon as the tape falls out of the window.
export function windowNetFlow(trades: readonly FlowTrade[], now: number, width: number): number {
  const cutoff = now - width;
  let running = 0;
  for (let idx = trades.length - 1; idx >= 0; idx -= 1) {
    const rec = trades[idx]!;
    if (rec.slot <= cutoff) break;
    running += rec.buy ? rec.sol : -rec.sol;
  }
  return running;
}

// Spot price of one curve token, quoted in SOL per token.
// Returns zero for an empty token reserve instead of dividing by zero;
// callers treat a zero price as "no usable quote".
export function curvePrice(virtualQuoteReserves: number, virtualTokenReserves: number): number {
  if (virtualTokenReserves <= 0) return 0;
  return virtualQuoteReserves / virtualTokenReserves;
}

// Estimated SOL received for selling `tokensOwned` into the curve,
// after the bonding-curve fee and the flat transaction fee.
// The curve payout follows the constant-product rule: the seller gets
// tokensOwned / (virtualTokens + tokensOwned) of the quote reserve.
export function estimateSellSol(
  tokensOwned: number,
  virtualQuoteReserves: number,
  virtualTokenReserves: number,
  curveFeeRate: number,
  txFeeSol: number,
): number {
  if (tokensOwned <= 0 || virtualTokenReserves <= 0) return -txFeeSol;
  const payoutLamports = (tokensOwned * virtualQuoteReserves) / (virtualTokenReserves + tokensOwned);
  return (payoutLamports / 1e9) * (1 - curveFeeRate) - txFeeSol;
}

// Largest single-wallet buy total inside a per-user SOL map.
// Used as a concentration check: compare the result against a caller
// supplied share of total buy volume to reject one-wallet pumps.
export function largestBuyerSol(byUser: ReadonlyMap<string, number>): number {
  let largest = 0;
  for (const amount of byUser.values()) {
    if (amount > largest) largest = amount;
  }
  return largest;
}

// Clamp a desired buy size by every bound that applies at once:
// the reserve-based cap, the per-order chunk cap, the remaining
// exposure room and the free cash after fees. Zero means "do not buy".
export function clampBuySol(
  wantSol: number,
  reserveCapSol: number,
  chunkCapSol: number,
  exposureRoomSol: number,
  freeAfterFeeSol: number,
  minSol: number,
): number {
  let sized = Math.min(wantSol, reserveCapSol, chunkCapSol);
  sized = Math.min(sized, exposureRoomSol, freeAfterFeeSol);
  if (sized < minSol) return 0;
  return sized;
}

// Fraction of the replay window that has elapsed in block time,
// clamped to the unit interval. Drives the guardrail probe pacing:
// targets scale linearly with this fraction.
export function paceFraction(elapsedSecs: number, fullWindowSecs: number): number {
  if (fullWindowSecs <= 0) return 1;
  const ratio = elapsedSecs / fullWindowSecs;
  if (ratio < 0) return 0;
  if (ratio > 1) return 1;
  return ratio;
}
