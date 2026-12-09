#!/usr/bin/env node
// Smoke-test the official Pluck MCP server over Streamable HTTP.
//
//   node scripts/mcp-tools.mjs
//
// initialize + tools/list are free. Tool calls that map to paid endpoints
// return an x402 402 challenge unless you pass an x-pluck-key.
const BASE = process.env.PLUCK_BASE_URL || "https://plucklive.com";
const endpoint = new URL("/api/mcp", BASE).href;

async function rpc(id, method, params = {}) {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
    },
    body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
  });
  const body = await res.json();
  if (body.error) throw new Error(`MCP ${method}: ${body.error.message}`);
  return body.result;
}

const init = await rpc(1, "initialize", {
  protocolVersion: "2025-06-18",
  capabilities: {},
  clientInfo: { name: "pluck-mcp-x402-starter", version: "1.0.0" },
});

const { tools } = await rpc(2, "tools/list");

console.log(
  JSON.stringify(
    {
      endpoint,
      server: init.serverInfo,
      protocolVersion: init.protocolVersion,
      toolCount: tools.length,
      tools: tools.map((tool) => ({
        name: tool.name,
        description: tool.description?.split("\n")[0],
      })),
    },
    null,
    2
  )
);
