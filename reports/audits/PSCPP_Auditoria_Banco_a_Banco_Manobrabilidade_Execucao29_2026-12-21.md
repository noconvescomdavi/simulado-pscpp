# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — Execução 29
Data: 2026-12-21

## Escopo desta execução
Somente Manobrabilidade. Revisão individual de MAN-1679 e MAN-1681; reconciliação do checkpoint anterior e dos PRs #419 e #427.

## Versão canônica consultada
- Repositório: noconvescomdavi/simulado-pscpp
- Caminho: data/questions/manobrabilidade.json
- Blob SHA: 7d91a960b5901e1595e723d0382ddd3693616a62
- Total informado no documento de validação do próprio banco: 4.089 registros.
- A main foi consultada por fetch_file(ref=main); o blob recuperado corresponde ao hash acima. O commit main reportado nos checkpoints recentes permanece b3db0c3ddda46c7deb87ae239a0ef33f848c8341.
- Loader e catálogo foram consultados na main; esta execução não produziu alteração na main.

## MAN-1679 — cotejo individual
Gabarito canônico: D (questão pede a alternativa INCORRETA).

A fonte declarada é IMO MSC.137(76), Annex 6, “sections 4-6”. O enunciado contém cinco proposições:
- A: advance até a mudança de rumo de 90° — compatível com §4.2.3.
- B: overshoot após reversão do leme — compatível em termos gerais, mas deveria distinguir first/second overshoot e os executes.
- C: curva de giro após aplicação de leme — compatível com a manobra de turning circle de §4.2.2.
- D: leme permanece fixo durante todo o zig-zag — incorreta; §4.2.5–4.2.8 descreve aplicações alternadas e reversões do leme.
- E: critérios incluem giro, zig-zag e parada — compatível com §5.3.1–5.3.4.

Fontes primárias/autoridades consultadas:
- Texto oficial USCG/IMO MSC.137(76), Annex 6, §4.2.3–4.2.8, PDF pp.3–4: https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137%2876%29.pdf
- §5.3, critérios: https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137%2876%29.pdf#page=5

Resultado: D permanece resposta única com base no texto normativo consultado. Correção recomendada, sem mudar gabarito: substituir locator amplo por “Annex 6, §§4.2.2–4.2.8 e 5.3.1–5.3.4”; explicitar em B que o primeiro overshoot ocorre após o second execute (§4.2.7) e o segundo após o third execute (§4.2.8). A redação atual não deve ser considerada homologada integralmente até validação dos distratores e do conteúdo efetivamente servido pelos overrides.

## MAN-1681 — cotejo individual
Gabarito canônico: A.

Fonte: IMO MSC.137(76), Annex 6, §4.2.7. A definição normativa do first overshoot angle é o desvio adicional de aproamento experimentado no zig-zag após o second execute. §4.2.8 define o second overshoot após o third execute.

A alternativa A do registro atual diz “após a primeira inversão do leme”. Isso é ambíguo/impreciso: a primeira reversão do leme é o second execute; o texto normativo define o first overshoot como desvio adicional após esse execute, não simplesmente como qualquer excesso após uma “primeira inversão”. B–E são grandezas/condições não relacionadas ao ângulo de sobressinal.

Fonte primária: IMO MSC.137(76), Annex 6, §§4.2.5–4.2.8 e §5.3.3: https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137%2876%29.pdf

Resultado: gabarito A é compatível, mas a redação requer correção para “desvio adicional de aproamento após o second execute (segunda execução do leme)”. Locator recomendado: Annex 6, §§4.2.6–4.2.8. A correção não foi aplicada nesta execução porque o pack/branch ativo do PR #427 e a precedência de loader ainda não foram reconciliados com o PR #419.

## Reconciliação de progresso e PRs
- Biblioteca: listada /PSCPP_Auditoria/Checkpoints. Não foi localizado arquivo com prefixo exato PSCPP_Auditoria_Banco_a_Banco. A listagem retornou checkpoints históricos PSCPP_CHECKPOINT_* e PSCPP_BLOCO_195_*; os mais recentes visíveis na pasta são de 02/11/2026, portanto não substituem os checkpoints do GitHub de 21/12.
- PR #419: comentário mais recente recuperado é Execução 28, commit de relatório 2d7dd2091e4dd5dbaab653a219d247fd2568081d. Execuções 22–25 documentam correções de MAN-1675/1677/1678, MAN-1682, MAN-1683 e MAN-1684; testes dedicados de alguns itens ainda sem execução comprovada. MAN-1685 continua pendente de fonte primária.
- PR #427: permanece dependência para MAN-1681; conflito/colisão de loader com #419 impede merge seguro.
- Nenhum PR foi integrado nesta execução.

## Testes e produção
- Workflow da main consultado: CI run 47036549408, FAILURE. Comentário do PR #419 Execução 24 documenta que a falha ANV-0006 aparece também na baseline; não é evidência de regressão deste lote.
- Produção Vercel anteriormente documentada READY para SHA main b3db0c3ddda46c7deb87ae239a0ef33f848c8341. Nenhuma correção desta execução foi integrada ou publicada. A verificação de deployment desta execução não retornou metadados utilizáveis.
- Nenhum dado de usuário, histórico, estado de atividade, quarentena, banco separado do Simulado PSCPP ou Neon foi alterado.

## Próximo lote
Permanecer em Manobrabilidade:
1. obter/validar o pack e o teste de MAN-1681 no PR #427;
2. reconciliar o loader dos PRs #419 e #427;
3. revisar MAN-1685 com leitura direta de Lewis PNA III, Chapter IX §10.1 e §10.9;
4. executar testes dedicados e gates contra a baseline antes de qualquer merge.
Navegação em Águas Restritas ainda não deve iniciar.
