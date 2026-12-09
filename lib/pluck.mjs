// Tiny dependency-free client for Pluck (https://plucklive.com/agents).
//
// Two rails:
//   * /api/v1/*    free preview endpoints used by the public tools on plucklive.com
//   * /api/x402/*  pay-per-call x402 v2 endpoints (Base USDC) or MPP on Tempo,
//                  unlocked with an x-pluck-key header
//
// The client never pays on its own. If a paid endpoint answers 402, it throws a
// PaymentRequiredError that carries the x402 challenge so your agent can decide.

const BASE = process.env.PLUCK_BASE_URL || "https://plucklive.com";

export class PaymentRequiredError extends Error {
  constructor(url, challenge) {
    const price = challenge?.accepts?.[0];
    const usd = price ? Number(price.amount) / 1e6 : null;
    super(
      `402 Payment Required for ${url}` +
        (usd !== null ? ` (~$${usd} ${price.network})` : "") +
        ". Send an x402 payment, pass PLUCK_API_KEY, or use the free /api/v1 preview."
    );
    this.name = "PaymentRequiredError";
    this.status = 402;
    this.challenge = challenge;
  }
}

/** Call a free preview endpoint, e.g. pluckPreview("seo-meta-audit", { url }). */
export async function pluckPreview(path, params = {}) {
  return request("v1", path, params);
}

/** Call a paid x402 endpoint. Requires PLUCK_API_KEY unless you add x402 signing. */
export async function pluckPaid(path, params = {}) {
  return request("x402", path, params);
}

async function request(rail, path, params) {
  const url = new URL(`/api/${rail}/${path}`, BASE);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, String(value));
    }
  }

  const headers = { accept: "application/json" };
  if (process.env.PLUCK_API_KEY) headers["x-pluck-key"] = process.env.PLUCK_API_KEY;

  const res = await fetch(url, { headers });
  const text = await res.text();
  let body;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = { raw: text.slice(0, 500) };
  }

  if (res.status === 402) throw new PaymentRequiredError(url.href, body);
  if (!res.ok) {
    throw new Error(`Pluck ${res.status} ${url.pathname}: ${text.slice(0, 300)}`);
  }
  return body;
}

/** Print JSON to stdout, the shape every script in this repo returns. */
export function print(value) {
  console.log(JSON.stringify(value, null, 2));
}

/** Read a required positional CLI argument or exit with usage. */
export function arg(index, name, fallback) {
  const value = process.argv[index];
  if (value) return value;
  if (fallback !== undefined) return fallback;
  console.error(`usage: node ${process.argv[1]} <${name}>`);
  process.exit(2);
}
