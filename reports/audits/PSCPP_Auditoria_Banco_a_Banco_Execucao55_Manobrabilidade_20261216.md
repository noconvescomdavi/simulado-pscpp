# PSCPP_Auditoria_Banco_a_Banco — Execução 55 — Manobrabilidade
Data: 16/12/2026

## Escopo e reconciliação
- Repositório: noconvescomdavi/simulado-pscpp.
- Main observada nas últimas reconciliações do PR #422: b3db0c3ddda46c7deb87ae239a0ef33f848c8341.
- Banco canônico: data/questions/manobrabilidade.json.
- Blob SHA confirmado nesta leitura: 7d91a960b5901e1595e723d0382ddd3693616a62.
- Registros: 4.089 (validation.total = 4.089).
- Serving/loader/filtros/catálogo: lib/question-banks-source.js; lib/question-restorations.js; lib/question-filters.js; data/study/bibliography.js.
- Banco separado do Simulado PSCPP não foi lido nem alterado.
- PR de auditoria ativo: #422, branch audit/manobrabilidade-1634-1643, aberto e sem merge. Head mais recente documentado na conversa do PR: e5d54ea833b30cd539231ab23f7a5e1e55bcfbb4. Não foi obtida nesta execução uma confirmação independente de SHA de branch além do último checkpoint/comentário do PR.
- PRs concorrentes identificados na busca: #404, #411, #417, #419; requerem reconciliação de sobreposição antes de merge.
- A busca na Biblioteca pelo prefixo PSCPP_Auditoria_Banco_a_Banco não retornou arquivo. A pasta /PSCPP_Auditoria/Checkpoints contém checkpoints antigos até 02/11/2026, sem nome com o prefixo pedido. Não foi criado nem substituído arquivo na Biblioteca nesta execução.

## Evidência individual nova: comparação do banco canônico
Foram lidos do JSON canônico os objetos completos disponíveis para os seguintes IDs e comparados enunciado, alternativas, justificativa, gabarito e tracking:

### Grupo de propulsor de passo controlável
- MAN-1664: gabarito D; tracking PNA Volume II, Chapter VI, Section 10; tópico 2.16. Enunciado: “nota técnica para uma prova de aceitação”. A alternativa D afirma passo variável e controle de empuxo sem necessariamente inverter o sentido de rotação. As cinco alternativas repetem o mesmo cenário. Justificativa repete a proposição correta e usa explicação genérica para os distratores.
- MAN-1880: gabarito E; mesma proposição correta, mesmo conjunto de distratores essenciais e mesma estrutura de justificativa de MAN-1664; muda apenas o cenário para análise de sensibilidade.
- MAN-2420: gabarito E; mesma proposição correta e mesmos distratores essenciais; muda apenas o cenário para análise de risco antes de aproximação de cais.
- MAN-3284: gabarito D; mesma proposição correta e mesmos distratores essenciais; muda apenas o cenário para avaliação de alteração do escoamento relativo ao casco.

Conclusão: redundância pedagógica muito forte entre os quatro registros. Não é duplicidade textual literal, mas a competência avaliada, a resposta substantiva e os distratores são essencialmente os mesmos. Não se propôs exclusão, inativação ou mudança de gabarito. Requer decisão editorial e cotejo da fonte antes de reescrever os itens para objetivos distintos.

### Grupo de interação casco-propulsor
- MAN-1665: gabarito E; tracking PNA Volume II, Chapter VI, Section 4; tópico 2.17. Enunciado usa “nota técnica para uma prova de aceitação”. A alternativa E descreve o escoamento alterado pelo casco e a ação do propulsor modificando forças no casco. Todas as alternativas repetem o mesmo cenário. Justificativa repete a resposta e é genérica.
- MAN-1017: gabarito B; mesmo núcleo de resposta e distratores essenciais de MAN-1665, cenário “prova de mar em água livre”.
- MAN-2205: gabarito E; mesmo núcleo de resposta e distratores essenciais, cenário “procedimento operacional para águas confinadas”.
- MAN-3285: incluído como candidato de redundância em checkpoints anteriores; não foi possível reproduzir nesta execução a leitura completa do objeto no recorte de saída disponível. Manter como candidato, não como duplicidade individualmente reconfirmada nesta rodada.

Conclusão: redundância pedagógica forte entre MAN-1665, MAN-1017 e MAN-2205; MAN-3285 permanece candidato pendente de leitura completa. Não se propôs exclusão, inativação ou mudança de gabarito.

## Fonte primária e correção de localizador
A evidência anterior no PR #422 identifica o PDF da Biblioteca:
- Lewis, Principles of Naval Architecture, Volume II, Second Revision (terceira edição), primeira impressão novembro de 1988; library_file_id libfile_016a134222c08191acaaf65643ed7673.
- Chapter VI §10.6, CPP: páginas impressas 230–231; PDF pp.239–240. A paginação impressa não deve ser confundida com o número de página do PDF.
- Chapter VI §4, Interaction Between Hull and Propeller: páginas impressas 154–161; PDF pp.163–170.
- A ficha de catálogo usada pelo plano de estudos indica §10 pp.234–248, intervalo que não inclui as páginas impressas 230–231. A faixa do catálogo precisa ser revista com base na bibliografia oficial vigente antes de se afirmar cobertura correta. O checkpoint anterior no PR menciona ajuste proposto no branch; a main permanece sem comprovação dessa atualização.
- A leitura primária anterior foi textual; não há declaração de inspeção visual completa de figuras/tabelas.

## Situação técnica
- Nenhum conteúdo de questão foi alterado nesta execução.
- Nenhum gabarito, ID, topic_id, estado de atividade ou quarentena foi alterado.
- Nenhum teste novo foi executado nesta execução; os resultados mais recentes recuperados para SHA e PR indicam 12 workflows SUCCESS e 2 FAILURE no SHA e5d54ea: CI (falha preexistente reportada em Arte Naval/ANV-0003 ou ANV-0006 conforme baseline) e PSCPP Integral Bank Audit (gate global de taxonomia Arte Naval). Os 12 sucessos incluem os lotes 171, 172, 174, 175, 176, 180, 181, 182 e 183, Audit Main Question Banks, Full Question Bank Audit e PIANC Quarantine. O combined status do SHA e5d54ea ainda reportava Vercel pending no momento da consulta.
- Vercel: deployment de Preview documentado no PR para SHA e5d54ea estava BUILDING; a chamada de acompanhamento abriu os cartões de deployment, mas não retornou confirmação textual final READY. Produção continua documentada como READY para a main b3db0c3, sem as alterações do PR.
- Sem merge, sem deploy de produção das correções, sem acesso de escrita ao Neon.

## Próximo lote
1. Ler integralmente MAN-3285 e os packs/overrides efetivos no branch.
2. Comparar serving final para os oito IDs, inclusive precedência de restaurações e filtros.
3. Delimitar objetivos distintos para cada grupo e só então reconstruir enunciados, alternativas e justificativas com localizadores específicos.
4. Resolver a discrepância do catálogo §10 e validar a referência de MAN-1664.
5. Executar testes de runtime/filtros e cumulativos; comparar com baseline main.
6. Recolher checks e Preview do SHA exato mais recente; não fazer merge enquanto os gates obrigatórios estiverem falhando.
7. Permanecer em Manobrabilidade; NAR e os demais bancos ainda não iniciados.
