# PSCPP_Auditoria_Banco_a_Banco — execução 12 — Manobrabilidade

Data: 12/12/2026 (UTC)
Banco único: Manobrabilidade
PR: #422 — `audit/manobrabilidade-1634-1643`
Base main confirmada: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`

## Reconciliação

- Canônico: `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- Serving: `lib/question-banks-source.js`, blob main `3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed`.
- Restaurações: `lib/question-restorations.js`, blob main `a337a1ae264aec158c7e7926e7f331070b40e4a4`.
- Filtros: `lib/question-filters.js`, blob main `33acbc43bb55efea1a43e0257fcac5939dc87615`.
- Catálogo bibliográfico: `data/study/bibliography.js`, blob main `e5ab2901f77987859aa4148b8b08189a508e7472`.
- A camada de catálogo/facetas servida é gerada no build a partir de `collectActiveQuestionBanks()` e dos filtros.
- Banco separado do Simulado PSCPP não alterado.

## Lote individual revisado — MAN-1659–1663

Fonte primária aberta na Biblioteca: Lewis, *Principles of Naval Architecture*, Second Revision, Volume II (1988), arquivo `Lewis E.V. Principles of Naval Architecture Second Revision. Volume II, 1988.pdf`, Library file ID `libfile_016a134222c08191acaaf65643ed7673`. A entrada vigente `pna-v2` em `data/study/bibliography.js` autoriza Chapter VI Sections 1, 2, 3, 4, 6, 7 e 10; portanto Section 3 é autorizada (corrige a premissa de checkpoints antigos que a tratavam como fora do recorte).

| ID | Chave canônica → revisão | Evidência primária / decisão |
|---|---|---|
| MAN-1659 | D → D | §2.1, p. impressa 131, explica empuxo pela aceleração do fluido e variação de quantidade de movimento; §2.5, pp. 135–140, resolve componentes dT axiais e dQ rotacionais e integra T. Enunciado agora distingue empuxo de torque e potência. |
| MAN-1660 | E → E | §2.5, pp. 135–140, define dQ no plano de rotação e integração para torque total Q; §1.3, p. 130, relaciona potência de eixo ao torque e às rotações. |
| MAN-1661 | A → A | §2.5, pp. 136–137, e §6.2, p. 165: passo geométrico é o avanço axial teórico da hélice em uma revolução; avanço real é menor pelo escorregamento. |
| MAN-1662 | B → B | §3.1, pp. 143–144, define J = VA/(nD); §3.2, p. 145, utiliza J nas curvas de ensaio em águas livres. Taxonomia/tracking/tag corrigidos de Chapter VI §2 para §3, conforme a fonte e a bibliografia vigente. |
| MAN-1663 | C → C | §7.1, pp. 171–173: cavitação inicia quando a pressão local na face de sucção cai à pressão de vapor; manifestações incluem ruído, vibração, erosão e perda de empuxo. |

Os cinco enunciados, alternativas e justificativas foram reconstruídos. Gabaritos preservados D/E/A/B/C. A unicidade foi avaliada conceitualmente em cada conjunto; a confirmação de runtime, filtros e detecção automatizada depende dos checks do commit final. IDs, módulos, topic_code e estados de atividade foram preservados. Nenhum item em quarentena foi reativado.

## Implementação

- Novo pack: `data/question-restorations/manobrabilidade-audit-lote-149.json`.
- Loader: importação do lote 149 e inclusão em `auditedContentEdits.manobrabilidade`.
- Serving: `collectActiveQuestionBanks()` reaplica o override editorial individual após as passagens genéricas para Manobrabilidade.
- Teste cumulativo `scripts/test-manobrabilidade-audit-lote-140.mjs`: ampliado de 47 para 52 IDs; inclui MAN-1662 e faceta Chapter VI §3; valida conteúdo servido, chaves A–E, gabaritos, fontes, taxonomia, localizadores, filtros, estado ativo e duplicidades exatas.
- Banco JSON canônico não alterado.

Commits do lote 149:
- Pack inicial: `7acbdafe6dd036a7a2316d9c90323dbe25c42b50`.
- Loader: `9beee7d0d2ca8b752894589d77428d4cc9457a01`.
- Teste cumulativo: `1256a93dc73097e56c45080585a473ad3484ccf4`.
- Sincronização da tag MAN-1662: `376becf1cbc211f71b6fce9a28beb3eb877d0a33`.

## Gates e falhas de baseline no head anterior

No SHA `0d6e66c79e61726463765b5c00e50082f53c9a9b):
- teste runtime de 47 IDs: SUCCESS.
- Full Question Bank Audit: SUCCESS.
- Audit Main Question Banks: SUCCESS.
- PSCPP Integral Bank Audit: FAILURE em `validate:taxonomy:arte-naval`, dívida de Arte Naval (3.523 falhas reportadas no job, expansões AN-C10 sem question_type/provenance e IDs esperados divergentes); teste de Manobrabilidade passou.
- CI: FAILURE em `test:notebook-complete-stems`, ANV-0006; actual `6851ac73729f9fba2729b6a493534e40acdc19a5f83ef9408943a46460cc811f`, expected `14b37be7dffcce990bed8f600c47de482e012ee7eb0e7d510d4a068326940454`. O erro ocorre no fixture de Arte Naval e está fora do diff do lote 149. Comparação fresh de baseline ainda necessária antes de classificá-lo definitivamente como preexistente.

Checks do SHA final após lote 149 ainda precisam concluir; não declarar aprovação técnica antes disso.

## Vercel

Preview READY para o SHA anterior `0d6e66c...`, deployment `dpl_7YYDFa4Dv9cQbMLUDdzYmS6NQKYN`. Não corresponde ao head atualizado pelo lote 149.
Production READY apenas para main `b3db0c3...`, deployment `dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX`.
Nenhuma correção deste PR está publicada.

## PRs concorrentes / bloqueios

PR #422 continua aberto, sem merge. PRs Manobrabilidade concorrentes identificados incluem #404, #411, #417 e #419, além de outros PRs da fila histórica. Sobreposições de IDs/loader precisam ser reconciliadas antes de merge. Não forçar integração nem contornar branch protection.

## Próximo passo

1. Confirmar workflows do head final após lote 149.
2. Se teste de 52 IDs passar, registrar o resultado; se falhar, corrigir a regressão antes de continuar.
3. Comparar ANV-0006 com execução fresh na main e manter a falha de Arte Naval separada.
4. Acompanhar Preview para SHA final até READY.
5. Retomar Manobrabilidade com o próximo lote pendente (MAN-1664–1668 reconstrução editorial; depois MAN-1679–1686 e dependências MAN-1703–1712/MAN-1716; também conciliar PRs sobrepostos e os lotes mais antigos da fila).
6. Não iniciar Navegação em Águas Restritas enquanto Manobrabilidade tiver pendências.

## Preservações

Sem alterações no banco canônico, banco separado do Simulado PSCPP, dados/histórico dos alunos, estados de atividade, quarentena ou Neon. Nenhum merge ou deploy de produção nesta execução.
