# PSCPP_Auditoria_Banco_a_Banco — execução 19
Data: 25/12/2026
Banco: Manobrabilidade
Lote individual: MAN-1760
PR: #432 — branch `audit/manobrabilidade-1741-1743-fontes-20261224`
HEAD de código após correção do teste: `a97a3452a38e2e598d6a39f06d09ec0363f5e854`; checkpoint documental final: `f1bc7cf8c7feab0bf16f5e707f197d48a8708528`

## Reconciliação
- Main confirmada: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Compare main...PR antes deste lote: ahead 90, behind 0; main é ancestral do PR.
- Banco canônico `data/questions/manobrabilidade.json`: blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- Loader main `lib/question-restorations.js`: blob `a337a1ae264aec158c7e7926e7f331070b40e4a4`.
- Catálogo main `data/study/bibliography.js`: blob `e5ab2901f77987859aa4148b8b08189a508e7472`.
- PR #432 OPEN/DRAFT, mergeable, não merged.

## MAN-1760
- Gabarito E preservado; módulo 1; topic_code 1.4; tópico Número de Reynolds.
- Defeitos: enunciado artificial/template, alternativas padronizadas, justificativa tautológica e localizador amplo Chapters 1–8.
- Fonte primária oficial: ITTC, *Practical Guidelines for Ship Resistance CFD*, 7.5-03-02-04, Effective Date 2024, Revision 02, §2.1 — Preliminaries, p.3 of 9 / PDF p.3, Eqs. (1)–(2). URL: https://ittc.info/media/11960/75-03-02-04.pdf#page=3
- Evidência: §2.1 define Re = ρ V Lpp / μ e Fr = V / √(gLpp), identifica ambos como parâmetros adimensionais para escoamentos viscosos/turbulentos com superfície livre ao redor de navios e explica que medem a importância relativa dos efeitos viscosos e inerciais.
- Correção: enunciado direto; alternativas A–E reconstruídas; E é a única que identifica Reynolds e a relação inércia/viscosidade; justificativa explica fórmula e variáveis; source/taxonomia migradas para `ittc-resistance-cfd-2024::sec2-1`.
- Preservados ID, gabarito, módulo, topic_code, tópico, dificuldade e estilo. O registro canônico não possui campos de estado; nada foi criado/alterado.
- Não se declara unicidade semântica global nem ausência de duplicatas no banco inteiro.

## Implementação
- Pack `data/question-restorations/manobrabilidade-auditoria-man1760.json`.
- Loader: import e inclusão na map efetiva de `auditedContentEdits.manobrabilidade`.
- Catálogo: novo registro `ittc-resistance-cfd-2024`, seção `sec2-1`.
- Teste: verifica ID, gabarito, locator, cinco textos distintos, taxonomia e facetas.
- Workflow: filtros de PR e push incluem o novo pack.
- Banco canônico preservado.

## Commits
- Pack `8ecb808818ecf6a9e8a6fc6a7f28e0bbada450f8`.
- Catálogo `6847f358754b93bcca1d19e63546db86a74747cf`.
- Loader `53f3afb41a0b46aeb65c7cc1a430c748b2b48606`.
- Teste `78d1823c12f1d4985daa57851fc67530d91b99d7`.
- Workflow/HEAD `b8c1045244da16f70bb98b42def57c390f974c47`.

## Validação e produção
- Checks do novo HEAD: aguardando GitHub Actions.
- PR #432 OPEN/DRAFT, sem merge.
- Preview SHA documental anterior `74d66aa39aafb29e46d594143abf33856e5b2755`: READY, porém CI falhou em ANV-0006 e PSCPP Integral Bank Audit falhou em taxonomia Arte Naval.
- Production READY apenas para SHA `ed166b3cab90597c527b286c8fe526d873f1260d`; main atual `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`, portanto produção está atrás da main.
- Falhas anteriores: ANV-0006 (6851ac... vs 14b37b..., reproduzida na main) e taxonomia de Arte Naval sem baseline integral equivalente.

## Pendências e próximo lote
- MAN-1759: confirmar Eq. (5.31) em cópia primária autorizada; cópia usada anteriormente era de terceiro.
- MAN-1754: sobreposição semântica pendente.
- MAN-1744: inspeção visual de figuras/equações.
- Manobrabilidade não concluída; não iniciar NAR.
- Retomar checks/Preview de MAN-1760; se gate dedicado passar, MAN-1761.
- Nenhum dado de usuário, histórico, estado de atividade/quarentena, banco separado do Simulado PSCPP ou Neon foi alterado.
