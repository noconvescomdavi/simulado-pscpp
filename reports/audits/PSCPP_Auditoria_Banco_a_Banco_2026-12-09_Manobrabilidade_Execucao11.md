# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 11

Data: 2026-12-09

## Reconciliação
Main SHA: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
Banco canônico: data/questions/manobrabilidade.json
Banco blob: 7d91a960b5901e1595e723d0382ddd3693616a62 (4.089 questões)
Loader main: lib/question-restorations.js — a337a1ae264aec158c7e7926e7f331070b40e4a4
Bibliografia main: data/study/bibliography.js — e5ab2901f77987859aa4148b8b08189a508e7472

## Revisão individual desta execução
MAN-956: corrigida em data/question-restorations/manobrabilidade-fontes-lote-139.json. ID e gabarito C preservados. Alternativas A–E reconstruídas para testar tandem e contra-rotação sem duplicidades semânticas. Fonte: Lewis, PNA Volume II, Second Revision (1988), Chapter VI, §10.7, página impressa 231 (PDF p.240). A fonte afirma: tandem no mesmo eixo/sentido; contra-rotativas em eixos coaxiais/sentidos opostos; hélice de ré menor para acompanhar a esteira contraída; objetivo de recuperar energia rotacional.
MAN-955: identificada e corrigida uma inexatidão bibliográfica do registro anterior. §10.7 começa na página impressa 231, que corresponde à página 240 do PDF. O localizador anterior dizia erroneamente página impressa 240.

## IDs
MAN-951–MAN-956 constam na restauração da branch. MAN-957–MAN-964 pendentes. MAN-1628, MAN-1632 e MAN-1633 permanecem pendentes no PR #411.

## Implementação
Branch: audit/manobrabilidade-man951-964-20261208
Commits: c5dc4f58ac6c5e67c52fb1db35338633057eae92 (conteúdo); 9f2eca405d52df5ec439f4b40d2c83ebcafc9605 (índice de evidência corrigido)
Blob restauração: 15e7e1ebd1b55209419b0688ac98c4af100caccf
PR: https://github.com/noconvescomdavi/simulado-pscpp/pull/412
Estado PR: aberto, draft, não integrado.

## Testes e produção
O status combinado do novo commit foi consultado; ver estado retornado no GitHub. O commit final 9f2eca405d52df5ec439f4b40d2c83ebcafc9605 não possui workflow runs retornados pela API; o status Vercel observado no commit de conteúdo era pending. Runtime, filtros, build e smoke não foram homologados. Produção continua vinculada à main; não atribuir publicação às alterações da branch.

## Preservação
Banco canônico e banco separado do Simulado PSCPP não alterados. Nenhum dado de aluno, histórico ou estado de atividade modificado. Nenhuma questão em quarentena reativada. Nenhuma operação Neon executada.

## Biblioteca
A busca de arquivos da Biblioteca não retornou checkpoint com prefixo. A cópia na Biblioteca permanece pendente; o registro durável foi versionado no GitHub.

## Reconciliação adicional
O índice audit.records para MAN-955 também foi atualizado para a página impressa 231 (PDF p.240). Último commit da branch nesta execução: 9f2eca405d52df5ec439f4b40d2c83ebcafc9605. Nenhum workflow run disponível para esse SHA no momento da consulta.

## Próximo lote
Continuar em Manobrabilidade com MAN-957. Não iniciar Navegação em Águas Restritas antes de concluir Manobrabilidade. Reconciliar PRs concorrentes #410 e #411 antes de merge; validar loader, catálogo, filtros, CI e preview Vercel.
