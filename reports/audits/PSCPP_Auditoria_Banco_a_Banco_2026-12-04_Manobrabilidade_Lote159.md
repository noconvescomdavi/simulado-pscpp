# PSCPP — Manobrabilidade — Lote 159

- Data: 2026-12-04
- Main base: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`
- Banco canônico: `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros; não alterado.
- Catálogo: `reports/bibliography-catalog.json`; entrada `msc1228::s3` existente.
- PR: [#402](https://github.com/noconvescomdavi/simulado-pscpp/pull/402), aberto, sem merge.
- Branch HEAD após integração do lote: `ee069cef4882335f610743ea49f803b85557d171`.

## MAN-1643 — revisão individual concluída

A questão canônica usava um enunciado genérico e fora de contexto ("resposta inesperada do navio a um comando"), embora o objeto avaliado fosse rolamento síncrono. As alternativas tinham formulações vagas. O cotejo foi feito com a fonte oficial:

IMO, MSC.1/Circ.1228, 11 January 2007, Annex §3.2, *Synchronous rolling motion*, página impressa 3 do Anexo / página 4 do PDF oficial: https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/Stability/MSC.1-CIRC.1228.pdf#page=4

A fonte afirma que grandes movimentos de balanço podem ser excitados quando o período natural de jogo do navio coincide com o período de encontro das ondas.

O enunciado e as cinco alternativas foram reconstruídos para testar essa relação e distingui-la do rolamento paramétrico (§3.3). Gabarito C, ID MAN-1643, topic_code 6.49, módulo e estado de atividade preservados. A alternativa C é a única sustentada pela definição. A obra e o capítulo já existem no catálogo; nenhuma alteração de catálogo foi necessária.

Arquivos:
- `data/question-restorations/manobrabilidade-fontes-lote-159.json` — commit `ba10da2ee3d9788bc499548a11343fb999d16a5d`
- `lib/question-restorations.js` — commit `ee069cef4882335f610743ea49f803b85557d171`; import e inclusão no mapa `auditedContentEdits.manobrabilidade` confirmados por releitura.

## CI e produção

No HEAD anterior `38b0574c...`, CI run 47309223585 falhou no teste `Complete assertion stems and shared component regression`, por divergência ANV-0006 (actual `6851ac...`, expected `14b37b...`). O mesmo desvio foi documentado na execução-base da main 47036549408, portanto é preexistente. As auditorias Audit Main Question Banks e Full Question Bank Audit passaram. Os passos posteriores foram pulados. Checks do novo HEAD ainda aguardam observação.

Vercel preview do HEAD anterior `38b0574c...` ficou READY (deployment `dpl_7S4TfSoN3LXQcB5VNLH1dxiUd7Z9`). Preview para `ee069cef...` ainda não observado.

Produção continua READY no SHA main `b3db0c3d...`; não contém o lote 159. Nenhum merge foi feito. Build/runtime, filtros e HTTP smoke permanecem pendentes.

## Preservações

Banco canônico, banco separado do Simulado PSCPP, dados e histórico dos alunos, estados de atividade e quarentena não foram alterados.

## Próximo passo

Permanecer em Manobrabilidade: acompanhar CI e preview do novo HEAD; validar build/runtime, filtros e HTTP smoke; depois seguir com revisão individual dos próximos IDs. Não avançar para Navegação em Águas Restritas até concluir Manobrabilidade.
