# PSCPP_Auditoria_Banco_a_Banco — execução 65 — Manobrabilidade
Data: 17/12/2026

## Reconciliação
- Main: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Banco canônico: `data/questions/manobrabilidade.json`; blob SHA `7d91a960b5901e1595e723d0382ddd3693616a62`; 4.089 registros.
- PR #422: OPEN, branch `audit/manobrabilidade-1634-1643`, HEAD `d68cdfc17b3572cd5f0aa34f87c1d1b2126f8082`, base main `b3db0c3...`.
- Banco separado Simulado PSCPP preservado.

## Progresso individual
- MAN-1691: correção de proveniência `source_audit.result` no pack `data/question-restorations/manobrabilidade-audit-lote-185.json` já implementada em d68cdfc; gabarito A, ID e estado preservados. Ainda sem homologação editorial independente nesta execução.
- MAN-B003-13: extensão encontrada em `data/question-extensions/pscpp-caderno-bloco-003.json`, blob `90b45630ff98150631e389d8e604a590d3c9a9df`; gabarito C; cinco alternativas; fonte declarada Bertram, *Practical Ship Hydrodynamics*, 2ª ed., Chapter 3 — Resistance and Propulsion. Restauração do enunciado em `data/question-restorations/notebook-complete-stems.json`. O loader `lib/question-banks-source.js` importa o bloco 003 e agrega `cadernoExtensionQuestions` por `taxonomy.subject_slug`; aplica normalização editorial, `restoreCompleteNotebookStem` e `isQuestionActive`. O CI ainda falha porque MAN-B003-13 não chega a `data/questions/runtime-active-banks.json`. A etapa exata de exclusão não foi isolada com reprodução local; fonte primária Bertram não foi cotejada. Não corrigir nem reativar sem evidência.

## Testes
- SHA d68cdfc: Manobrabilidade lotes 171, 172, 174, 175, 176, 180, 181, 182, 183 e 184 SUCCESS.
- Audit Main Question Banks SUCCESS; Full Question Bank Audit SUCCESS; PIANC quarantine SUCCESS.
- CI FAILURE: `scripts/test-notebook-complete-stems.mjs`, linha 102; MAN-B003-13 ausente do runtime. Run 50033936799, job 154238546006.
- PSCPP Integral Bank Audit FAILURE no validador específico de taxonomia Arte Naval AN-C10-* (IDs esperados ANV-1520+ e ausência de question_type/provenance); dívida anterior reportada: 1.327 inválidas ativas documentadas, zero violações novas no validador mestre. Run 50033936479, job 154238544552. Arte Naval permanece reservada para o fim da fila.

## Deploy
- Preview READY no SHA exato d68cdfc, deployment `dpl_8HaD2Sk4w2qpzc1UgPtnf3C4Gyib`.
- Produção READY em main SHA b3db0c3, deployment `dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX`. Nenhuma correção do PR publicada.

## Biblioteca
Busca em surface=library pelo prefixo PSCPP_Auditoria_Banco_a_Banco retornou zero resultados. Upload desta execução foi tentado e recusado por `library_storage_limit_exceeded`. O checkpoint fica registrado no GitHub como alternativa durável.

## Próximo lote
Continuar Manobrabilidade. Obter reprodução que identifique por que MAN-B003-13 é filtrada no gerador runtime, cotejar a fonte primária Bertram (2ª ed., capítulo 3) e validar filtros/catálogo. Não avançar para Navegação em Águas Restritas até fechar MAN-B003-13 e as pendências individuais de Manobrabilidade. Não fazer merge enquanto CI e Integral Audit falharem.
