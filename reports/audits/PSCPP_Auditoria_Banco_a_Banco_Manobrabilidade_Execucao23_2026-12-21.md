# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 23

Data: 2026-12-21

## Baseline e reconciliação
- Repositório: noconvescomdavi/simulado-pscpp
- Main consultada: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
- Banco canônico: data/questions/manobrabilidade.json
- Blob canônico: 7d91a960b5901e1595e723d0382ddd3693616a62
- Registros canônicos: 4.089
- Loader main: lib/question-restorations.js, blob a337a1ae264aec158c7e7926e7f331070b40e4a4
- Fonte dos bancos: lib/question-banks-source.js, blob 3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed
- Catálogo: data/study/bibliography.js, blob e5ab2901f77987859aa4148b8b08189a508e7472

## Progresso persistente e PRs
- Checkpoint anterior localizado no GitHub: execução 22, commit 946d0b7faf5e055374559fa6ccb071bb50603f3e.
- Biblioteca: busca por prefixo PSCPP_Auditoria_Banco_a_Banco não retornou checkpoint com esse prefixo; os relatórios anteriores estão versionados no GitHub. Upload na Biblioteca ainda não executado nesta rodada.
- PR #419: aberto, DRAFT, branch audit/manobrabilidade-lemes-1669-1673-20261210, base main. Contém os packs MAN-1674, MAN-1675–1678, MAN-1679 e MAN-1680 e loader com 138 lotes de Manobrabilidade mais os packs individuais anteriores.
- PR #427: aberto, não draft, branch audit/manobrabilidade-man1681-20261221, base main; MAN-1681 e seu loader/teste permanecem em PR concorrente.
- Não houve merge. Os PRs compartilham lib/question-restorations.js; integração requer reconciliação antes de qualquer merge.

## Revisão individual — MAN-1682
- ID preservado; gabarito B preservado.
- Defeito comprovado: fonte canônica declarada como IMO Resolution MSC.137(76), “Annex — Sections 1–6”, não corresponde à classificação de estabilidade direcional usada no enunciado.
- Fonte primária consultada na Biblioteca: Lewis, Edward V. (ed.), Principles of Naval Architecture, Volume III, Second Revision, first printing November 1989, Chapter IX, §3.1, printed pp. 195–196 (PDF pp. 204–205), e §3.2.
- O §3.1 define Case II (directional stability) como retenção da característica retilínea e da direção da trajetória inicial após a perturbação. Case I retém apenas a característica retilínea, sem a direção; Case IV (positional motion stability) retém também a posição transversal original.
- A resposta B é única após a redação explicitar que a mesma posição transversal não é exigida.
- Taxonomia corrigida para pna-v3::ch9-s3, já presente no catálogo. O localizador registra paginação impressa e PDF.
- Alterados apenas stem, alternativas, justificativa, fonte, taxonomia e tracking do override. ID, gabarito B, banco canônico e dados de atividade permanecem intactos.

## Implementação
- Novo pack: data/question-restorations/manobrabilidade-estabilidade-direcional-1682.json
- Blob: a ser confirmado após commit final do loader e relatório.
- Loader: importado no branch e incluído em auditedContentEdits.manobrabilidade; o conteúdo é aplicado por applyContentEditorialRestoration durante collectActiveQuestionBanks.
- Teste: scripts/test-manobrabilidade-man1682.mjs; exige exatamente uma ocorrência ativa, cinco opções, gabarito B, distinção Case II/Case IV, fonte PNA e taxonomia ch9-s3.
- package.json: script test:manobrabilidade-man1682 registrado.
- O teste ainda aguarda execução por CI; não declarar aprovação até conclusão.

## Testes, PR e deploy
- Checks do commit mais recente ainda aguardam execução/resultado.
- PR #419 continua DRAFT; PR #427 continua aberto. Nenhum merge.
- Vercel: deployments READY vistos anteriormente são previews associados a SHAs de branches, não prova de produção. Produção permanece na main anterior; verificar SHA/target em nova consulta após os commits desta execução.
- Não foi consultado nem alterado Neon.

## IDs e evidência
- MAN-1674: revisão primária prévia documentada no checkpoint Exec11; pack no PR #419, não integrado à main.
- MAN-1675–1678: metadados de proveniência corrigidos no pack no PR #419; novo cotejo individual completo não realizado nesta execução.
- MAN-1679–1680: packs no PR #419; cotejo e serving na main ainda não concluídos.
- MAN-1681: pack/teste no PR #427; integração à main pendente.
- MAN-1682: revisão primária concluída nesta execução; correção implementada no PR #419, CI pendente.
- MAN-1674–1682 não devem ser marcados como publicados; todos os overrides seguem em branches/PRs abertos.
- MAN-3915: fonte Larsson & Raven, Chapter 1, revisão individual pendente.
- Outros IDs de Manobrabilidade: revisão individual pendente; inventário de 4.089 não equivale a aprovação técnica.

## Próximo lote
1. Verificar os checks acionados pelos commits desta execução e a implantação Vercel do SHA final.
2. Reconciliar o loader dos PRs #419 e #427, preservando os packs e testes de ambos.
3. Prosseguir em Manobrabilidade com MAN-3915 somente após localizar e cotejar a fonte primária; em seguida revisar MAN-1679/1680/1681 no conteúdo efetivamente servido.
4. Não iniciar Navegação em Águas Restritas até fechar Manobrabilidade.
5. Manter explícito o saldo residual de Arte Naval (1.497 histórico) até recálculo na versão vigente ao fim da fila.

Nenhum dado de aluno, histórico, estado de atividade, quarentena ou banco separado do Simulado PSCPP foi alterado.
