# Processos de RH × sistema

## RHC-PROC-2026-002 — Solicitação de contratação

| Etapa do processo | No sistema |
|---|---|
| 5.1 Gestor preenche o formulário | Painel → **Solicitar vaga** (gerente ou RH), com as dicas de 5.2 a 5.8 ao lado |
| 5.1.1 RH recebe automaticamente | E-mail para o RH + item em **Solicitações** |
| 5.1.2 Análise inicial | **Solicitações** → "Ver todos os dados" |
| 5.1.3 Reunião de alinhamento | Manual; se precisar mudar algo, **Recusar com alteração** (o gestor corrige e reenvia pelo painel). Depois de enviada, a solicitação só pode ser alterada assim |
| 5.1.4 Financeiro e Engenharia | Alinhamento manual, fora do sistema, antes da aprovação pelo RH (lembrete no diálogo). Não há aprovação eletrônica separada dessas áreas |
| 5.1.5 Decisão | **Aprovar** → **Criar vaga** (formulário já preenchido) → salvar como **Rascunho**, concluir o checklist de preparação e mudar para **Aberta** para publicar; ou **Recusar** (encerra, com motivo) |

## RHC-PROC-2026-001 — Etapas de contratação

| Etapa | No sistema |
|---|---|
| 5.2 Criar e divulgar a vaga | **Vagas**: salvar como Rascunho, concluir o checklist de preparação e depois mudar para Aberta. Planilhas e divulgação são confirmadas manualmente; copiar link público |
| Preparação antes da abertura | Checklist de acompanhante/treinamento, testes (competências, critérios, tempo/local, materiais e avaliadores) e planilhas/marketing/canais. Cada grupo tem observações, responsáveis/links e anexos próprios opcionais. Não se aplica exige justificativa. O backend bloqueia a abertura com pendências |
| 5.3 Receber inscrições | Site público; currículo no armazenamento local em `data/arquivos/` (ou no diretório definido por `DATA_DIR`), acessível pela API com verificação de permissão; candidato recebe senha da Área do candidato |
| 5.4–5.6 Entrevistas, testes, gestor | **Vaga → Candidatos → Registrar** em cada etapa. Aprovar com mensagem personalizada; reprovar exige motivo (feedback). E-mail opcional ao candidato. O gerente vê os candidatos da sua vaga |
| 5.7 Selecionar o candidato | Todas as etapas aprovadas → "Aprovado no processo" |
| 5.8 Encaminhar para contratação | **Enviar proposta** no candidato |

## RHC-PROC-2026-003 — Admissão

| Etapa | No sistema |
|---|---|
| 4.1 RH solicita o novo candidato | **Enviar proposta** com prazo para responder (aceita e-mail IdUFF; revisão obrigatória marcada). **Editar proposta** e **Cancelar admissão** até a aprovação |
| 4.2–4.3 Proposta e decisão | Candidato aceita ou recusa na Área do candidato; RH avisado por e-mail. Sem resposta até o prazo, a proposta vence sozinha e o RH é avisado |
| 4.4 Cadastro | Formulário em etapas na Área do candidato, salvo sozinho (rascunho). Um envio por documento; os obrigatórios dependem do tipo de contratação (Configurações → Admissão) |
| 4.5 Validação inicial | **Corrigir** em cada campo ou documento errado e **Pedir correção** com o que ajustar em cada um; o candidato vê os itens destacados e o RH vê o valor antigo e o novo |
| 4.6 Aprovação | **Aprovar cadastro** só após os 5 itens de conferência; cria o registro da pessoa em **Funcionários** (nova matrícula) com tudo o que ela preencheu e os documentos enviados |
| 4.10 Aplicativo de ponto | **Trilha → Cadastro no aplicativo de ponto** (o cadastro no app é manual) |
| Acessos | **Trilha → Pedir acessos** manda e-mail para quem cria o e-mail Innomaker e os sistemas; depois **Acessos criados** |
| 5 Geração e renovação | Contrato padrão de 1 ano; aviso ao RH 45 dias antes do fim; campo vazio cancela com mensagem "Matrícula X: campo vazio. Documento: Y. Operação cancelada." |
| 6 Onboarding | Data de início = onboarding; convite de calendário (.ics) no e-mail. Na véspera, gestor e RH recebem o que falta e o novo colaborador as boas-vindas; **Trilha → Onboarding realizado** |
