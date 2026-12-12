# PSCPP_Auditoria_Banco_a_Banco — execução 29

**Banco:** Manobrabilidade | **Data:** 10/12/2026 | **PR:** #422

## Reconciliação
- main: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
- Banco canônico: data/questions/manobrabilidade.json; blob 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros e IDs únicos.
- Serving: lib/question-banks-source.js → lib/question-restorations.js → seleção ativa.
- Facetas: collectActiveQuestionBanks() e lib/question-filters.js.
- PR #422 head: 10b3049650bd84eebaf6e587d9a9dc1d1ab3c082; base main; OPEN, mergeable, não merged.

## Revisão acumulada no PR #422
| ID | Gabarito | Fonte/localizador | Defeito/correção |
|---|---|---|---|
| MAN-1634 | D | Lewis PNA III, Second Revision, IX §12.3, pp.271–272 | Corrente delimitada pela velocidade relativa navio–água e gradientes. |
| MAN-1635 | E | Lewis PNA III, IX §§13.1–13.2, pp.279–282 | Removidas afirmações não demonstradas sobre pressão/resistência. |
| MAN-1636 | A | Lewis PNA III, IX §13.5, p.290 | Squat delimitado à resultante sinkage + trim. |
| MAN-1637 | B | Lewis PNA III, IX §13.3, pp.282–287 | Atração para margem próxima e momento para margem oposta explicitados. |
| MAN-1638 | C | Lewis PNA III, IX §13.4, pp.287–289 | Removida referência não comprovada a repulsões. |
| MAN-1639 | D | Lewis PNA III, IX §§13.1 e 13.3, pp.279–287 | Relação canal–escoamento–forças–controle delimitada. |
| MAN-1640 | E | Lewis PNA III, IX §13.5, p.290 | Relação squat/UKC/velocidade explicitada. |
| MAN-1641 | A | IMO MSC.1/Circ.1228 §3.1.1, p.3 | Surf-riding descrito com condição de onda e aproamento. |
| MAN-1642 | B | IMO MSC.1/Circ.1228 §3.1.1, p.3 | Broaching-to delimitado por mudança súbita de aproamento e banda. |
| MAN-1643 | C | IMO MSC.1/Circ.1228 §3.2, p.3 | Rolamento síncrono relacionado aos períodos natural e de encontro. |
| MAN-1644 | D | IMO MSC.1/Circ.1228 §3.3.1, p.4 | Regimes paramétricos 1:1 e 1:0,5 e variação crista/cavado. |
| MAN-1645 | E | IMO MSC.1/Circ.1228 §§4.2.3.2–4.2.3.3, p.6 | Ação operacional reconstruída a partir do período de encontro. |
| MAN-1647 | B | IMO A.601(15) §§3.1–3.2, p.4 | Enunciado refeito: condição atual de carregamento na pilot card e desempenho variável por ambiente/casco/carregamento; removida extrapolação sobre inércia. |
| MAN-1648 | C | IMO MSC.1/Circ.1228 §§1.1–1.2, p.3 | Enunciado refeito sobre sensibilidade a estado de mar, limitada aos fatores expressos pela IMO. |

MAN-1646 está no PR #404; não duplicado nesta revisão.

## Lote 142 — arquivos e commits
- Novo override: data/question-restorations/manobrabilidade-audit-lote-142.json.
- Loader: importou manAuditLote142 e acrescentou os dois itens ao mapa auditedContentEdits.manobrabilidade.
- Teste: scripts/test-manobrabilidade-audit-lote-140.mjs ampliado para 14 IDs; valida gabarito/ID/taxonomia, fonte e localizador servido, proveniência, estado ativo, chaves A–E, duplicidade exata e filtros.
- Commits: e864703cb399be77f59dbddfdc654ba5336dfbaf (override); 1764af7dc467325ee5496944e13e1d89ccfbc14e (loader); 10b3049650bd84eebaf6e587d9a9dc1d1ab3c082 (teste/head).

## Fontes primárias
- IMO Resolution A.601(15), adotada 19/11/1987, emitida 04/01/1988, PDF oficial: https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.601%2815%29.pdf — Anexo §§3.1–3.2, p.4. §3.1 inclui carregamento na condição atual registrada na pilot card; §3.2 reconhece diferenças de desempenho por condições ambientais, casco e carregamento.
- IMO MSC.1/Circ.1228, 11/01/2007, PDF oficial: https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/Stability/MSC.1-CIRC.1228.pdf — Anexo §§1.1–1.2, p.3: ondas geradas pelo vento/swell e fatores de sensibilidade (estabilidade real, geometria, porte, velocidade).
- MAN-1634–1640: Lewis, Principles of Naval Architecture, Volume III, Second Revision, primeira impressão novembro de 1989, Chapter IX, §§12.3 e 13.1–13.5, pp.271–290. PDF da Biblioteca conferido; ID Drive indisponível, não inventado.
- MAN-1641–1645: IMO MSC.1/Circ.1228, localizadores específicos acima e nos lotes 140–141.

## Testes e deploy
- Head anterior 8521a338: Full Question Bank Audit e Audit Main Question Banks SUCCESS; CI/PSCPP Integral Bank Audit FAILED. ANV-0006 é baseline também presente na main/PR #417; gate global de taxonomia aponta expansões de Arte Naval fora do diff do PR.
- Head atual 10b3049650: quatro workflows/check runs IN_PROGRESS na última consulta; teste do lote 142 ainda sem resultado.
- Vercel Preview: dpl_DrD7GqA6izXZtByqChuH1kFuN5uo, QUEUED para 10b3049650.
- Vercel Production: READY somente para main b3db0c3. Sem merge/publicação.
- Cloudflare Workers falhou no head anterior 8521a338 (deployment 8764b5c5-fe90-4f74-9746-850bb0842936); integração distinta da Vercel.

## Preservações e fila
Nenhum banco canônico, banco separado do Simulado PSCPP, dado/histórico de aluno, Neon ou estado de quarentena alterado. Nenhuma questão reativada.
PRs concorrentes: #404 MAN-1646; #417 MAN-1624–1633; #419 MAN-1669–1678; #420 MAN-1036–1040; #421 MAN-1082–1086; #422 MAN-1634–1648.
Próximo: verificar checks e Preview do head 10b3049650, reconciliar PRs concorrentes, avançar em Manobrabilidade sem duplicar MAN-1646. Não iniciar Navegação em Águas Restritas ainda.

**Resultado:** duas novas questões revisadas e corrigidas em PR; 14 questões documentadas no PR #422; sem merge e sem produção publicada. Não é homologação integral do banco.