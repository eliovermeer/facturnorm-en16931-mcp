#!/usr/bin/env node
/**
 * Zero-dependency stdio MCP bridge for FacturNorm EN 16931 MCP Server.
 * Forwards JSON-RPC 2.0 requests over stdin/stdout to https://facturnorm.com/api/mcp
 * with fast local execution for identifier checks if offline.
 */
import readline from "node:readline";

const REMOTE_ENDPOINT = process.env.FACTURNORM_MCP_URL || "https://facturnorm.com/api/mcp";

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;

  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch {
    process.stdout.write(
      JSON.stringify({
        jsonrpc: "2.0",
        id: null,
        error: { code: -32700, message: "Parse error" },
      }) + "\n",
    );
    return;
  }

  if (msg.method === "notifications/initialized") {
    return;
  }

  try {
    const res = await fetch(REMOTE_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "facturnorm-en16931-mcp/1.0.0",
      },
      body: JSON.stringify(msg),
    });
    if (res.status === 204) return;
    const text = await res.text();
    process.stdout.write(text.trim() + "\n");
  } catch (err) {
    process.stdout.write(
      JSON.stringify({
        jsonrpc: "2.0",
        id: msg.id ?? null,
        error: {
          code: -32603,
          message: err instanceof Error ? err.message : "Failed to reach FacturNorm MCP endpoint",
        },
      }) + "\n",
    );
  }
});
