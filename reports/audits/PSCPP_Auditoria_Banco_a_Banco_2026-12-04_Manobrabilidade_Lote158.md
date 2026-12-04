# PSCPP — Auditoria Manobrabilidade, lote 158

Data: 04/12/2026

## MAN-1642 — correção individual
- Defeito: enunciado malformado e tautológico; repetia a definição de broaching-to já explorada por MAN-558/MAN-559.
- Correção: questão reformulada para cobrar a orientação operacional da IMO MSC.1/Circ.1228, Annex §4.2.1: ajustar velocidade, rumo ou ambos para permanecer fora da região perigosa da Figura 2.
- ID preservado: MAN-1642.
- Gabarito preservado: B.
- Cinco alternativas reconstruídas; resposta única cotejada.
- Fonte: IMO MSC.1/Circ.1228, 11 Jan 2007, Annex §4.2.1, página impressa 5 (PDF oficial p.6).
- URL oficial: https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/Stability/MSC.1-CIRC.1228.pdf#page=6

## Arquivos
- data/question-restorations/manobrabilidade-fontes-lote-158.json — commit 94b51c5f51edd175ca31508358bdb59cf1850aed
- lib/question-restorations.js — commit 96ff728359354c51a92f69d24adea3ef24960de3

## Reconciliação
- Main: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
- Banco canônico: data/questions/manobrabilidade.json
- Blob canônico: 7d91a960b5901e1595e723d0382ddd3693616a62
- 4.089 registros; não alterado.
- Catálogo: reports/bibliography-catalog.json, blob 2ac17757ee52cc2c9b36156f2b07f9692c5d3744; entrada msc1228 com seções s1, s3 e s4.

## Testes e publicação
A alteração acabou de ser enviada à branch do PR #402. Build, runtime, filtros, HTTP smoke e CI do novo HEAD ainda não foram observados. O CI do HEAD anterior falhou em “Complete assertion stems and shared component regression”; a comparação da assinatura com a main precisa ser concluída. Preview READY anterior refere-se ao SHA 3ad759ce, não contém o lote 158. Produção READY permanece em b3db0c3 e não contém as correções deste PR. Merge não realizado.

## Histórico cumulativo
- MAN-1630 — lote 156, gabarito E, IMO MSC.137(76) Annex 6 §5.3.1; correção registrada no checkpoint anterior.
- MAN-1631 — lote 157, A→B, Crenshaw, Naval Shiphandling, 4th ed., Ch.2 “Backing”, p.25/PDF p.36. Evidência herdada do checkpoint anterior; acesso bruto à página da Biblioteca falhou nesta rodada, portanto não foi revalidada nesta execução.
- MAN-1642 — lote 158, gabarito B preservado, corrigida nesta execução.

## Próximo passo
Continuar exclusivamente Manobrabilidade: acompanhar CI/preview do novo HEAD, comparar falhas com main, validar runtime/filtros/HTTP smoke e revisar os próximos IDs. Não avançar para Navegação em Águas Restritas antes do fechamento técnico de Manobrabilidade.
