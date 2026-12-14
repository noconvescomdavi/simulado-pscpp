# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — Lote 174

Data: 14/12/2026
Main consultada: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`
Banco canônico: `data/questions/manobrabilidade.json`, blob SHA-1 `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
Serving: `lib/question-banks-source.js`; restaurações: `lib/question-restorations.js`; filtros: `lib/question-filters.js`; catálogo: `data/study/bibliography.js`.

## Reconciliação de PRs e duplicidade de trabalho
- PR #419 (DRAFT/OPEN, head `2c8dbdd6e1ad609f09c8b9eb43704384cc0a3d6c`) já contém correções individuais para MAN-1669–1673 e MAN-1675–1678, com fontes primárias PNA III §§14.1, 14.2 e 14.4 e IMO MSC.137(76). MAN-1674 continua dependente de §17.1, fora do inventário de seções autorizadas para LEW-III-1989.
- O lote 173 inicialmente preparado nesta execução duplicaria MAN-1669–1672 já tratados no PR #419. Foi removido integralmente do PR #422: pack, loader/test, workflow e relatório; não deve ser integrado.
- PR #422 continua aberto e é usado para os lotes não cobertos pelos PRs concorrentes. PR #274, fechado, também foi conferido.
- PR #419 e PR #422 alteram o loader compartilhado. A integração futura exige reconciliação explícita; não fazer merge paralelo sem resolver esse conflito.

## Fonte primária — IMO
Resolution MSC.137(76), adopted 4 Dec 2002, Annex 6. Cópia da resolução no Google Drive: file ID `1rP2AhivTqpSnufo_W3DhvYF1A4B4wWZr`; cópia oficial consultada no USCG:
https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137%2876%29.pdf
- §4.2.5 define o zig-zag como aplicação alternada de leme quando se atinge uma desviação de rumo conhecida.
- §4.2.6, document pages 3–4 / PDF pp.4–5, define o procedimento 10°/10°: aproximação estável com taxa de guinada zero, primeiro execute e reversão para o bordo oposto quando a proa se afasta 10° do rumo original.
- §4.2.7, document page 4 / PDF p.5, define o primeiro overshoot como a desviação adicional de proa após o segundo execute.
- §5.3.3.1.3, document page 5 / PDF p.6, estabelece (5 + 1/2(L/V)) graus para 10 s ≤ L/V < 30 s.

## Bibliografia oficial vigente do PSCPP
DPC, *Bibliografia sugerida para o Processo Seletivo à Categoria de Praticante de Prático*, Anexo 2-B, edição disponibilizada em abril de 2026. A lista de Manobrabilidade inclui PNA Volume III, Chapter IX Sections 1, 3, 4, 5, 6, 10, 12, 13 e 14; inclui também a Resolution MSC.137(76), Annex 6 §§4–6. Isso confirma que PNA III §4 é fonte autorizada para MAN-1682 e MSC.137(76) é fonte autorizada para MAN-1680.
Fonte oficial: https://www.marinha.mil.br/dpc/sites/www.marinha.mil.br.dpc/files/2026-04/BIBLIOGRAFIA%20-%20FINAL.pdf

## Fonte primária — PNA III
Lewis (ed.), *Principles of Naval Architecture*, Volume III, Second Revision, first printing November 1989. PDF da Biblioteca: `file_00000000cc94820e96e089a66666040b`, Library ID `libfile_a1e618858e888191ad2c56aa36d4ad01`.
- Chapter IX §4.1, printed p.199 / PDF p.208: solução linear (13); quando ambos os índices de estabilidade são negativos, v' e r' tendem a zero com o tempo e o navio retoma uma trajetória retilínea em nova direção.
- §4.2, printed pp.200–201 / PDF pp.209–210: critério de estabilidade e sinais de B/A e C/A.

## Revisão individual

