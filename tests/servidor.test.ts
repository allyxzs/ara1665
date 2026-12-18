import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import { criarServidor } from "../src/servidor.ts";
import { KEYS, DEMO } from "../src/core.ts";

let server: Server; let base = "";
before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  base = "http://127.0.0.1:" + (server.address() as AddressInfo).port;
});
after(() => server.close());

test("health endpoint", async () => {
  const r = await (await fetch(base + "/api/health")).json() as { agente: string; porta: number };
  assert.equal(r.agente, "ara1665"); assert.equal(r.porta, 16650);
});
test("demo endpoint", async () => {
  const r = await (await fetch(base + "/api/demo")).json() as { score: number };
  assert.ok(typeof r.score === "number");
});
test("analyze endpoint", async () => {
  const input: Record<string, number> = {};
  KEYS.forEach((k, i) => { input[k] = DEMO[i]; });
  const resp = await fetch(base + "/api/analyze", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(input) });
  assert.equal(resp.status, 200);
  const r = await resp.json() as { verdict: string };
  assert.ok(["high", "mid", "low"].includes(r.verdict));
});
test("page endpoint", async () => {
  const txt = await (await fetch(base + "/")).text();
  assert.ok(txt.includes("I18N"));
});
