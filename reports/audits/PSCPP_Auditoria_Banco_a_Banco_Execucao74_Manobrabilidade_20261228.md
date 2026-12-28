# PSCPP — Auditoria banco a banco | Execução 74
Data: 2026-12-28
Banco ativo: Manobrabilidade
Status geral: revisão individual MAN-1759 concluída; banco ainda não homologado; PR não integrado; produção permanece na main anterior.

## 1. Reconciliação de versão
- Repositório: noconvescomdavi/simulado-pscpp
- main: ed166b3cab90597c527b286c8fe526d873f1260d (API: protected=true; objeto protection.enabled=false; required status checks enforcement_level=off).
- PR #432: OPEN, DRAFT, mergeable=true, base main; branch audit/manobrabilidade-1741-1743-fontes-20261224; HEAD 8af6b3b4fe9e15296decd7e7ad27527a4f64ba06.
- Banco canônico: data/questions/manobrabilidade.json; blob SHA 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros na versão consultada.
- Catálogo: data/study/bibliography.js; blob SHA e5ab2901f77987859aa4148b8b08189a508e7472; entrada larsson-resistance existe e contém Chapter 5.
- Loader da branch: lib/question-restorations.js; blob SHA 309978026241a14d4e1992ca493488c21d2dc114.
- Serving: lib/question-banks-source.js; importa applyContentEditorialRestoration de lib/question-restorations.js antes da política de seleção ativa.
- Override MAN-1759: data/question-restorations/manobrabilidade-auditoria-man1759.json; blob SHA fcb93ef9ea2e42fec907db632f071325541de504.
- Teste agregado: scripts/test-manobrabilidade-1741-1743.mjs; blob SHA 874ef8f7482537f2f73172c923fcf1e88af663c9.

## 2. MAN-1759 — revisão técnica individual concluída nesta execução
Fonte primária efetivamente lida na Biblioteca: “LARSSON C. Ship resistance and flow..pdf”, arquivo de 243 páginas. PDF página 50 corresponde à página impressa 31, Chapter 5 §5.5 “Wave Resistance”. A leitura da página confirmou:
- o contraste entre escoamento invíscido sem superfície livre e o caso do corpo na ou próximo à superfície, que gera padrão de ondas;
- a definição da resistência de formação de ondas como resultante líquida longitudinal da força de pressão sobre o casco;
- Eq. (5.31): integração da pressão sobre a área molhada, com a componente longitudinal da normal; a pressão inclui partes hidrostática e hidrodinâmica;
- a energia necessária para manter o sistema de ondas é relacionada ao trabalho contra essa resistência, mas não substitui a definição da força.

Cotejo do override:
- Enunciado: pergunta a definição física de wave-making resistance.
- A: cisalhamento viscoso — componente viscosa, não definição de resistência de ondas.
- B: força aerodinâmica — não corresponde.
- C: empuxo hidrostático — não corresponde à resultante longitudinal de pressão descrita.
- D: resultante longitudinal das forças de pressão no casco na presença do padrão de ondas — compatível com §5.5/Eq. 5.31.
- E: energia potencial total de todas as ondas do mar — não é a definição da força.
- Gabarito D: único compatível.
- Justificativa: distingue corretamente a definição por força de pressão da relação energética subsequente.
- Fonte/edição/localizador: Larsson & Raven, Ship Resistance and Flow (2010), Chapter 5 §5.5, p. impressa 31 / PDF p.50, Eq. (5.31).
- Taxonomia: subject I; subject_slug manobrabilidade; bibliography_id larsson-resistance; chapter_id larsson-resistance::ch5; topic_id I-larsson-resistance-ch5-1-3-resistencia-de-ondas.
- Correspondência com catálogo: larsson-resistance e Chapter 5 existem no catálogo da main.
- Correspondência com serving: loader importa manobrabilidade-auditoria-man1759.json; serving usa applyContentEditorialRestoration; teste agregado inclui MAN-1759 com gabarito D, obra larsson-resistance, capítulo ch5 e busca “resistência de formação de ondas”.
- Resultado: cotejo técnico individual concluído; nenhum defeito factual, ambiguidade de resposta ou erro de gabarito identificado; nenhum arquivo de código alterado nesta execução.

Bibliografia oficial vigente: DPC/Marinha do Brasil, “Bibliografia — Anexos 2-A e 2-B da NORMAM-311/DPC”, item 3 em Resistência do Navio, inclui Larsson & Raven, Ship Resistance and Flow (2010), Chapters 1–8. URL: https://www.marinha.mil.br/dpc/sites/www.marinha.mil.br.dpc/files/2026-04/BIBLIOGRAFIA%20-%20FINAL.pdf#page=2
Cópia da obra na Biblioteca referencia o Drive file id 13HdSKrNRXnV7T2tuKRleVVt7VTYmY7iZ. Não foi alegado acesso direto à conta Google Drive nesta execução; a conferência primária foi feita na cópia PDF da Biblioteca.

## 3. IDs e saldo individual
- MAN-1754: cotejo anterior registrado em comentário PR #432, A.601(15), B; sem correção necessária; análise de sobreposição semântica ainda pendente.
- MAN-1755: cotejo anterior registrado em comentário PR #432, A.601(15) Appendix 2, E; correção editorial canônico→override confirmada; sem novo patch nesta execução.
- MAN-1787: correção editorial anterior e teste individual concluído em workflow do HEAD 8af6b3b.
- MAN-1759: concluída nesta execução, sem alteração de código.
- MAN-1744: override declara revisão textual e inspeção visual da Fig. 120 em PNA Vol. III §13.5; essa evidência é declarada no pack, mas não foi refeita nesta execução.
- MAN-1757/1758 e demais IDs descritos no PR: não reclassificados como revisões novas nesta execução; histórico do PR preservado.
- Pendências expressas anteriores: MAN-1781 (fonte específica §17.9 a recuperar); MAN-3915 (fonte primária autorizada a recuperar); MAN-1744 (reconciliação da inspeção visual/proveniência e validação de teste); MAN-1754 (sobreposição semântica); reconciliar PRs concorrentes antes de merge.

