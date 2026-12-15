// w2-velocity: deterministic pump.fun paper bot (agent-fun/replay/v2).
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and the
// SDK shim is vendor/makefun-bot.ts (vendored from the kit SDK).
// DEFAULT_PARAMS now point at the slow hold (6000 slots): on the dev window
// that single change moved the sim mean from +0.11 to +2.44 SOL.

import { runBot } from './vendor/makefun-bot.ts';
import { SLOW_PARAMS } from './strategy_slow.ts';
import { createStrategy } from './strategy.ts';

await runBot(createStrategy(SLOW_PARAMS));
