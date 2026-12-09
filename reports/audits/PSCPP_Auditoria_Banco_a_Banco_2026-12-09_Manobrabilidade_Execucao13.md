# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 13
Data: 2026-12-09 06:34 -03

## Estado reconciliado
Repositório: noconvescomdavi/simulado-pscpp
Main atual: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
Banco canônico data/questions/manobrabilidade.json — blob 7d91a960b5901e1595e723d0382ddd3693616a62 (4.089 registros).
Loader lib/question-restorations.js — blob a337a1ae264aec158c7e7926e7f331070b40e4a4.
Catálogo data/study/bibliography.js — blob e5ab2901f77987859aa4148b8b08189a508e7472.

## Precedência e correção anterior
O loader importa manobrabilidade-fontes-lote-132.json e inclui seus registros em auditedContentEdits; MAN-958 e MAN-959 existem nesse lote. A correção MAN-958 está somente na branch do PR #413, não na main.
PR #413: OPEN, DRAFT, mergeable; head 4cb3cead9e1c5887a56fb04206a59fd6f347051a. CI falhou; Full Question Bank Audit e Audit Main Question Banks passaram; Vercel status pending. Sem merge/publicação.
PRs #410, #411 e #412: OPEN, DRAFT, não integrados.
Blob vigente na main para lote 132: 4d60ba4247099e58e6b76c8b3069e145d078d2bc.
Blob corrigido no PR #413: efeaeec2c7f61b019cb12c418ba0681bb7008ac6.

## Lote individual desta execução
MAN-959 — texto recuperado do lote 132:
Pergunta pede alternativa INCORRETA. A: distingue corrente livre e jato do propulsor. B: estol como descontinuidade da curva de sustentação associada à separação. C: menor razão de aspecto intensifica escoamento cruzado e pode reduzir sustentação. D: área de compensação obrigatoriamente a ré da madre e aumenta torque. E: interação casco-leme pode alterar força e centro de aplicação.
Gabarito D. Explicação afirma área de compensação à vante da linha de centro da madre para reduzir torque.
A coerência conceitual da alternativa D como incorreta é plausível, mas não homologada: falta localizar no PNA III o trecho primário preciso que sustenta posição da área de balanceamento e efeito sobre momento/torque. Busca na Biblioteca recuperou PNA III e material complementar de Bertram, mas o trecho recuperado de PNA não foi suficiente para atribuir localizador específico à proposição D. A fonte complementar não substitui a fonte declarada. Portanto MAN-959 permanece pendente, sem alteração.
MAN-958: revisão anterior documentada no PR #413; gabarito B, sequência V-F-V-F. Não recontada como trabalho novo.

## Testes e implantação
Workflow runs no SHA 4cb3cead9e1c5887a56fb04206a59fd6f347051a: CI FAILURE; Full Question Bank Audit SUCCESS; Audit Main Question Banks SUCCESS.
Status combinado: Vercel pending. Produção permanece na main b3db0c3ddda46c7deb87ae239a0ef33f848c8341.
Nenhum teste local de build, loader, filtros ou runtime executado nesta rodada.
Sem merge.

## PRs de auditoria
#410, #411, #412 e #413 continuam abertos/draft conforme fetch nesta execução. PR #413 contém correção MAN-958 apenas.

## Preservação
Nenhuma alteração ao banco canônico, gabaritos, estados de atividade, histórico de alunos, Neon ou banco separado do Simulado PSCPP nesta execução. Nenhuma questão em quarentena reativada.

## Próximo lote
Continuar Manobrabilidade: localizar a evidência primária exata para MAN-959 (PNA III, Section 14, rudder balance/hinge moment); então revisar MAN-960 em seguida. Antes de qualquer merge, resolver CI failure, reconciliar PRs concorrentes e validar preview e filtros/carregamento.
