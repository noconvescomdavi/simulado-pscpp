# PSCPP_Auditoria_Banco_a_Banco — execução 33
## Banco: Manobrabilidade
**Data:** 11/12/2026  
**Main observada:** `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`  
**Banco canônico:** `data/questions/manobrabilidade.json` — blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.  
**Serving:** `lib/question-banks-source.js`; restaurações: `lib/question-restorations.js`; filtros: `lib/question-filters.js`.

## 1. Reconciliação e checkpoint anterior
- PR #422 continua OPEN, mergeable, não merged; branch `audit/manobrabilidade-1634-1643`.
- Head anterior da execução 32: `af72e40556f5bc20d7006ea4a06dc1713dc6401a`.
- A execução 32 já cotejou MAN-1649–1653 e corrigiu o metadado `answer_keys_preserved=false` para registrar MAN-1649 D→A.
- PRs concorrentes: #404 (MAN-1646), #411 e #417 (MAN-1624–1633); todos OPEN e não merged na consulta.
- Busca da Biblioteca pelo título exato `PSCPP_Auditoria_Banco_a_Banco` não retornou checkpoint de Biblioteca. Os checkpoints duráveis alternativos estão na issue #418 e nos relatórios versionados na branch. A Biblioteca continua com a limitação de armazenamento previamente reportada.

## 2. Lote individual MAN-1654–1658
Fonte primária reaberta: Larsson, Lars; Raven, Hoyte C., *Ship Resistance and Flow*, SNAME, 1st ed., 2010. Folha de rosto e copyright confirmam autores, editora, ano e primeira impressão de 2010. Drive ID: `13HdSKrNRXnV7T2tuKRleVVt7VTYmY7iZ`.

| ID | Gabarito preservado | Fonte/localizador | Resultado |
|---|---:|---|---|
| MAN-1654 | D | Chapter 3, §§3.2–3.3.2, pp. 10–12 | Impossibilidade prática de satisfazer simultaneamente semelhança de Froude e Reynolds em escala diferente da unidade, com mesmo fluido. |
| MAN-1655 | E | Chapter 6, §6.4.4, pp. 60–61 | Separação associada a gradiente adverso de pressão, desaceleração e possível reversão local na camada limite. |
| MAN-1656 | A | Chapter 6, §§6.2.1–6.2.3, pp. 51–52 | Camada limite: região adjacente à superfície, condição de não deslizamento e perfil de velocidade até o escoamento externo. |
| MAN-1657 | B | Chapter 8, §8.4.2, pp. 105–106 | Esteira nominal: campo de velocidades no plano do propulsor medido no modelo sem propulsor; distinta da esteira com propulsor operando. |
| MAN-1658 | C | Chapter 8, §8.2.1, pp. 99–100 | Modelo lastrado/trimado, ligado ao dinamômetro do carro; força de reboque registrada em velocidades controladas. |

### Achados e correções
Os cinco enunciados anteriores repetiam o molde “nota técnica para prova de aceitação”, e alternativas/justificativas reproduziam esse contexto artificial. Foram substituídos por questões focadas no fenômeno, alternativas A–E distintas e justificativas com o mecanismo relevante. Gabaritos D, E, A, B, C foram preservados. Não foram alterados IDs, módulo, topic_code, topic_id, estados ativos ou histórico.

A taxonomia canônica foi preservada: MAN-1654 ch3; MAN-1655/1656 ch6; MAN-1657/1658 ch8. O locator foi sincronizado em `source.locator` e `tracking.section`.

## 3. Implementação
Novo arquivo: `data/question-restorations/manobrabilidade-audit-lote-144.json`, audit_id `PSCPP-MAN-144`.
- Commit do pack: `fd5dff37b3e5dd60f97126558d81e340d660e518`
- Loader atualizado para importar e aplicar lote 144: `5490102cf66c77cc5057299b5df8889a88ea8f80`
- Teste dedicado ampliado de 19 para 24 IDs, incluindo facetas Chapter 8 e proveniência MAN-144: `091682d72f587ec33de6f8206d38fbe8e58e4b00`

O teste verifica banco servido, gabaritos, metadados, cinco chaves, ausência de alternativas repetidas, IDs, filtros por obra/capítulo, localizador sincronizado, status ativo e duplicidade textual/conjunto de alternativas exatos. Essa validação estrutural não substitui avaliação psicométrica.

## 4. Checks e deploy
Para o head anterior `af72e405...`:
- Full Question Bank Audit: SUCCESS
- Audit Main Question Banks: SUCCESS
- CI: FAILURE em `validate` (job único; consultar log integral para identificar etapa)
- PSCPP Integral Bank Audit: FAILURE (job único; consultar log integral para identificar etapa)
Não atribuir automaticamente essas duas falhas à baseline; a execução anterior reportou ANV-0006 e taxonomia Arte Naval, mas os logs completos desta tentativa precisam ser cotejados.

No head novo `091682d72f587ec33de6f8206d38fbe8e58e4b00`, a consulta imediata de workflows ainda não retornou runs. Vercel Preview `dpl_ADsWvUy3vbMde21Rk73C1XdMgS36` está QUEUED e aponta exatamente para esse SHA. Production permanece READY apenas para main anterior `b3db0c3...`. Sem merge, sem promoção e sem smoke HTTP.

## 5. Preservações
Banco canônico não editado; banco separado do Simulado PSCPP não editado; nenhum dado/histórico de aluno, registro Neon ou estado de quarentena alterado.

## 6. Próximo lote
Permanecer em Manobrabilidade. Primeiro confirmar workflows e Preview do SHA `091682d...`; obter logs completos de CI e Integral Audit. Depois revisar MAN-1659–1663 (Lewis PNA Volume II, Chapter VI — Propulsion) somente após cotejo das páginas da edição primária. Não avançar para Navegação em Águas Restritas enquanto Manobrabilidade tiver IDs pendentes.
