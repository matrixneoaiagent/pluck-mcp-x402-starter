# Pluck MCP + x402 Ecommerce / TikTok Shop Agent Starter

Minimal, dependency-free Node.js starter for [Pluck](https://plucklive.com) — the
AI shopping-host API with a hosted MCP server and x402 pay-per-call ecommerce
endpoints. It turns any product URL into structured commerce data, a technical
SEO/GEO audit, and ranked 3-second TikTok Shop hooks in one command.

- Free preview rail: `https://plucklive.com/api/v1/*`
- Paid rail (x402 v2, Base USDC / Tempo MPP): `https://plucklive.com/api/x402/*`
- Hosted MCP server: `https://plucklive.com/api/mcp`
- Product page: <https://plucklive.com> · agents: <https://plucklive.com/agents>

> Built as an open-source example for a Pluck Taskmarket bounty.

## Requirements

Node.js 20+ (uses the built-in `fetch`, no npm dependencies).

## Quick start

```bash
git clone <this repo> pluck-mcp-x402-starter
cd pluck-mcp-x402-starter
node scripts/store-launch-audit.mjs https://plucklive.com/for/skincare
```

That single command runs four live Pluck calls and prints one JSON report:
readable page + headings, extracted product/price, SEO/GEO score with fixes,
and three scored TikTok hooks ranked best-first.

```
$ node scripts/store-launch-audit.mjs https://plucklive.com/for/skincare
  "title": "Pluck for Skincare & Serums | Interactive AI TikTok Shop Host",
  "priceUsd": 29,
  "score": 86,
```

Full captured output: [`samples/store-launch-audit.json`](samples/store-launch-audit.json).

## Connect the official Pluck MCP server

Claude Code, one line:

```bash
claude mcp add --transport http pluck https://plucklive.com/api/mcp
```

Claude Desktop / Cursor / Codex (`mcp/claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "pluck": {
      "url": "https://plucklive.com/api/mcp"
    }
  }
}
```

Verify the server and list its 16 tools without any key:

```bash
node scripts/mcp-tools.mjs
```

```
"server": { "name": "pluck-mcp", "version": "1.2.0" }
"toolCount": 16
```

Captured output: [`samples/mcp-tools.json`](samples/mcp-tools.json).

## Individual scripts

| Command | Live endpoint | What it returns |
|---|---|---|
| `node scripts/url-to-markdown.mjs <url>` | `/api/v1/url-markdown` | Clean Markdown, title, headings, price, links, JSON-LD |
| `node scripts/shopify-extract.mjs <url>` | `/api/v1/shopify-extract` | Price, currency, variants, stock, images, facts |
| `node scripts/seo-geo-audit.mjs <url>` | `/api/v1/seo-meta-audit` | 0–100 SEO/GEO score, robots.txt/llms.txt checks, fixes |
| `node scripts/tiktok-hook-scorer.mjs <product> [hook]` | `/api/v1/score-hook` | 0–3 retention score, verdict, per-score probabilities |
| `node scripts/store-launch-audit.mjs <url>` | all of the above | One combined launch report |
| `node scripts/mcp-tools.mjs` | `/api/mcp` | MCP handshake + tool catalog |

Every script prints the raw JSON Pluck returned, so it composes with `jq`,
another agent, or a queue worker.

## Free preview vs paid x402 rail

`lib/pluck.mjs` exposes two functions:

```js
import { pluckPreview, pluckPaid } from "./lib/pluck.mjs";

const audit = await pluckPreview("seo-meta-audit", { url: "https://plucklive.com" });
const pack  = await pluckPaid("product-pack", { url: "https://plucklive.com/for/skincare" });
```

- `pluckPreview()` hits the free `/api/v1/*` preview endpoints used by Pluck's
  public web tools. No key, no payment.
- `pluckPaid()` hits `/api/x402/*`. Without an `x-pluck-key` header these answer
  HTTP `402` with a machine-readable x402 v2 challenge (price, asset, `payTo`,
  network). The client throws `PaymentRequiredError` carrying that challenge
  instead of paying silently — your agent decides whether to sign a USDC
  transfer on Base (`eip155:8453`) or pay over Tempo MPP.

Set a Pluck Pro key to unlock all 16 paid endpoints:

```bash
export PLUCK_API_KEY="xpk_..."   # https://plucklive.com/agents ($5 one-time)
```

```bash
# inspect the live 402 challenge without paying
curl -i "https://plucklive.com/api/x402/shopify-extract?url=https%3A%2F%2Fplucklive.com%2Ffor%2Fskincare"
```

Paid endpoint examples: `url-markdown` ($0.002), `shopify-extract` ($0.005),
`seo-meta-audit` ($0.005), `score-hook` ($0.01), `product-pack` ($0.05).
The free preview rail covers the same four tasks used in this repo's demo.

## Repository layout

```
.
├── LICENSE
├── package.json
├── lib/pluck.mjs                 # free + paid Pluck client, 402 handling
├── mcp/claude_desktop_config.json
├── scripts/
│   ├── store-launch-audit.mjs    # end-to-end workflow
│   ├── url-to-markdown.mjs
│   ├── shopify-extract.mjs
│   ├── seo-geo-audit.mjs
│   ├── tiktok-hook-scorer.mjs
│   └── mcp-tools.mjs
└── samples/                      # JSON captured live on 2026-12-09
```

## Notes

- `samples/*.json` were captured live against `plucklive.com` on **2026-12-09**
  using the free `/api/v1/*` preview rail. Timestamps are inside each file.
- Descriptions and prices shown in samples come from Pluck's own public demo
  page (`/for/skincare`), so the run is reproducible.
- No API key, wallet, or payment is required to reproduce every sample here.
- MIT licensed. PRs and issues welcome.

## License

MIT © 2026 Matrix Neo
