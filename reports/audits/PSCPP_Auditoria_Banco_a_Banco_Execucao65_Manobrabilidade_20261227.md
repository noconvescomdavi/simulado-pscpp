# PSCPP_Auditoria_Banco_a_Banco — execução 65 — Manobrabilidade

Data: 2026-12-27
Banco ativo: Manobrabilidade
Base main conferida: ed166b3cab90597c527b286c8fe526d873f1260d
Banco canônico: data/questions/manobrabilidade.json
Blob canônico: 7d91a960b5901e1595e723d0382ddd3693616a62
Registros canônicos: 4.089
Catálogo: data/study/bibliography.js
Serving: lib/question-banks-source.js; lib/question-restorations.js
Branch: audit/manobrabilidade-1741-1743-fontes-20261224
PR: #432 (OPEN/DRAFT; não integrado)

## Reconciliação
A main continua em ed166b3. O catálogo vigente contém pna-v3::ch9-s14 com faixa impressa 300–324; a revisão de MAN-1780 usa §14.2 dentro do recorte já cadastrado. O banco canônico não foi editado. PRs concorrentes mantidos: #433, #434 e #435, além de #432.

## Revisão individual MAN-1780
- Registro canônico: MAN-1780, módulo 3, topic_code 3.24, tópico Ângulo de leme, gabarito E.
- Fonte primária: Lewis, Principles of Naval Architecture, Volume III, Second Revision; PDF original da Biblioteca, arquivo identificado como 1988. Chapter IX §14.2, printed pp.293–294 / PDF pp.302–303.
- Evidência lida no trecho: stall é uma descontinuidade mais ou menos abrupta na curva lift versus angle-of-attack; com aumento do ângulo de ataque, a separação avança pela corda; no ângulo crítico a sustentação/força normal deixa de crescer e começa a diminuir.
- Defeito comprovado: item canônico confunde a rubrica “Ângulo de leme” com texto genérico sobre discussão de segurança e descreve relação sem distinguir deflexão geométrica de ângulo de ataque local.
- Override implementado: pergunta direta sobre a grandeza que caracteriza o estol; alternativa E define ângulo de ataque e descontinuidade/queda da sustentação. Gabarito E preservado. ID, subject, module, topic_code, topic, difficulty, style, taxonomy, tracking IDs e active/status herdados do canônico.
- Comparação dirigida com MAN-1781, MAN-1784, MAN-1785 e MAN-1786. Busca semântica integral permanece pendente.
- Limite documental: fonte autoriza a definição de estol por ângulo de ataque; não se fez afirmação de que ângulo de deflexão é sempre igual ao ângulo de ataque.

## Correção de harness MAN-1786
A execução do gate MAN-1786 (run 52196726257) falhou antes de avaliar o conteúdo por ReferenceError: variável served acessada antes da inicialização no teste scripts/test-manobrabilidade-1786.mjs. Corrigida a ordem de inicialização; ainda requer rerun e resultado SUCCESS. Não é evidência de defeito no item nem aprovação do gate.

## Implementação desta execução
- Novo pack: data/question-restorations/manobrabilidade-auditoria-man1780.json (commit e74ada8e187a7cd9114692cd60802b207075f758).
- Loader: lib/question-restorations.js (commit 0fafc4afea8952928c50f53fc651618e7730a933).
- Teste: scripts/test-manobrabilidade-1780.mjs (commit 2b8aefd266154097502f7936c4ec4ed83721309d).
- Workflow: .github/workflows/manobrabilidade-1780.yml (commit 50febf735b6860e523715ba776ac4d3a60acc925).
- Teste MAN-1786 corrigido: scripts/test-manobrabilidade-1786.mjs (commit 83ae31875d0fc36a7e1b983966fbc7ac6537ab70).
- Banco canônico, banco separado do Simulado PSCPP, Neon, dados/histórico de alunos e quarentena não alterados.

## Testes e baseline
- MAN-1786 run 52196726257: FAILURE no teste Node por TDZ do harness; npm ci SUCCESS; build skipped.
- Workflow MAN-1777–1780 run 52196726258: SUCCESS, mas não substitui o novo teste individual MAN-1780 criado nesta execução.
- Full Question Bank Audit run 52196726398: SUCCESS.
- Audit Main Question Banks run 52196726225: SUCCESS.
- CI run 52196726282: FAILURE; a baseline main também falha no teste de ANV-0006 (hash atual 6851ac73729f9fba2729b6a493534e40acdc19a5f83ef9408943a46460cc811f vs esperado 14b37be7dffcce990bed8f600c47de482e012ee7eb0e7d510d4a068326940454), portanto falha preexistente.
- PSCPP Integral Bank Audit run 52196726290: FAILURE em taxonomia/expansões de Arte Naval; não classificada como regressão de Manobrabilidade.
- Novos gates MAN-1780 e MAN-1786 aguardam execução no HEAD atualizado; nenhum resultado foi presumido.

## Vercel
- Preview do checkpoint anterior ad85ed569ec03ce431e8b36c546b94ff683aeca3: READY (target Preview; não produção).
- Preview intermediário 50b64c48: CANCELED.
- Production: READY no SHA main ed166b3cab90597c527b286c8fe526d873f1260d. Não contém MAN-1780 nem a correção do teste MAN-1786.
- Nenhum merge/promoção realizado.

## Pendências e próximo lote
1. Aguardar e inspecionar o gate individual MAN-1780, MAN-1786 e npm run build.
2. Se MAN-1780 falhar, corrigir o harness/loader sem alterar identidade canônica.
3. Continuar Manobrabilidade pelo próximo ID sequencial ainda não revisado, após reconciliação com os PRs concorrentes; manter MAN-1781 e MAN-3915 com dependências bibliográficas explícitas.
4. Não iniciar Navegação em Águas Restritas até fechar e publicar Manobrabilidade.
5. Não integrar enquanto gates e proteções não autorizarem; depois confirmar Production READY para SHA integrado.

## Biblioteca
A tentativa de salvar cópia na Biblioteca será feita separadamente; checkpoints anteriores registraram library_storage_limit_exceeded. Este relatório versionado no GitHub é a cópia durável de trabalho.
