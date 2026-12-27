# PSCPP_Auditoria_Banco_a_Banco — execução 13 — Manobrabilidade
Data: 2026-12-27

## Reconciliação
- Repositório: noconvescomdavi/simulado-pscpp; branch padrão main.
- Main SHA confirmado por busca de commits: ed166b3cab90597c527b286c8fe526d873f1260d.
- Banco canônico: data/questions/manobrabilidade.json; blob SHA 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
- Bibliografia principal em main: data/study/bibliography.js, blob e5ab2901f77987859aa4148b8b08189a508e7472; pna-v3 inclui Chapter IX §14, páginas impressas 300–324.
- Serving confirmado no PR #432: lib/question-restorations.js -> auditedContentEdits.manobrabilidade -> applyContentEditorialRestoration; banco canônico não editado.

## Lote individual concluído nesta execução
Fonte primária: Lewis, Edward V. (ed.), Principles of Naval Architecture, Volume III, Second Revision, 1988, Chapter IX, Section 14 — Hydrodynamics of Control Surfaces. PDF original localizado na Biblioteca: "Lewis E.V. Principles of Naval Architecture Second Revision. Volume III, 1988.pdf", file_id file_00000000cc94820e96e089a66666040b.
- §14.1, páginas impressas 300–301 / PDF 309–310.
- §14.4, páginas impressas 307–308 / PDF 316–317.
- Leitura direta do PDF; os excertos confirmam circulação e sustentação em leme com ângulo de ataque, força de controle na popa produzindo momento, e efeitos da razão de aspecto sobre a curva de sustentação e arrasto induzido.

| ID | Gabarito canônico | Resultado |
|---|---:|---|
| MAN-1777 | B | Revisada e corrigida por override; circulação induz sustentação; fonte §14.1; resposta B preservada |
| MAN-1778 | C | Revisada e corrigida por override; força lateral na popa com braço longitudinal gera momento de guinada; fonte §14.1; resposta C preservada |
| MAN-1779 | D | Revisada e corrigida por override; razão de aspecto e efeitos sobre curva de sustentação/arrasto induzido; fontes §§14.1 e 14.4; resposta D preservada |
| MAN-1780 | E | Pendente de cotejo individual adicional sobre a faixa pré-estol/estol; não alterada |

## Implementação
- Pack: data/question-restorations/manobrabilidade-auditoria-man1777-1779.json
- Loader: lib/question-restorations.js, import e registro em auditedContentEdits.
- Teste: scripts/test-manobrabilidade-1777-1779.mjs
- Workflow: .github/workflows/manobrabilidade-1777-1779.yml
- Commits desta atualização:
  - pack: 92a9de88861bab2f6d92f31c7d214487bac2b9d8
  - loader: 5bbcc5c1f4f564368e0524a4851c5a8892d6915c
  - teste: 007683291d77e265e61e1a603ec8d7709a3146a8
  - workflow: 2d654df6c0ea5cdd1a738c16471e08ffdc598ee7
- Branch existente do PR #432: audit/manobrabilidade-1741-1743-fontes-20261224. O lote foi acrescentado à mesma branch para evitar PR duplicado e manter a continuidade 1741–1779.
- PR #432 continua OPEN/DRAFT; aguardar execução do gate e reconciliação das pendências anteriores antes de marcar READY ou pedir merge.

## Checks e produção
- PR #435 / MAN-3920: gate dedicado SUCCESS; Audit Main SUCCESS; Full Audit SUCCESS; CI FAILURE; PSCPP Integral Bank Audit FAILURE (falhas globais preexistentes de ANV-0006/Arte Naval ainda não baselineadas para este lote).
- Preview do SHA 89ceb2cbf79a5ea25a3007f791053e1159fc972b: READY (deployment dpl_5g9ownjtXUsKMWrvC22s7xGTijRB); checks da Vercel indicam failed. Não é Production.
- Production READY apenas para main ed166b3cab90597c527b286c8fe526d873f1260d.
- Novo Preview do PR #432 para os commits MAN-1777–1779: verificar status no próximo ciclo; ainda não declarado READY.
- PRs concorrentes #433, #434, #435 continuam abertos; nenhum merge foi realizado.

## Pendências
1. MAN-1780: confirmar o comportamento da sustentação na região pré-estol e o estol com fonte primária específica e localizador preciso; não alterar até concluir.
2. MAN-3915: PDF primário Larsson & Raven (2010), Drive ID 13HdSKrNRXnV7T2tuKRleVVt7VTYmY7iZ, continua não localizado; gabarito A não homologado.
3. PR #432: pendências herdadas MAN-1754 (sobreposição semântica), MAN-1759 (cópia primária autorizada), MAN-1744 (inspeção visual), MAN-1770 e checks globais; não integrar enquanto exigências de proteção falharem.
4. PR #435: MAN-3920 corrigida com IMO A.601(15), active:false preservado; gate dedicado SUCCESS, mas CI e auditoria integral ainda FAILURE.
5. Reconciliar PRs #433/#434/#435 e outros PRs abertos de Manobrabilidade antes de integração.
6. Biblioteca: busca pelo prefixo não encontrou checkpoint recente; tentativas anteriores de upload recusadas por library_storage_limit_exceeded. Este arquivo no GitHub e comentário no issue #418 são cópias duráveis, não substituem o upload na Biblioteca.

## Próximo lote
Permanecer em Manobrabilidade. Primeiro concluir MAN-1780 com cotejo do PDF primário; depois revisar MAN-1781 em sua fonte específica (não presumir que Section 14 a cobre, pois o próprio Lewis remete os efeitos do propulsor à Section 17). Não iniciar Navegação em Águas Restritas antes da conclusão técnica e publicação segura de Manobrabilidade.

Nenhum dado de aluno, histórico, Neon, banco separado do Simulado PSCPP ou estado de quarentena foi alterado.

### Reteste do lote MAN-1777–1779
- Primeira execução do teste falhou por divergência do campo `style` em MAN-1778 (override havia usado `Aplicada`; banco canônico usa `Conceitual`).
- Corrigido o override para `Conceitual`, preservando o valor canônico. Novo teste deve ser acompanhado no HEAD descendente; não considerar aprovado até resultado SUCCESS.
- Commit da correção de estilo: `6af0794b69f1a61bd5bac146d6220d606c1e13b5`.
