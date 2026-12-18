export const DICIONARIOS = {
  "en": {
    "run": "Analyze",
    "demo": "Load demo",
    "result": "Result",
    "score": "Score",
    "low": "Needs attention",
    "mid": "Reasonable",
    "high": "Strong",
    "privacy": "Local and private: runs only on 127.0.0.1, no cloud, no telemetry, zero dependencies.",
    "inputs": "Your inputs",
    "verdict": "Reading",
    "title": "Paleontology Field Notebook",
    "subtitle": "Dinosaur and fossil field notebook",
    "slogan": "A grid, a depth, a decision to dig.",
    "in0": "Specimen completeness (%)",
    "in1": "Depth below surface (m)",
    "in2": "Dating uncertainty (Myr)",
    "m0": "Preservation index",
    "m1": "Excavation effort (crew-days, rough)",
    "m2": "Excavation priority",
    "disclaimer": "Field-notebook arithmetic with fictional finds; real excavation needs permits, landowner consent and paleontologists."
  },
  "pt": {
    "run": "Analisar",
    "demo": "Carregar demo",
    "result": "Resultado",
    "score": "Pontuação",
    "low": "Precisa de atenção",
    "mid": "Razoável",
    "high": "Forte",
    "privacy": "Local e privado: roda só em 127.0.0.1, sem nuvem, sem telemetria, zero dependências.",
    "inputs": "Suas entradas",
    "verdict": "Leitura",
    "title": "Caderno de Campo de Paleontologia",
    "subtitle": "Caderno de campo de dinossauros e fósseis",
    "slogan": "Uma grade, uma profundidade, uma decisão de escavar.",
    "in0": "Completude do espécime (%)",
    "in1": "Profundidade abaixo da superfície (m)",
    "in2": "Incerteza de datação (Ma)",
    "m0": "Índice de preservação",
    "m1": "Esforço de escavação (dias-equipe, aprox.)",
    "m2": "Prioridade de escavação",
    "disclaimer": "Aritmética de caderno de campo com achados fictícios; escavação real exige licenças, consentimento e paleontólogos."
  },
  "es": {
    "run": "Analizar",
    "demo": "Cargar demo",
    "result": "Resultado",
    "score": "Puntuación",
    "low": "Necesita atención",
    "mid": "Razonable",
    "high": "Fuerte",
    "privacy": "Local y privado: funciona solo en 127.0.0.1, sin nube, sin telemetría, cero dependencias.",
    "inputs": "Tus entradas",
    "verdict": "Lectura",
    "title": "Cuaderno de Campo de Paleontología",
    "subtitle": "Cuaderno de campo de dinosaurios y fósiles",
    "slogan": "Una cuadrícula, una profundidad, una decisión de excavar.",
    "in0": "Completitud del espécimen (%)",
    "in1": "Profundidad bajo la superficie (m)",
    "in2": "Incertidumbre de datación (Ma)",
    "m0": "Índice de preservación",
    "m1": "Esfuerzo de excavación (días-equipo, aprox.)",
    "m2": "Prioridad de excavación",
    "disclaimer": "Aritmética de cuaderno de campo con hallazgos ficticios; excavar de verdad exige permisos, consentimiento y paleontólogos."
  }
};

