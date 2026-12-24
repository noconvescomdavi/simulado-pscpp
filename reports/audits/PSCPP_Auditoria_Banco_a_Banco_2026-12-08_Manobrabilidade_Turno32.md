# PSCPP — checkpoint cumulativo, Manobrabilidade, turno 32
Data: 2026-12-08 03:34 BRT

## Fonte vigente e reconciliação
- Repositório: noconvescomdavi/simulado-pscpp.
- Main: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Banco canônico `data/questions/manobrabilidade.json`: blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.
- Loader da main `lib/question-restorations.js`: blob `a337a1ae264aec158c7e7926e7f331070b40e4a4`; restaurações auditadas de Manobrabilidade até os lotes 91–138; lote 227 ausente.
- `package.json` main: blob `ae3842c548f40dc85110057a2a4284d7d3777268`; build gera bancos PSCPP, bancos de questões, catálogo e flashcards antes de `next build`.
- Blobs bibliografia/catálogo reportados no checkpoint anterior: `e5ab2901f77987859aa4148b8b08189a508e7472` e `2ac17757ee52cc2c9b36156f2b07f9692c5d3744`; não foram re-fetched nesta rodada.

## Lote individual MAN-1114–MAN-1123
Os dez objetos foram extraídos integralmente do JSON canônico vigente e conferidos por ID, enunciado, cinco alternativas, gabarito, justificativa, source locator e taxonomy. Esta é triagem estrutural/editorial, não homologação bibliográfica.

- MAN-1114 — D; similitude de modelos; locator amplo Chapters 1–8; taxonomy ch3. Página e fonte específica não comprovadas.
- MAN-1115 — E; separação do escoamento; locator amplo Chapters 1–8; taxonomy ch6. Página e fonte específica não comprovadas.
- MAN-1116 — A; camada limite; locator amplo Chapters 1–8; taxonomy ch6. Página e fonte específica não comprovadas.
- MAN-1117 — B; ensaios de resistência/esteira nominal. A alternativa B diz que esteira nominal é medida de pressão atmosférica, proposição incompatível com o conceito; o gabarito B é coerente com o comando “INCORRETA”. C e E repetem a proposição de que ensaio de resistência permite obter força de reboque do modelo, mudando apenas o cenário. Fonte Larsson & Raven sem capítulo/página específico.
- MAN-1118 — C; ensaio de resistência; locator Chapters 1–8, taxonomy ch8; página ausente.
- MAN-1119 — D; empuxo do propulsor; Lewis PNA II, Chapter VI, locator amplo §§1,2,4,6,7,10; página ausente.
- MAN-1120 — E; torque do propulsor; mesma referência ampla Lewis PNA II Chapter VI; página ausente.
- MAN-1121 — A; passo geométrico; Lewis PNA II Chapter VI §6, sem página no registro; fonte primária não relida nesta rodada.
- MAN-1122 — B; razão de avanço; Lewis PNA II Chapter VI, locator amplo; página ausente.
- MAN-1123 — C; cavitação; Lewis PNA II Chapter VI §7, sem página no registro; fonte primária não relida nesta rodada.

## Evidência e limites
- Os dez registros foram lidos diretamente da main; IDs, letras A–E, gabaritos e taxonomia foram reconciliados com o blob atual.
- Plano de estudos da Biblioteca localiza PNA II Chapter VI §6 nas pp.173–179 e §7 nas pp.180–191. Isso confirma o localizador do plano, mas não substitui confronto da obra primária.
- Não foi recuperada nesta rodada fonte primária visualmente verificável suficiente para homologar os dez itens. Nenhuma aprovação técnica é declarada.
- Nenhuma correção aplicada: sem fonte primária individual, reescrever alternativas ou justificativas seria especulativo.

## Restaurações e produção
- Main NÃO importa lote 227 no loader. O arquivo `data/question-restorations/manobrabilidade-fontes-lote-227.json` existe na branch de auditoria, blob `30691ab09508b0cba15246a496dbff16537bd36b`, mas não está na cadeia publicada da main.
- Preview SHA `4cc88a66818ce22d0d2a1c0126bdab46691910c6`: READY, deployment `dpl_CQky8Eq115XURNRnPrNNVV7k8KS3`, URL https://estibordo-pscpp-qj2hoiwyp-estibordo.vercel.app. É preview da branch, não produção.
- Workflows desse SHA: Audit Main Question Banks SUCCESS (47995513649); Full Question Bank Audit SUCCESS (47995513726); CI FAILURE (47995513648). Gates completos não aprovados.
- Produção continua na main `b3db0c3`; não houve merge nem publicação.
- Checkpoint turno 31 recuperado do GitHub, blob `9e947b6fb39994df057b0ebe589660a2077432f4`.

## PRs e próximo lote
- A busca de PRs não recuperou estado atual verificável de #407, #402 e #406 nesta rodada. Não afirmar status atual além do checkpoint anterior.
- Próximo lote continua Manobrabilidade: obter/inspecionar fontes primárias Larsson & Raven ch3, ch6, ch8 e Lewis PNA II VI §§1,2,6,7; resolver MAN-1117 (alternativas repetidas e fonte ampla); depois implementar restaurações preservando IDs e testar loader, runtime, catálogo e filtros.
- Não avançar para Navegação em Águas Restritas antes de concluir Manobrabilidade.
- Arte Naval fica para a revisão final; saldo dos 1.497 gabaritos não foi recalculado nesta rodada.

## Integridade
Nenhum banco canônico foi alterado. Nenhum dado de usuário, histórico, estado de atividade ou banco separado do Simulado PSCPP foi alterado. Nenhuma questão em quarentena foi reativada. Nenhum merge foi executado.


