# PSCPP_Auditoria_Banco_a_Banco — execução 41
Data: 2026-12-26
Banco ativo: Manobrabilidade
Repositório: noconvescomdavi/simulado-pscpp

## Reconciliação GitHub
- Branch base: main.
- SHA de main registrado no PR #432: ed166b3cab90597c527b286c8fe526d873f1260d.
- Banco canônico: data/questions/manobrabilidade.json.
- Blob SHA histórico confirmado: 7d91a960b5901e1595e723d0382ddd3693616a62.
- Inventário: 4.089 registros.
- PR #432: OPEN, DRAFT, mergeable=true, mergeable_state=unstable.
- Branch: audit/manobrabilidade-1741-1743-fontes-20261224.
- HEAD: 52ab95cbd73b07330c51029298b44ff85ad1e46d.
- PR title/body permanecem desatualizados em relação ao escopo real: título fala MAN-1741–1773; corpo principal ainda descreve 1741–1760, mas adendos documentam até MAN-1773. Não alterar sem revisar o histórico integral e os comentários.

## Serving e arquivos efetivos
- Banco canônico: data/questions/manobrabilidade.json (não alterado).
- Overrides: data/question-restorations/manobrabilidade-auditoria-1741-1743.json e arquivos individuais manobrabilidade-auditoria-man1745.json até man1773.json, conforme lista de arquivos alterados do PR.
- Loader: lib/question-restorations.js.
- Serving: lib/question-banks-source.js.
- Catálogo: data/study/bibliography.js.
- Teste: scripts/test-manobrabilidade-1741-1743.mjs.
- Workflow: .github/workflows/manobrabilidade-1741-1743.yml.
- Observação: workflow repete o path MAN-1773 no filtro pull_request e não inclui MAN-1774. A trilha do PR está acumulando checkpoints, mas a cobertura de MAN-1774 ainda não existe.

## MAN-1774 — revisão individual desta execução
Registro confirmado no banco canônico da main:
- ID MAN-1774; módulo 2; topic_code 2.18; tópico “Dedução de empuxo”; dificuldade Médio; gabarito D.
- Fonte declarada: Lewis, Principles of Naval Architecture, Volume II, 2nd Revision, 1988, Chapter VI, Sections 1, 2, 4, 6, 7 and 10.
- Defeito editorial comprovado: preâmbulo “discussão de segurança antes de uma manobra em baixa velocidade” repetido no enunciado e em todas as alternativas.
- Defeito de precisão conceitual: a alternativa D e a explicação descrevem “aumento efetivo da resistência do casco associado à ação do propulsor”, formulação que mistura “augment of resistance” com “thrust deduction”. O título do §4.5 distingue os dois conceitos; não é seguro homologar D como definição da dedução de empuxo sem ajustar a proposição e validar a fórmula e a convenção de sinais.
- A cópia do Lewis Volume II foi localizada na Biblioteca: Lewis E.V. Principles of Naval Architecture Second Revision. Volume II, 1988.pdf.
- Sumário da obra confirma Chapter VI, §4.5 “Augment of Resistance and Thrust Deduction”, página impressa 161.
- Páginas PDF 168–172 (impressas 159–163) foram lidas. Elas documentam fração de esteira, fração de dedução de empuxo e fórmulas empíricas; a extração de texto não expõe integralmente as equações (47)–(52). Não registrar fórmula específica como integralmente cotejada.
- Evidência consultada: páginas PDF 168–172, impressas 159–163. O texto confirma a existência de fração de dedução de empuxo distinta da fração de esteira e a discussão de seus efeitos sobre a eficiência do casco. A formulação exata da alternativa D permanece tecnicamente pendente.
- Decisão: NÃO corrigir nem alterar gabarito nesta execução. Preservar ID e estado; registrar como pendência de revisão da definição/formulação e de extração visual da equação relevante.
- Próximo passo para MAN-1774: inspeção da imagem da página impressa 161 e da equação (47), conferir definição de R, T e t e a distinção entre augment of resistance e thrust deduction; então reconstruir item com uma única proposição inequívoca, cotejar todas as alternativas e justificar gabarito D ou corrigir apenas se a fonte demonstrar erro.

## Validação do PR #432 no HEAD 52ab95c
- Gate dedicado MAN-1741–1773, run 51962860995: SUCCESS. npm ci, teste Node de serving/filtros e npm run build concluíram SUCCESS.
- Audit Main Question Banks, run 51962860873: SUCCESS.
- Full Question Bank Audit, run 51962860890: SUCCESS.
- CI, run 51962860893: FAILURE em “Complete assertion stems and shared component regression”, ANV-0006.
- PSCPP Integral Bank Audit, run 51962860895: FAILURE. Não há evidência nesta execução de falha originada em Manobrabilidade.
- Status combinado Vercel para HEAD 52ab95: pending no momento da consulta; deployment correspondente dpl_5dwABAzM9ZH1h9KcWigQm4diTxJp posteriormente retornou READY, target null (Preview), SHA exato 52ab95cbd73b07330c51029298b44ff85ad1e46d.
- Production: READY somente no SHA main ed166b3cab90597c527b286c8fe526d873f1260d, deployment dpl_D8raSBukkJzgsTe3TZXR3vEHoixc. Não contém as correções do PR #432.
- Nenhum merge ou promoção efetuados.

## Pendências do banco
- MAN-1759: confirmar Larsson & Raven §5.5 Eq. 5.31 em cópia primária autorizada.
- MAN-1744: inspeção visual de figuras/equações.
- MAN-1754: análise de sobreposição semântica.
- MAN-1770: alerta automático de possível duplicidade exige comparação manual.
- MAN-1774: definição de thrust deduction versus augment of resistance; inspeção visual da equação (47).
- MAN-1775 em diante: não iniciar antes de fechar os itens prioritários e reconciliar PRs concorrentes.
- PRs concorrentes permanecem abertos; reconciliar arquivos/IDs antes de qualquer merge.

## Biblioteca
- Busca e listagem recursiva da Biblioteca não localizaram checkpoint com prefixo PSCPP_Auditoria_Banco_a_Banco.
- Não foi possível confirmar armazenamento na Biblioteca; checkpoints anteriores reportaram library_storage_limit_exceeded.
- Este checkpoint será preservado no GitHub como contingência durável.

## Proteções
- Nenhuma alteração no banco canônico, dados de usuários, histórico, estados de atividade/quarentena, banco separado do Simulado PSCPP ou Neon.
- Nenhum outro banco iniciado.
- Próxima execução permanece em Manobrabilidade.
