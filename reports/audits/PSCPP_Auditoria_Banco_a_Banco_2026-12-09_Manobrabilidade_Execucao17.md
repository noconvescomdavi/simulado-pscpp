# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 17

Data: 2026-12-09
Repositório: noconvescomdavi/simulado-pscpp
Main: b3db0c3ddda46c7deb87ae239a0ef33f848c8341

## Reconciliação
- Banco canônico: data/questions/manobrabilidade.json — blob 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
- Loader: lib/question-restorations.js — blob a337a1ae264aec158c7e7926e7f331070b40e4a4.
- Restauração efetiva: data/question-restorations/manobrabilidade-fontes-lote-132.json — blob 4d60ba4247099e58e6b76c8b3069e145d078d2bc.
- Catálogo: data/study/bibliography.js; entrada msc137 inclui Annex 6 — Standards for Ship Manoeuvrability.
- Loader importa lotes 91–138 no mapa auditedContentEdits; MAN-962 consta no lote 132. A restauração é aplicada por applyContentEditorialRestoration antes da entrega. A versão canônica obsoleta não é a versão editorial servida.

## MAN-962 — revisão individual
Versão servida: restoration lote 132.
- Enunciado: alternativa incorreta sobre ensaios de zigue-zague da IMO MSC.137(76), Annex 6, §4.2.
- A: diz que 10°/10° usa 20° de leme após desvio de 20° — falsa; descreve 20°/20°.
- B: 10°/10° usa 10° de leme após desvio de 10° — verdadeira.
- C: primeiro execute após aproximação estável com taxa de guinada zero, aplicando 10° — verdadeira.
- D: ao atingir desvio de rumo de 10°, reverte o leme 10° para o bordo oposto — verdadeira.
- E: segundo ângulo de ultrapassagem é o desvio adicional após terceiro execute — verdadeira.
- Gabarito A é único e correto. A justificativa discrimina a distinção 10°/10° versus 20°/20° e a sequência de execução.
- Fonte primária oficial: IMO Resolution MSC.137(76), Annex 6, §§4.2.5–4.2.9, PDF pp. 4–5 (Annex pp. 3–4): https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137%2876%29.pdf
- §4.2.5 define zig-zag; §4.2.6 detalha 10°/10° e reversão após 10° de desvio; §4.2.7 define primeiro overshoot após segundo execute; §4.2.8 define segundo overshoot após terceiro execute; §4.2.9 define 20°/20° usando ângulos de leme e rumo de 20°.
- Classificação: módulo 4 Controlabilidade e padrões de manobrabilidade; topic Zigue-zague; taxonomy msc137::annex6; topic id I-msc137-annex6-4-32-zigue-zague. Correspondência correta.
- Decisão: manter MAN-962 sem alteração. Não revisar isoladamente o registro canônico obsoleto como se fosse a versão servida.

## Correções neste checkpoint
Nenhuma. Não foi necessária alteração de enunciado, alternativas, gabarito, justificativa, referência, taxonomia ou carregamento. IDs e estados permanecem inalterados.

## Testes e publicação
- Leitura direta dos arquivos da main e hashes acima.
- Loader: MAN-962 está em auditedContentEdits via lote 132; applyContentEditorialRestoration faz merge do override sobre a questão canônica.
- Fonte normativa oficial conferida nos itens citados.
- GitHub Actions no SHA main b3db0c3: workflow CI #2816 concluiu FAILURE; não há aprovação de CI geral.
- Vercel projeto estibordo/estibordo-pscpp: deployment dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX READY, associado ao SHA main b3db0c3ddda46c7deb87ae239a0ef33f848c8341.
- READY confirma apenas a main atual, não PR não integrado.
- Sem merge, novo deploy, alteração no Neon ou modificação de dados de usuários.

## PRs e dependências
PRs #410–#413 seguem como referências históricas; não foi possível obter uma leitura específica do estado atual de cada PR nesta execução. Não inferir merge ou aprovação de checkpoints antigos. #412/#413 não são necessários para MAN-962, cuja restauração já está na main.

## Próximo lote
MAN-963: identificar versão efetivamente servida, cotejar item e fonte primária, verificar unicidade do gabarito e catalogação. Permanecer em Manobrabilidade.

## Integridade
Banco separado do Simulado PSCPP, dados de alunos, histórico, estados de atividade e questões em quarentena não foram alterados.
