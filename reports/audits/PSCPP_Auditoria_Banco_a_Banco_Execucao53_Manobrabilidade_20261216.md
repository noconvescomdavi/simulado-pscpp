# PSCPP — Auditoria banco a banco — Execução 53 — Manobrabilidade
Data: 16/12/2026

## Escopo e reconciliação
- Repositório: `noconvescomdavi/simulado-pscpp`
- Banco examinado: Manobrabilidade (único banco desta execução).
- Main: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Banco canônico: `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- Serving/loader/filtros/catálogo: `lib/question-banks-source.js`, `lib/question-restorations.js`, `lib/question-filters.js`, `data/study/bibliography.js`.
- PR em andamento: #422, branch `audit/manobrabilidade-1634-1643`; último commit observado nesta consulta: `ac7852d121e7a4de91c31d1c518888896eaedd4`.
- PR #422 está OPEN. A comparação main...branch mostra 307 commits à frente e zero atrás; não houve merge nesta execução.

## Fonte primária efetivamente consultada
Lewis, *Principles of Naval Architecture*, Volume II, Second Revision, 1988, PDF da Biblioteca `libfile_016a134222c08191acaaf65643ed7673`.
- §10.6, Controllable-Pitch Propellers: páginas impressas 230–231, PDF pp.239–240.
- §4, Interaction Between Hull and Propeller: §§4.1–4.6, páginas impressas 154–161, PDF pp.163–170.
A extração textual foi lida. Não se declara inspeção visual completa de figuras/tabelas nem revisão de toda a bibliografia do banco.

## Revisão individual do lote

### MAN-1664
- Canônico: gabarito D; tópico Propulsor de passo controlável; PNA II, Chapter VI, §10.6.
- A fonte define CPP como hélice com pás montadas individualmente no cubo, cujo passo pode ser alterado e revertido com o propulsor em funcionamento. Descreve full-astern power pela reversão do passo mantendo o motor no mesmo sentido de rotação.
- O núcleo técnico da alternativa D é sustentado.
- Defeitos editoriais comprovados: enunciado genérico/metalinguístico; frase “ao preparar uma nota técnica para uma prova de aceitação” repetida nas cinco alternativas e na justificativa; localizador canônico amplo (Sections 1, 2, 4, 6, 7 and 10), não específico.
- Duplicidade semântica candidata forte: MAN-3284 (mesma proposição correta e mesmas alternativas essenciais em ordem diferente; contexto apenas substituído). Outros candidatos no mesmo tópico incluem MAN-1880 e MAN-2420. Não classificar como duplicidade exata; exige revisão semântica e decisão editorial cruzada.
- Status: cotejo de fundamento concluído; não homologado; reconstrução editorial e deduplicação pendentes.

### MAN-1665
- Canônico: gabarito E; tópico Interação casco-propulsor; PNA II, Chapter VI, §4.
- A fonte trata do escoamento de esteira/wake e da velocidade de avanço, eficiência rotativa relativa, aumento de resistência/dedução de empuxo e eficiência do casco. Isso sustenta a interação recíproca resumida pela alternativa E: casco altera o escoamento que chega ao propulsor; ação do propulsor repercute nas forças/resistência do casco.
- Defeitos editoriais comprovados: enunciado genérico/metalinguístico; cenário repetido nas cinco alternativas e na justificativa; localizador canônico amplo.
- Duplicidade semântica candidata forte: MAN-3285 repete a mesma proposição e conjunto de distratores em ordem diferente; MAN-1017 e MAN-2205 também apresentam a mesma resposta conceitual, com contextos e ordem das alternativas alterados. Não classificar como duplicidade textual exata.
- Status: cotejo de fundamento concluído; não homologado; reconstrução editorial e deduplicação pendentes.

## Integridade e alterações
- Nenhum banco canônico alterado.
- Nenhum gabarito, ID, estado de atividade, dado/histórico de aluno ou quarentena alterado.
- Nenhuma questão reativada.
- Banco separado do Simulado PSCPP preservado.
- Neon não utilizado.
- Esta execução acrescenta apenas este relatório documental ao branch do PR #422; não modifica código nem conteúdo servido.

## Testes e publicação
- GitHub Actions para o SHA `ac7852d...`: consulta de workflow runs não retornou runs associados; não há aprovação nova comprovada para esse head.
- Vercel Preview: READY para SHA exato `ac7852d...`, deployment `dpl_Eunv9eMyXERsDkMZsXKUSS93f6of`. READY é estado de build, não aprovação de CI.
- Produção: READY para main SHA `b3db0c3...` (deployment `dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX`). Nenhuma correção deste PR publicada.
- PR #422 continua sem merge.

## Checkpoint e próximo lote
- Checkpoint pesquisado na Biblioteca: a pasta `/PSCPP_Auditoria/Checkpoints` contém checkpoints históricos até 02/11/2026, mas não há arquivo com prefixo `PSCPP_Auditoria_Banco_a_Banco`. A busca semântica encontrou relatórios de blocos antigos, não um checkpoint cumulativo recente válido.
- Próximo lote: reconstruir editorialmente MAN-1664 e MAN-1665 após decisão explícita de deduplicação com MAN-3284/MAN-1880/MAN-2420 e MAN-3285/MAN-1017/MAN-2205; validar o serving real e filtros. Permanecer em Manobrabilidade. Não iniciar Navegação em Águas Restritas enquanto houver pendências neste banco.
