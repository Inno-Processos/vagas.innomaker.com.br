import { test } from "node:test";
import assert from "node:assert/strict";
import { ambiente } from "./apoio.js";

test("funcionários: rejeita datas impossíveis e períodos invertidos sem alterar o registro", async () => {
  const t = ambiente();
  const inserido = await t.env.DB.prepare(`INSERT INTO funcionarios
    (nome, data_efetivacao, data_final_contrato, data_inicial_bolsa, data_final_bolsa, dados, criado_em, atualizado_em)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`).bind("Pessoa Teste", "2026-03-01", "2027-03-01",
    "2026-04-01", "2026-12-31", JSON.stringify({ data_nascimento: "2000-02-29", cidade: "Niterói" }),
    "2026-01-01", "2026-01-01").run();
  const matricula = inserido.meta.last_row_id;
  const ler = () => t.env.DB.prepare("SELECT * FROM funcionarios WHERE matricula = ?").bind(matricula).first();
  const original = await ler();
  const alterar = b => t.staff("func_atualizar", { matricula, ...b });

  for (const b of [
    { data_efetivacao: "2026-02-31" },
    { data_final_contrato: "2027-02-29" },
    { data_inicial_bolsa: "2026-13-01" },
    { data_final_bolsa: "2026-04-31" },
    { data_final_contrato: "2026-02-28" },
    { data_efetivacao: "2027-03-02" },
    { data_final_bolsa: "2026-03-31" },
    { data_inicial_bolsa: "2027-01-01" },
    { data_efetivacao: "2027-05-01", data_final_contrato: "2027-04-01" },
    { dados: { data_nascimento: "2001-02-29" } }
  ]) {
    const r = await alterar({ nome: "Não deve salvar", ...b });
    assert.equal(r.ok, false, JSON.stringify(b));
    assert.deepEqual(await ler(), original, "rejeição não pode salvar outros campos");
  }

  assert.equal((await alterar({ data_efetivacao: "2028-02-29", data_final_contrato: "2029-02-28",
    data_inicial_bolsa: "2027-04-01", data_final_bolsa: "2027-12-31",
    dados: { data_nascimento: "2004-02-29" } })).ok, true);
  let f = await ler();
  assert.equal(f.data_efetivacao, "2028-02-29");
  assert.equal(f.data_final_contrato, "2029-02-28");
  assert.equal(f.data_final_bolsa, "2027-12-31");
  assert.equal(JSON.parse(f.dados).data_nascimento, "2004-02-29");
  assert.equal(JSON.parse(f.dados).cidade, "Niterói");

  assert.equal((await alterar({ data_final_contrato: "", data_final_bolsa: "" })).ok, true, "fim opcional pode ser removido");
  assert.equal((await alterar({ telefone: "21999999999" })).ok, true, "edição sem datas preserva os períodos");
  f = await ler();
  assert.equal(f.data_final_contrato, "");
  assert.equal(f.data_final_bolsa, "");
  assert.equal(f.data_efetivacao, "2028-02-29");
});
