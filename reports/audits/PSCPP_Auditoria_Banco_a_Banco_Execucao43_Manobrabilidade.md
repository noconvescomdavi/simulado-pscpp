# PSCPP_Auditoria_Banco_a_Banco — execução 43 — Manobrabilidade

## Reconciliação
- Repositório: noconvescomdavi/simulado-pscpp
- Main observada: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
- Banco canônico: data/questions/manobrabilidade.json
- Blob SHA: 7d91a960b5901e1595e723d0382ddd3693616a62
- Registros canônicos: 4.089
- Serving: lib/question-banks-source.js
- Loader de restaurações: lib/question-restorations.js
- PR: #422, branch audit/manobrabilidade-1634-1643, head b9eeeb3a27bbf6ea97a744ccb5322d4d2d9b5ec2
- Comparação head/main: PR informa 46 commits à frente, zero atrás.
- Banco separado do Simulado PSCPP: não alterado.

## Revisão individual — MAN-1664 a MAN-1668
Fonte primária: Lewis, Edward V. (ed.), Principles of Naval Architecture, Second Revision (third edition), Volume II, SNAME, 1988. PDF da Biblioteca file_00000000ef94820e8f9ae0718efd9071. Folha de rosto e copyright conferidos (PDF pp.1–2); Anexo 2-B da Bibliografia PSCPP conferido no arquivo BIBLIOGRAFIA - FINAL.pdf, file_000000009d3471f78780d44c21905054, pp.1–2. O Anexo autoriza Chapter VI, Sections 1, 2, 4, 6, 7 e 10.

| ID | Gabarito vigente | Fonte/localizador verificado | Defeito/resultado | Correção nesta execução |
|---|---|---|---|---|
| MAN-1664 | D | Chapter VI §10.6, páginas impressas 230–231 (PDF pp.239–240). A definição diz que o passo das pás pode ser alterado e até invertido com o propulsor em funcionamento; a aplicação permite empuxo a ré mantendo o sentido de rotação do motor/eixo. | Conteúdo central de D é correto; A/B/C/E são incompatíveis. Enunciado e alternativas repetem o molde artificial “nota técnica/prova de aceitação”, inclusive dentro dos distratores. | Nenhuma edição nesta execução. Reescrita editorial necessária, gabarito D a preservar após teste. |
| MAN-1665 | E | Chapter VI §4, páginas impressas 154–161 (PDF pp.163–170), com definição e tratamento de wake, thrust deduction e fatores de interação. | E expressa o princípio geral correto; A–D negam aspectos centrais da interação. O texto repete o molde artificial de nota técnica. A redação genérica de E deve ser substituída por uma proposição técnica verificável, sem ampliar além da fonte. | Nenhuma edição nesta execução. Reescrita editorial necessária, gabarito E provisoriamente mantido. |
| MAN-1666 | A | Chapter VI §4, páginas impressas 154–161 (PDF pp.163–170), incluindo definição de wake e thrust-deduction fraction. | A versão atual já é uma questão V/F reconstruída e não o molde situacional antigo. Porém, a primeira assertiva repete quase literalmente a ideia central de MAN-1665; a segunda trata da dedução de empuxo de modo genérico. A sequência A corresponde a V,V,F,F para as quatro assertivas atuais, mas a redundância reduz cobertura. | Nenhuma edição. Próxima revisão deve substituir a assertiva I por uma proposição distinta sobre fração de esteira efetiva (w) e verificar de novo todas as quatro assertivas e a sequência. |
| MAN-1667 | B | Chapter VI §1.4, páginas impressas 130–131 (PDF pp.139–140), define eficiência propulsiva/quasi-propulsive coefficient; §4.7, página impressa 153 (PDF p.170), decompõe o coeficiente em eficiência do casco, eficiência rotativa relativa e eficiência do propulsor em água livre. | B é compatível em termos gerais, mas “depende do desempenho do propulsor e das interações” é insuficientemente discriminante. A, C, D e E contêm absolutos ou reduções incorretas. Enunciado/distratores mantêm o molde artificial. | Nenhuma edição nesta execução. Reconstrução deve distinguir eficiência em água livre, eficiência do casco, eficiência rotativa relativa e coeficiente quasi-propulsivo; gabarito B ainda não homologado. |
| MAN-1668 | C | Chapter VI §10.7, páginas impressas 231–233 (PDF pp.240–242). A fonte descreve eixos coaxiais de sentidos opostos e recuperação da energia rotacional da esteira, com ganho de eficiência em determinadas condições. | C é compatível com a fonte; A/B/D/E são incompatíveis. Enunciado e distratores repetem o molde artificial. A alternativa C deve evitar prometer recuperação integral ou ganho universal. | Nenhuma edição nesta execução. Reescrita editorial necessária, gabarito C provisoriamente mantido. |

## Testes, PR e deploy
- GitHub Actions no head b9eeeb3: Full Question Bank Audit SUCCESS; Audit Main Question Banks SUCCESS; CI FAILURE; PSCPP Integral Bank Audit FAILURE.
- CI: job validate falha em test:notebook-complete-stems, assertion “Options changed: ANV-0006”; hash atual 6851ac73729f9fba2729b6a493534e40acdc19a5f83ef9408943a46460cc811f, esperado 14b37be7dffcce990bed8f600c47de482e012ee7eb0e7d510d4a068326940454. A falha foi anteriormente reproduzida na main; ainda é gate vermelho, não ignorar.
- PSCPP Integral Bank Audit: FAILURE; causa já identificada em validação de taxonomia de Arte Naval/expansões AN-C10 fora do diff de Manobrabilidade. Não alterar Arte Naval neste lote.
- Vercel Preview: READY para SHA exato b9eeeb3a27bbf6ea97a744ccb5322d4d2d9b5ec2, deployment dpl_DYvAgxqux7nq1NU2Cd8iWrpsT3jv.
- Vercel Production: READY apenas para main SHA b3db0c3ddda46c7deb87ae239a0ef33f848c8341, deployment dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX. PR #422 não publicado.
- PR #422 permanece OPEN, mergeable, não merged. Nenhuma correção foi implementada nesta execução; portanto não declarar aprovação técnica nem integração.

## Preservações
Banco canônico não alterado; banco separado do Simulado PSCPP não alterado; nenhum dado/histórico de aluno, estado de atividade, Neon ou quarentena alterado.

## Checkpoint da Biblioteca
Busca no escopo Library por “PSCPP_Auditoria_Banco_a_Banco” não retornou checkpoint com esse prefixo. Não foi possível salvar na Biblioteca nesta execução; checkpoint durável registrado neste arquivo do repositório e nos comentários do PR/issue.

## Próximo lote
Permanecer em Manobrabilidade. Reconstruir MAN-1664, MAN-1665, MAN-1667 e MAN-1668 por overrides individuais; em MAN-1666 remover a redundância da assertiva I sem mudar a sequência sem revalidar. Atualizar o teste dedicado para incluir os cinco IDs, validar conteúdo servido, filtros, unicidade e duplicidade semântica. Reexecutar CI e auditoria integral; reconciliar PRs concorrentes. Só então considerar merge. Navegação em Águas Restritas não iniciar enquanto Manobrabilidade estiver pendente.
