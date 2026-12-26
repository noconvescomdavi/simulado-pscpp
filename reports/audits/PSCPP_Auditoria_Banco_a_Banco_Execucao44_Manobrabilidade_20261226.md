# PSCPP_Auditoria_Banco_a_Banco — execução 44
Data: 2026-12-26
Banco ativo: Manobrabilidade
Repositório: noconvescomdavi/simulado-pscpp

## Reconciliação da versão vigente
- Repositório default branch: main.
- Main consultada: ed166b3cab90597c527b286c8fe526d873f1260d (sem alteração nesta execução).
- Banco canônico: data/questions/manobrabilidade.json.
- Blob SHA: 7d91a960b5901e1595e723d0382ddd3693616a62.
- Contagem real e declarada: 4.089.
- Arquivos de serving identificados: lib/question-restorations.js e lib/question-banks-source.js.
- Catálogo efetivo: data/study/bibliography.js.
- Banco canônico não alterado.

## PR e progresso persistente
- PR #432: OPEN, DRAFT, mergeable=true; head branch audit/manobrabilidade-1741-1743-fontes-20261224.
- HEAD consultado: 77ccbf8630d20c015e3b394232de67dc183460d0.
- Título do PR diz MAN-1741–1774; workflow/teste e diff já abrangem MAN-1775. Descrição principal permanece desatualizada (escopo histórico 1741–1760) e deve ser reconciliada antes de retirar Draft.
- O PR body registra MAN-1759 ainda dependente de confirmação da Eq. 5.31 em cópia primária autorizada.
- PRs de auditoria concorrentes permanecem abertos; search atual encontrou, entre outros, #430, #419, #428, #429, #431, #422 e vários lotes anteriores. Não houve reconciliação integral de conflitos/IDs nesta execução.
- Busca e listagem da Biblioteca não localizaram arquivo com prefixo PSCPP_Auditoria_Banco_a_Banco. Checkpoints anteriores conhecidos foram encontrados apenas no histórico GitHub/relatos, não como arquivo Library verificável.

## MAN-1776 — revisão individual desta execução
- Registro vigente lido diretamente da main: ID MAN-1776; gabarito A; módulo 2; topic_code 2.20; tema Propulsores contra-rotativos.
- O texto original repete o preâmbulo artificial sobre “discussão de segurança antes de uma manobra em baixa velocidade” no enunciado e nas alternativas; justificativa repete a alternativa sem desenvolver mecanismo; source locator genérico lista seis seções do capítulo.
- Cópia primária da Biblioteca localizada: Lewis (ed.), Principles of Naval Architecture, Volume II, Second Revision (1988), arquivo “Lewis E.V. Principles of Naval Architecture Second Revision. Volume II, 1988.pdf”.
- Evidência extraída na busca da própria cópia: seção intitulada “Tandem and Contrarotating Propellers”; texto descreve eixos/propulsores contra-rotativos, torque balance e recuperação da maior parte da energia rotacional do escoamento; compara resultados de modelos e menciona ganhos de eficiência e complexidade de engrenagem, eixos coaxiais e vedação.
- Sumário da edição lista Chapter VI, §10.7 “Tandem and Contrarotating Propellers”, página impressa 240.
- O trecho extraído confirma o núcleo da alternativa A (recuperação de energia rotacional por arranjo contra-rotativo). B, C, D e E são incompatíveis com o conceito geral apresentado. Contudo, a extração da página PDF consultada nesta rodada não alinhou de forma inequívoca o início da §10.7 com a página impressa indicada no sumário; por isso o localizador de página permanece pendente de reconciliação visual.
- Decisão: MAN-1776 tecnicamente triada contra a fonte primária, mas NÃO homologada e NÃO corrigida nesta execução. Não alterar gabarito A. Dependência explícita: confirmar visualmente a paginação da §10.7 e localizar a página exata do texto de contra-rotação na cópia primária; então reconstruir enunciado, alternativas e justificativa e conectar override, loader, teste e workflow.
- Nenhuma alteração em MAN-1776, banco canônico, histórico ou estado do aluno.

