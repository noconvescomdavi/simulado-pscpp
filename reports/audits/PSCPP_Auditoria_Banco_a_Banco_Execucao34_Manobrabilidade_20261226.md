# PSCPP_Auditoria_Banco_a_Banco — Execução 34 — Manobrabilidade — 2026-12-26

## Reconciliação
Main: ed166b3cab90597c527b286c8fe526d873f1260d.
Banco canônico: data/questions/manobrabilidade.json, blob 7d91a960b5901e1595e723d0382ddd3693616a62, 4.089 registros.
Catálogo: data/study/bibliography.js, blob e5ab2901f77987859aa4148b8b08189a508e7472.
Serving: lib/question-restorations.js e lib/question-banks-source.js.
PR #432 OPEN/DRAFT, mergeable; branch audit/manobrabilidade-1741-1743-fontes-20261224; HEAD dfa40e8ac09d813c8dd2cb8f40c5e7f5095ae574; base main ed166b3.

## MAN-1768
Override em data/question-restorations/manobrabilidade-auditoria-man1768.json, gabarito C. Fonte: Lewis, PNA Vol. II, Second Revision (1988), Chapter VI §2.5, pp. impressas 135 e 139–140 / PDF pp.144 e 148–149.
Gate no SHA a78dafe falhou após npm ci SUCCESS por asserção literal do harness: procurava "integração", mas a explicação usa "integrada do cubo à ponta". Corrigida a asserção no commit a30983c75f51c7a9ad718b0df2cbe87cb137d4ba.

## MAN-1769
Questão canônica: módulo 2, topic_code 2.13, Passo geométrico, gabarito D, ID preservado. Enunciado/opções continham boilerplate artificial sobre segurança antes de manobra em baixa velocidade.
Fonte primária da Biblioteca inspecionada: Lewis (ed.), PNA Vol. II, Second Revision, 1988, Chapter VI §§6.1–6.2, páginas impressas 164–165 / PDF pp.173–174. §6.2 define P como avanço axial do ponto da hélice durante uma revolução completa.
Novo override reconstrói enunciado e cinco alternativas; D permanece correta; E diferencia passo geométrico do avanço real após escorregamento. Taxonomia pna-v2::ch6-s6 preservada.
Override: data/question-restorations/manobrabilidade-auditoria-man1769.json, blob a0901f1343f8983f75153c15df4c1a989893d4fe.
Loader e teste dedicados atualizados; workflow PR/push inclui o caminho MAN-1769.

## Commits
a30983c75f51c7a9ad718b0df2cbe87cb137d4ba — asserção MAN-1768.
dbf2c93b9f9d4767b6fa5a626455ff052cf6aff8 — override MAN-1769.
ede7d2bac10b93bf7ed302d6f4d89793002bb3b5 — loader.
3c4d1df26174784dedc861f4324970d3f8f66954 — teste.
dfa40e8ac09d813c8dd2cb8f40c5e7f5095ae574 — workflow e HEAD.

## Gates / deploy
No SHA a78dafe: Full Question Bank Audit SUCCESS; Audit Main Question Banks SUCCESS; gate dedicado falhou na asserção literal de MAN-1768; PSCPP Integral Bank Audit falhou em taxonomia de Arte Naval (AN-C10-* vs ANV-* e expansões sem question_type/provenance).
No SHA dfa40e8: gates dedicados e globais disparados; estavam QUEUED na última captura. Teste Node/build ainda sem resultado.
Production permanece na main ed166b3; nenhum override foi publicado. Preview do SHA dfa40e8 precisa ser acompanhado até READY.

## Pendências
1. Confirmar npm ci, teste Node e build do SHA dfa40e8.
2. Confirmar Preview READY para o SHA correto ou descendente.
3. MAN-1759: validar Eq. 5.31 de Larsson & Raven em cópia primária autorizada.
4. MAN-1744: inspeção visual pendente.
5. MAN-1754: sobreposição semântica pendente.
6. Reconciliar PRs concorrentes antes de merge.
7. Próximo lote: MAN-1770, após os gates atuais.
Manobrabilidade continua em andamento. NAR, Legislação, Meteorologia/Oceanografia, Comunicações e Conhecimentos Gerais ainda não iniciados. Arte Naval fica por último; saldo anterior de 1.497 não recalculado nesta execução.
Nenhum dado de aluno, histórico, atividade/quarentena, banco separado do Simulado PSCPP ou Neon foi alterado. Banco canônico e catálogo em main não foram modificados.

## Addendum de validação — execução 34
- Gate no SHA dfa40e8: npm ci SUCCESS; teste Node falhou porque o novo MAN-1769 não havia sido acrescentado à matriz `expected` e ao vetor `allPackQuestions`; erro observado em `man1769.correct_answer` undefined. Build foi pulado.
- Corrigido no commit `3cca247a69f7b2bb4318b9b11937da59829a6df8`: MAN-1769 adicionado à matriz, pack esperado e asserções de serving; loader e override já estavam conectados.
- No SHA 3cca247, os gates dedicados e CI foram disparados e estavam QUEUED na última captura. Preview Vercel do mesmo SHA também QUEUED.
- No SHA ae7029, Full Question Bank Audit e Audit Main Question Banks SUCCESS; PSCPP Integral Bank Audit FAILURE em taxonomia Arte Naval; gate dedicado falhou no defeito de harness descrito acima. Nenhum merge.

- Novo gate no SHA d7b6c88: npm ci SUCCESS; teste Node falhou na asserção genérica de termo de filtro porque o valor de expected estava com maiúscula ("passo P") enquanto o teste normaliza o enunciado para minúsculas. A asserção técnica específica "passo P" permanece; corrigido o termo do filtro para "passo" no commit 02a1297289f4377daebc100718b0ceab6cb16813. Build foi pulado após falha do teste. Novo gate disparado para o SHA corrigido; ainda sem resultado.