## 4. Testes e baseline
No HEAD 8af6b3b4fe9e15296decd7e7ad27527a4f64ba06, 13 workflows foram associados ao PR/push: 11 SUCCESS e 2 FAILURE.
- Manobrabilidade MAN-1741–1776: SUCCESS (inclui teste de MAN-1759 e build, conforme conclusão do workflow).
- MAN-1777–1780, MAN-1780 individual, MAN-1782–1784, MAN-1786, MAN-1787, grupos 1338/1392/1446, 1500/1554/1608, 1665/1668, Audit Main Question Banks e Full Question Bank Audit: SUCCESS.
- CI: FAILURE em “Complete assertion stems and shared component regression”; erro ANV-0006, hash atual 6851ac73729f9fba2729b6a493534e40acdc19a5f83ef9408943a46460cc811f vs esperado 14b37be7dffcce990bed8f600c47de482e012ee7eb0e7d510d4a068326940454.
- Baseline main SHA ed166b3 foi consultada: run push 51626842121 também falhou no mesmo step e com os mesmos hashes de ANV-0006. Portanto essa falha é preexistente, não regressão introduzida pelo PR.
- PSCPP Integral Bank Audit: FAILURE em taxonomia de Arte Naval (IDs AN-C10-* divergentes dos ANV-* e expansões sem question_type/provenance). Não foi demonstrada baseline integral equivalente nesta execução; permanece bloqueio global não classificado como preexistente.
- Não foi declarada aprovação técnica por triagem automatizada. Os gates específicos de Manobrabilidade citados acima passaram, mas a auditoria integral do banco continua aberta.

## 5. PRs, proteção e publicação
- PR #432 OPEN/DRAFT, mergeable=true, 124 arquivos alterados, 10.638 adições, 4 remoções. Nenhum merge nesta execução.
- PRs concorrentes abertos relevantes: #431, #433, #434, #435; histórico também contém PRs anteriores. Diffs compartilhados precisam ser reconciliados.
- main aparece como branch protegida (enabled=true; required status checks enforcement off no endpoint lido). Não se contornou proteção nem se escreveu na main.
- Vercel Preview do HEAD 8af6b3b: deployment dpl_DEhXocNT8xUsZFSQsvJGVt6e4482, READY, commit ref audit/manobrabilidade-1741-1743-fontes-20261224, SHA correto 8af6b3b4fe9e15296decd7e7ad27527a4f64ba06. URL: https://estibordo-pscpp-cj2c9kdzf-estibordo.vercel.app
- Production: deployment dpl_D8raSBukkJzgsTe3TZXR3vEHoixc, READY, target production, main SHA ed166b3cab90597c527b286c8fe526d873f1260d. Nenhuma correção deste PR está publicada.

## 6. Biblioteca e checkpoints
- Busca dirigida na Biblioteca pelo prefixo PSCPP_Auditoria_Banco_a_Banco e pelos nomes das execuções 72/73 não retornou checkpoint correspondente.
- Listagem de /PSCPP_Auditoria/Checkpoints mostrou arquivos de outra série (PSCPP_CHECKPOINT_* e PSCPP_BLOCO_195_*); não foi identificado checkpoint com o prefixo solicitado entre os resultados recentes.
- Este documento deve ser salvo na Biblioteca como /PSCPP_Auditoria/Checkpoints/PSCPP_Auditoria_Banco_a_Banco_Execucao74_Manobrabilidade_20261228.md.

## 7. Próxima execução
Continuar somente Manobrabilidade. Próximo lote: revisar MAN-1781 e MAN-3915 após localizar as respectivas fontes primárias autorizadas; em paralelo, reconciliar a pendência semântica de MAN-1754 e validar proveniência/testes de MAN-1744. Não iniciar Navegação em Águas Restritas antes de concluir e publicar Manobrabilidade. Não alterar banco canônico, dados de alunos, histórico, estados de atividade/quarentena, Neon ou banco separado do Simulado PSCPP.


## 8. Atualização pós-checkpoint (2026-12-28)
- Primeiro commit documental: e4d3c097ff99b7ff05bf782a1a5aaf2e9635f49b.
- Após esse commit, o branch PR continuou OPEN/DRAFT e o HEAD de código permaneceu com os mesmos arquivos de Manobrabilidade; a main permaneceu em ed166b3cab90597c527b286c8fe526d873f1260d.
- Workflows disparados pelo commit documental e observados na última consulta: MAN-1777–1780 run 52277093725 IN_PROGRESS; MAN-1787 run 52277093865 IN_PROGRESS.
- Preview para SHA e4d3c097ff99b7ff05bf782a1a5aaf2e9635f49b: deployment dpl_BGWoYbPNd5CSFXoyRytsmA2LSbUW BUILDING, URL https://estibordo-pscpp-kz7yaxazt-estibordo.vercel.app.
- Production continua READY para SHA main ed166b3cab90597c527b286c8fe526d873f1260d; nenhum conteúdo do PR publicado.
- A tentativa de upload deste checkpoint na Biblioteca falhou com library_storage_limit_exceeded; nenhuma exclusão foi realizada.
