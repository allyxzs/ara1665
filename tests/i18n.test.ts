import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { DICIONARIOS, paginaHtml } from "../src/pagina.ts";

test("three dictionaries, same keys", () => {
  const langs = Object.keys(DICIONARIOS).sort();
  assert.deepEqual(langs, ["en", "es", "pt"]);
  const ref = Object.keys(DICIONARIOS.en).sort();
  for (const l of ["pt", "es"] as const) assert.deepEqual(Object.keys(DICIONARIOS[l]).sort(), ref);
});
test("page has selector, storage and dictionaries", () => {
  for (const s of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", '"disclaimer"'])
    assert.ok(paginaHtml.includes(s), s);
});
test("three READMEs exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    assert.ok(existsSync(f), f);
    const txt = readFileSync(f, "utf-8");
    for (const link of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif"])
      assert.ok(txt.includes(link), f + " " + link);
  }
});
