# PSCPP_Auditoria_Banco_a_Banco — Execução 12 — Manobrabilidade

- Data: 2026-12-27
- Banco ativo: Manobrabilidade
- Main base: `ed166b3cab90597c527b286c8fe526d873f1260d`
- Banco canônico: `data/questions/manobrabilidade.json`
- Blob SHA: `7d91a960b5901e1595e723d0382ddd3693616a62`
- Total declarado e lido: 4.089 registros
- Branch: `audit/manobrabilidade-man3920-a601-20261227`
- PR: #435 (OPEN/DRAFT), HEAD atualizado após preservação explícita da inatividade..

## Revisão individual

| ID | Canônico | Resultado |
|---|---|---|
| MAN-3920 | A | Corrigida em override editorial; resposta A preservada; permanece inativa |
| MAN-3915 | A | Pendente de acesso ao PDF primário Larsson & Raven (2010) |

### MAN-3920 — evidência

Fonte primária: IMO Resolution A.601(15), adotada em 19/11/1987, documento datado de 04/01/1988, Annex §§3.1–3.3, PDF p.5 / página impressa 4.

- §3.1: pilot card preenchido pelo comandante; informa a condição atual do navio; pode ser usado sem ensaios especiais.
- §3.2: wheelhouse poster permanentemente exposto; descreve características de manobra; desempenho pode diferir por condições ambientais, casco e carregamento.
- §3.3: manoeuvring booklet contém dados abrangentes, inclui os do poster e pode ser complementado durante a vida do navio.

Gabarito A preservado. I, II e IV verdadeiras; III e V falsas. A questão permanece inativa no serving, pois o item canônico não passava na política de ativação; a correção editorial não reativa a questão.

A taxonomia foi alinhada ao catálogo com a inclusão de `a601::s3`; subject, módulo, topic_code, dificuldade, estilo, ID e gabarito permanecem. O serving usa `applyContentEditorialRestoration`; banco canônico não foi editado.

## Arquivos alterados

- `data/question-restorations/manobrabilidade-audit-man3920-a601.json`
- `lib/question-restorations.js`
- `data/study/bibliography.js`
- `scripts/test-manobrabilidade-man3920.mjs`
- `.github/workflows/manobrabilidade-man3920.yml`

## Testes

Workflow dedicado executará `npm ci`, teste de serving/active-bank/filtros bibliográficos e `npm run build`. Resultados ainda não disponíveis no momento do checkpoint. Falhas preexistentes na baseline main: CI falha em `test:notebook-complete-stems` (run 51626842121); isso deve ser comparado com os novos checks, sem atribuição automática à mudança.

## PRs anteriores e publicação

- #433: OPEN/DRAFT, MAN-1664 e MAN-1667 ainda não integradas.
- #434: OPEN/DRAFT, MAN-3916 ainda não integrada.
- Preview #433: READY para `667ada9901d5ba0e654182c5fd5a2fb793fa5353`.
- Preview #434: READY para `bddfd56d0cf17a1590ec7bd427f4a4ac7b2a4f97`.
- Production: READY apenas para main `ed166b3cab90597c527b286c8fe526d873f1260d`.

## Preservações

Nenhum dado de aluno, histórico, Neon, estado de quarentena ou banco separado do Simulado PSCPP foi alterado.

## Próximo lote

Permanecer em Manobrabilidade. Resolver a dependência documental de MAN-3915 se o PDF primário ficar acessível; depois reconciliar IDs seguintes com a main e PRs abertos antes de selecionar o lote seguinte.
