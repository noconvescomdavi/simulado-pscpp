# PSCPP_Auditoria_Banco_a_Banco — execução 24 — Manobrabilidade — 25/12/2026

## Reconciliação
- Main consultada: ed166b3cab90597c527b286c8fe526d873f1260d.
- Banco canônico data/questions/manobrabilidade.json: blob 7d91a960b5901e1595e723d0382ddd3693616a62, 4.089 registros.
- Catálogo data/study/bibliography.js: blob e5ab2901f77987859aa4148b8b08189a508e7472.
- Serving: lib/question-banks-source.js; loader: lib/question-restorations.js.
- PR #432 OPEN/DRAFT. Compare main...branch: 111 commits ahead, 0 behind; merge base é a main.
- Preview Vercel dpl_FX7FoAcSLiTbTDJN8RRgpUT66r5e READY para SHA bfb5c1a908ebd494411684bca0f963c5042776b2. Production dpl_D8raSBukkJzgsTe3TZXR3vEHoixc READY para main ed166b3cab90597c527b286c8fe526d873f1260d. Preview não é produção.
- Busca da Biblioteca pelo prefixo PSCPP_Auditoria_Banco_a_Banco: sem resultado. Upload anterior recusado por library_storage_limit_exceeded; gravação na Biblioteca não confirmada.

## Lote individual — MAN-1744
- Original canônico: módulo 5, topic_code 5.42, tópico Squat, gabarito D. Enunciado original tinha moldura artificial e alternativas repetitivas; locator abrangia múltiplas seções sem página.
- Override já existente no pack manobrabilidade-auditoria-1741-1743.json; ID e gabarito D preservados. O item pergunta a definição de squat; alternativas distinguem carga estática, movimento por ondas, trim sem sinkage, combinação sinkage+trim e cavitação.
- Fonte primária: Lewis (ed.), Principles of Naval Architecture, Volume III, Second Revision, SNAME, 1989; Chapter IX §13.5, Sinkage and Trim. PDF página 299, página impressa 290.
- Leitura direta da página impressa 290: sinkage é deslocamento vertical descendente do centro de gravidade; trim positivo é rotação bow-up; squat é o movimento resultante de sinkage e rotação bow-up. O texto ressalva que trim pode ser bow-down em baixa velocidade em água rasa.
- Locator atualizado de aproximado pp.289–291 para printed p.290/PDF p.299. Evidência e método registrados em provenance.
- Commit pack: 8dcfabb2504dcd4871e39959abcd1a0724dacd1f; novo blob d829d56c398f102427c0b73ea60067b58101c345.
- Limite: figuras 117–120 não foram inspecionadas visualmente; nenhuma figura/equação foi usada para sustentar a definição. A revisão textual está concluída; inspeção visual permanece pendente se essas figuras forem usadas por outras questões.

## Testes e integração
- O teste scripts/test-manobrabilidade-1741-1743.mjs já inclui MAN-1744 no vetor expected e verifica ID, gabarito, obra/capítulo, consulta squat, locator §13.5 e serving runtime. Não foi alterado.
- A atualização do pack deve disparar o workflow dedicado por push. Novo resultado ainda não disponível nesta gravação.
- Nenhuma alteração no banco canônico ou catálogo; nenhum dado de aluno, histórico, status ativo/quarentena ou banco separado do Simulado PSCPP alterado.
- Nenhum merge ou deploy de produção. PR #432 permanece draft; não integrar antes de fechar pendências e reconciliar PRs concorrentes.

## Pendências
1. MAN-1759: confirmar Eq. (5.31) em cópia primária autorizada.
2. MAN-1754: resolver análise de sobreposição semântica.
3. MAN-1744: inspeção visual de figuras 117–120 somente se forem usadas como evidência adicional; definição textual §13.5 conferida.
4. MAN-1763 e seguintes ainda não revisadas individualmente.
5. Reconciliar PRs concorrentes antes da integração.
6. Aguardar gate disparado pelo commit desta execução e Preview do novo HEAD.

## Próximo lote
Permanecer em Manobrabilidade. Próxima revisão individual: MAN-1763, sem abandonar as dependências MAN-1759 e MAN-1754.
