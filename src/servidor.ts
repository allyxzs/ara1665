import { createServer } from "node:http";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { analyze, demoResult, PORT } from "./core.ts";
import { paginaHtml } from "./pagina.ts";

export function healthJson(): string {
  return JSON.stringify({ ok: true, agente: "ara1665", porta: PORT });
}

function send(res: ServerResponse, code: number, type: string, body: string): void {
  res.writeHead(code, { "Content-Type": type });
  res.end(body);
}

export function criarServidor(): Server {
  return createServer((req: IncomingMessage, res: ServerResponse) => {
    const url = req.url || "/";
    if (url === "/") return send(res, 200, "text/html; charset=utf-8", paginaHtml);
    if (url === "/api/health") return send(res, 200, "application/json", healthJson());
    if (url === "/api/demo") return send(res, 200, "application/json", JSON.stringify(demoResult(), null, 2));
    if (url === "/api/analyze" && req.method === "POST") {
      let body = "";
      req.on("data", (chunk) => { body += chunk; });
      req.on("end", () => {
        try { send(res, 200, "application/json", JSON.stringify(analyze(JSON.parse(body)), null, 2)); }
        catch (e) { send(res, 400, "application/json", JSON.stringify({ error: String(e) })); }
      });
      return;
    }
    return send(res, 404, "application/json", JSON.stringify({ error: "not found" }));
  });
}

export function servir(): void {
  criarServidor().listen(PORT, "127.0.0.1", () => {
    console.log("ARA 1665 Paleontology Field Notebook at http://127.0.0.1:" + PORT);
  });
}
