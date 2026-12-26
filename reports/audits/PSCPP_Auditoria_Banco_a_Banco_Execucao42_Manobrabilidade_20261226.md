# PSCPP_Auditoria_Banco_a_Banco — execução 42
Data: 2026-12-26
Banco ativo: Manobrabilidade
Main: ed166b3cab90597c527b286c8fe526d873f1260d
Banco canônico: data/questions/manobrabilidade.json
Blob SHA: 7d91a960b5901e1595e723d0382ddd3693616a62
Registros: 4.089
Catálogo: data/study/bibliography.js — e5ab2901f77987859aa4148b8b08189a508e7472
PR #432: OPEN/DRAFT; branch audit/manobrabilidade-1741-1743-fontes-20261224; HEAD 456f2059c0df2a49a3959a83ccd5f11b0c49716b.

## MAN-1774 — correção desta execução
Fonte primária: Lewis (ed.), Principles of Naval Architecture, Volume II, Second Revision (third edition), 1988, Chapter VI, §4.5, printed p.161 (PDF p.161), eqs. (36)–(37). PDF integral consultado na Biblioteca: Lewis E.V. Principles of Naval Architecture Second Revision. Volume II, 1988.pdf.
A página distingue “augment of resistance”, fração a, da “thrust-deduction fraction”, fração t; (1 − t) é o fator de dedução de empuxo. A definição original de MAN-1774 misturava os conceitos.
Novo override data/question-restorations/manobrabilidade-auditoria-man1774.json; blob cb4081cd6a610328ea6e3d15d516fb767a3f8510. Gabarito D preservado; cinco alternativas reconstruídas; explicação separa a, t e wake fraction w. ID, módulo, topic_code 2.18, taxonomia, histórico e estados preservados.
Loader, teste e workflow foram atualizados para MAN-1774. Catálogo não alterado porque pna-v2 e pna-v2::ch6-s4 já existem.

## Commits
3dd2ab7b507469068bdc0dac263046c9f98b4f93 — override
05cf3c8f0a6cfbfa7c64ca6a31edd1a96d273d2c — loader
5bb0021aa387044b78f1a903820ffeb9b0672bc0 — teste
363e9ffc7dbc69012d145b7a82f2d4efe1a1850f — workflow
456f2059c0df2a49a3959a83ccd5f11b0c49716b — ajuste do enunciado para satisfazer filtro textual do teste.

## Testes
Run 51977328091 no SHA 363e9ffc: npm ci SUCCESS; teste Node FAILURE na asserção question.includes(item.query), pois o enunciado não continha a expressão literal “dedução de empuxo”; build SKIPPED. Corrigido o enunciado e enviado commit 456f2059. Novo run para 456f2059 ainda não apareceu na consulta imediatamente após o push; teste corrigido e build PENDENTES, não aprovados.
Gates globais anteriores: Full Question Bank Audit SUCCESS; Audit Main Question Banks SUCCESS; CI FAILURE em ANV-0006; PSCPP Integral Bank Audit FAILURE. Sem atribuição dessas falhas a MAN-1774.

## Vercel
Preview 363e9ffc: dpl_FCyavTDUtmz8FXKg9EEewa89tVRp, QUEUED.
Preview 456f2059: dpl_Ar6TMTznqw5RsSLrgjFTANWUabAT, QUEUED.
Production READY apenas no SHA main ed166b3cab90597c527b286c8fe526d873f1260d, deployment dpl_D8raSBukkJzgsTe3TZXR3vEHoixc. Nenhuma correção publicada; sem merge/promoção.

## Pendências de Manobrabilidade
MAN-1759: cópia primária autorizada para Larsson & Raven §5.5 Eq. 5.31.
MAN-1744: inspeção visual de figuras/equações.
MAN-1754: sobreposição semântica.
MAN-1770: alerta de possível duplicidade requer comparação individual.
MAN-1774: override implementado; aguarda teste/build/Preview.
PRs concorrentes antigos ainda precisam reconciliação exaustiva por ID/path; busca de PRs retornou resultados incompletos. Não iniciar NAR antes de concluir Manobrabilidade.

## Preservações
Nenhuma alteração no banco canônico, dados/histórico de alunos, active/status/quarantine, Neon ou banco separado do Simulado PSCPP. Nenhum outro banco iniciado.