# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 22
Data: 2026-12-21

## Escopo e baseline
- Banco único nesta execução: Manobrabilidade.
- Repositório: noconvescomdavi/simulado-pscpp.
- Banco canônico main: `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 questões.
- Fonte de serving main: `lib/question-banks-source.js`, blob `3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed`.
- Loader de restaurações main: `lib/question-restorations.js`, blob `a337a1ae264aec158c7e7926e7f331070b40e4a4`.
- Catálogo main: `data/study/bibliography.js`, blob `e5ab2901f77987859aa4148b8b08189a508e7472`.
- A main não foi alterada. O banco canônico e seus IDs/gabaritos permanecem intactos.

## Achado novo: proveniência malformada no pack MAN-1675–1678
Branch PR #419: `audit/manobrabilidade-lemes-1669-1673-20261210`.
Arquivo: `data/question-restorations/manobrabilidade-fontes-interacao-giro-1675-1678.json`.
Blob anterior: `3df99bb64132008da7811ab1b5c9e9a5b93fdc46`.
Blob corrigido: `1deacc275e401eaba9a4f2f8d51f3304061d9cce`.
Commit: `c7006133ac8c07f558360b7bf7e9e99467eb91f1`.

A leitura do JSON efetivamente servido pelo loader encontrou metadados `provenance.source_audit.primary_source` serializados incorretamente como objeto com chaves numéricas para os nomes do autor (MAN-1675, MAN-1677 e MAN-1678). Nos registros IMO, o objeto `source` também não identificava autor, título e edição, apenas locator. Corrigido o formato/proveniência, sem alterar enunciados, alternativas, gabaritos, justificativas, IDs, taxonomia ou tracking:
- MAN-1675: Lewis, PNA Volume III, Second Revision, First Printing, November 1989, Chapter IX §14.1, pp. impressas 292–293 (PDF 301–302).
- MAN-1676: metadados já estruturados; sem alteração.
- MAN-1677: IMO MSC.137(76), adotada 4 December 2002, Annex 6 §4.2.2, PDF p.3.
- MAN-1678: IMO MSC.137(76), adotada 4 December 2002, Annex 6 §4.2.3, PDF p.3.

Verificação pós-escrita: fetch do pack na branch retornou blob `1deacc...`; os quatro registros foram relidos e os campos `source` e `provenance.source_audit.primary_source` comparados. Não houve mudança no texto didático nem no gabarito.

## Estado técnico dos IDs
- MAN-1674: cotejo primário documentado no checkpoint Execução 11; fonte Lewis PNA III §14.7, p.310 (PDF 319); gabarito D. Serving ainda depende de merge.
- MAN-1675: pack existente, gabarito E; correção desta execução limitada à normalização dos metadados de fonte. A evidência de cotejo substantivo é herdada do pack/checkpoint de 10/12/2026, não foi reexecutada contra o PDF nesta rodada.
- MAN-1676: pack existente, gabarito A; fonte declarada Lewis PNA III §14.3, pp.295–296 (PDF 304–305); evidência de cotejo herdada, não revalidada nesta rodada.
- MAN-1677: pack existente, gabarito B; fonte IMO §4.2.2; evidência de cotejo herdada, não revalidada nesta rodada.
- MAN-1678: pack existente, gabarito C; fonte IMO §4.2.3; evidência de cotejo herdada, não revalidada nesta rodada.
- MAN-1679 e MAN-1680: packs existentes no PR #419; não reavaliados individualmente nesta execução.
- MAN-1681: pack separado no PR #427; loader concorrente requer reconciliação antes do merge.
- MAN-1682: registro canônico lido nesta rodada, gabarito B; fonte catalogada genericamente como IMO MSC.137(76), Annex Sections 1–6. Revisão técnica individual pendente.
- MAN-3915 e demais itens da fila: pendentes.

## PRs concorrentes e serving
- PR #419: contém packs MAN-1674–1680 e loader que os registra. O commit desta execução atualiza o pack 1675–1678; não foi realizado merge.
- PR #422: diff efetivo conhecido limitado a script de teste; não comprova packs/loader de questões.
- PR #427: contém MAN-1681 e alteração concorrente de `lib/question-restorations.js`; precisa de reconciliação com #419.
- O loader do PR #419 agrega explicitamente os packs MAN-1674, MAN-1675–1678, MAN-1679 e MAN-1680 em `auditedContentEdits.manobrabilidade`. O serving em produção não foi testado porque os PRs permanecem não integrados.
- Nenhuma alteração foi feita no banco canônico ou na main.

## Testes e deploy
- PR #419 head anterior `f082fea19c3bd060fcd0ffa54520dcc6b35960ec`: Audit Main Question Banks SUCCESS; Full Question Bank Audit SUCCESS; CI FAILURE. Vercel Preview status pending no status check consultado. O commit `870e414...` teve Preview BUILDING no checkpoint anterior. Não foi possível comprovar que o SHA desta execução foi reconstruído/testado após a atualização.
- Main baseline informada no checkpoint anterior: CI falha preexistente em ANV-0006; auditorias estruturais SUCCESS.
- Nenhum teste local, build, filtro ou runtime foi executado nesta rodada; não declarar aprovação técnica integral.
- Produção permanece READY apenas para a main anterior, SHA `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`; correções desta branch não publicadas.
- Nenhum merge ou promoção Vercel foi executado.

## Biblioteca e checkpoint
- Busca Library por prefixo `PSCPP_Auditoria_Banco_a_Banco` não retornou checkpoint correspondente; buscas focadas retornaram relatórios históricos de Manobrabilidade, sem confirmar um checkpoint cumulativo com esse prefixo.
- Este relatório foi versionado no GitHub porque a persistência na Biblioteca vinha retornando `library_storage_limit_exceeded`. Não afirmar que foi salvo na Biblioteca.

## Próximo lote
Permanecer em Manobrabilidade. Próxima revisão individual prioritária: MAN-1682, começando por localizar no catálogo a referência precisa e cotejar a definição de estabilidade direcional com a fonte primária correspondente; se a fonte não sustentar todas as alternativas, manter a dependência explícita. Depois reconciliar os loaders dos PRs #419 e #427 e testar o serving combinado. Não iniciar Navegação em Águas Restritas até fechar Manobrabilidade.

## Integridade
Nenhuma alteração em dados/histórico de alunos, estados de atividade, quarentena, banco separado do Simulado PSCPP ou Neon.
