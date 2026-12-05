# PSCPP Auditoria Banco a Banco — Manobrabilidade — Lote 174

## Questão corrigida neste checkpoint

| ID | Defeito comprovado | Correção concreta | Fonte primária e localizador | Testes / estado |
|---|---|---|---|---|
| MAN-1068 | Enunciado artificial sobre manobra portuária; alternativas genéricas; referência ampla a várias seções; taxonomy apontava para Chapter VI §2 (ch6-s2), embora a definição esteja na Section 3. | Enunciado reconstruído para perguntar a definição de razão de avanço J; cinco alternativas refeitas; gabarito C preservado; explicação dimensional reescrita; source locator restringido; taxonomy/tracking corrigidos para pna-v2::ch6-s3 e topic I-pna-v2-ch6-s3-2-14-razao-de-avanco. | Lewis, *Principles of Naval Architecture*, Vol. II, Second Revision, 1988; Chapter VI, Section 3, §3.1, printed p.145 (PDF p.154), Fig.16. Fórmula observada: J = VA/(nD). | Audit Main Question Banks queued; Full Question Bank Audit in_progress; CI queued. Runtime, filtros, build e HTTP smoke ainda não verificados. |

## Evidência
PDF da Biblioteca: `Lewis E.V. Principles of Naval Architecture Second Revision. Volume II, 1988.pdf`, arquivo `file_00000000ef94820e8f9ae0718efd9071`. Foram inspecionadas as páginas PDF 153–154 (páginas impressas 144–145). A Figura 16, na página impressa 145, exibe explicitamente a razão de avanço J = VA/(nD). Como VA e nD têm dimensão comprimento/tempo, J é adimensional.

## Implementação
- Restauração: `data/question-restorations/manobrabilidade-fontes-lote-174.json`, commit `b38f9c8d32edf7a780dd0348f9a0b0e7998193ff`.
- Loader: `lib/question-restorations.js`, commit `2b002d7f1ff91b144a66a89b696bb045a1eaec6d`.
- Banco canônico `data/questions/manobrabilidade.json` e catálogo `reports/bibliography-catalog.json` não alterados.
- PR #406 Draft; PRs #402 e #404 alteram loader compartilhado e exigem reconciliação.

## Estado de publicação
- Preview do commit de restauração `b38f9c8d`: BUILDING na última consulta.
- Preview do HEAD `2b002d7f`: QUEUED.
- Preview anterior `280ab554`: READY.
- Produção: READY somente para main `b3db0c3d`; lote 174 não publicado.

## Pendências
MAN-1069 é o próximo item. Os 68 candidatos semânticos de esteira nominal permanecem sem resolução individual. Não houve merge, alteração de dados de usuário, histórico, estados de atividade, banco separado do Simulado PSCPP ou reativação de quarentena.
