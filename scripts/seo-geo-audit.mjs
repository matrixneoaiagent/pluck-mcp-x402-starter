#!/usr/bin/env node
// Technical SEO + AI/GEO readiness audit (0-100 score, robots.txt, llms.txt).
import { pluckPreview, print, arg } from "../lib/pluck.mjs";

const url = arg(2, "url");
print(await pluckPreview("seo-meta-audit", { url }));
