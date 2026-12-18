<p align="center"><img src="assets/demo.gif" alt="ARA 1665 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1665 logo" width="120"></p>

# ARA 1665 — Cuaderno de Campo de Paleontología

**Una cuadrícula, una profundidad, una decisión de excavar.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1665/actions/workflows/ci.yml/badge.svg)

## Qué hace

Clasifica un hallazgo fósil ficticio por completitud, profundidad e incertidumbre de datación en preservación, esfuerzo aproximado y prioridad de excavación.

- **Índice de preservación**
- **Esfuerzo de excavación (días-equipo, aprox.)**
- **Prioridad de excavación**
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interfaz

![ARA 1665](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Solo biblioteca estándar, cero dependencias. (TypeScript)

```bash
./bin/ara1665 demo
./bin/ara1665 analyze exemplo/input.json
./bin/ara1665 grafico assets/grafico.svg
./bin/ara1665 serve   # http://127.0.0.1:16650
make check
```

## Demo determinista (datos ficticios, 2026-12-18)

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

## Entrada de ejemplo

Mira [`exemplo/input.json`](exemplo/input.json) — datos ficticios y fijos, totalmente sin conexión.

| Field | Meaning | Demo value |
|---|---|---|
| `completeness_percent` | Completitud del espécimen (%) | 68 |
| `depth_meters` | Profundidad bajo la superficie (m) | 3.2 |
| `dating_uncertainty_myr` | Incertidumbre de datación (Ma) | 4 |

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1665","porta":16650}` — verificación de salud |
| GET | `/api/demo` | resumen de la demo determinista |
| POST | `/api/analyze` | analiza tu entrada JSON |

## Cómo funciona

Preservación = completitud x (1 - min(incertidumbre,50)/100); esfuerzo aprox. 2,5 días-equipo por metro.

## Pruebas

```bash
make check
```

Fórmulas del núcleo, diccionarios trilingües de la página (mismas claves EN/PT/ES), los tres README y sus enlaces, gráfico determinista, endpoints health/demo/analyze.

## Privacidad

Funciona solo en `127.0.0.1`, no envía nada a ningún sitio, sin telemetría, sin cuentas. Tus números nunca salen de esta máquina.

## Límites honestos

> Aritmética de cuaderno de campo con hallazgos ficticios; excavar de verdad exige permisos, consentimiento y paleontólogos.

## Licencia

MIT — mira [LICENSE](LICENSE).
