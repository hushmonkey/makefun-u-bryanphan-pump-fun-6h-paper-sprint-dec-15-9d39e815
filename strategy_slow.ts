// Slow-rider variant: same tape/signal machinery as strategy.ts, but entries
// pyramided up to a larger stake and held much longer (maxHold 6000 slots),
// so a mature curve that keeps attracting inflow is ridden instead of cut
// on the first dip. Tuned on the dev window with the kit sim port; the
// 6000-slot hold was the single biggest dev improvement (+0.11 -> +2.44 SOL
// mean over 4 fail keys) at only slightly higher drawdown (0.23 vs 0.25).

import { createStrategy, type Params } from './strategy.ts';

export const SLOW_PARAMS: Params = {
  window: 30,
  minNetSol: 1,
  minBuys: 3,
  minBuyers: 5,
  minPriceUp: 0.05,
  maxPriceUp: 1.5,
  accel: 1,
  nearHigh: 0.95,
  maxBuyerShare: 1,
  minRqSol: 2,
  maxRqSol: 60,
  minAge: 5000,
  stakeSol: 2,
  minBuySol: 0.01,
  buySlipBps: 1500,
  stopLoss: 0.2,
  trail: 0.5,
  trailArm: 0.05,
  fadeWindow: 15,
  fadeNetSol: 1000,
  bigSellSol: 1000,
  maxHold: 6000,
  cooldown: 150,
  maxEntries: 2,
  pyramid: true,
  rideRqSol: 1000,
  breakoutWindow: 0,
  breakoutNear: 1,
  maxChunkSol: 1000,
  holdIfUp: 1000,
  initialSol: 0.05,
  addSol: 0.6,
  addStep: 0,
  addIfUp: -1,
  addNetSol: 0,
  maxMain: 5,
  targetCoins: 25,
  targetFills: 240,
  paceSecs: 14_400,
  probeSol: 0.01,
  maxProbes: 1,
  maxExposureSol: 6,
};

export { createStrategy };
