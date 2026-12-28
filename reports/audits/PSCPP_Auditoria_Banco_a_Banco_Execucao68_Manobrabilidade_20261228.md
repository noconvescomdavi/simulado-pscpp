# PSCPP_Auditoria_Banco_a_Banco — Execução 68 — Manobrabilidade
Data: 2026-12-28 (America/Sao_Paulo)

## Reconciliação
- Repositório: noconvescomdavi/simulado-pscpp; branch de auditoria: audit/manobrabilidade-1741-1743-fontes-20261224.
- Main consultada: ed166b3cab90597c527b286c8fe526d873f1260d.
- Banco canônico: data/questions/manobrabilidade.json; blob SHA 7d91a960b5901e1595e723d0382ddd3693616a62; validação declarada no arquivo: 4.089 registros.
- Catálogo: data/study/bibliography.js; blob SHA e5ab2901f77987859aa4148b8b08189a508e7472.
- Loader de restaurações: lib/question-restorations.js; blob SHA a337a1ae264aec158c7e7926e7f331070b40e4a4.
- Banco canônico não foi alterado. Restaurações/overrides são aplicados pelo loader; não se alterou banco separado do Simulado PSCPP.

## Checkpoint anterior e PR
- PR #432: OPEN, DRAFT, não merged; base main ed166b3; branch acima.
- HEAD antes desta execução: dd90822d0a72de85e0594df33b34e5577d672df7.
- Comentário cumulativo da execução 66 consultado; checkpoint execução 67 não foi localizado na Biblioteca por busca exata/título.
- Atualização desta execução: commit d57c3466000f17af192d69ff1506d5bc0b6caeea.
- PR concorrentes abertos identificados: #432 (principal), #433, #434, #435 e outros PRs de Manobrabilidade; não integrados.

## Lote individual e evidência
### MAN-1780
- Override servido em data/question-restorations/manobrabilidade-auditoria-man1780.json.
- ID e gabarito E preservados; cinco alternativas A–E; source Lewis, Principles of Naval Architecture, Volume III, Second Revision, Chapter IX §14.2, páginas impressas 293–294 (PDF 302–303), conforme ficha do override.
- O enunciado servido é: “Segundo Lewis, qual grandeza caracteriza diretamente o estol de um leme?”
- A comparação dirigida com MAN-1781, MAN-1784, MAN-1785 e MAN-1786 consta na ficha; varredura semântica integral continua pendente.
- O run 52218291986 (MAN-1780 individual) concluiu SUCCESS no SHA dd90822.
- O workflow agregado run 52218291824 falhou no passo de validação porque o teste esperava literalmente o enunciado antigo: “À medida que o ângulo de ataque ... qual alteração caracteriza o estol do leme?”, enquanto o override servido continha o enunciado conciso acima. npm ci passou; build foi ignorado após a falha.
- Correção aplicada ao teste scripts/test-manobrabilidade-1777-1779.mjs: removida a asserção literal contraditória; a validação continua verificando padrão semântico do enunciado e compara served.question com item.question do pack, além de gabarito, cinco alternativas únicas, fonte, taxonomia, filtros e preservação de active/status.
- Commit da correção: d57c3466000f17af192d69ff1506d5bc0b6caeea. A execução do novo gate neste SHA ainda não foi observada; portanto não declarar o lote aprovado.
- Não houve nova alteração editorial de enunciado/gabarito nesta execução.

## Workflows observados no SHA dd90822
- 52218291986 — MAN-1780 individual: SUCCESS.
- 52218291824 — MAN-1777–1780 agregado: FAILURE, causa específica descrita acima.
- 52218291880 — MAN-1782/1783/1784: SUCCESS.
- 52218291844 — MAN-1786: SUCCESS.
- 52218291849 — MAN-1741–1776: SUCCESS.
- 52218291831 — Audit Main Question Banks: SUCCESS.
- 52218291774 — Full Question Bank Audit: SUCCESS.
- 52218291928 — CI: FAILURE.
- 52218291889 — PSCPP Integral Bank Audit: FAILURE.
- No status agregado consultado, Vercel estava pending para Preview https://vercel.com/estibordo/estibordo-pscpp/Hs8Hu5f4zQGDKNMrzz9zxBJC6gKJ. Production não foi confirmada para SHA da branch.
- Baseline CI ANV-0006 havia sido documentada em comentário anterior como reproduzida na main; Integral Audit Arte Naval não possui baseline integral equivalente comprovada.

## Estado e dependências
- MAN-1780: conteúdo editorial tem cotejo descrito no override; gate individual SUCCESS no SHA anterior; gate agregado falhou por teste desatualizado; novo gate pendente.
- MAN-1781: dependência de recorte bibliográfico §17.9.
- MAN-1754: sobreposição semântica pendente.
- MAN-1759: requer confirmação em cópia primária autorizada de Larsson & Raven.
- MAN-1744: inspeção visual de figuras/equações pendente.
- MAN-3915: cópia primária autorizada de Larsson & Raven pendente.
- Outros IDs e PRs de Manobrabilidade permanecem em revisão; nenhum saldo total de aprovação foi calculado nesta execução.

## Próximo lote
1. Aguardar e inspecionar o gate do commit d57c346.
2. Confirmar MAN-1780 agregado, build e filtros runtime.
3. Reconciliar todos os PRs concorrentes de Manobrabilidade e suas sobreposições antes de merge.
4. Retomar o próximo ID individual ainda não tecnicamente cotejado, sem saltar dependências nem marcar triagem automatizada como aprovação.
5. Não iniciar Navegação em Águas Restritas até Manobrabilidade estar concluída e publicada.

## Integridade
Nenhum dado de aluno, histórico, estado de atividade/quarentena, Neon ou banco separado do Simulado PSCPP foi alterado. Main não foi modificada. Nenhum merge ou deploy de produção foi realizado.