| ID | Gabarito | Resultado |
|---|---:|---|
| MAN-1680 | E | Reescrito para o procedimento do segundo execute no ensaio 10°/10°. A alternativa E descreve a inversão para 10° no bordo oposto quando a proa atinge 10° de desvio do rumo original. Justificativas distinguem primeiro, segundo e terceiro execute. Localizador §4.2.6, document pp.3–4 / PDF pp.4–5. |
| MAN-1681 | A | Não alterado: duplicidade semântica com MAN-218, que já aplica o mesmo critério do primeiro overshoot na faixa intermediária (L/V=20 s). Uma nova variação numérica não cria objetivo de aprendizagem distinto. |
| MAN-1682 | B | Fonte canônica estava incorretamente atribuída à MSC.137(76), que não define estabilidade direcional. Corrigida para PNA III Chapter IX §§4.1–4.2; enunciado e justificativa agora distinguem estabilidade direcional com controles fixos de estabilidade transversal e manobra controlada. Taxonomia bibliográfica/capítulo corrigida para `pna-v3` / `pna-v3::ch9-s4`; topic_id histórico preservado. |

## Pendências explícitas
- MAN-1679 permanece inalterada. A varredura lexical aponta alta similaridade de stem com MAN-750, MAN-753, MAN-807 e MAN-813; MAN-1678 já trata diretamente a definição de advance. O item atual agrega cinco subtemas e mantém molde de "assinale a incorreta". Não foi criada uma duplicata; é necessário definir um objetivo de aprendizagem distinto antes de corrigir.
- MAN-1681 permanece inalterada por duplicar o objetivo de MAN-218: cálculo do limite do primeiro overshoot na faixa intermediária de L/V. Não foi criada uma variação numérica redundante.

## Implementação proposta
- Pack: `data/question-restorations/manobrabilidade-audit-lote-174.json`.
- Loader: `lib/question-restorations.js` conecta o pack 174.
- Teste cumulativo: `scripts/test-manobrabilidade-audit-lote-140.mjs` inclui chave, localizadores, obra/capítulo, taxonomia, serving, filtros, opções A–E, unicidade exata, preservação de estado e cálculo L/V.
- Workflow: `.github/workflows/manobrabilidade-audit-lote-174.yml` executa teste cumulativo e build.
- Relatório: este arquivo.

## Preservações
IDs e gabaritos E/A/B preservados; topic_id, tracking.topic.id, módulo, topic_code, dificuldade, estilo e estados de atividade/quarentena preservados. Banco canônico e banco separado do Simulado PSCPP não alterados; nenhum dado/histórico de aluno ou Neon alterado.

## Estado de validação e publicação
- Workflow dedicado `Manobrabilidade Audit Lote 174`: SUCCESS no run 49390898309. O teste cumulativo de serving, taxonomia, filtros, gabaritos, alternativas, páginas e preservação de atividade passou; `npm run build` também passou.
- Vercel Preview: READY para SHA `c7b51e5180e398101cc64a1849f7fc7926d58a70`, deployment `dpl_GmcuaKyw4PrV2zJec5d94pkn8nni`, URL https://estibordo-pscpp-bcjzrf9fe-estibordo.vercel.app.
- `Audit Main Question Banks` e `Full Question Bank Audit`: SUCCESS no mesmo head.
- Gates globais ainda falham por Arte Naval, fora do escopo desta execução: `test-notebook-complete-stems` falha em ANV-0003 porque o item permanece quarantined/inactive enquanto o teste exige ativo; os arquivos canônicos, restauração e teste de Arte Naval têm os mesmos blobs em main e branch. O baseline main falha antes em ANV-0006, portanto não se afirma que o mesmo erro ANV-0003 tenha sido observado após esse ponto no baseline. Não reativar a questão.
- `PSCPP Integral Bank Audit`: falha na validação de taxonomia com 3.523 expansões de Arte Naval (IDs esperados ANV-..., expansões AN-C10-... sem `question_type`/`provenance`). Os arquivos de Arte Naval e a lógica de geração não foram modificados neste lote; não corrigir outro banco nesta execução.
- PR #422 permanece OPEN, sem merge. PR #419 permanece OPEN/DRAFT e cobre MAN-1669–1678; ambos alteram o loader compartilhado e exigem reconciliação antes de qualquer integração.
- Produção permanece READY apenas para main `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`, deployment `dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX`. Nenhuma correção do lote 174 está publicada.
