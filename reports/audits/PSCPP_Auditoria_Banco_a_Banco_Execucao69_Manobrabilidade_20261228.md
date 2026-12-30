# PSCPP_Auditoria_Banco_a_Banco — Execução 69 — Manobrabilidade
Data: 2026-12-28 (America/Sao_Paulo)

## Estado da execução
- Banco ativo: Manobrabilidade. Não iniciar NAR enquanto Manobrabilidade não estiver concluída e publicada.
- Repositório: https://github.com/noconvescomdavi/simulado-pscpp
- Main confirmada: `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Banco canônico vigente: `data/questions/manobrabilidade.json`, blob SHA `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- Catálogo vigente: `data/study/bibliography.js`, blob SHA `e5ab2901f77987859aa4148b8b08189a508e7472`; entrada `msc137` já existe, sem necessidade de alteração.
- Serving: `lib/question-banks-source.js` chama `applyContentEditorialRestoration`; loader: `lib/question-restorations.js`.
- O banco canônico e o banco separado do Simulado PSCPP não foram alterados.

## Checkpoint anterior e Biblioteca
- Checkpoint de execução 68 está anexado à conversa e contém o estado anterior.
- Busca semântica e listagem recursiva da Biblioteca não localizaram arquivo com prefixo `PSCPP_Auditoria_Banco_a_Banco` nesta execução. O novo checkpoint foi salvo versionado no GitHub; não alegar que foi salvo na Biblioteca.
- A execução anterior relatou `library_storage_limit_exceeded`; não houve exclusão ou substituição de arquivos.

## Revisão individual concluída nesta execução — MAN-1787
- ID canônico: MAN-1787; gabarito B; módulo 4; `topic_code=4.31`; taxonomia `msc137::annex6`; dificuldade Médio; estilo Conceitual.
- Defeito comprovado: enunciado e alternativas canônicos tinham cenário artificial e definição incompleta do diâmetro tático. A alternativa B dizia apenas distância transversal ao rumo inicial, sem incluir o marco de mudança de rumo de 180° nem a referência ao ponto de meia-nau e à ordem de leme.
- Fonte primária oficial: IMO Resolution MSC.137(76), adotada em 04/12/2002, Annex 6 §§4.1.2 e 4.2.4, página impressa 3 / PDF p.3. Cópia oficial hospedada pelo U.S. Coast Guard: https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137%2876%29.pdf#page=3
- §4.1.2 define midship point; §4.2.4 define tactical diameter como a distância do ponto de meia-nau desde a posição em que é dada a ordem de leme até a mudança de rumo de 180°, medida perpendicularmente ao rumo original.
- Correção: enunciado direto; alternativa B contém os quatro elementos da definição. Distratores distinguem avanço (90° longitudinal), transferência a 90°, comprimento total de trajetória e grandeza de parada.
- Gabarito B, ID, módulo, topic_code, dificuldade, estilo, active/status e identidade canônica preservados.
- Comparação dirigida com MAN-1780 e MAN-1782–1786; varredura semântica integral dos 4.089 registros continua pendente.
- Entrada bibliográfica `msc137` já existente no catálogo; sem alteração de catálogo.

## Implementação
- Novo override: `data/question-restorations/manobrabilidade-auditoria-man1787.json`.
- Loader: `lib/question-restorations.js`, import e inclusão no Map de `auditedContentEdits.manobrabilidade`.
- Novo teste: `scripts/test-manobrabilidade-1787.mjs`, verifica banco canônico, resposta, cinco alternativas distintas, fonte/localizador, taxonomia, filtro e presença em `collectActiveQuestionBanks()` (conteúdo ativo servido ao aluno).
- Novo workflow: `.github/workflows/manobrabilidade-1787.yml`, executa `npm ci`, teste dedicado e `npm run build`.
- Correção adicional do harness agregado: `scripts/test-manobrabilidade-1777-1779.mjs` agora compara MAN-1780 com seu override específico `manobrabilidade-auditoria-man1780.json`, em vez do stem legado do pack MAN-1777–1779. A falha do run 52225088720 foi exatamente essa comparação obsoleta.
- Commits nesta execução: pack `bedd0ee7b961cd3777c834e78087315874a927f6`; loader `279282e3157728e75032504fe1479000134ccee5`; teste agregado `f0e4694b4c9ea7e62c08d6879eda4d040232c329`; teste MAN-1787 `df9e777e41fc68df841c0d8124333fc80c1d6ddf`; workflow MAN-1787 `3fbcc1a8b30456ca4fa54d86ee89904710ddc845`.

## PRs de auditoria existentes
- PR #432: Manobrabilidade, OPEN/DRAFT, base main; 116 arquivos no diff reportado. HEAD observado antes do novo lote: `50ef65901ef0384e45832c3d9360907fb06aa0cd`. PR contém múltiplos lotes e dependências; não promover a READY nem fazer merge sem reconciliação e gates.
- PR #433: MAN-1664/MAN-1667, OPEN/DRAFT.
- PR #434: MAN-3916, OPEN/DRAFT; MAN-3915 depende da fonte primária Larsson & Raven 2010, file ID Drive `13HdSKrNRXnV7T2tuKRleVVt7VTYmY7iZ`, não acessível na rodada anterior.
- PR #435: MAN-3920, OPEN/DRAFT.
- Não houve merge. Main está protegida; nenhuma proteção foi contornada.

## Validação e publicação
- No SHA anterior `50ef659...`: MAN-1780 individual SUCCESS; MAN-1782/1783/1784 SUCCESS; MAN-1786 SUCCESS; lote MAN-1741–1776 SUCCESS; Audit Main Question Banks SUCCESS; Full Question Bank Audit SUCCESS; CI FAILURE; PSCPP Integral Bank Audit FAILURE; agregado MAN-1777–1780 FAILURE por expectativa textual obsoleta em MAN-1780. O teste agregado foi corrigido nesta execução; novo resultado ainda pendente.
- A falha CI de ANV-0006 foi documentada como reproduzida na main; a falha integral de taxonomia de Arte Naval não tem baseline integral equivalente comprovada.
- Novos gates de MAN-1787 e agregado MAN-1777–1780 precisam concluir no HEAD deste checkpoint. Não declarar aprovação antecipada.
- Vercel Preview para checkpoint anterior `50ef659...`: READY (deployment `dpl_HRxeqPtxGZU95vqDJ2z8Zx8sUfcs`), mas não inclui MAN-1787 nem o harness corrigido desta execução.
- Production permanece READY somente para main `ed166b3...` (deployment `dpl_D8raSBukkJzgsTe3TZXR3vEHoixc`). Correções desta branch não publicadas.

## Pendências e próximo lote
- MAN-1780: novo gate agregado após correção do teste.
- MAN-1781: fonte §17.9 fora do recorte bibliográfico autorizado.
- MAN-1754: sobreposição semântica.
- MAN-1759 e MAN-3915: confirmação em cópia primária autorizada de Larsson & Raven (2010).
- MAN-1744: inspeção visual de figuras/equações.
- Reconciliar PRs #432–#435 e PRs mais antigos concorrentes de Manobrabilidade antes de merge.
- Próximo lote: confirmar gates/build do HEAD desta execução e revisar próximo ID pendente independente de Manobrabilidade; manter NAR sem início até a conclusão/publicação do banco.

## Integridade
Nenhuma alteração em dados de usuários, histórico, estados de atividade/quarentena, Neon ou banco separado do Simulado PSCPP. Sem merge ou deploy de produção nesta execução.
