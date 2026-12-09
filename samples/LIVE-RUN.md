# Live run — 2026-12-09

All output below was captured from real calls to `https://plucklive.com` on
2026-12-09 between 07:53 and 07:54 UTC, using the free `/api/v1/*` preview rail.
The full JSON responses are the files in this directory.

## 1. End-to-end launch audit

```
$ node scripts/store-launch-audit.mjs https://plucklive.com/for/skincare
{
  "url": "https://plucklive.com/for/skincare",
  "generatedAt": "2026-12-09T07:53:07.550Z",
  "page": {
    "title": "Pluck for Skincare & Serums | Interactive AI TikTok Shop Host",
```

Selected fields from the same response:

```
"product": { "brand": "Plucklive", "priceUsd": 29, "currency": "USD" }
"seoGeo":  { "score": 86, "grade": "B", "hasLlmsTxt": true }
"winner":  "Stop scrolling if you still buy Pluck for Skincare & Serums..."
```

## 2. URL to Markdown

```
$ node scripts/url-to-markdown.mjs https://plucklive.com/for/skincare
{
  "url": "https://plucklive.com/for/skincare",
  "title": "Pluck for Skincare & Serums | Interactive AI TikTok Shop Host",
  "description": "24/7 AI video hosts that answer skincare ingredient questions live...",
```

## 3. Shopify / ecommerce extract

```
$ node scripts/shopify-extract.mjs https://plucklive.com/for/skincare
{
  "sourceUrl": "https://plucklive.com/for/skincare",
  "title": "Pluck for Skincare & Serums | Interactive AI TikTok Shop Host",
  "brand": "Plucklive",
  "priceUsd": 29,
```

## 4. SEO / GEO audit

```
$ node scripts/seo-geo-audit.mjs https://plucklive.com
{
  "url": "https://plucklive.com/",
  "seoGeoScore": 68,
  "grade": "C",
  "hasLlmsTxt": true,
```

## 5. TikTok hook scorer

```
$ node scripts/tiktok-hook-scorer.mjs matcha "Stop buying bitter brown matcha and try this ceremonial whisk instead."
{
  "score": 1.82,
  "verdict": "strong",
  "engine": "gemini-decision-1",
  "latencyMs": 249
}
```

## 6. MCP server handshake + tool catalog

```
$ node scripts/mcp-tools.mjs
{
  "endpoint": "https://plucklive.com/api/mcp",
  "server": { "name": "pluck-mcp", "version": "1.2.0" },
  "toolCount": 16,
```

Tool names returned: `extract_url_markdown`, `detect_store_tech_stack`,
`classify_buyer_intent`, `audit_seo_geo_meta`, `verify_email`,
`inspect_domain_intel`, `inspect_github_repo`, `extract_reddit_thread`,
`extract_shopify_product`, `check_tiktok_compliance`, `score_tiktok_hook`,
`generate_tiktok_script`, `generate_objection_replies`, `audit_product_url`,
`ask_product_host`, `list_live_drops`.
