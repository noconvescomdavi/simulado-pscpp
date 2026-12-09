# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 11 (2026-12-08)

## Estado confirmado nesta execução

- Repositório: noconvescomdavi/simulado-pscpp.
- Main vigente confirmado pelo histórico GitHub: b3db0c3ddda46c7deb87ae239a0ef33f848c8341.
- Banco canônico: data/questions/manobrabilidade.json; blob 7d91a960b5901e1595e723d0382ddd3693616a62.
- Loader main: lib/question-restorations.js; blob a337a1ae264aec158c7e7926e7f331070b40e4a4.
- Catálogo: data/study/bibliography.js; hash anterior registrado e não revalidado nesta execução.
- Banco canônico: 4.089 registros, conforme checkpoint Turno 21; blob vigente reconfirmado.
- PR #412 confirmado OPEN, DRAFT, não merged, base main SHA b3db0c3ddda46c7deb87ae239a0ef33f848c8341, head SHA 1462bbcfc0f6a69f9daaa05c241c36586ec58326. Mergeability reportada true, mas draft e checks bloqueiam homologação.
- PR #411 segue concorrente e contém alteração de catálogo/loader; não integrada.

## Biblioteca e checkpoint anterior

- Listagem direta de /PSCPP_Auditoria/Checkpoints não encontrou arquivo com prefixo PSCPP_Auditoria_Banco_a_Banco.
- Busca semântica encontrou checkpoints históricos de Manobrabilidade, mas não um checkpoint Turno 21/22 na Biblioteca.
- Relatório Turno 21 foi lido diretamente do GitHub: reports/audits/PSCPP_Auditoria_Banco_a_Banco_2026-12-09_Manobrabilidade_Turno21.md. Ele registra MAN-951–954 como revisadas/corrigidas em proposta no PR #412; MAN-955–964 pendentes.
- O arquivo de restauração do PR #412 contém MAN-951–954; não contém MAN-955 ainda.

## MAN-955 — triagem individual desta execução

- Registro vigente recuperado do blob canônico, ID MAN-955.
- Tema: propulsores contra-rotativos; fonte declarada Lewis, Principles of Naval Architecture, Volume II, Second Revision, 1988.
- Texto atual tem quatro assertivas. I afirma que contra-rotativos só funcionam fora d'água; II que não transmitem torque; III descreve passo controlável; IV descreve recuperação parcial de energia rotacional com hélices coaxiais em sentidos opostos.
- Gabarito canônico atual: D (F-F-V-V).
- Defeitos editoriais evidentes: as assertivas I e II são absolutas e não sustentadas; III é sobre CPP, não sobre contra-rotação; IV é substancialmente correta segundo a descrição §10.7 que já consta no PR #412 para MAN-954. A justificativa atual cita seis seções sem explicar proposições.
- Fonte primária Lewis Volume II foi localizada na Biblioteca (file_id file_00000000ef94820e8f9ae0718efd9071; library_file_id libfile_016a134222c08191acaaf65643ed7673), mas a seção/página exata para MAN-955 não foi reaberta visualmente/textualmente nesta execução. A evidência anterior do PR #412 para MAN-954 cobre §10.7, printed pp.231–232, mas não basta para declarar cotejo independente completo de MAN-955.
- Resultado: MAN-955 TRIADA, NÃO HOMOLOGADA; nenhuma correção aplicada nesta execução. Necessário reabrir Lewis II §10.7 (PDF pp.240–241), conferir todas as afirmações e alternativas e revisar a sobreposição com MAN-954 e outras questões sobre contra-rotação antes de editar.

## CI e produção

- Workflow runs consultados para SHA anterior 1462bbc: Audit Main Question Banks SUCCESS; Full Question Bank Audit SUCCESS; CI FAILURE.
- Job validate: falhou no step “Complete assertion stems and shared component regression” / test:notebook-complete-stems. Build, runtime e HTTP smoke foram skipped em consequência.
- A falha anterior foi registrada como ANV-0006; comparação baseline citada no checkpoint Turno 21, mas não reexecutada independentemente nesta execução.
- Nenhum deployment novo READY foi confirmado. Produção conhecida continua na main SHA b3db0c3; PR preview não foi verificado nesta execução.
- Nenhum merge, deploy, alteração Neon ou dado de usuário.

## IDs

- MAN-951–954: propostas corrigidas no arquivo de restauração do PR #412; não publicadas.
- MAN-955: triagem parcial; pendente de cotejo primário completo; gabarito canônico D não alterado.
- MAN-956–964: pendentes.
- MAN-1628, MAN-1632, MAN-1633: pendências registradas no PR #411.
- PR #412 atual HEAD 1462bbc; relatórios mais recentes anteriores citam SHAs diferentes (61de733/72f2c069/1462bbc). Tratar hashes divergentes como histórico, não como head vigente; reconfirmar antes de qualquer escrita.

## Próximo lote

Permanecer em Manobrabilidade. Reabrir a fonte primária Lewis II §10.7 nas páginas impressas 231–232 e cotejar MAN-955 integralmente; checar duplicidade/overlap com MAN-954 e outras questões. Só então produzir correção na restauração e loader se necessário, preservando ID, gabarito se tecnicamente correto, taxonomia, histórico e estados. Depois MAN-956–964. Não avançar para Navegação em Águas Restritas até concluir Manobrabilidade.

## Preservação

Banco canônico, banco separado do Simulado PSCPP, dados de usuários, histórico, estados de atividade, Neon e quarentena não foram modificados.
