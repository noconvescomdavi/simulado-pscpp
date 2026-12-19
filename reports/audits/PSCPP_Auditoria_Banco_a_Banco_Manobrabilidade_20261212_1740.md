# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — 12/12/2026 17:40 BRT

## Reconciliação
- Main lida nesta execução: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Banco canônico: `data/questions/manobrabilidade.json`; blob `7d91a960b5901e1595e723d0382ddd3693616a62`; 4.089 registros.
- Serving: `lib/question-banks-source.js`; restaurações: `lib/question-restorations.js`; facetas/filtros: `lib/question-filters.js`; catálogo: `data/study/bibliography.js`.
- Branch: `audit/manobrabilidade-1634-1643`; PR #422 permanece aberto, sem merge.
- Banco canônico e banco separado do Simulado PSCPP não foram alterados.

## Lote individual — MAN-1716, MAN-1719, MAN-1720, MAN-1721
Fonte primária consultada diretamente na Biblioteca: Lewis (ed.), *Principles of Naval Architecture*, Volume II, Second Revision, 1988; PDF de 341 páginas, Drive file ID `12usJCuBo5b7MKuUdFjHE6OPx-Xq_WzVA`. Páginas impressas lidas: 145–146 e 152–153; capítulos/seções cotejados VI §§3.1, 4.1–4.2, 4.5–4.7.

| ID | Gabarito antes/depois | Evidência / decisão |
|---|---|---|
| MAN-1716 | A → A | J = Vₐ/(nD), fórmula da razão de avanço em VI §3.1, p.145. Questão refeita com cálculo 6/(2×1,5)=2,00. Corrigida taxonomia de ch6-s2 para ch6-s3, pois o localizador efetivo é §3.1. |
| MAN-1719 | D → D | VI §§4.1–4.2, pp.145–146: propulsor atrás do casco opera em esteira não uniforme, com velocidade de avanço efetiva distinta da velocidade do navio; ação do propulsor altera pressão de popa e resistência. Alternativas reescritas para distinguir águas abertas, causas da esteira e interação. |
| MAN-1720 | E → E | Defeito conceitual comprovado em VI §4.5, p.152: a alternativa antiga descrevia aumento de resistência (a=(T−R)/R), não dedução de empuxo (t=(T−R)/T). Questão refeita com R=100 kN e T=125 kN; t=0,20. Gabarito E preservado. |
| MAN-1721 | A → A | VI §§4.6–4.7, pp.152–153: eficiência propulsiva é o produto da eficiência do casco, eficiência rotativa relativa e eficiência do propulsor em águas abertas. Questão refeita com cálculo aproximado 0,68. Corrigida taxonomia de ch6-s1 para ch6-s4. |

IDs, gabaritos, módulos, topic_code, estados de atividade e histórico dos alunos preservados. Em MAN-1716 e MAN-1721 foram corrigidos chapter_id e topic_id para corresponder ao localizador e ao catálogo. Nenhum registro de aluno ou Neon foi modificado.

## Implementação
- Pack novo: `data/question-restorations/manobrabilidade-audit-lote-165.json`.
- Loader: `lib/question-restorations.js` importa pack165 e inclui seus quatro overrides em `auditedContentEdits.manobrabilidade`.
- Teste: `scripts/test-manobrabilidade-audit-lote-140.mjs` inclui pack165, acrescenta MAN-1716 à matriz cumulativa (61 IDs), atualiza o capítulo de MAN-1721 e valida cálculo, fórmula, localizadores, taxonomia, filtros e ausência de duplicidades exatas.
- Commits desta execução: `6d87268` (pack165), `9443e34` (loader), `c3fcbeb` (teste), `4c41015` (contagem correta 61), `ad8ad41` (topic_id alinhado).
- Blob final pack165: `810d060defbe4ff0850a26bbdf31ecb54fdb00ff`.
- Blob final loader: `59a0922bbc2db29d755ddc251f02ce4dc30dc9e1`.
- Blob final teste: `630b3ebb4084198b5d7a2d9505be69dbbf50fb14`.

## Testes, PR e deploy
- Workflow runs para o SHA `ad8ad4108b614368b136ff590fb3cb69c51c9fc7`: CI, Audit Main Question Banks, Full Question Bank Audit e PSCPP Integral Bank Audit foram disparados e estavam QUEUED na última consulta; ainda não há resultado de teste.
- Preview Vercel: QUEUED, deployment `dpl_4xnaThzHExTxrDJCXj1TQ2Qw7ZTY`, SHA exato `ad8ad4108b614368b136ff590fb3cb69c51c9fc7`.
- Production continua READY apenas para a main `b3db0c3...`; nenhuma correção desta branch publicada.
- Não houve merge. A branch está 111 commits à frente de main e inclui trabalhos anteriores; revisar PRs sobrepostos e aguardar proteções/gates antes de integrar.

## Pendências e próximo lote
- MAN-1717: cavitação, fonte primária autorizada PNA II VI §7; consultar páginas impressas 180–191.
- MAN-1718: propulsor de passo controlável/outros dispositivos, PNA II VI §10; consultar páginas impressas 225–239.
- MAN-1703–1712: continuar pendente de cotejo completo da edição Larsson & Raven, *Ship Resistance and Flow* (2010); não homologar por suporte parcial de ITTC.
- Continuar os demais IDs pendentes de Manobrabilidade antes de iniciar Navegação em Águas Restritas.
- Resolver gates globais de CI/Integral Audit e confirmar Preview READY; só então considerar merge e acompanhar Production READY para SHA integrado.

## Biblioteca
Pesquisa pelo prefixo `PSCPP_Auditoria_Banco_a_Banco` não encontrou checkpoint existente. Tentativa de upload desta atualização será registrada separadamente; o checkpoint versionado no repositório e o comentário da Issue #418 são alternativas duráveis, não substituem uma confirmação de gravação na Biblioteca.
