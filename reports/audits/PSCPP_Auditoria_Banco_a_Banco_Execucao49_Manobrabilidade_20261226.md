# PSCPP_Auditoria_Banco_a_Banco — execução 49
Data: 2026-12-26
Banco ativo: Manobrabilidade

## Reconciliação
Main: ed166b3cab90597c527b286c8fe526d873f1260d.
Banco canônico: data/questions/manobrabilidade.json; blob SHA 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
Branch: audit/manobrabilidade-1741-1743-fontes-20261224; HEAD de código/teste: 2af48973439de6870c0b89b311d39a820d065459.
PR #432 OPEN/DRAFT, mergeable, sem merge. Vários PRs concorrentes de Manobrabilidade permanecem abertos; reconciliação obrigatória antes da integração.

## MAN-1744 — revisão visual e correção
Registro canônico: ID MAN-1744; gabarito D; módulo 5; topic_code 5.42; taxonomia pna-v3::ch9-s13.
Fonte primária: Lewis (ed.), Principles of Naval Architecture, Volume III, Second Revision, SNAME, 1989, Chapter IX §13.5, “Sinkage and Trim”.
Página impressa 290 = PDF p.299 lida textualmente e inspecionada visualmente.
Evidência: sinkage = deslocamento vertical descendente do centro de gravidade; trim positivo = rotação longitudinal bow-up; squat = movimento resultante de sinkage e rotação bow-up. A seção ressalva que em certas condições de baixa velocidade em água rasa o trim pode ser negativo.
Figura 120 (“Limiting speeds in canals based on squat”) inspecionada visualmente. Eq. (119) localizada visualmente, mas não usada no fundamento do item. Figuras 117–119 não foram declaradas como inspecionadas.
Pack existente atualizado: data/question-restorations/manobrabilidade-auditoria-1741-1743.json. Enunciado direto, cinco alternativas distintas, resposta única D e justificativa ancorada em §13.5. ID, gabarito, módulo, topic_code e taxonomia preservados.
Catálogo pna-v3 e capítulo ch9-s13 já existentes; loader já conecta o pack, sem alteração necessária.
Teste atualizado: scripts/test-manobrabilidade-1741-1743.mjs, verificando resposta, unicidade, localizador, taxonomia, catálogo e evidência de inspeção.
Commits: 0628b196786112f06237ae3e33df9fc9963d88e6 (pack); 2af48973439de6870c0b89b311d39a820d065459 (teste/HEAD).

## Estado cumulativo
MAN-1754: override B previamente cotejado com IMO A.601(15) §§3.1–3.3; análise de sobreposição semântica pendente.
MAN-1759: override D e teste corrigido na execução 48. Descrição antiga do PR ainda registra dependência de cópia primária; checkpoint 48 afirma consulta à Biblioteca. Divergência de proveniência deve ser resolvida pela identificação e conferência do arquivo antes de encerrar a pendência.
MAN-1775: taxonomia do override alinhada a pna-v2::ch6-s4.
MAN-1776: override A cotejado com Lewis II §10.7, p.233; gate dedicado até MAN-1776 SUCCESS no SHA f84333f...
MAN-1770: possível duplicidade não concluída individualmente nesta execução.
Família de eficiência propulsiva: triagem anterior identificou 49 registros; saldo individual não recalculado nesta execução.

## Actions
No SHA f84333f2f586893b4f635c2336c9ceb57f53a6e9: gate dedicado SUCCESS (npm ci, teste Node e build); Audit Main Question Banks SUCCESS; Full Question Bank Audit SUCCESS; CI FAILURE; PSCPP Integral Bank Audit FAILURE.
No novo HEAD 2af48973439de6870c0b89b311d39a820d065459: gate dedicado, CI, Full Question Bank Audit, Audit Main Question Banks e PSCPP Integral Bank Audit estavam QUEUED na última consulta. Não declarar aprovação do novo HEAD.
Falha CI anterior em ANV-0006 (hash atual 6851ac... vs esperado 14b37b...) precisa de comparação com baseline main. Auditoria integral falhou em taxonomia de Arte Naval.

## Vercel
Preview SHA f84333f... READY: dpl_72rVpcdRoZwe2s4a77zGkvouQ9Si.
Preview do pack SHA 0628b196... BUILDING: dpl_6DPn9j1SZjAiWWBLTbEyiwyRuyps.
Preview HEAD 2af489734... QUEUED: dpl_7AwnwGocyijDdybpBZPKPmU6sbDv.
Production READY apenas para main ed166b3...: dpl_D8raSBukkJzgsTe3TZXR3vEHoixc. Nenhuma correção desta branch publicada; sem merge/promoção.

## Próximo lote
1. Confirmar Actions/Preview do SHA 2af489734...
2. Resolver proveniência primária de MAN-1759.
3. Revisar MAN-1770 e possível duplicidade individualmente.
4. Recalcular e revisar a família de eficiência propulsiva.
5. Reconciliar PRs concorrentes antes de mesclar.
Permanecer em Manobrabilidade; não iniciar NAR.

## Integridade
Banco canônico, IDs, gabaritos canônicos, histórico, dados de usuário, estados de atividade/quarentena, Neon e banco separado do Simulado PSCPP inalterados. Sem merge, alteração da main ou deploy de Production.
