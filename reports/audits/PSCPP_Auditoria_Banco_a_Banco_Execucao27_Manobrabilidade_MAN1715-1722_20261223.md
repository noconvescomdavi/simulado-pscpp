# PSCPP_Auditoria_Banco_a_Banco — execução 27 — Manobrabilidade
Data: 23/12/2026

## Reconciliação
- Main: b3db0c3ddda46c7deb87ae239a0ef33f848c8341.
- Banco canônico: data/questions/manobrabilidade.json; blob 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
- PR #430 OPEN/DRAFT, branch audit/manobrabilidade-preservar-atividade-1703-20261222.
- HEAD antes deste relatório: 65fe4f44e6ea0ff3efd33287f4804be666b4f5e3.

## Fonte primária
Lewis, Edward V. (ed.), Principles of Naval Architecture, Second Revision, Volume II, 1988. PDF original da Biblioteca, file file_00000000ef94820e8f9ae0718efd9071, materializado e consultado por extração direta de texto. O inventário PSCPP_INVENTARIO_FONTES_20261019.csv classifica o recorte como localizado, mas com validação integral pendente; o lote limita as afirmações às seções e conceitos conferidos.

## Revisão individual e correções
MAN-1715 — gabarito E preservado; Chapter VI §6, páginas impressas 173–179; passo geométrico como avanço axial teórico por volta sem escorregamento.
MAN-1716 — gabarito A preservado; Chapter VI §2, pp. 140–151; J = V_A/(nD).
MAN-1717 — gabarito B preservado; Chapter VI §7, pp. 180–191; cavitação por queda de pressão local até a pressão de vapor, com possíveis efeitos sobre desempenho, ruído, vibração e erosão.
MAN-1718 — gabarito C preservado; Chapter VI §10.6, pp. 234–248; ajuste de passo por rotação das pás em torno dos eixos de controle.
MAN-1719 — gabarito D preservado; Chapter VI §4, pp. 154–161; interação recíproca do escoamento casco-propulsor.
MAN-1720 — gabarito E preservado; Chapter VI §4, pp. 154–161; fração de dedução t = (T − R_T)/T.
MAN-1721 — gabarito A preservado; Chapter VI §1, pp. 136–139; eficiência global η_D = P_E/P_D, P_E = R_T V_S.
MAN-1722 — gabarito B preservado; Chapter VI §10.7, pp. 234–248; hélices coaxiais em sentidos opostos e recuperação parcial da energia rotacional deixada no escoamento.

Enunciados, alternativas A–E e justificativas foram reescritos para remover moldes genéricos e formular um conceito técnico por questão. IDs, gabaritos, módulo, topic_code e estados calculados de atividade foram preservados. A busca literal de enunciados iguais nos 4.089 registros não encontrou correspondência exata; deduplicação semântica integral permanece pendente.

## Implementação
- Pack 147: data/question-restorations/manobrabilidade-fontes-lote-147.json; blob 437059caab5de1f659e2cac4629ba7479372f970; commit 01716d14b7c3329cf3ccb7263ec40ace24db42bb.
- Loader: lib/question-restorations.js; commit 447b7f0b9f5a5598e18cb9a5f0d0a4238f3d9a49.
- Teste: scripts/test-manobrabilidade-lewis-1715-1722.mjs; commit c6c80cc559cc3236cbcf4a562dd23284e5a30440.
- Workflow: .github/workflows/manobrabilidade-lewis-1715-1722.yml; commit 65fe4f44e6ea0ff3efd33287f4804be666b4f5e3.

## Testes e deploy
- Teste dedicado verifica gabaritos, cinco alternativas distintas, localizadores, taxonomia, serving único, filtros bibliográficos e invariância de questionQualityState. Resultado pendente.
- No HEAD anterior 6ce01eadd, os workflows de MAN-1740, MAN-1707–1710 e MAN-1711–1712 concluíram SUCCESS; isso não homologa o lote 147.
- Para o HEAD 65fe4f44, run dedicado 51357600498 e CI 51357600682 estavam QUEUED; MAN-1711–1712 e MAN-1707–1710 IN_PROGRESS.
- Preview dpl_6qtr6V21hwsWwuDxYyCiLLT6vYf9 QUEUED para 65fe4f44. Produção READY somente para main b3db0c3. Sem merge.
- PRs concorrentes #422, #425, #426, #427, #428, #429, #430 e #431 e outros PRs de Manobrabilidade exigem reconciliação de dependências e sobreposições antes da integração.

## Integridade
Nenhuma alteração no banco canônico, banco separado do Simulado PSCPP, dados ou histórico de alunos, Neon, estados de atividade ou quarentena. Nenhuma questão reativada.

## Próximo lote
Permanecer em Manobrabilidade. Revisar MAN-1723–1729, investigar a possível duplicidade entre MAN-1723 e MAN-1728 e identificar a fonte primária adequada para cada item antes de alterar. Não iniciar Navegação em Águas Restritas.
