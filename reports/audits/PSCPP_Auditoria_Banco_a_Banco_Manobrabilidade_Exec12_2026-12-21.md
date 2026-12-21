# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 12
Data: 21/12/2026

## Escopo e reconciliação
- Repositório: noconvescomdavi/simulado-pscpp.
- Base: `main` em `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Banco canônico: `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- Serving: `lib/question-banks-source.js`, blob `3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed`.
- Loader de restaurações: `lib/question-restorations.js`, blob main `a337a1ae264aec158c7e7926e7f331070b40e4a4`.
- Catálogo: `data/study/bibliography.js`, blob `e5ab2901f77987859aa4148b8b08189a508e7472`.
- PR #422 permanece OPEN; seu comentário mais recente (20/12 21:39 UTC) registra que o diff efetivo só contém `scripts/test-manobrabilidade-audit-lote-140.mjs`, enquanto os packs que o teste importa retornam 404 no branch e na main. Não considerar os lotes descritos no corpo como servidos/publicados.

## Lote individual — MAN-1681
- Registro canônico conferido na main: gabarito A; enunciado afirmava que o primeiro sobressinal ocorre “após a primeira inversão do leme”; fonte/localizador genérico “Annex — Sections 1–6”.
- Fonte primária aberta: IMO Resolution MSC.137(76), adotada em 04/12/2002, Annex 6, §§4.2.5–4.2.8. PDF oficial USCG: https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137%2876%29.pdf
- Evidência textual: §4.2.6 define o primeiro comando (first execute), o segundo execute quando o aproamento se desvia 10° e a reversão do leme; §4.2.7 define first overshoot como desvio adicional de aproamento após o second execute; §4.2.8 define second overshoot após o third execute.
- Defeito confirmado: a redação canônica confunde o marco do first overshoot ao dizer “após a primeira inversão do leme”, e não distingue explicitamente first/second overshoot. Localizador amplo.
- Correção proposta: manter ID MAN-1681 e gabarito A; reescrever enunciado e cinco alternativas com uma resposta única; alternativa A define o desvio adicional após o second execute; B diferencia o segundo sobressinal após third execute; C/D distinguem avanço/diâmetro tático; E distingue ângulo de leme. Justificativa explica a sequência. Localizador corrigido para Annex 6 §§4.2.5–4.2.8, pp. 3–4 da paginação do anexo.
- Taxonomia preservada: subject I, subject_slug manobrabilidade, bibliography_id msc137, chapter_id msc137::annex6, topic_id I-msc137-annex6-4-33-primeiro-sobressinal.
- Implementação: `data/question-restorations/manobrabilidade-audit-man1681.json`; importado e incluído em `auditedContentEdits.manobrabilidade` em `lib/question-restorations.js`. A restauração editorial é aplicada em `collectActiveQuestionBanks()` depois da montagem do banco, antes da normalização e do filtro de atividade.
- Teste dedicado: `scripts/test-manobrabilidade-man1681.mjs`; adicionado ao script `validate` em package.json. Verifica serving único do ID ativo, cinco alternativas A–E, gabarito A, locator específico e distinção second/third execute. Resultado do teste ainda depende da execução do GitHub Actions; não declarar PASS local.

## IDs e pendências
- MAN-1681: cotejo individual concluído; correção implementada em branch/PR; homologação de runtime/CI pendente.
- MAN-1674: permanece pendente; fonte primária de Lewis PNA III §14 não foi recuperada para leitura nesta rodada.
- MAN-1679: gabarito D compatível com MSC.137(76), mas classificação transversal e redação/localizador permanecem pendentes.
- MAN-1680 e MAN-1682: o comentário histórico do PR #422 descreve revisão/pack 174, mas o pack não foi demonstrado no diff atual nem na main; não contabilizar como servidos. Itens canônicos da main permanecem sem override.
- MAN-3915: gabarito/IV e fonte Larsson & Raven Chapter 1 pendentes.
- Continuar somente Manobrabilidade; não iniciar Navegação em Águas Restritas.

## Testes, PR e deploy
- Branch: `audit/manobrabilidade-man1681-20261221`.
- Commits: pack `216313485a5eecf3ad5d377259012ab67edc7440`; loader `00e127da8f6e33ad47c251928b31988c6b012bae`; teste `b59d81563a86b234d20b443f849b9859f9017fc6`; package validation `b0a67d334f4f1e9ab16692e35ac022f441fb3730`.
- O PR e os checks serão registrados/consultados após o commit deste relatório.
- Produção ainda não alterada; main permanece SHA base. Não houve merge.
- Nenhum dado de aluno, histórico, estado de atividade, quarentena, banco separado do Simulado PSCPP ou Neon foi alterado.

## Próximo lote
1. Verificar checks do PR e execução do teste MAN-1681.
2. Acompanhar Preview Vercel para HEAD exato.
3. Resolver eventual falha de CI sem contornar gates.
4. Prosseguir MAN-1682 ou o próximo ID ainda pendente após reconciliar packs/PRs concorrentes.
