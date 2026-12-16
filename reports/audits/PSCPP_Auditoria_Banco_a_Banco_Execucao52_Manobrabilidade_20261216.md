# PSCPP — Auditoria banco a banco — Execução 52 — Manobrabilidade

Data: 16/12/2026
Base/main observada: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
Branch: audit/manobrabilidade-1634-1643
PR: #422 (OPEN, não merged)
Banco canônico: data/questions/manobrabilidade.json
Blob SHA-1: 7d91a960b5901e1595e723d0382ddd3693616a62
Registros: 4.089

## Reconciliação e progresso persistente

O checkpoint mais recente encontrado no branch é Execução 51 (15/12/2026), que registra MAN-1664/1665 revisadas e deixa MAN-1667/1668 como próximo lote. O PR #422 está aberto, base b3db0c3..., head 84adc15c4a0341961230c96074daa8312be8fc6f. O loader atual importa lotes auditados até 182; o banco canônico permanece sem edição.

Caminhos efetivos confirmados: data/questions/manobrabilidade.json; lib/question-restorations.js; lib/question-banks-source.js; lib/question-filters.js; data/study/bibliography.js. Os overrides auditados são reunidos em auditedContentEdits.manobrabilidade.

## Lote individual desta execução — MAN-1667 e MAN-1668

Fonte primária: LEWIS, Edward V. (ed.). Principles of Naval Architecture, Volume II, Second Revision, first printing 1988. Arquivo da Biblioteca: Lewis E.V. Principles of Naval Architecture Second Revision. Volume II, 1988.pdf; file_id file_00000000ef94820e8f9ae0718efd9071; library_file_id libfile_016a134222c08191acaaf65643ed7673.

### MAN-1667 — Eficiência propulsiva

Gabarito canônico identificado no registro de caderno: B. A questão atual tem enunciado genérico e alternativa correta excessivamente ampla (“depende do desempenho do propulsor e das interações entre casco e propulsor”), enquanto a explicação apenas repete essa generalidade.

Cotejo primário: Chapter VI, §4.7 “Propulsive Efficiency”, página impressa 153 (PDF p.162). Lewis define o coeficiente quasi-propulsivo como o produto da eficiência do casco, eficiência rotativa relativa e eficiência do propulsor em águas livres. O texto afirma que essa decomposição auxilia a compreensão do problema propulsivo e estimativas de eficiência no projeto. O §5.1, pp.153–154 (PDF pp.162–163), informa que os componentes da eficiência são determinados por experimentos de modelo, incluindo desempenho em águas livres e atrás do casco.

Conclusão: B é conceitualmente compatível, mas a questão precisa ser reconstruída para testar a decomposição específica do coeficiente quasi-propulsivo, e não uma afirmação genérica. A evidência não autoriza alterar o gabarito. O alerta de duplicidade entre consumidores aponta espelhamento em pscpp::generated::man::1667 no banco separado Simulado PSCPP. Esse banco não foi alterado; não se presume que duplicidade entre consumidores seja duplicidade interna do caderno.

### MAN-1668 — Propulsores contra-rotativos

Gabarito canônico identificado: C. O enunciado atual é genérico; a alternativa C está tecnicamente correta, mas a questão deve distinguir explicitamente hélices em tandem de hélices contra-rotativas.

Cotejo primário: Chapter VI, §10.7 “Tandem and Contrarotating Propellers”, páginas impressas 231–232 (PDF pp.240–241). Lewis distingue tandem (mesmo eixo, mesmo sentido) de contra-rotativas (eixos coaxiais em sentidos opostos). A finalidade hidrodinâmica descrita é recuperar parte da energia rotacional deixada no escoamento pela hélice dianteira. A hélice posterior tem diâmetro menor para se adequar à contração da coluna de esteira; o texto também discute balanceamento de torque e resultados de maior eficiência em projetos analisados.

Conclusão: C é sustentado. A formulação atual, entretanto, precisa ser reconstruída para testar a distinção entre tandem e contra-rotação e evitar a repetição artificial de “nota técnica para prova de aceitação”. Nenhum gabarito foi alterado.

## Resultado e limites

- 2 IDs cotejados diretamente com o texto primário e localizadores impressos/PDF identificados.
- 0 gabaritos alterados.
- 0 alterações no banco canônico.
- 0 alterações no banco separado do Simulado PSCPP.
- 0 alterações em dados/histórico de alunos, estados de atividade ou quarentena.
- 0 mudanças de catálogo nesta execução.
- A duplicidade reportada para MAN-1667 é entre consumidores e permanece apenas como alerta; não foi removido nem alterado o registro do Simulado.
- As propostas editoriais ainda não foram implementadas em pack/loader. Este relatório não equivale a correção servida nem aprovação de runtime.

## Testes e deploy no head vigente

Para head 84adc15c4a0341961230c96074daa8312be8fc6f:
- Lotes 171, 172, 174, 175, 176, 180, 181 e 182: SUCCESS.
- Full Question Bank Audit: SUCCESS.
- Audit Main Question Banks: SUCCESS.
- Validate PIANC 121 CGE Quarantine: SUCCESS.
- CI: FAILURE.
- PSCPP Integral Bank Audit: FAILURE.

Os dois gates globais continuam bloqueando integração. Os resultados não autorizam merge. Preview Vercel dpl_FC2nGv6gYicmbtppp1Um73vdu44U está READY para 84adc15c4a0341961230c96074daa8312be8fc6f; produção continua READY apenas para main b3db0c3.... Nenhuma correção deste PR está em produção.

## Próximo lote

Continuar exclusivamente Manobrabilidade:
1. Implementar os overrides editoriais de MAN-1667/1668 preservando B/C, IDs, taxonomia e estado canônico.
2. Adicionar os dois IDs ao teste cumulativo, incluindo serving, filtros, duplicidade interna e preservação da quarentena.
3. Reexecutar os gates dedicados e globais.
4. Reconciliar PRs concorrentes #404, #411, #417 e #419 antes de qualquer merge.
5. Prosseguir com MAN-1669 em diante; resolver pendências explícitas MAN-1674, MAN-1679 e MAN-1681.
6. Não iniciar Navegação em Águas Restritas antes de concluir Manobrabilidade.

Este checkpoint é cumulativo com as Execuções 49 e 51.