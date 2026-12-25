# Checkpoint execução 17 — Manobrabilidade / MAN-1758

SHA da branch: 7c104242592d9f08b88c5993291de87fcb31a522.
Main consultada: ed166b3cab90597c527b286c8fe526d873f1260d.
Banco canônico: data/questions/manobrabilidade.json — blob 7d91a960b5901e1595e723d0382ddd3693616a62, 4.089 registros; preservado.
Catálogo: data/study/bibliography.js — blob e5ab2901f77987859aa4148b8b08189a508e7472; larsson-resistance já cadastrado.

MAN-1758: gabarito C preservado. Enunciado e cinco alternativas reconstruídos para testar camada-limite, tensão de cisalhamento e coeficiente local de atrito. Fonte primária Larsson & Raven, Ship Resistance and Flow (2010), Chapter 6 §§6.2.1–6.2.3, pp. impressas 51–54 / PDF pp.70–73, Eqs. (6.1)–(6.3), (6.7)–(6.8), PDF Drive 13HdSKrNRXnV7T2tuKRleVVt7VTYmY7iZ. Redundância literal A–D com 60 IDs identificada em auditoria histórica; novo item delimita o foco técnico e foi comparado com MAN-732, sem duplicação literal de enunciado.

Commits:
- pack: 6023c903b3c804b0f080248c8fd888b805fe99ca
- loader: 382fc7b24bef9ff0880566651eeb7d3b2c52efd6
- teste: e35cf72f687e5dd831a8dd2ad2c852d26b5386ff
- workflow/HEAD: 7c104242592d9f08b88c5993291de87fcb31a522

Checks do novo SHA: gate MAN PR 51808723647 QUEUED; push 51808720814 QUEUED; CI 51808723581 QUEUED; Audit Main 51808723621 QUEUED; Full Bank 51808723651 QUEUED; Integral Bank 51808723596 QUEUED.
Preview: dpl_J4S76WozgeVf9mnagFyeRaxTcKa8 QUEUED.
Preview anterior ec2a76e READY; Production continua READY apenas para main ed166b3.
PR #432 permanece OPEN/DRAFT, sem merge.

Falhas herdadas do HEAD anterior: CI ANV-0006 reproduzida na baseline main (6851ac... vs 14b37b...); Integral Bank Audit falha em Arte Naval AN-C10/ANV e question_type/provenance, sem baseline integral equivalente comprovada. Nenhuma foi atribuída a MAN-1758.

Próximo: aguardar checks e Preview do SHA 7c104242; se passarem, seguir MAN-1759. Manobrabilidade permanece o único banco em execução.