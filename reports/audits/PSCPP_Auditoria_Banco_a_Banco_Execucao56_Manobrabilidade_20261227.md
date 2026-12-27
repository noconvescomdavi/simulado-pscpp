# PSCPP_Auditoria_Banco_a_Banco — Execução 56 — Manobrabilidade
Data: 2026-12-27

## Escopo desta execução
Um único banco: Manobrabilidade. Revisão individual de MAN-1664. Nenhum outro banco foi iniciado.

## Reconciliação da versão
- Main observada: `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Banco canônico: `data/questions/manobrabilidade.json`.
- Blob SHA canônico: `7d91a960b5901e1595e723d0382ddd3693616a62`.
- Total canônico: 4.089 registros; `validation.total=4089`.
- Serving: `lib/question-banks-source.js` chama `applyQuestionRestorations("manobrabilidade", ...)`; a camada `applyContentEditorialRestoration` é aplicada no caminho editorial das questões montadas. Loader: `lib/question-restorations.js`.
- Catálogo: `data/study/bibliography.js`, obra `pna-v2`, seção `pna-v2::ch6-s10`.
- Branch criada diretamente da main: `audit/manobrabilidade-man1664-cpp-20261227`.

## Revisão individual — MAN-1664
**Canônico:** gabarito D; módulo 2; tópico 2.16, Propulsor de passo controlável; bibliografia PNA Volume II; taxonomia `pna-v2::ch6-s10`.

**Defeito:** enunciado template (“ao preparar uma nota técnica para uma prova de aceitação”), alternativas genéricas/repetitivas e justificativa que apenas repetia o tópico, sem demonstrar o mecanismo ou a aplicação operacional.

**Correção concreta:** substituído por cenário de ferry que precisa inverter empuxo mantendo o motor no mesmo sentido de rotação. Alternativas A–E reconstruídas como distinções entre passo fixo, controle de rotação, ajuste somente com propulsor parado, passo controlável reversível e propulsor azimutal. A alternativa D descreve as pás montadas individualmente no cubo, com passo alterável/invertível durante o funcionamento. Gabarito D preservado. Justificativa explica por que cada distrator está incorreto. ID, módulo, topic_code, taxonomia, tracking e estado de atividade são herdados do canônico.

**Fonte primária:** Lewis, Edward V., *Principles of Naval Architecture*, Volume II, Second Revision, 1988, Chapter VI §10.6, páginas impressas 230–231, PDF 239–240. A fonte define as pás individualmente montadas no cubo, o mecanismo interno que altera/inverte o passo em funcionamento e o exemplo de ferries que invertem o empuxo mantendo o motor no mesmo sentido.

**Catálogo:** `pageStart` da seção `pna-v2::ch6-s10` ajustado de 234 para 230; `pageEnd=248` preservado. O intervalo anterior excluía as páginas impressas 230–231, embora o Anexo 2-B vigente inclua a Seção 10 e nomeie explicitamente controllable-pitch propellers.

## Arquivos alterados/adicionados
- Adicionado `data/question-restorations/manobrabilidade-audit-man1664.json`.
- Atualizado `lib/question-restorations.js`: import e inclusão de MAN-1664 em `auditedContentEdits.manobrabilidade`.
- Atualizado `data/study/bibliography.js`: faixa da seção PNA II VI.10 passa a 230–248.
- Adicionado `scripts/test-manobrabilidade-man1664.mjs`.
- Adicionado `.github/workflows/manobrabilidade-man1664.yml`.

## Testes
- Teste dedicado: verifica ID, gabarito, cinco alternativas distintas, localizador, taxonomia, serving editorial, invariantes de atividade e faixa do catálogo.
- Workflow dedicado executa `npm ci`, o teste Node com o loader JSON do projeto e `npm run build`.
- **Resultado nesta gravação:** workflow ainda não executado/concluído; aguardar checks do PR. Nenhuma aprovação técnica final declarada.

## PR e concorrência
- PR a criar a partir de `audit/manobrabilidade-man1664-cpp-20261227`, base `main`, inicialmente Draft.
- PR #432 permanece aberto e cobre MAN-1741–1776; não inclui MAN-1664.
- PR #419 cobre MAN-1669–1680, incluindo MAN-1674 e MAN-1679; ainda aberto e baseado em main anterior.
- PR #427 cobre MAN-1681; ainda aberto e baseado em main anterior.
- PR #422 cobre MAN-1634–1653; ainda aberto e baseado em main anterior.
- Nenhuma integração foi feita nesta execução.

## Produção
- Deployment de Preview do SHA `66041ff23eb9267a68ddb3a3723e58970075e3ed`: READY (ambiente Preview).
- Production permanece READY no SHA `ed166b3cab90597c527b286c8fe526d873f1260d`.
- As alterações desta execução ainda não estão em Production. Preview READY não equivale a publicação.
- Documentação Vercel consultada em 2026-12-27: https://vercel.com/docs/deployments e https://vercel.com/docs/deployments/environments.

## IDs e pendências
- Corrigido nesta execução: MAN-1664 (override em branch; aguardando CI/PR).
- Já cobertos por PRs abertos, não integrados à main: MAN-1674, MAN-1679 (#419); MAN-1681 (#427).
- Próxima revisão individual: MAN-1667. Fonte primária e seção do catálogo devem ser cotejadas antes de editar.
- MAN-3915 permanece pendente de auditoria individual.
- Não reativar itens em quarentena.
- Não modificar dados de usuários, histórico, banco separado do Simulado PSCPP ou Neon.

## Próximo lote
Continuar exclusivamente Manobrabilidade com MAN-1667; depois reconciliar PRs #419/#427 e os demais PRs abertos contra a main vigente antes de qualquer merge. Navegação em Águas Restritas e bancos seguintes não iniciados.
