# PSCPP_Auditoria_Banco_a_Banco — Execução 69 — Manobrabilidade
Data: 17/12/2026

## Reconciliação
- Repositório: noconvescomdavi/simulado-pscpp.
- Main/base do PR #422: b3db0c3ddda46c7deb87ae239a0ef33f848c8341.
- Banco canônico data/questions/manobrabilidade.json, blob 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
- PR #422 OPEN, não merged; branch audit/manobrabilidade-1634-1643; 95 arquivos alterados. HEAD anterior: ec6f785ce3bd88e399d7319c86399a295411f5f2.
- PRs concorrentes OPEN: #404, #411, #417, #419, #420 e #421.
- Busca Library pelo prefixo solicitado retornou zero resultados nesta rodada.

## Evidência nova — MAN-B003-13
- Extensão data/question-extensions/pscpp-caderno-bloco-003.json, blob 90b45630ff98150631e389d8e604a590d3c9a9df: registro presente, ativo, aprovado, formato fill, gabarito C, cinco alternativas, taxonomia manobrabilidade / bertram::ch3.
- Fonte cotejada em execução anterior: Volker Bertram, Practical Ship Hydrodynamics, 2ª ed. (2012), Chapter 3 §3.1.1, página impressa 75 (PDF p.78). A definição confirma o núcleo e o gabarito C; serving continua pendente.
- CI run 50116944187, job 154528585381 falhou em scripts/test-notebook-complete-stems.mjs:117 com raw quality state {"active":null,"reason":"raw-question-not-found"}.
- Causa no teste localizada: regex de descoberta de extensões tinha escapes duplicados e não reconhecia nomes reais pscpp-caderno-bloco-003.json.

## Correção concreta
- Arquivo scripts/test-notebook-complete-stems.mjs.
- Regex corrigido para /^pscpp-caderno-bloco-\d+\.json$/ (escapes corretos de dígito e ponto literal).
- Commit 255aad6dc4f98b00c3467466eb8f5afb6f057455.
- Nenhuma questão, gabarito, enunciado, justificativa, ID, estado de atividade ou política de qualidade foi alterada. IDs de questões corrigidos neste checkpoint: nenhum.

## Outros itens
- MAN-B004-13 existe na extensão bloco 004, blob d3d0b0388858b8a11556402437686f72992d6516; ativo, aprovado, gabarito C, taxonomia manobrabilidade / larsson-resistance::ch1. A falha anterior também era compatível com o mapa incompleto.
- Lotes 171, 172, 174–176 e 180–184 tiveram workflows SUCCESS em ec6f785. Isso não equivale à homologação bibliográfica de todas as 4.089 questões.

## Testes
- Em ec6f785: lotes 171,172,174–176,180–184 SUCCESS; Full Question Bank Audit SUCCESS; Audit Main Question Banks SUCCESS; PIANC quarantine SUCCESS.
- CI run 50116944187 FAILURE em Complete assertion stems; motivo raw-question-not-found em MAN-B003-13.
- Integral Audit run 50116935962 FAILURE em validate:taxonomy:arte-naval; expansões AN-C10-* sem IDs/proveniência esperados. Fora do escopo atual, reservado à etapa final de Arte Naval.
- Após 255aad6, consulta imediata ainda não retornou workflow run.

## Deploy
- Preview ec6f785 READY, deployment dpl_ftZ4UzAviu6oT2Dvgt9gNPDBP6Bs.
- Preview 255aad6 INITIALIZING, deployment dpl_F46uHPLdHB6WJfUTwdQCsTtkVnRv.
- Produção READY apenas para main b3db0c3; nenhuma correção do PR publicada.

## Preservações
Banco canônico e banco independente do Simulado PSCPP preservados; nenhum dado/histórico de aluno, ID ou estado de atividade alterado; nenhuma questão em quarentena reativada; Neon não utilizado.

## Próximo lote
1. Confirmar Actions para 255aad6 e inspecionar questionQualityState de MAN-B003-13 com extensão reconhecida.
2. Identificar a condição efetiva de exclusão do runtime; corrigir apenas causa comprovada.
3. Confirmar MAN-B004-13 e as demais extensões no teste.
4. Reexecutar CI, Integral Audit, lotes, catálogo/filtros e build; comparar com main.
5. Reconciliar PRs concorrentes; manter Manobrabilidade como único banco ativo até concluir IDs pendentes.
