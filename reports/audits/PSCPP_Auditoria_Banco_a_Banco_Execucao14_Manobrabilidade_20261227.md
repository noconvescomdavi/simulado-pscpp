# PSCPP_Auditoria_Banco_a_Banco — execução 14 — Manobrabilidade

**Main:** `ed166b3cab90597c527b286c8fe526d873f1260d`  
**Banco canônico:** `data/questions/manobrabilidade.json` — blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.  
**PR:** [#432](https://github.com/noconvescomdavi/simulado-pscpp/pull/432), branch `audit/manobrabilidade-1741-1743-fontes-20261224`, HEAD `9c80e0eb2475273eec17f25d7988218f6e05d772`.

## Lote individual
Fonte primária: Lewis, *Principles of Naval Architecture*, Volume III, Second Revision, 1988, Chapter IX, §14.2 “Flow Around a Ship's Rudder”, páginas impressas 293–294, PDF 302–303. PDF original da Biblioteca consultado.

| ID | Gabarito canônico | Resultado |
|---|---|---|
| MAN-1777 | B | Correção anterior preservada; gate individual SUCCESS no HEAD anterior 32404ed1. |
| MAN-1778 | C | Correção anterior preservada; gate individual SUCCESS no HEAD anterior 32404ed1. |
| MAN-1779 | D | Correção anterior preservada; gate individual SUCCESS no HEAD anterior 32404ed1. |
| MAN-1780 | E | Override corrigido nesta execução; cinco alternativas reconstruídas com §14.2; gabarito E preservado. |
| MAN-1781 | A | Pendente; requer §17.5, sem presumir cobertura por §14. |
| MAN-3915 | A | Pendente; fonte primária Larsson & Raven (2010) não localizada. |

Lewis descreve o estol como descontinuidade abrupta da curva sustentação × ângulo de ataque: a separação no lado de sucção avança pela corda, reduz a inclinação da curva e, no ângulo crítico, a sustentação passa a diminuir. A alternativa E é a única que reproduz essa sequência. O alerta de duplicidade com `pscpp::generated::man::1660` foi tratado reconstruindo o item do caderno; o banco separado do Simulado PSCPP permaneceu intacto.

## Implementação
- Pack: `data/question-restorations/manobrabilidade-auditoria-man1777-1779.json` — MAN-1780 adicionado.
- Loader já importava o pack em `auditedContentEdits.manobrabilidade`; nenhuma alteração adicional necessária.
- Teste: `scripts/test-manobrabilidade-1777-1779.mjs` — ampliado para quatro IDs, fonte §14.2, descontinuidade e ausência do molde genérico.
- Catálogo `data/study/bibliography.js`: pna-v3 já contém §14, pp.300–324.
- Commits: `89cf4203ba5a3602c09fc753ddbdf6e53c9990ef` (pack); `9c80e0eb2475273eec17f25d7988218f6e05d772` (teste/HEAD).

## Testes e publicação
- HEAD anterior `32404ed1`: gate MAN-1777–1779 run 52118055237 SUCCESS, incluindo npm ci, teste e build.
- HEAD atual `9c80e0eb`: workflows recém-disparados IN_PROGRESS na última consulta.
- CI baseline main: run 51626842121 FAILURE em “Complete assertion stems and shared component regression”; falha preexistente.
- PR #432 OPEN/DRAFT; sem merge.
- Preview HEAD atual: QUEUED, `dpl_7qsAZwqbLYYHtuP6gmDvpxne7cMa`.
- Production READY apenas para main `ed166b3c`, deployment `dpl_D8raSBukkJzgsTe3TZXR3vEHoixc`. MAN-1780 não publicada.

## PRs concorrentes
#432, #433, #434 e #435 permanecem abertos; nenhuma integração realizada.

## Biblioteca e automação
A busca e listagem da Biblioteca não localizaram checkpoint cumulativo recente com o prefixo solicitado. A automação “Auditar bancos do PSCPP” (`Automation_a190061c84988191a0adff986fd56ca8`) permanece enabled/active. Não pausar até conclusão da fila.

## Próximo lote
Permanecer em Manobrabilidade: revisar MAN-1781 com §17.5; depois resolver MAN-3915 quando disponível a fonte primária Larsson & Raven. Não avançar para Navegação em Águas Restritas antes da conclusão de Manobrabilidade.

Nenhum dado de aluno, histórico, Neon, banco separado do Simulado PSCPP ou estado de quarentena foi alterado.