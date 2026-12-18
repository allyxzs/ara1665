<p align="center"><img src="assets/demo.gif" alt="ARA 1665 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1665 logo" width="120"></p>

# ARA 1665 — Caderno de Campo de Paleontologia

**Uma grade, uma profundidade, uma decisão de escavar.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1665/actions/workflows/ci.yml/badge.svg)

## O que faz

Classifica um achado fóssil fictício por completude, profundidade e incerteza de datação em preservação, esforço aproximado e prioridade de escavação.

- **Índice de preservação**
- **Esforço de escavação (dias-equipe, aprox.)**
- **Prioridade de escavação**
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interface

![ARA 1665](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Só biblioteca padrão, zero dependências. (TypeScript)

```bash
./bin/ara1665 demo
./bin/ara1665 analyze exemplo/input.json
./bin/ara1665 grafico assets/grafico.svg
./bin/ara1665 serve   # http://127.0.0.1:16650
make check
```

## Demo determinística (dados fictícios, 2026-12-18)

```json
{
  "agente": "ara1665",
  "input": {
    "completeness_percent": 68,
    "depth_meters": 3.2,
    "dating_uncertainty_myr": 4
  },
  "metrics": [
    65.28,
    8.0,
    75.296
  ],
  "score": 75.296,
  "verdict": "high"
}
```

## Entrada de exemplo

Veja [`exemplo/input.json`](exemplo/input.json) — dados fictícios e fixos, totalmente offline.

| Field | Meaning | Demo value |
|---|---|---|
| `completeness_percent` | Completude do espécime (%) | 68 |
| `depth_meters` | Profundidade abaixo da superfície (m) | 3.2 |
| `dating_uncertainty_myr` | Incerteza de datação (Ma) | 4 |

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1665","porta":16650}` — verificação de saúde |
| GET | `/api/demo` | resumo da demo determinística |
| POST | `/api/analyze` | analisa sua entrada JSON |

## Como funciona

Preservação = completude x (1 - min(incerteza,50)/100); esforço aprox. 2,5 dias-equipe por metro.

## Testes

```bash
make check
```

Fórmulas do núcleo, dicionários trilíngues da página (mesmas chaves EN/PT/ES), os três READMEs e seus links, gráfico determinístico, endpoints health/demo/analyze.

## Privacidade

Roda só em `127.0.0.1`, não envia nada para lugar nenhum, sem telemetria, sem contas. Seus números nunca saem desta máquina.

## Limites honestos

> Aritmética de caderno de campo com achados fictícios; escavação real exige licenças, consentimento e paleontólogos.

## Licença

MIT — veja [LICENSE](LICENSE).
