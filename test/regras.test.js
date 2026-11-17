import { test } from "node:test";
import assert from "node:assert/strict";
import { estadoDasEtapas } from "../backend/src/lib/etapas.js";
import { hashSenha, novoSalt, gerarSenha } from "../backend/src/lib/senha.js";
import { cpfValido } from "../backend/src/api/candidato.js";
import { ehDataISO, somarAnos } from "../backend/src/lib/http.js";

test("datas: calendário real, anos bissextos e formato ISO", () => {
  for (const data of ["2026-01-31", "2026-04-30", "2024-02-29", "2000-02-29", "0001-01-01", "9999-12-31"]) {
    assert.equal(ehDataISO(data), true, data);
  }
  for (const data of ["2026-02-31", "2026-02-29", "1900-02-29", "2026-04-31", "2026-00-10", "2026-13-01", "2026-01-00", "0000-01-01", "2026-1-01", "2026-01-01T00:00:00Z", "", null]) {
    assert.equal(ehDataISO(data), false, String(data));
  }
});

test("contrato anual: aniversário de 29 de fevereiro termina em data válida", () => {
  assert.equal(somarAnos("2024-02-29", 1), "2025-02-28");
  assert.equal(somarAnos("2024-02-29", 4), "2028-02-29");
  assert.equal(somarAnos("2026-11-11", 1), "2027-11-11");
  assert.equal(somarAnos("2026-02-31", 1), "");
  assert.equal(somarAnos("9999-12-31", 1), "");
});

test("etapas: atual, encerrado e concluído", () => {
  assert.equal(estadoDasEtapas([{ ordem: 1, nome: "Triagem", resultado: "Aprovado" }, { ordem: 2, nome: "Entrevista", resultado: "Pendente" }]).etapaAtual, "Entrevista");
  assert.equal(estadoDasEtapas([{ ordem: 1, nome: "Triagem", resultado: "Reprovado" }]).status, "Processo encerrado");
  assert.equal(estadoDasEtapas([{ ordem: 1, nome: "Triagem", resultado: "Aprovado" }]).status, "Processo concluído");
});

test("senha: gerada, hash determinístico por salt", async () => {
  const s = gerarSenha();
  assert.match(s, /^[a-hj-km-np-z2-9]{8}$/);
  const salt = novoSalt();
  assert.equal(await hashSenha(s, salt), await hashSenha(s, salt));
  assert.notEqual(await hashSenha(s, salt), await hashSenha(s + "x", salt));
});

test("CPF", () => {
  assert.equal(cpfValido("529.982.247-25"), true);
  assert.equal(cpfValido("111.111.111-11"), false);
  assert.equal(cpfValido("529.982.247-24"), false);
});