## IDs conferidos nesta execução
- MAN-1744: enunciado atual genérico, assunto Squat, gabarito D, fonte declarada Lewis Volume III Chapter IX com seleção ampla de seções; inspeção visual pendente.
- MAN-1754: assunto Informação de manobra a bordo, gabarito D na main; PR registra gabarito B e pendência semântica. Divergência main vs PR exige reconciliação antes de qualquer merge.
- MAN-1759: assunto Resistência de ondas, gabarito D; source locator atual “Chapters 1–8”; PR documenta Eq. 5.31, mas a fonte primária autorizada ainda precisa ser confirmada.
- MAN-1770: Razão de avanço, gabarito E; relatório de triagem Library marca IDENTICAL_QUESTION_OTHER_ID. Alerta não é prova de duplicidade; requer comparação individual.
- MAN-1772: gabarito B; override do PR afirma §10.6, páginas impressas 230–231; a cópia integral está na Biblioteca.
- MAN-1773: gabarito C; override do PR aborda interação casco-propulsor.
- MAN-1774: gabarito D; override do PR diferencia a fração de aumento de resistência a da fração de dedução de empuxo t.
- MAN-1775: gabarito E; override no HEAD consultado trata decomposição da eficiência quase-propulsiva. O override contém §4.6/§4.7, Eq. (39), printed p.153/PDF p.162; porém a taxonomy.chapter_id está em ch6-s4 e topic_id mantém fragmento ch6-s1, inconsistência a revisar no lote seguinte.
- MAN-1776: gabarito A; revisão individual descrita acima; não homologada.

## Validação GitHub
Runs do HEAD 77ccbf8630d20c015e3b394232de67dc183460d0:
- Audit Main Question Banks: completed / success.
- Full Question Bank Audit: completed / success.
- Manobrabilidade MAN-1741–1775: completed / success.
- CI: completed / failure.
- PSCPP Integral Bank Audit: completed / failure.
A falha integral é Taxonomy validation em Arte Naval (IDs AN-C10-* vs ANV-* e expansões sem question_type/provenance; reportadas mais de 3.500 falhas). Não atribuir a MAN.
CI mantém falha ANV-0006 conhecida; requer baseline main/PR para cada nova execução, não classificar como regressão MAN sem prova.
Gate dedicado passa até MAN-1775; MAN-1776 não está incluída.

## Vercel
- Projeto estibordo/estibordo-pscpp, ID prj_Mh3oj4yvjVE0PcYiuvPcv839sejY.
- Preview do HEAD 77ccbf8630d20c015e3b394232de67dc183460d0: deployment dpl_2ggJLeJtegjCdQzss55YaPNiMCcq, READY. Isso é Preview de branch, não Production.
- Production: deployment dpl_D8raSBukkJzgsTe3TZXR3vEHoixc, READY, target production, main SHA ed166b3cab90597c527b286c8fe526d873f1260d.
- Nenhuma correção do PR #432 está publicada em Production.
- Não houve merge ou promoção.

## Próximo lote
1. Confirmar visualmente a localização/paginação da §10.7 e concluir MAN-1776.
2. Corrigir divergência documental MAN-1754 (main D vs PR B) antes de merge.
3. Obter evidência primária autorizada para MAN-1759 Eq. 5.31.
4. Inspecionar visualmente MAN-1744.
5. Comparar MAN-1770 com a questão indicada pelo alerta e resolver duplicidade se confirmada.
6. Corrigir a inconsistência taxonomy.chapter_id/topic_id de MAN-1775.
7. Reconciliar descrição do PR, paths, testes, workflows e PRs concorrentes; reexecutar gates e somente depois avaliar merge.
8. Não iniciar NAR até concluir e publicar Manobrabilidade.

## Integridade e proteção
Nenhuma escrita no banco canônico, nenhum dado de usuário, histórico, estado active/status/quarantine, banco separado do Simulado PSCPP ou Neon alterado. Nenhum merge, deploy manual ou promoção.
Status do banco: ABERTO / NÃO HOMOLOGADO.
