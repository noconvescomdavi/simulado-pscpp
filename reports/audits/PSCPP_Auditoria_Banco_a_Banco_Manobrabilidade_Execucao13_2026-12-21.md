# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 13
Data: 21/12/2026

## Continuidade e versão
- Repositório: noconvescomdavi/simulado-pscpp.
- Banco único desta execução: Manobrabilidade.
- Main consultada: o arquivo canônico retornou blob SHA `7d91a960b5901e1595e723d0382ddd3693616a62`, JSON de 4.089 registros (15.941.572 bytes).
- Serving: `lib/question-banks-source.js`; loader: `lib/question-restorations.js`; catálogo: `data/study/bibliography.js`. Blobs main previamente reconciliados nesta sequência: `3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed`, `a337a1ae264aec158c7e7926e7f331070b40e4a4`, `e5ab2901f77987859aa4148b8b08189a508e7472`.
- Não foi feita escrita na main.

## MAN-1681
- Banco canônico vigente contém MAN-1681; ID e gabarito A preservados.
- Cotejo primário já documentado: IMO MSC.137(76), Annex 6, §§4.2.5–4.2.8. Primeiro overshoot após second execute (§4.2.7); segundo após third execute (§4.2.8).
- Pack de restauração na branch: `data/question-restorations/manobrabilidade-audit-man1681.json`, blob `68abe7e4ee00841b37930d0b8c6f3939a1591ee3`.
- Loader da branch importa o pack e inclui `manAuditMan1681.questions` em `auditedContentEdits.manobrabilidade`; blob `e7079b392db0c984b31e6b7e820ff34da1e02577`.
- Teste dedicado `scripts/test-manobrabilidade-man1681.mjs`, blob `47cb3a73fa0a5a0576b7dad963a77fc6603e8511`; package script `test:manobrabilidade-man1681` integrado ao `validate`, package blob `3eaa9c1c3fdfe9b074cd1727ae2fa546ff6a17cf`.
- O teste de serving dedicado ainda não foi observado isoladamente em resultado CI; o pipeline falhou antes de chegar aos gates posteriores. Não declarar MAN-1681 publicada nem integralmente homologada.

## PR #427 e checks
- PR: https://github.com/noconvescomdavi/simulado-pscpp/pull/427
- Branch: `audit/manobrabilidade-man1681-20261221`; HEAD consultado: `cede8a716f8393bbaa90805639e2d8e2fdd3e8f5`.
- Arquivos do diff confirmados: pack MAN-1681, loader, package.json, teste dedicado e este checkpoint.
- Run CI `50744998758`: FAILURE. Step `test:notebook-complete-stems` acusa ANV-0006; hash atual `6851ac73729f9fba2729b6a493534e40acdc19a5f83ef9408943a46460cc811f`, esperado `14b37be7dffcce990bed8f600c47de482e012ee7eb0e7d510d4a068326940454`. Falha não relacionada ao arquivo MAN-1681; necessita comparação/reconciliação de baseline, sem atualizar snapshot automaticamente.
- Run integral `50744998773`: FAILURE em `validate:taxonomy:arte-naval`; log aponta milhares de falhas de IDs esperados e campos question_type/provenance ausentes em expansões AN-C10. A etapa de taxonomia interrompeu o build. Não atribuir esta falha ao banco Manobrabilidade nem alterar Arte Naval nesta execução.
- Audit Main Question Banks `50744998835`: SUCCESS.
- Full Question Bank Audit `50744998782`: SUCCESS (triagem estrutural, não aprovação técnica individual).
- PR #427 permanece sem merge nesta execução.

## Vercel
- Preview deployment `dpl_D1XcuRWbo5tiGAUAKgDX93TCyCXd`: READY.
- Git source verificado no deployment: branch `audit/manobrabilidade-man1681-20261221`, SHA `cede8a716f8393bbaa90805639e2d8e2fdd3e8f5`.
- Preview READY não é produção. Nenhum deployment de produção para esse SHA foi demonstrado; main não foi modificada.

## PRs concorrentes e serving
- PR #419 tem packs MAN-1669–1680 no diff e alterações no loader; deve ser reconciliado com #427 antes de merge.
- PR #422 diff efetivo consultado contém somente `scripts/test-manobrabilidade-audit-lote-140.mjs`; não comprova os packs mencionados historicamente.
- Não reativar itens em quarentena. Não alterar Simulado PSCPP separado, usuários, histórico ou estados de atividade.

## Biblioteca
- Busca na Biblioteca por `PSCPP_Auditoria_Banco_a_Banco` não retornou arquivo com esse prefixo.
- Upload anterior recusado por `library_storage_limit_exceeded`; persistência na Biblioteca continua pendente. Este relatório fica versionado no GitHub.

## Próximo lote
1. Manter Manobrabilidade como banco ativo.
2. Obter log/resultado isolado do teste MAN-1681 e resolver os gates de CI sem mascarar ANV-0006 ou a falha de taxonomia.
3. Conferir o registro canônico de MAN-1681 contra a restauração servida, filtros e estado ativo.
4. Reconciliar PR #419/#422/#427 e a ordem efetiva do loader antes de qualquer merge.
5. Prosseguir ao próximo ID individual pendente somente após concluir essa reconciliação.


## Aditamento de reconciliação — após checkpoint versionado
- O checkpoint foi commitado na mesma branch: `7aec738ba4e514ca1bbca91e7fc5e57b5d4db810`. Esse commit altera somente o relatório; não altera o banco, loader ou conteúdo servido.
- Nova execução GitHub Actions associada ao SHA do checkpoint: Full Question Bank Audit e CI ficaram QUEUED; Audit Main Question Banks e PSCPP Integral Bank Audit ficaram IN PROGRESS no último poll. Ainda sem conclusão.
- Novo Preview Vercel: deployment `dpl_ETW5ZFYCRPMpnvauZJH1ZbmeL4Nn`, BUILDING para o SHA exato `7aec738ba4e514ca1bbca91e7fc5e57b5d4db810`. Não declarar READY.
- Conferência direta do registro canônico MAN-1681 confirmou gabarito A, texto original com formulação ambígua (“após a primeira inversão do leme”), e localizador genérico “Annex — Sections 1–6”. Precisão importante: a expressão “primeira inversão” é compatível em sentido geral com o second execute do ensaio 10°/10°; não há evidência suficiente para classificar a letra A como erro conceitual inequívoco. O defeito demonstrado é a falta de marco operacional explícito e localizador amplo; a restauração explicita second execute/§4.2.7 e distingue o second overshoot após third execute/§4.2.8. Gabarito A preservado.
- Comparação de baseline: main SHA `b3db0c3ddda46c7deb87ae239a0ef33f848c8341` tem execução CI push `47036549408` FAILURE, e a falha ANV-0006 é conhecida como preexistente. Não foi localizado nesta consulta um run baseline equivalente para o workflow Integral; portanto, a falha de taxonomia Arte Naval não pode ser classificada como preexistente nem como regressão a partir desta evidência.
- Produção segue sem alteração comprovada: nenhuma integração à main foi executada.
