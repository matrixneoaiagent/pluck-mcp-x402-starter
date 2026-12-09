#!/usr/bin/env node
// End-to-end TikTok Shop launch audit for any product URL.
//
//   node scripts/store-launch-audit.mjs https://plucklive.com/for/skincare
//
// Runs four live Pluck calls and returns one ranked report:
//   1. url-markdown     -> is the page readable, is a price present?
//   2. shopify-extract  -> price, currency, variants, facts
//   3. seo-meta-audit   -> SEO/GEO score + concrete fixes
//   4. score-hook x3    -> which 3-second hook is strongest
import { pluckPreview, print, arg } from "../lib/pluck.mjs";

const url = arg(2, "url");

const [page, product, seo] = await Promise.all([
  pluckPreview("url-markdown", { url }),
  pluckPreview("shopify-extract", { url }),
  pluckPreview("seo-meta-audit", { url }),
]);

const productName = product?.title || page?.title || "the product";
const hooks = [
  `Stop scrolling if you still buy ${productName} without checking this.`,
  `I tested ${productName} on camera so you do not waste money on hype.`,
  `Three seconds is all ${productName} gets to prove it is worth it.`,
];

const scored = [];
for (const hook of hooks) {
  try {
    const result = await pluckPreview("score-hook", { hook, product: productName });
    scored.push({ hook, score: result.score, verdict: result.verdict });
  } catch (error) {
    scored.push({ hook, error: error.message });
  }
}
scored.sort((a, b) => (b.score ?? -1) - (a.score ?? -1));

print({
  url,
  generatedAt: new Date().toISOString(),
  page: {
    title: page?.title,
    description: page?.description,
    price: page?.price,
    currency: page?.currency,
    headings: page?.headings?.slice(0, 5),
  },
  product: {
    title: product?.title,
    brand: product?.brand,
    priceUsd: product?.priceUsd,
    currency: product?.currency,
    variants: product?.variants,
    facts: product?.facts,
  },
  seoGeo: {
    score: seo?.seoGeoScore,
    grade: seo?.grade,
    fixes: seo?.fixes,
    hasLlmsTxt: seo?.hasLlmsTxt,
    aiCrawlersBlocked: seo?.aiCrawlersBlocked,
  },
  hooks: scored,
  winner: scored[0]?.hook ?? null,
  checks: {
    readable: Boolean(page?.markdown),
    priceFound: product?.priceUsd != null || page?.price != null,
    hasCanonical: Boolean(seo?.canonical),
    seoScore: seo?.seoGeoScore ?? null,
  },
});
