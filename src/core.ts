// Core of ARA 1665 Paleontology Field Notebook — standard library only.
export const PORT = 16650;
export const VERSION = "1.0.0";
export const KEYS = ["completeness_percent", "depth_meters", "dating_uncertainty_myr"];
export const DEMO = [68, 3.2, 4];
export const METRIC_LABELS = ["Preservation index", "Excavation effort (crew-days, rough)", "Excavation priority"];

export function clamp(x: number): number { return Math.max(0, Math.min(100, x)); }
export function verdict(score: number): string { return score >= 70 ? "high" : score >= 40 ? "mid" : "low"; }
const round4 = (x: number): number => Math.round(x * 10000) / 10000;

export function compute(a: number, b: number, c: number): { metrics: number[]; score: number } {
  const preservation = a * (1 - Math.min(c, 50) / 100);
  const effort = b * 2.5;
  const priority = clamp(a * 0.6 + Math.max(0, 30 - b) * 0.8 + preservation * 0.2);
  return { metrics: [preservation, effort, priority], score: priority };
}

export function analyze(input: Record<string, number>): object {
  const vals = KEYS.map((k) => Number(input[k]));
  if (vals.some((v) => !Number.isFinite(v))) throw new Error("inputs must be finite numbers");
  if (vals[1] <= 0) throw new Error("depth_meters must be positive");
  const r = compute(vals[0], vals[1], vals[2]);
  const score = round4(r.score);
  return { agente: "ara1665", input, metrics: r.metrics.map(round4), score, verdict: verdict(score) };
}

export function demoResult(): object {
  const input: Record<string, number> = {};
  KEYS.forEach((k, i) => { input[k] = DEMO[i]; });
  return analyze(input);
}

export function graficoSvg(): string {
  const r = demoResult() as { metrics: number[]; score: number };
  const vals = [...r.metrics, r.score];
  const labels = [...METRIC_LABELS, "Score"];
  const max = Math.max(1, ...vals.map((v) => Math.abs(v)));
  let out = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 420" role="img">\n';
  out += '<rect width="760" height="420" rx="24" fill="#0b1120"/>\n';
  out += '<text x="36" y="52" font-family="sans-serif" font-size="28" font-weight="700" fill="#f1f5f9">ARA 1665 — Paleontology Field Notebook</text>\n';
  vals.forEach((v, i) => {
    const y = 96 + i * 76;
    const w = Math.abs(v) / max * 430;
    out += `<text x="36" y="${y + 22}" font-family="sans-serif" font-size="17" fill="#cbd5e1">${labels[i]}</text>\n`;
    out += `<rect x="36" y="${y + 30}" width="${w.toFixed(2)}" height="26" rx="13" fill="#34d399"/>\n`;
    out += `<text x="${(48 + w).toFixed(2)}" y="${y + 49}" font-family="sans-serif" font-size="17" font-weight="700" fill="#f1f5f9">${v.toFixed(2)}</text>\n`;
  });
  return out + "</svg>\n";
}
