# PSCPP_Auditoria_Banco_a_Banco — execução 45
Data: 2026-12-26
Banco: Manobrabilidade
Repositório: noconvescomdavi/simulado-pscpp

## Reconciliação
- Main verificada: `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Banco canônico: `data/questions/manobrabilidade.json`; blob SHA `7d91a960b5901e1595e723d0382ddd3693616a62`; 4.089 registros.
- Serving: `lib/question-restorations.js` e `lib/question-banks-source.js`; catálogo: `data/study/bibliography.js`.
- Banco canônico preservado.
- PR #432 OPEN/DRAFT, branch `audit/manobrabilidade-1741-1743-fontes-20261224`; código revisado antes deste checkpoint: `5391a2a62786002d0ec7fdd485cef5ea8fa31c63`.

## MAN-1776 — corrigida individualmente
- Original: gabarito A, módulo 2, topic_code 2.20, taxonomia pna-v2::ch6-s10.
- Fonte primária: Lewis (ed.), Principles of Naval Architecture, Vol. II, Second Revision (third edition), 1988, Chapter VI, §10.7, “Tandem and Contrarotating Propellers”.
- Biblioteca: páginas PDF 242–243 lidas diretamente; página impressa 233. A página impressa 233 afirma que o arranjo contra-rotativo recupera a maior parte da energia rotacional no escoamento; registra como contrapartida peso/complexidade de engrenagens, eixos coaxiais e vedação.
- Enunciado e alternativas reconstruídos; cinco alternativas distintas; somente A descreve recuperação da energia rotacional. Gabarito A preservado.
- Novo override: `data/question-restorations/manobrabilidade-auditoria-man1776.json`.
- Loader atualizado: `lib/question-restorations.js`; teste: `scripts/test-manobrabilidade-1741-1743.mjs`; workflow: `.github/workflows/manobrabilidade-1741-1743.yml`, filtros PR/push até MAN-1776.

## MAN-1775 — correção taxonômica
- Override já apontava chapter_id para pna-v2::ch6-s4 (§4.6–§4.7), mas topic_id e tracking.topic.id continuavam em ch6-s1.
- Ambos alinhados para `I-pna-v2-ch6-s4-2-19-eficiencia-propulsiva`.
- Teste dedicado agora exige coerência entre chapter_id e topic_id. Texto, gabarito E e ID preservados.

## Estado por ID
- MAN-1774: override existente; D; Lewis Vol. II §4.5, p.161; não refeito nesta execução.
- MAN-1775: override existente; E; taxonomia alinhada nesta execução.
- MAN-1776: corrigida e conectada ao serving nesta execução; A.
- MAN-1754: pendente; main canônica D, override/descrição PR B — divergência não resolvida.
- MAN-1759: pendente; Eq. 5.31 requer confirmação em cópia primária autorizada de Larsson & Raven.
- MAN-1744: inspeção visual de figuras/equações pendente.
- MAN-1770: alerta automático de duplicidade ainda não comprovado individualmente.
- Família de eficiência propulsiva: triagem encontrou sobreposição; revisão individual remanescente pendente.
- PRs concorrentes de Manobrabilidade: sobreposições e conflitos de arquivos compartilhados ainda precisam ser reconciliados.

## Testes e deploy
- GitHub Actions: run `51998827113`, gate Manobrabilidade MAN-1741–1776, IN_PROGRESS na última consulta; sem aprovação declarada.
- Vercel Preview SHA `5391a2a62786002d0ec7fdd485cef5ea8fa31c63`: deployment `dpl_G4jvzPL7XZbx5829hgug67tVyZPZ`, QUEUED.
- Production: deployment `dpl_D8raSBukkJzgsTe3TZXR3vEHoixc`, READY para main `ed166b3cab90597c527b286c8fe526d873f1260d`; não contém estas correções.
- No SHA anterior 54987a3: CI FAILURE e PSCPP Integral Bank Audit FAILURE; Full Question Bank Audit SUCCESS; Audit Main Question Banks SUCCESS. Esses resultados não substituem checks do HEAD final.
- Sem merge ou promoção.

## Próximo lote
Permanecer em Manobrabilidade: reconciliar MAN-1754 (D vs B) pela A.601(15); confirmar MAN-1759 em fonte autorizada; inspecionar MAN-1744; comparar MAN-1770 com possível duplicado; reconciliar PRs concorrentes antes de retirar Draft ou integrar.

## Preservações
Sem alteração do banco canônico, histórico/estado de alunos, atividade/quarentena, Neon ou banco separado do Simulado PSCPP. Nenhuma questão em quarentena foi reativada.
