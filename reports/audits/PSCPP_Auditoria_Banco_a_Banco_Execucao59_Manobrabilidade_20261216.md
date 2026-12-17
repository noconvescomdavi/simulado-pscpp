# PSCPP_Auditoria_Banco_a_Banco — execução 59 — Manobrabilidade
Data local: 2026-12-16 (22:40–22:43 BRT)

## Reconciliação
- Repositório: noconvescomdavi/simulado-pscpp
- Main: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
- Banco canônico: data/questions/manobrabilidade.json
- Blob SHA: 7d91a960b5901e1595e723d0382ddd3693616a62
- Total canônico: 4.089 questões
- Serving: lib/question-banks-source.js; restaurações: lib/question-restorations.js; qualidade: lib/question-quality-policy.js; filtros: lib/question-filters.js; catálogo: data/study/bibliography.js
- PR #422 OPEN, não merged; branch audit/manobrabilidade-1634-1643; HEAD fd84e45dca9220d09e3816100763127c64ca1839

## Biblioteca e progresso persistente
- Issue #418 contém checkpoints anteriores (execuções 56 e 57).
- A listagem de /PSCPP_Auditoria/Checkpoints não encontrou arquivo com prefixo PSCPP_Auditoria_Banco_a_Banco; itens recuperados são históricos.
- Não houve gravação na Biblioteca nesta execução. O limite library_storage_limit_exceeded havia sido reportado antes; checkpoint atual preservado no GitHub.
- PRs concorrentes abertos relevantes: #404, #411–#415, #417, #419–#422. Sobreposição em lib/question-restorations.js e em alguns casos data/study/bibliography.js exige reconciliação antes de merge.

## Trabalho concreto: MAN-1693 / MAN-1694
- Lote 184 run 49943370998, job 153936826375, falhou no teste dedicado na linha 49: regex de Figura 120 com escape duplicado não reconhecia o texto real “Fig. 120”.
- Corrigido o teste em scripts/test-manobrabilidade-audit-lote-184.mjs; commit fd84e45dca9220d09e3816100763127c64ca1839.
- Nenhum enunciado, alternativa, gabarito ou estado de questão foi alterado nesta execução.
- MAN-1693 e MAN-1694 permanecem NÃO HOMOLOGADAS até o workflow dedicado retornar SUCCESS no novo HEAD.

## Falhas e baseline
- CI run 49943370992/job 153936825195 falhou em test-notebook-complete-stems: “Active corrected question missing from runtime: manobrabilidade/MAN-B003-13”. A etapa anterior de stems terminou com 10.785 auditadas, 585 corrigidas e zero incompletas; isso não substitui o teste de runtime.
- Main baseline CI run 47036549408/job 144014079623 falhou antes em ANV-0006 (hash atual 6851ac... versus esperado 14b37b...). A falha MAN-B003-13 do PR é diferente da falha observada na baseline. Causa exata ainda precisa ser rastreada na cadeia de restauração/notebook; não alterar quarentena para satisfazer o teste.
- PSCPP Integral Bank Audit run 49943370885/job 153936826329 falhou no gate de taxonomia Arte Naval: 3.523 expansões AN-C10 sem IDs/proveniência esperados (ANV-1520 em diante). O diff do PR #422 não altera Arte Naval; baseline desse workflow em main não foi isolada nesta comparação.
- Audit Main Question Banks run 49943370791 SUCCESS; Full Question Bank Audit run 49943370895 SUCCESS; PIANC 121 CGE Quarantine run 49943370841 SUCCESS.
- Lotes 171, 172, 174, 175, 176, 180, 181, 182 e 183 SUCCESS no SHA 2081e225; não aprovam o lote 184 nem os gates globais.

## Vercel e PR
- Preview SHA 2081e225: READY, checks failed; não é o SHA final.
- Preview SHA fd84e45: BUILDING na consulta; deployment dpl_AfAbJvRxJnVBCUjpHdTxzUmXjubD.
- Produção READY somente para main SHA b3db0c3; nenhuma correção do PR #422 publicada.
- PR #422 OPEN, mergeable, não merged; nenhum merge realizado.

## Estado técnico e pendências por ID
- MAN-1693: cotejo primário previamente documentado com Lewis III §13.3, pp. impressas 282–283; ID e gabarito C preservados. Homologação runtime pendente.
- MAN-1694: cotejo primário previamente documentado com Lewis III §13.5, p.290/Fig.120; ID e gabarito D preservados. Homologação runtime pendente.
- MAN-1695 e MAN-1696: pendentes de cotejo individual com IMO MSC.1/Circ.1228.
- MAN-1664/MAN-1665 e MAN-1880/MAN-2420/MAN-3284/MAN-1017/MAN-2205/MAN-3285: redundância editorial documentada; falta rastrear todos na cadeia final de serving e decidir reconstrução após cotejo.
- MAN-B003-13: falha de runtime pendente de rastreio. O ID não foi encontrado no banco canônico Manobrabilidade lido; localizar origem exata na cadeia de restauração antes de qualquer mudança.

## Preservações
- Banco canônico Manobrabilidade não editado nesta execução.
- Banco separado do Simulado PSCPP, dados/histórico de alunos e estados de atividade preservados.
- Nenhuma questão em quarentena reativada; Neon não utilizado.
- Nenhum merge ou deploy de produção.

## Próximo lote
1. Confirmar workflow Lote 184 e Preview para fd84e45.
2. Rastrear MAN-B003-13 em notebook-complete-stems, correções primárias, restaurações e runtime; corrigir somente após provar o estado esperado.
3. Reexecutar CI e Integral Audit e classificar cada baseline.
4. Rastrear MAN-1664/1665 e seis relacionados na cadeia final de serving; corrigir catálogo e conteúdo somente após fonte primária e unicidade.
5. Permanecer em Manobrabilidade; não iniciar Navegação em Águas Restritas até fechar itens pendentes e gates.