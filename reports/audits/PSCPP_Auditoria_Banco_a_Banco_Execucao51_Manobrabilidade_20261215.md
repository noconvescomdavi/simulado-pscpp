# PSCPP_Auditoria_Banco_a_Banco — execução 51 — Manobrabilidade

Data: 15/12/2026
Main/base: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`
Branch audit: `audit/manobrabilidade-1634-1643`
Banco canônico: `data/questions/manobrabilidade.json`
Blob canônico: `7d91a960b5901e1595e723d0382ddd3693616a62` (4.089 registros; sem edição).

## Lote individual 176 — MAN-1664 e MAN-1665

Fonte primária consultada na Biblioteca: Lewis (ed.), *Principles of Naval Architecture*, Volume II, Second Revision / third edition, first printing November 1988, PDF Drive ID `12usJCuBo5b7MKuUdFjHE6OPx-Xq_WzVA`.

| ID | Gabarito | Defeito constatado | Correção aplicada | Fonte/localizador |
|---|---|---|---|---|
| MAN-1664 | D → D | Enunciado e cinco alternativas repetiam um cenário genérico de “nota técnica/prova de aceitação”; explicação não citava o mecanismo físico e o localizador cobria seis seções. | Reescrito para perguntar como CPP gera empuxo a ré com motor de rotação não reversível. Alternativa D especifica pás girando em torno dos próprios eixos para passo negativo, invertendo empuxo sem inverter o eixo. Distratores agora distinguem reversora, diâmetro, interrupção de fluxo e deslocamento do hélice. Justificativa explica o mecanismo e preserva D. | Chapter VI §10.6, printed pp.230–231 / PDF pp.239–240. |
| MAN-1665 | E → E | Enunciado genérico; distratores não separavam tecnicamente esteira efetiva e dedução de empuxo; explicação não apresentava a relação de definição. | Reescrito como interpretação de ensaio de autopropulsão. Alternativa E distingue redução da velocidade de entrada no propulsor e dedução de empuxo pela relação (1−t)=R/T. Distratores contrastam razões físicas incorretas. Justificativa passa a descrever ambos os fatores e a condição de autopropulsão. | Chapter VI §4.2, printed pp.154–155 / PDF pp.163–164; §5.3, printed pp.158–161 / PDF pp.167–170. |

Gabaritos, IDs, módulo, topic_code, dificuldade, estilo, topic_id histórico e estado de atividade foram preservados. O catálogo e o banco canônico não foram alterados. As correções estão no override `data/question-restorations/manobrabilidade-audit-lote-176.json`.

## Testes e gates

- Workflow dedicado Lote 176 criado para executar `npm run test:manobrabilidade-audit-lote-140` e `npm run build`; resultado ainda pendente.
- No SHA anterior `979e222a64a9f2b0a5e31f29729b26ef8cc7a588`: Lotes 171, 172, 174 e 175 SUCCESS; Full Question Bank Audit e Audit Main Question Banks SUCCESS; CI falhou em `arte-naval/ANV-0003` (inativa/ausente na camada corrigida); PSCPP Integral Bank Audit falhou no gate de taxonomia de Arte Naval, com 3.523 ocorrências de expansões AN-C10 sem IDs/proveniência esperados. São falhas fora do diff de Manobrabilidade; não foram contornadas nem alteradas.
- O teste `test:complete-question-stems` auditou 12.044 questões, registrou 585 corrigidas e 0 incompletas, com `source_questions_unchanged=true`; isso é triagem estrutural, não aprovação técnica individual dos bancos.
- PR #422 permanece OPEN e não merged. Nenhuma integração à main.

## Vercel

Produção READY somente para main `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`. Preview anterior para SHA `979e222a64a9f2b0a5e31f29729b26ef8cc7a588` READY; o novo SHA do lote 176 requer novo Preview. Nenhuma correção publicada.

## Pendências e próximo lote

- MAN-1667: revisar eficiência propulsiva; localização bibliográfica específica ainda não validada.
- MAN-1668: revisar propulsores contra-rotativos em §10.7; conteúdo primário consultado indica recuperação de energia rotacional no escoamento por hélices coaxiais em sentidos opostos, mas item completo ainda não foi cotejado/corrigido.
- MAN-1674: dependência de fonte autorizada para §17.1.
- MAN-1679: duplicidade semântica candidata.
- MAN-1681: sobreposição candidata com MAN-218.
- Reconciliar PRs concorrentes #404, #411, #417 e #419 antes de merge.
- Não iniciar Navegação em Águas Restritas antes de concluir Manobrabilidade.

## Preservações

Nenhuma alteração no banco canônico, no banco separado do Simulado PSCPP, em dados/histórico de alunos, estado de atividade/quarentena ou Neon. Nenhuma questão em quarentena foi reativada.
