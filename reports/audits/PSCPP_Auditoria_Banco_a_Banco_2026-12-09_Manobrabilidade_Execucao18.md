# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 18
Data: 2026-12-09

## Reconciliação
Repositório: noconvescomdavi/simulado-pscpp
Main HEAD: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
Banco `data/questions/manobrabilidade.json`: blob 7d91a960b5901e1595e723d0382ddd3693616a62 — 4.089 objetos.
Loader `lib/question-restorations.js`: blob a337a1ae264aec158c7e7926e7f331070b40e4a4.
Restauração `data/question-restorations/manobrabilidade-05.json`: blob fb481e920ac5bf678172a4759ca9b6c689f7ae86.
Catálogo `data/study/bibliography.js`: blob e5ab2901f77987859aa4148b8b08189a508e7472.

## Checkpoints prévios
Issue #409 registrou MAN-1374–1383 e indicou MAN-1384–1393 como próximo bloco. Issue #232 já tinha triagem de MAN-1384–1393, sem homologação bibliográfica; não foi recontado. Esta execução cobre MAN-1394–1403.

## Lote MAN-1394–1403
- MAN-1394 — Propulsores contra-rotativos — D: assertivas misturam duas proposições falsas e duas plausíveis; proveniência v4 inclui MAN-1398. Conferir IDs de origem e redundância.
- MAN-1395 — Interação casco-propulsor — E: distratores absolutos; explicação genérica; contexto hidrodinâmico artificial.
- MAN-1396 — Dedução de empuxo — A: não apresenta fração t=(T-R)/T nem condições de ensaio.
- MAN-1397 — Eficiência propulsiva — B: definição vaga, sem relações quantitativas/partição de eficiências.
- MAN-1398 — Propulsores contra-rotativos — C: sobreposição conceitual explícita com MAN-1394; proveniência cruzada.
- MAN-1399 — Força no leme — D: Lewis III, Chapter IX sem seção/página precisa; faltam condições de velocidade e incidência.
- MAN-1400 — Momento de guinada do leme — E: não identifica centro de referência nem convenção do braço.
- MAN-1401 — Razão de aspecto do leme — A: definição geométrica incompleta, sem convenção de área/span/chord.
- MAN-1402 — Ângulo de leme — B: afirmação qualitativa sem faixa de incidência/estol.
- MAN-1403 — Escoamento do propulsor sobre o leme — C: efeito condicionado sem especificar regime do propulsor/posição do leme.

Padrões: nove itens usam enquadramento artificial repetido sobre “revisão dos parâmetros usados em um modelo hidrodinâmico”; explicações padronizadas não justificam cada distrator; Lewis II e III citados por grupos amplos de seções, sem páginas.

## Fontes e decisão
A Biblioteca contém Lewis PNA II e III, Second Revision, 1988. Busca textual confirmou PNA II §1.4 Propulsive Efficiency e §§4.6–4.7 Hull/Propulsive Efficiency, além de conteúdo PNA III sobre forças laterais e momentos de guinada. As páginas/figuras/equações individuais não foram cotejadas nesta rodada. Status: triagem individual, não homologação bibliográfica. Nenhuma alteração ou PR de correção foi feito; não alterar gabaritos sem cotejo paginado e revisão da proveniência.

## Testes, PR e deploy
Sem patch: não executados testes de runtime, catálogo, filtros, seleção, build ou CI para este lote. Nenhum merge/publicação de correção. Vercel: deployments de branches MAN-963 e MAN-964 aparecem READY como previews, não como produção. Produção não foi atribuída a um SHA corrigido nesta execução. Não usar Neon.

## Pendências e próximo lote
Próximo: MAN-1404–1413. Priorizar páginas Lewis II/III e revisar MAN-1394/MAN-1398 em conjunto. Conferir concorrência/overrides efetivos antes de qualquer edição. Biblioteca upload falhou por limite de armazenamento; checkpoint preservado nesta branch e na issue #416.
Nenhum dado de aluno, histórico, estado de atividade, banco separado do Simulado PSCPP ou questão em quarentena foi alterado.
Issue de rastreio: https://github.com/noconvescomdavi/simulado-pscpp/issues/416


## Adendo — precedência de restaurações
A leitura integral do loader confirmou que `manobrabilidade-05.json` não é a única camada efetiva. `applyQuestionRestorations` aplica RESTORATIONS (man1–man5 e lotes MSC.137 1–38); depois `applyContentEditorialRestoration` aplica `contentEdits` (lotes 39–90) e, por fim, `auditedContentEdits` (fontes-lote 91–138). A busca dos IDs MAN-1394–1403 nesses lotes ainda não foi concluída. Assim, a triagem desta execução descreve o banco canônico; não afirma que esses são os textos efetivamente servidos. A correspondência final por ID entre banco, restauração e conteúdo servido permanece pendente, assim como runtime/filtros.
