// main.ts — entrypoint. The grader runs `node /bot/main.ts`.
// Strategy logic lives in strategy.ts; the SDK shim is vendored
// from the competition kit at vendor/makefun-bot.ts.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy } from './strategy.ts';

await runBot(createStrategy());
