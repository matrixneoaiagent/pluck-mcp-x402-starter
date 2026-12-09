#!/usr/bin/env node
// Score one 3-second TikTok Shop hook (0-3 retention scale).
// usage: node scripts/tiktok-hook-scorer.mjs <product> ["hook text"]
import { pluckPreview, print, arg } from "../lib/pluck.mjs";

const product = arg(2, "product");
const hook = process.argv[3] || `Stop scrolling if you still buy ${product} without checking this.`;
print(await pluckPreview("score-hook", { hook, product }));