export const paginaHtml = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Paleontology Field Notebook</title>
<style>
:root{--accent:#34d399;color-scheme:dark}
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#f1f5f9;
background:radial-gradient(900px 500px at 85% -10%,color-mix(in srgb,var(--accent) 32%,transparent),transparent),linear-gradient(150deg,#070b14,#0d1322 55%,#111827);min-height:100vh}
main{max-width:1120px;margin:0 auto;padding:26px 18px 44px}
header{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start;justify-content:space-between}
h1{font-size:clamp(1.7rem,4.5vw,3rem);margin:.1em 0;line-height:1.05;overflow-wrap:anywhere}
.sub{color:#cbd5e1;max-width:62ch}.slogan{color:var(--accent);font-weight:800}
.langs{display:flex;gap:6px;flex-wrap:wrap}.langs button,.actions button{border:1px solid #334155;background:#ffffff14;color:#f1f5f9;
border-radius:999px;padding:9px 16px;font-weight:750;cursor:pointer;backdrop-filter:blur(8px)}
.langs button[aria-pressed="true"],.actions button.primary{background:var(--accent);color:#0b1020;border-color:transparent}
.layout{display:grid;grid-template-columns:minmax(280px,1.05fr) minmax(300px,1fr);gap:18px}
.card{position:relative;background:#ffffff10;border:1px solid #ffffff22;border-radius:24px;padding:22px;backdrop-filter:blur(14px);box-shadow:0 24px 60px #0007;margin-top:18px}
.hero{position:relative;min-height:260px}
label{display:block;margin:14px 0;color:#cbd5e1;font-weight:650}label span{display:block;margin-bottom:6px}
input{width:100%;padding:13px 14px;border-radius:14px;border:1px solid #334155;background:#0b1120;color:#fff;font-size:1.05rem}
.actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}
.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;margin-top:16px}
.metric{background:#0b1120aa;border:1px solid #ffffff1c;border-radius:18px;padding:16px;min-width:0}
.metric span{color:#94a3b8;display:block;overflow-wrap:anywhere}.metric strong{font-size:1.65rem;display:block;margin-top:6px;color:var(--accent)}
.score{font-size:clamp(3rem,9vw,5.2rem);font-weight:900;line-height:1;color:var(--accent)}
.bar{height:14px;border-radius:999px;background:#1e293b;overflow:hidden;margin:14px 0}.bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--accent),#fff);transition:width .45s}
.small{color:#94a3b8}.warn{border-left:4px solid var(--accent);padding-left:12px;color:#e2e8f0}
@media(max-width:760px){.layout{grid-template-columns:1fr}.hero-card{order:0}main{padding:18px 12px 34px}}
.diggrid{display:grid;grid-template-columns:repeat(5,1fr);gap:7px;align-content:center}.diggrid span{aspect-ratio:1.35;display:grid;place-items:center;border:1px dashed #3f6212;border-radius:8px;color:#a7f3d0;background:#0c1a14;font-weight:700}.diggrid span.find{background:var(--accent);color:#052e16;border-style:solid}
</style></head><body><main>
<header><div><div class="slogan" data-i18n="slogan"></div><h1 data-i18n="title"></h1>
<p class="sub" data-i18n="subtitle"></p></div>
<nav class="langs" aria-label="Language">
<button data-lang="en" aria-pressed="true">EN</button><button data-lang="pt" aria-pressed="false">PT</button><button data-lang="es" aria-pressed="false">ES</button>
</nav></header>
<div class="layout">
<section class="card hero-card"><div class="hero diggrid" aria-hidden="true"><span class="">A1</span><span class="">A2</span><span class="">A3</span><span class="">A4</span><span class="">A5</span><span class="">B1</span><span class="find">B2</span><span class="">B3</span><span class="">B4</span><span class="">B5</span><span class="">C1</span><span class="find">C2</span><span class="">C3</span><span class="">C4</span><span class="">C5</span><span class="">D1</span><span class="">D2</span><span class="find">D3</span><span class="">D4</span><span class="">D5</span></div><p class="small">ARA 1665 · 127.0.0.1:16650</p></section>
<section class="card"><h2 data-i18n="inputs"></h2><label><span data-i18n="in0"></span><input id="in0" type="number" step="any" value="68"></label>
<label><span data-i18n="in1"></span><input id="in1" type="number" step="any" value="3.2"></label>
<label><span data-i18n="in2"></span><input id="in2" type="number" step="any" value="4"></label>
<div class="actions"><button class="primary" id="run" data-i18n="run"></button>
<button id="demoBtn" data-i18n="demo"></button></div></section>
</div>
<section class="card"><h2 data-i18n="result"></h2>
<div class="score" id="score">-</div><div class="small"><span data-i18n="score"></span> · <span data-i18n="verdict"></span>: <strong id="verdict">-</strong></div>
<div class="bar"><i id="barFill"></i></div>
<div class="metrics"><div class="metric"><span data-i18n="m0"></span><strong id="m0">-</strong></div>
<div class="metric"><span data-i18n="m1"></span><strong id="m1">-</strong></div>
<div class="metric"><span data-i18n="m2"></span><strong id="m2">-</strong></div></div>
<p class="warn" data-i18n="disclaimer"></p><p class="small" data-i18n="privacy"></p></section>
</main>
<script>
const I18N={"en": {"run": "Analyze", "demo": "Load demo", "result": "Result", "score": "Score", "low": "Needs attention", "mid": "Reasonable", "high": "Strong", "privacy": "Local and private: runs only on 127.0.0.1, no cloud, no telemetry, zero dependencies.", "inputs": "Your inputs", "verdict": "Reading", "title": "Paleontology Field Notebook", "subtitle": "Dinosaur and fossil field notebook", "slogan": "A grid, a depth, a decision to dig.", "in0": "Specimen completeness (%)", "in1": "Depth below surface (m)", "in2": "Dating uncertainty (Myr)", "m0": "Preservation index", "m1": "Excavation effort (crew-days, rough)", "m2": "Excavation priority", "disclaimer": "Field-notebook arithmetic with fictional finds; real excavation needs permits, landowner consent and paleontologists."}, "pt": {"run": "Analisar", "demo": "Carregar demo", "result": "Resultado", "score": "Pontuação", "low": "Precisa de atenção", "mid": "Razoável", "high": "Forte", "privacy": "Local e privado: roda só em 127.0.0.1, sem nuvem, sem telemetria, zero dependências.", "inputs": "Suas entradas", "verdict": "Leitura", "title": "Caderno de Campo de Paleontologia", "subtitle": "Caderno de campo de dinossauros e fósseis", "slogan": "Uma grade, uma profundidade, uma decisão de escavar.", "in0": "Completude do espécime (%)", "in1": "Profundidade abaixo da superfície (m)", "in2": "Incerteza de datação (Ma)", "m0": "Índice de preservação", "m1": "Esforço de escavação (dias-equipe, aprox.)", "m2": "Prioridade de escavação", "disclaimer": "Aritmética de caderno de campo com achados fictícios; escavação real exige licenças, consentimento e paleontólogos."}, "es": {"run": "Analizar", "demo": "Cargar demo", "result": "Resultado", "score": "Puntuación", "low": "Necesita atención", "mid": "Razonable", "high": "Fuerte", "privacy": "Local y privado: funciona solo en 127.0.0.1, sin nube, sin telemetría, cero dependencias.", "inputs": "Tus entradas", "verdict": "Lectura", "title": "Cuaderno de Campo de Paleontología", "subtitle": "Cuaderno de campo de dinosaurios y fósiles", "slogan": "Una cuadrícula, una profundidad, una decisión de excavar.", "in0": "Completitud del espécimen (%)", "in1": "Profundidad bajo la superficie (m)", "in2": "Incertidumbre de datación (Ma)", "m0": "Índice de preservación", "m1": "Esfuerzo de excavación (días-equipo, aprox.)", "m2": "Prioridad de excavación", "disclaimer": "Aritmética de cuaderno de campo con hallazgos ficticios; excavar de verdad exige permisos, consentimiento y paleontólogos."}};
const KEYS=["completeness_percent", "depth_meters", "dating_uncertainty_myr"], DEMO=[68, 3.2, 4];
let lang=localStorage.getItem("ara1665-lang")||"en";
if(!I18N[lang])lang="en";
let last={"metrics": [65.28, 8.0, 75.296], "score": 75.296};
function verdictKey(s){return s>=70?"high":(s>=40?"mid":"low")}
function render(r){last=r;document.getElementById("score").textContent=r.score.toFixed(1);
document.getElementById("barFill").style.width=Math.max(0,Math.min(100,r.score))+"%";
r.metrics.forEach((v,i)=>{document.getElementById("m"+i).textContent=v.toFixed(2)});
document.getElementById("verdict").textContent=I18N[lang][verdictKey(r.score)];}
function apply(l){lang=l;document.documentElement.lang=(l==="pt"?"pt-BR":l);
localStorage.setItem("ara1665-lang",l);
document.querySelectorAll("[data-i18n]").forEach(e=>{e.textContent=I18N[l][e.dataset.i18n]||e.dataset.i18n});
document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===l)));
render(last);}
document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>apply(b.dataset.lang)));
async function analyze(){const payload={};KEYS.forEach((k,i)=>payload[k]=parseFloat(document.getElementById("in"+i).value));
const r=await fetch("/api/analyze",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
render(await r.json());}
document.getElementById("run").addEventListener("click",analyze);
document.getElementById("demoBtn").addEventListener("click",async()=>{
KEYS.forEach((k,i)=>document.getElementById("in"+i).value=DEMO[i]);
const r=await fetch("/api/demo");render(await r.json());});
apply(lang);
</script></body></html>
`;
