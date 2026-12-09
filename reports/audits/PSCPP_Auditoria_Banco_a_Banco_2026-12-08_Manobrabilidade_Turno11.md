# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 11

Data: 2026-12-08 (America/Sao_Paulo)
Repositório: noconvescomdavi/simulado-pscpp
Banco em andamento: Manobrabilidade. Não avançar para Navegação em Águas Restritas.

## Reconciliação
- main: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`
- `data/questions/manobrabilidade.json`: blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 questões.
- `lib/question-restorations.js` em main: blob `a337a1ae264aec1585e7926e7f331070b40e4a4`.
- `data/study/bibliography.js`: blob `e5ab2901f77987859aa4148b8b08189a508e7472`.
- Loader da branch nova contém import e inclusão de lote 139 em `auditedContentEdits.manobrabilidade`.

## Revisão técnica concluída
- MAN-951: ID e gabarito C preservados.
- Fonte primária lida na Biblioteca: Lewis (ed.), *Principles of Naval Architecture*, Volume II, Second Revision (1988), Chapter VI, Section 4 §§4.1–4.2 (pp. impressas 154–156) e §4.5 (p. 161).
- §4.1 confirma interação recíproca casco-propulsor e alteração de pressão/velocidade na popa; §4.2 trata da esteira e velocidade de avanço; §4.5 define aumento de resistência e dedução de empuxo.
- Enunciado e quatro proposições reconstruídos; explicação individualiza I–IV e fundamenta resposta única C (somente II e IV verdadeiras).
- Camada de serviço: `data/question-restorations/manobrabilidade-fontes-lote-139.json`, importada no loader e incluída em `auditedContentEdits.manobrabilidade`.
- Banco canônico não alterado.

## IDs pendentes
- MAN-952–MAN-964: não homologados individualmente. MAN-952–956 usam PNA II; MAN-957–960 usam PNA III; MAN-961 usa Bertram; MAN-962–964 usam MSC.137(76). Prosseguir item a item com fonte primária e sem presumir gabarito.
- MAN-1628 e MAN-1633 permanecem pendentes conforme PR #411; MAN-1632 pendente.
- PR #410 e #411 continuam abertos; conflito de integração no loader requer reconciliação.

## Branch e PR
- Branch: `audit/manobrabilidade-man951-964-20261208`
- PR #412: https://github.com/noconvescomdavi/simulado-pscpp/pull/412
- Head SHA: `24a086c39e2100f69c89d5fa17756b51e7add2e9`
- Draft aberto. Nenhum merge.

## Testes e deploy
- JSON parseado; exatamente um ID (MAN-951); gabarito C presente.
- Import e inclusão no mapa `auditedContentEdits` confirmados estaticamente.
- GitHub Actions: `Full Question Bank Audit` e `Audit Main Question Banks` estavam QUEUED.
- Vercel preview `dpl_FEHfnDyTXd89xYq1vTbBzu8sxQyM` estava QUEUED para SHA `24a086c...`.
- Produção permanece READY no SHA main `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`; a correção não está publicada.
- Runtime, filtros, build e regressões ainda não verificados.

## Preservação
- Nenhuma alteração em dados de usuários, histórico, estados de atividade, Neon ou banco separado do Simulado PSCPP.
- Nenhuma questão em quarentena reativada.

## Próximo lote
Continuar exclusivamente Manobrabilidade, começando por MAN-952, MAN-953 e MAN-954, cotejando cada uma com PNA II. Manter MAN-955–MAN-964 pendentes até revisão individual. Aguardar CI/preview do PR #412; resolver PRs #410/#411 antes de integração.