## Turno 33 — conferência de fontes primárias e reconciliação (2026-12-08)

### Estado da versão publicada
- Main confirmada: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- `data/questions/manobrabilidade.json`: blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 questões.
- `lib/question-restorations.js`: blob `a337a1ae264aec158c7e7926e7f331070b40e4a4`. Inspeção literal dos imports confirma ausência de `manobrabilidade-fontes-lote-226.json` e `-lote-227.json`. Portanto, MAN-1110/MAN-1109 continuam fora da cadeia da main.
- `package.json`: blob `ae3842c548f40dc85110057a2a4284d7d3777268`; build gera banco PSCPP, bancos de questões, catálogo e flashcards antes de `next build`.
- PR #407 continua OPEN/DRAFT conforme metadados lidos nesta rodada; #402 e #406 permanecem abertos. A descrição do #407 registra colisões/convergência no loader. Nenhum merge.

### Fonte primária lida nesta rodada
- Larsson & Raven, *Ship Resistance and Flow* (2010), PDF da Biblioteca, 243 páginas. Leitura de páginas físicas 22–26: página impressa 5 descreve a estrutura da obra; similitude e extrapolação de modelo são tratadas na seção 3. Leitura de páginas físicas 75–88: capítulo 6, incluindo perfil de camada limite, espessuras, coeficiente local de atrito e integração do atrito total. Páginas físicas 90–100 cobrem capítulo 6, rugosidade e efeitos de forma. Páginas físicas 105–120 alcançam capítulo 7 e separação em perfis; não são evidência para ensaios de resistência do capítulo 8.
- Lewis, *Principles of Naval Architecture*, Vol. II, Second Revision (1988), PDF da Biblioteca, 341 páginas. Páginas físicas 140–149: Chapter VI, §2, momentum principle e teorias de ação do propulsor. Páginas físicas 174–189: §6, geometria/passo do hélice; a extração confirma definição geométrica de pitch e desenho da hélice. Páginas 180–191 impressas (PDF físico aproximado 189–200) e figuras de cavitação ainda precisam de inspeção específica; as imagens não foram disponibilizadas no intervalo anterior.
- A leitura foi textual com páginas/figuras visíveis apenas onde a ferramenta retornou imagem; não registrar como inspeção visual integral de todas as páginas.

### Lote MAN-1114–1123 — status atualizado
- MAN-1114 (similitude, Larsson ch.3): localizador de capítulo é coerente com a estrutura do livro; não foi lida nesta rodada a seção 3 completa nem a página exata. Não homologada.
- MAN-1115 (separação, Larsson ch.6): seção 6 cobre camada limite/efeitos viscosos, mas a página/trecho específico sobre separação precisa ser delimitado. Não homologada.
- MAN-1116 (camada limite, Larsson ch.6): páginas físicas 75–88 sustentam descrição de perfis, crescimento, espessuras e atrito local. Ainda falta cotejar o texto integral do enunciado, alternativas e explicação e identificar página impressa específica. Não homologada.
- MAN-1117 (ensaios de resistência, Larsson ch.8): a triagem anterior identificou C/E redundantes e B incompatível com esteira nominal. A seção 8 não foi lida nesta rodada; não alterar o gabarito B nem reconstruir alternativas sem essa fonte. Pendente.
- MAN-1118 (ensaio de resistência, Larsson ch.8): capítulo 8 e página exata não verificados. Pendente.
- MAN-1119 (empuxo) e MAN-1120 (torque): Lewis II, Chapter VI §2 foi lido nas páginas impressas 131–132 (PDF físico 140–141); contém princípio do momento e discussão das teorias de ação do propulsor. Cotejo individual de alternativas e localizador mais estreito ainda pendente.
- MAN-1121 (passo geométrico): Lewis II §6, páginas impressas 165–166 (PDF físico 174–175), descreve hélice helicoidal, pitch e desenho. O enunciado/opções precisam ser confrontados integralmente; não homologada.
- MAN-1122 (razão de avanço): seção específica e página ainda não individualizadas nesta rodada. Pendente.
- MAN-1123 (cavitação): capítulo/seção indicada no registro é §7, mas páginas/figuras específicas e imagens não foram verificadas. Pendente.

### Testes, PR e produção
- Nenhum workflow novo foi disparado nesta execução; não há resultado de teste atribuível ao SHA do turno 33.
- Nenhuma execução autenticada da API do aluno, filtros ou resposta de runtime foi realizada. Não declarar carregamento/filtros homologados.
- Produção permanece comprovada apenas para main `b3db0c3...`; restaurações 226/227 não estão no loader dessa main. Não há deploy de produção das restaurações.
- Nenhuma correção de questão foi aplicada nesta rodada: fontes foram parcialmente localizadas, mas os cotejos integrais ainda não sustentam alteração editorial segura.
- Checkpoint cumulativo atualizado nesta branch via commit separado; cópia da Biblioteca não foi criada nesta execução.

### Próximo lote
1. Ler Larsson ch.3 seção 3, ch.6 §6.4 (separação) e ch.8 (ensaios), incluindo figuras/tabelas relevantes.
2. Ler Lewis II Chapter VI §§1, 2, 6 e 7 nas páginas exatas e confrontar cada alternativa de MAN-1119–1123.
3. Resolver MAN-1117 antes de qualquer edição.
4. Só então criar lote de restauração, integrar no loader em branch, executar os gates completos e homologar catálogo/runtime/filtros.
5. Permanecer em Manobrabilidade; não iniciar Navegação em Águas Restritas.

Nenhum banco canônico, banco separado do Simulado PSCPP, dado de usuário, histórico ou estado de atividade foi alterado. Nenhuma questão em quarentena foi reativada.
