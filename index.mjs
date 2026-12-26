#!/usr/bin/env node
/**
 * Zero-dependency stdio MCP bridge for FacturNorm EN 16931 MCP Server (v2.0.0).
 * Forwards JSON-RPC 2.0 requests over stdin/stdout to https://facturnorm.com/api/mcp,
 * attaching Authorization: Bearer <FACTURNORM_API_KEY> when configured.
 */
import readline from "node:readline";

const REMOTE_ENDPOINT = process.env.FACTURNORM_MCP_URL || "https://facturnorm.com/api/mcp";
const API_KEY = (process.env.FACTURNORM_API_KEY || "").trim();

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
    const headers = {
      "Content-Type": "application/json",
      "User-Agent": "facturnorm-en16931-mcp/2.0.0",
    };
    if (API_KEY) {
      headers.Authorization = `Bearer ${API_KEY}`;
    }

    const res = await fetch(REMOTE_ENDPOINT, {
      method: "POST",
      headers,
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
