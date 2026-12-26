# PSCPP_Auditoria_Banco_a_Banco — Execução 31 — Manobrabilidade
Data: 2026-12-26

## Reconciliação
- Main consultada: ed166b3cab90597c527b286c8fe526d873f1260d.
- Banco canônico: data/questions/manobrabilidade.json; blob SHA 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
- Catálogo vigente na branch de auditoria: data/study/bibliography.js.
- Serving: lib/question-restorations.js + lib/question-banks-source.js.
- PR: #432, branch audit/manobrabilidade-1741-1743-fontes-20261224.
- HEAD desta execução: 06f679d87aa050753307ce00bbdea68b881d9a25.

## Lote individual
### MAN-1766 — revisada e corrigida por override
- Canônico na main: gabarito A; enunciado genérico; locator Chapters 1–8.
- Fonte primária: Larsson & Raven, Ship Resistance and Flow (2010), Chapter 8 §8.2.1, página impressa 99 / PDF p.119.
- Inspeção direta do PDF na Biblioteca: p.119 contém a descrição do ensaio; modelo lastreado e trimado, ligado ao dinamômetro do carro, rebocado em velocidade constante, com registros de velocidade e força de resistência; várias corridas a velocidades diferentes produzem curva resistência–velocidade. p.120 complementa requisitos de precisão e preparação.
- Gabarito A mantido; alternativas reconstruídas para que A seja a única que contém o procedimento completo descrito. B–E contradizem o método.
- Override: data/question-restorations/manobrabilidade-auditoria-man1766.json.
- Loader atualizado: lib/question-restorations.js.
- Catálogo atualizado: data/study/bibliography.js, seção larsson-resistance::ch8-s8-2-1, página 99.
- Teste atualizado: scripts/test-manobrabilidade-1741-1743.mjs.
- Workflow atualizado: .github/workflows/manobrabilidade-1741-1743.yml.
- ID, gabarito, módulo e topic_code preservados; banco canônico, estados de atividade e histórico de aluno inalterados.
- Sobreposição comparada com MAN-1765: tarefas distintas (§8.4.2 medição do wake field vs §8.2.1 ensaio de resistência).
- Limitação: a família de 47 itens com molde genérico sobre esteira nominal/assuntos adjacentes não foi integralmente revisada; membros restantes continuam pendentes. A contagem histórica 46 remanescentes refere-se à família de esteira nominal e não deve ser confundida com MAN-1766.

## Estado técnico
- Alterações em branch/PR #432; nenhum merge.
- A execução de testes para o novo HEAD ainda precisa ser consultada; não declarar sucesso antes do resultado.
- Última execução conhecida do HEAD anterior 6aef636: gate dedicado SUCCESS; Audit Main SUCCESS; Full Audit SUCCESS; CI FAILURE (ANV-0006); Integral Audit FAILURE (taxonomia Arte Naval).
- Preview anterior 6aef636: READY. Production permanece vinculada à main ed166b3; as correções ainda não estão em produção.
- Biblioteca: checkpoint mais recente com prefixo solicitado não apareceu nas buscas semânticas realizadas. Upload deverá ser tentado; falha de armazenamento deve ser registrada sem apagar arquivos.

## Próximo lote
Manobrabilidade continua. Próximo ID candidato: MAN-1767, mas selecionar e confirmar a fonte específica antes de editar. Não iniciar NAR.
