# PSCPP — checkpoint cumulativo, Manobrabilidade, turno 32
Data: 2026-12-08 03:34 BRT

## Fonte vigente e reconciliação
- Repositório: noconvescomdavi/simulado-pscpp.
- Main: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Banco canônico `data/questions/manobrabilidade.json`: blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- Loader da main `lib/question-restorations.js`: blob `a337a1ae264aec158c7e7926e7f331070b40e4a4`; restaurações auditadas de Manobrabilidade até os lotes 91–138; lote 227 ausente.
- `package.json` main: blob `ae3842c548f40dc85110057a2a4284d7d3777268`; build gera bancos PSCPP, bancos de questões, catálogo e flashcards antes de `next build`.
- Blobs bibliografia/catálogo reportados no checkpoint anterior: `e5ab2901f77987859aa4148b8b08189a508e7472` e `2ac17757ee52cc2c9b36156f2b07f9692c5d3744`; não foram re-fetched nesta rodada.

## Lote individual MAN-1114–MAN-1123
Os dez objetos foram extraídos integralmente do JSON canônico vigente e conferidos por ID, enunciado, cinco alternativas, gabarito, justificativa, source locator e taxonomy. Esta é triagem estrutural/editorial, não homologação bibliográfica.

- MAN-1114 — D; similitude de modelos; locator amplo Chapters 1–8; taxonomy ch3. Página e fonte específica não comprovadas.
- MAN-1115 — E; separação do escoamento; locator amplo Chapters 1–8; taxonomy ch6. Página e fonte específica não comprovadas.
- MAN-1116 — A; camada limite; locator amplo Chapters 1–8; taxonomy ch6. Página e fonte específica não comprovadas.
- MAN-1117 — B; ensaios de resistência/esteira nominal. A alternativa B diz que esteira nominal é medida de pressão atmosférica, proposição incompatível com o conceito; o gabarito B é coerente com o comando “INCORRETA”. C e E repetem a proposição de que ensaio de resistência permite obter força de reboque do modelo, mudando apenas o cenário. Fonte Larsson & Raven sem capítulo/página específico.
- MAN-1118 — C; ensaio de resistência; locator Chapters 1–8, taxonomy ch8; página ausente.
- MAN-1119 — D; empuxo do propulsor; Lewis PNA II, Chapter VI, locator amplo §§1,2,4,6,7,10; página ausente.
- MAN-1120 — E; torque do propulsor; mesma referência ampla Lewis PNA II Chapter VI; página ausente.
- MAN-1121 — A; passo geométrico; Lewis PNA II Chapter VI §6, sem página no registro; fonte primária não relida nesta rodada.
- MAN-1122 — B; razão de avanço; Lewis PNA II Chapter VI, locator amplo; página ausente.
- MAN-1123 — C; cavitação; Lewis PNA II Chapter VI §7, sem página no registro; fonte primária não relida nesta rodada.

## Evidência e limites
- Os dez registros foram lidos diretamente da main; IDs, letras A–E, gabaritos e taxonomia foram reconciliados com o blob atual.
- Plano de estudos da Biblioteca localiza PNA II Chapter VI §6 nas pp.173–179 e §7 nas pp.180–191. Isso confirma o localizador do plano, mas não substitui confronto da obra primária.
- Não foi recuperada nesta rodada fonte primária visualmente verificável suficiente para homologar os dez itens. Nenhuma aprovação técnica é declarada.
- Nenhuma correção aplicada: sem fonte primária individual, reescrever alternativas ou justificativas seria especulativo.

## Restaurações e produção
- Main NÃO importa lote 227 no loader. O arquivo `data/question-restorations/manobrabilidade-fontes-lote-227.json` existe na branch de auditoria, blob `30691ab09508b0cba15246a496dbff16537bd36b`, mas não está na cadeia publicada da main.
- Preview SHA `4cc88a66818ce22d0d2a1c0126bdab46691910c6`: READY, deployment `dpl_CQky8Eq115XURNRnPrNNVV7k8KS3`, URL https://estibordo-pscpp-qj2hoiwyp-estibordo.vercel.app. É preview da branch, não produção.
- Workflows desse SHA: Audit Main Question Banks SUCCESS (47995513649); Full Question Bank Audit SUCCESS (47995513726); CI FAILURE (47995513648). Gates completos não aprovados.
- Produção continua na main `b3db0c3`; não houve merge nem publicação.
- Checkpoint turno 31 recuperado do GitHub, blob `9e947b6fb39994df057b0ebe589660a2077432f4`.

## PRs e próximo lote
- A busca de PRs não recuperou estado atual verificável de #407, #402 e #406 nesta rodada. Não afirmar status atual além do checkpoint anterior.
- Próximo lote continua Manobrabilidade: obter/inspecionar fontes primárias Larsson & Raven ch3, ch6, ch8 e Lewis PNA II VI §§1,2,6,7; resolver MAN-1117 (alternativas repetidas e fonte ampla); depois implementar restaurações preservando IDs e testar loader, runtime, catálogo e filtros.
- Não avançar para Navegação em Águas Restritas antes de concluir Manobrabilidade.
- Arte Naval fica para a revisão final; saldo dos 1.497 gabaritos não foi recalculado nesta rodada.

## Integridade
Nenhum banco canônico foi alterado. Nenhum dado de usuário, histórico, estado de atividade ou banco separado do Simulado PSCPP foi alterado. Nenhuma questão em quarentena foi reativada. Nenhum merge foi executado.
