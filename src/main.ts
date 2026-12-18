import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demoResult, graficoSvg, VERSION } from "./core.ts";
import { servir } from "./servidor.ts";

const raw = process.argv.slice(2);
const args: string[] = [];
for (let i = 0; i < raw.length; i++) {
  if (raw[i] === "--lang") { i++; continue; }
  args.push(raw[i]);
}
const cmd = args[0] || "demo";
if (cmd === "--version" || cmd === "version") console.log("ara1665 " + VERSION);
else if (cmd === "--help" || cmd === "-h") console.log("Usage: ara1665 [demo|analyze <file.json>|grafico [file.svg]|serve|--version] [--lang en|pt|es]");
else if (cmd === "demo") { console.log("ARA 1665 — Paleontology Field Notebook (demo, 2026-12-18)"); console.log(JSON.stringify(demoResult(), null, 2)); }
else if (cmd === "analyze") {
  if (!args[1]) { console.error("usage: ara1665 analyze exemplo/input.json"); process.exit(2); }
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(args[1], "utf-8"))), null, 2));
}
else if (cmd === "grafico") { const out = args[1] || "assets/grafico.svg"; writeFileSync(out, graficoSvg()); console.log("wrote " + out); }
else if (cmd === "serve") servir();
else { console.error("unknown command: " + cmd); process.exit(2); }
