# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — Turno 18

Data: 2026-12-08
Banco: Manobrabilidade
Base main reconciliada pelo PR: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
Banco canônico: data/questions/manobrabilidade.json
Blob do banco canônico: 7d91a960b5901e1595e723d0382ddd3693616a62
Loader na branch: lib/question-restorations.js
Blob do loader na branch: 74278999c41056366da27385c4a02015e62348ca
Catálogo na branch: data/study/bibliography.js
Blob do catálogo na branch: 2bf5434f04d305036d74af70fb38b3cae9f302c1

## Lote executado
MAN-1629 — correção editorial individual na restauração data/question-restorations/manobrabilidade-audit-lote-197.json.
Fonte primária: IMO MSC/Circ.1053, Annex, Appendix 4, §§2.1.1 e 2.1.4, página impressa 29 (PDF p.31), cópia MSC.1-Circ.1053.pdf localizada na Biblioteca.
A fonte define a espiral direta como sequência ordenada de ensaios de giro para obter a relação taxa de guinada em regime permanente × ângulo de leme; o §2.1.4 detalha as medições com alterações incrementais do leme e estabilização antes da leitura.
Defeito comprovado: enunciado e todas as alternativas tinham fraseamento artificial repetitivo e não descreviam diretamente a grandeza definida na fonte.
Correção: enunciado e alternativas reescritos para perguntar pela relação medida; gabarito D preservado; explicação individualiza A–E; fonte/localizador/tracking atualizados. ID preservado. Nenhuma escrita no banco canônico, histórico do aluno ou estado active/quarantined.

## IDs e situação
- MAN-1624–1627: revisão anterior documentada, ainda dependente de validação de conteúdo servido e gates completos.
- MAN-1628: pendente; a fonte diferencia course-keeping, estabilidade dinâmica e estabilidade direcional, mas falta cotejo item a item com fonte apropriada.
- MAN-1629: correção editorial aplicada nesta branch; precisa de CI/runtime/filtros e revisão independente.
- MAN-1630: restauração traz proposições específicas; taxonomia/topic_id permanece a conferir contra catálogo.
- MAN-1631: referência Lewis III §10.1 e p.251 registrada na branch; precisa validar fonte e taxonomia completa.
- MAN-1632: pendente de revisão individual.
- MAN-1633: pendente de reconciliação bibliográfica Lewis III §12 e fonte específica.

## Restaurações e catálogo
O loader da branch importa manobrabilidade-audit-lote-197.json e inclui manAudit197.questions em contentEdits.manobrabilidade. Isso confirma vínculo estático na branch, não runtime nem filtros.
O catálogo pna-v3 na branch contém intervalos de página corrigidos; blob acima.
PR #410 também modifica lib/question-restorations.js e permanece concorrente. Não integrar #411 antes de reconciliar os dois PRs.

## Testes / publicação
Commit desta correção: fc2cc9a9cf28c94b078292c040d0b4183cb85ee9
CI anterior do head b167db3: Audit Main Question Banks SUCCESS; Full Question Bank Audit SUCCESS; CI FAILURE (Options changed: ANV-0006, hash atual 6851ac73729f9fba2729b6a493534e40acdc19a5f83ef9408943a46460cc811f, esperado 14b37be7dffcce990bed8f600c47de482e012ee7eb0e7d510d4a068326940454). Build e HTTP smoke foram pulados.
CI do novo SHA ainda precisa ser consultado.
Vercel preview exato do SHA novo ainda precisa ser acompanhado até READY.
Produção confirmada anteriormente apenas para main b3db0c3; nenhuma alteração desta auditoria publicada.
Sem merge.

## Próximo lote
Permanecer em Manobrabilidade: obter fonte primária específica e revisar MAN-1628; revisar MAN-1632; resolver MAN-1633; reconciliar PRs #410/#411; executar testes de loader/runtime/filtros e CI. Não avançar para NAR antes de concluir Manobrabilidade.
