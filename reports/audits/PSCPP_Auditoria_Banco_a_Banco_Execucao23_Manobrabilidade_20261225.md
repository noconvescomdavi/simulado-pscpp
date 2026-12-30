# PSCPP_Auditoria_Banco_a_Banco — execução 23 — Manobrabilidade — MAN-1762

Data: 2026-12-25

## Reconciliação
- Repositório: noconvescomdavi/simulado-pscpp.
- Main/base do PR #432: ed166b3cab90597c527b286c8fe526d873f1260d.
- Banco canônico: data/questions/manobrabilidade.json; blob SHA 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
- Catálogo: data/study/bibliography.js; Larsson & Raven / Chapter 3 já cadastrados, sem alteração.
- Serving: lib/question-banks-source.js chama applyContentEditorialRestoration antes dos filtros de atividade; lib/question-restorations.js contém manAudit1762 em auditedContentEdits.
- PR #432, branch audit/manobrabilidade-1741-1743-fontes-20261224.

## MAN-1762 — cotejo e correção
Fonte primária relida nesta execução na Biblioteca: Larsson & Raven, Ship Resistance and Flow (2010), PDF original; páginas PDF 28–29 (páginas impressas 11–12). §3.2 Eq. (3.11): Rn=UL/ν; §3.3.1 exige igualdade de Reynolds para similaridade viscosa; §3.3.2 descreve a impossibilidade prática de igualar simultaneamente Reynolds/Froude em modelo menor no mesmo fluido ajustando apenas a velocidade. Texto extraído diretamente do PDF; a imagem de página 29 não estava disponível no leitor, e nenhuma figura foi usada como evidência.
- Defeitos do original: assertivas I/III redundantes; II/IV repetiam alegação falsa sobre potência no eixo; justificativa circular; localizador genérico Chapters 1–8.
- Override reescreve as quatro assertivas para tratar Reynolds, similitude viscosa e impossibilidade prática de igualar simultaneamente Reynolds/Froude em modelo reduzido no mesmo fluido.
- Sequência correta I e III verdadeiras; gabarito B preservado.
- ID, módulo, topic_code, tópico e estados de atividade preservados; banco canônico não alterado.
- Catálogo já possuía larsson-resistance e Chapter 3; não alterado.

## Falha do teste identificada e correção aplicada
No HEAD 03c19685, o gate MAN-1741–1762 falhou antes do build. O log do job 160282760611 mostrou TypeError em scripts/test-manobrabilidade-1741-1743.mjs:169: a busca por MAN-1762 em mergedQuestions retornava undefined.
Causa: pack1762 era lido e sua existência era verificada, e loader já importava/aplicava manAudit1762, mas MAN-1762 não estava no vetor expected nem em allPackQuestions.
Correção no commit f45d4cd022f57248682a30116c40fb9a716fb102:
- incluído MAN-1762 no vetor expected com gabarito B, obra larsson-resistance, capítulo larsson-resistance::ch3 e filtro por “similitude”;
- incluído pack1762.questions em allPackQuestions;
- adicionada asserção explícita da importação e conexão ao auditedContentEdits.
No novo commit f45d4cd, npm ci e o teste Node de serving/filtros concluíram SUCCESS (run 51851376691). O build npm run build permanece IN_PROGRESS na última consulta; portanto o gate completo ainda não está aprovado.

## Estado dos gates no SHA anterior 03c19685 e revalidação
- Full Question Bank Audit: SUCCESS (run 51844528288).
- Audit Main Question Banks: SUCCESS (run 51844528257).
- Gate Manobrabilidade MAN-1741–1762: FAILURE (run 51844528273), pelo erro de matriz acima; correção aplicada em f45d4cd.
- CI: FAILURE (run 51844528269), teste Complete assertion stems/shared component regression; falha ANV-0006, divergência de hash já identificada historicamente na baseline main.
- PSCPP Integral Bank Audit: FAILURE (run 51844528260), taxonomy validation de Arte Naval; fora do diff de Manobrabilidade, sem baseline integral equivalente demonstrada.
- O build do gate no SHA 03c19685 foi skipped porque o teste falhou antes dele.\n- Reexecução no SHA f45d4cd: npm ci SUCCESS; teste Node SUCCESS; npm run build IN_PROGRESS (run 51851376691).

## Vercel
- Preview SHA 03c19685: READY, deployment dpl_8Mi5h3YmtbMdrTprtfzYuNMhPi26. Isso valida apenas o preview desse commit, não o commit subsequente f45d4cd.
- Preview do commit f45d4cd: BUILDING, deployment dpl_BRmSnMRCyADAnYCDZfx7FhDAPPcN.\n- Preview do checkpoint documental 6f33e349: QUEUED, deployment dpl_Aa5PaogtjCctwi6yZ9FK3vDCWhdT.
- Production: READY somente para main ed166b3cab90597c527b286c8fe526d873f1260d (deployment dpl_D8raSBukkJzgsTe3TZXR3vEHoixc). Nenhuma correção publicada.

## PR / integração
PR #432 permanece OPEN, DRAFT e não merged; último estado reportou mergeable=true. Compare main...branch: 108 commits ahead, 0 behind, merge base main. Compare main...branch: 108 commits ahead, 0 behind, merge base main. Não contornar proteção nem fazer merge com checks obrigatórios falhando.
PR #422 e demais PRs de auditoria devem ser reconciliados antes de integração global.

## Próximo lote
1. Consultar novo gate no commit f45d4cd e corrigir somente regressões demonstradas.
2. Aguardar Preview f45d4cd até READY e confirmar o SHA exato.
3. Continuar Manobrabilidade; revisar dependências MAN-1759 (cópia primária autorizada da Eq. 5.31), MAN-1754 (sobreposição semântica) e MAN-1744 (inspeção visual).
4. Não iniciar Navegação em Águas Restritas antes de concluir Manobrabilidade.

Nenhum dado de aluno, histórico, estados active/status/quarantine, banco separado do Simulado PSCPP ou Neon foi alterado.
Biblioteca: busca pelo prefixo não localizou checkpoint mais recente; uploads anteriores foram recusados por library_storage_limit_exceeded. Este relatório está no GitHub; não afirmar gravação na Biblioteca.
