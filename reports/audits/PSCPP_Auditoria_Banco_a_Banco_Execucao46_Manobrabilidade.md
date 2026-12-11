# PSCPP_Auditoria_Banco_a_Banco — execução 46
## Manobrabilidade — MAN-1697–MAN-1706

**Data:** 11/12/2026  
**Main/base confirmada:** `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`  
**Head de entrada da branch de auditoria:** `bce43fc52bc04eb690b554d22d4f184db3a02811`  
**Banco canônico:** `data/questions/manobrabilidade.json`  
**Blob SHA-1:** `7d91a960b5901e1595e723d0382ddd3693616a62` — 4.089 registros  
**Serving:** `lib/question-banks-source.js`  
**Loader:** `lib/question-restorations.js`  
**Catálogo:** `data/study/bibliography.js`  
**Banco separado do Simulado PSCPP:** não modificado.

### 1. Revisão individual e decisões

| ID | Gabarito canônico | Resultado desta execução |
|---|---:|---|
| MAN-1697 | B | Corrigida redação, alternativas e justificativa; B preservado. IMO MSC.1/Circ.1228 Annex §3.2 e §4.2.3.1. |
| MAN-1698 | C | Corrigida redação, alternativas e justificativa; C preservado. IMO MSC.1/Circ.1228 Annex §3.3.1 e §4.2.3.2. |
| MAN-1699 | D | Corrigida redação, alternativas e justificativa; D preservado. IMO MSC.1/Circ.1228 Annex §§4.2.3.1–4.2.3.3. |
| MAN-1700 | E | Corrigida redação, alternativas, justificativa e atribuição bibliográfica; E preservado. Fonte correta IMO Resolution A.601(15), Annex §§1.1–1.2 e 3.1–3.3. |
| MAN-1701 | A | Corrigida redação, alternativas, justificativa e atribuição bibliográfica; A preservado. IMO Resolution A.601(15), Annex §§3.1–3.2. |
| MAN-1702 | B | Corrigida redação, alternativas e justificativa; B preservado. IMO MSC.1/Circ.1228 Annex §3.1. |
| MAN-1703 | C | Não corrigida: depende de Larsson & Raven, Chapter 4; cópia integral primária não localizada na Biblioteca nesta execução. |
| MAN-1704 | D | Não corrigida: depende de Larsson & Raven, Chapter 6; cópia integral primária não localizada na Biblioteca nesta execução. |
| MAN-1705 | E | Não corrigida: depende de Larsson & Raven, Chapter 5; cópia integral primária não localizada na Biblioteca nesta execução. |
| MAN-1706 | A | Não corrigida: depende de Larsson & Raven, Chapter 3; cópia integral primária não localizada na Biblioteca nesta execução. |

Os seis itens corrigidos tinham o molde artificial “nota técnica para uma prova de aceitação” repetido no enunciado, nas alternativas e na justificativa. Esse vazamento editorial foi removido. As alternativas foram reconstruídas para discriminar o fato normativo/físico e os distratores; gabaritos históricos foram preservados.

**MAN-1700 e MAN-1701:** a atribuição original à MSC.1/Circ.1228 era inadequada. O catálogo vigente já contém a entrada `a601::s1`; a correção agora aponta para A.601(15) e sincroniza `taxonomy.chapter_id`, `taxonomy.topic_id`, `tracking.chapter`, `tracking.topic` e `source.locator`.

**MAN-1702:** o localizador genérico foi substituído por §3.1, que afirma expressamente que em mar de popa/alheta o período de encontro é mais longo do que em mar de través, proa ou bochecha.

### 2. Fontes primárias conferidas

1. **IMO MSC.1/Circ.1228**, 11 January 2007, Annex:
   - §3.1 — período de encontro em mar de popa/alheta;
   - §3.2 — rolamento síncrono;
   - §3.3.1 — mecanismo e razões de encontro do rolamento paramétrico;
   - §§4.2.3.1–4.2.3.3 — seleção de rumo/velocidade e período de encontro.
   - PDF oficial: https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/Stability/MSC.1-CIRC.1228.pdf

2. **IMO Resolution A.601(15)**, adopted 19 November 1987, Annex:
   - §§1.1–1.2 — disponibilidade e formatos da informação de manobra;
   - §3.1 — pilot card e condição atual de carregamento;
   - §3.2 — wheelhouse poster e diferenças por condições ambientais, do casco e de carregamento;
   - §3.3 — manoeuvring booklet.
   - PDF oficial: https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.601%2815%29.pdf

A bibliografia vigente PSCPP foi consultada: BIBLIOGRAFIA - FINAL.pdf, itens IMO MSC.1/Circ.1228 e IMO Resolution A.601(15). A.601(15) já existe no catálogo em `data/study/bibliography.js`, identificador `a601`, capítulo `a601::s1`.

**Dependência explícita:** a bibliografia lista Larsson & Raven, *Ship Resistance and Flow* (2010), Chapters 1–8, mas a busca na Biblioteca desta execução não localizou a cópia integral primária. Não usei resumos secundários para homologar MAN-1703–1706. O Google Drive não estava acessível por um conector de leitura nesta execução; não afirmo ter consultado o PDF do Drive.

### 3. Implementação nesta branch

- Novo pack: `data/question-restorations/manobrabilidade-audit-lote-146.json`.
- Loader: `lib/question-restorations.js` importa o pack e o agrega a `auditedContentEdits.manobrabilidade`.
- Teste cumulativo: `scripts/test-manobrabilidade-audit-lote-140.mjs` ampliado de 28 para 34 IDs, cobrindo os seis itens novos no catálogo servido, facets, filtros por obra/capítulo, gabarito, alternativas, localizador e proveniência.
- Banco canônico JSON não alterado.
- Nenhum ID, gabarito, módulo, topic_code ou estado de atividade foi alterado.
- Nenhuma questão em quarentena foi reativada.
- Nenhum dado/histórico de aluno, Neon ou banco separado foi alterado.

### 4. Commits desta execução

- Pack: `f1c38a605217dc0556760dfd7215c68d7f5362c4`.
- Loader: `9b8800d5b127b234626a83410ea90016ddf17f52`.
- Teste cumulativo: `0f2de3fb577b6cfa764aa8f9064e8c49f037c690`.

Os commits foram gravados na branch `audit/manobrabilidade-1634-1643`, que alimenta o PR #422. O relatório é versionado nesta branch.

### 5. Testes e status de publicação

A alteração do teste foi preparada, mas o resultado de GitHub Actions para o novo HEAD ainda precisa ser consultado. Não declaro teste runtime/build/filtros aprovado antes da conclusão dos workflows.

No SHA anterior `bce43fc...`:
- Audit Main Question Banks: SUCCESS;
- Full Question Bank Audit: SUCCESS;
- CI: FAILURE em ANV-0006;
- PSCPP Integral Bank Audit: FAILURE na taxonomia de Arte Naval, fora deste diff.

Vercel Preview do SHA `bce43fc...`: READY, deployment `dpl_FoVhQQ6DANn3cQHejVzVY2Yir4qH`. O status combinado do GitHub ainda mostrava Vercel pending no momento da consulta; isso não foi tratado como confirmação de check aprovado.

Vercel Production permanece READY somente para main `b3db0c3...`, deployment `dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX`. Nenhuma das correções desta execução foi integrada ou publicada em produção.

### 6. Próximos passos

1. Confirmar os checks e o Preview do novo HEAD após os três commits desta execução.
2. Se CI falhar, comparar com a baseline main e identificar regressão versus dívida preexistente; não contornar os gates.
3. Continuar Manobrabilidade com MAN-1703–1706 somente após obter a fonte integral Larsson & Raven e localizar páginas/seções específicas; enquanto isso, avançar em itens independentes do mesmo banco.
4. Retomar as pendências anteriores MAN-1662 e MAN-1664–1668, MAN-1679–1686 e as famílias de duplicidade ainda não decididas.
5. Não iniciar Navegação em Águas Restritas enquanto Manobrabilidade tiver pendências.
6. Só integrar após testes aprovados e proteção de main; acompanhar Production READY para o SHA integrado.

**Saldo desta execução:** 6 questões corrigidas na camada de restauração; 4 itens com dependência de fonte; 6 gabaritos preservados; 0 alterações no banco canônico; 0 merge; 0 correções publicadas em produção.


## 7. Lote independente adicional — MAN-1713–MAN-1716

A busca da Biblioteca confirmou a cópia primária de Lewis, *Principles of Naval Architecture*, Volume II (file `file_00000000ef94820e8f9ae0718efd9071`, Library file `libfile_016a134222c08191acaaf65643ed7673`). Foram lidas as páginas do PDF correspondentes às páginas impressas 137–141 e 168–172.

| ID | Gabarito | Resultado |
|---|---:|---|
| MAN-1713 | C | Corrigida redação/alternativas/justificativa. §2.5, printed pp.139–141 / PDF pp.148–150. A integração das componentes axiais fornece o empuxo. |
| MAN-1714 | D | Corrigida redação/alternativas/justificativa. §2.5, printed pp.139–141 / PDF pp.148–150. A integração dos momentos das componentes tangenciais fornece o torque. |
| MAN-1715 | E | Corrigida redação/alternativas/justificativa e taxonomia. §2.1, printed p.137 / PDF p.146 define o passo de face/geométrico como avanço axial da geratriz em uma revolução. A taxonomia foi corrigida de `pna-v2::ch6-s6` para `pna-v2::ch6-s2`, pois a definição consultada está em §2.1; topic_id e tracking foram sincronizados. |
| MAN-1716 | A | Pendente. A definição de razão de avanço `J = V_A/(nD)` aparece em Lewis Volume II §3.1, mas a seção 3 não está entre as seções autorizadas da bibliografia PSCPP vigente para este item. Não usei essa seção para homologar o item. |

A evidência primária de Lewis distingue as componentes axiais (empuxo) e tangenciais (torque) da força em cada elemento de pá, com integração radial. Também define o passo geométrico na descrição da superfície helicoidal e do avanço teórico em uma volta.

**Dependência remanescente:** MAN-1703–1712 apontam para Larsson & Raven, *Ship Resistance and Flow*, Chapters 1–8. A cópia integral primária não foi localizada na Biblioteca nesta execução; os dez itens permanecem pendentes, sem substituição por fonte secundária. O Google Drive não estava acessível por conector nesta execução.

### Implementação adicional

- Novo pack: `data/question-restorations/manobrabilidade-audit-lote-147.json`.
- Loader agrega o pack a `auditedContentEdits.manobrabilidade`.
- Teste cumulativo agora cobre 37 IDs e verifica a taxonomia corrigida de MAN-1715.
- Commits adicionais: pack `2549661`; loader `79663b5`; teste `60d4089`.

### Correção do primeiro teste

A primeira execução do teste do lote 146 falhou apenas na comparação literal da edição A.601(15): o PDF oficial identifica adoção em 19/11/1987 e emissão em 04/01/1988. O pack e a expectativa do teste foram alinhados à folha oficial. Essa correção foi commitada em `6d5357a` e `daf9156`. O resultado do teste após o ajuste precisa ser confirmado pelo workflow do head mais recente; não considero a falha inicial aprovada nem escondida.

### Próxima sequência

1. Confirmar o teste cumulativo de 37 IDs no head atualizado.
2. Se passar, continuar a reconciliação dos PRs concorrentes e esperar os demais gates.
3. Manter MAN-1703–1712 e MAN-1716 explicitamente pendentes até a fonte/capítulo autorizado estar disponível.
4. Retomar os lotes anteriores pendentes de Manobrabilidade. Não iniciar Navegação em Águas Restritas.


## 8. Segundo lote independente adicional — MAN-1717–MAN-1726

Foram localizadas as cópias integrais primárias de Lewis Volume II e Volume III na Biblioteca e cotejados os trechos necessários.

| ID | Gabarito | Resultado |
|---|---:|---|
| MAN-1717 | B | Refeito: cavitação inicia quando a pressão local cai suficientemente em direção à pressão de vapor; efeitos incluem ruído, vibração, erosão e perda de empuxo. Lewis Vol. II §7.1, printed pp.172–173 / PDF pp.181–182. |
| MAN-1718 | C | Refeito: CPP tem pás montadas individualmente no cubo e permite variar/inverter o passo com o eixo girando. Lewis Vol. II §10.6, printed pp.230–231 / PDF pp.239–240. |
| MAN-1719 | D | Refeito: interação casco-propulsor inclui esteira alterada e alteração do campo de pressão/velocidade na popa. Lewis Vol. II §4.1, printed pp.154–155 / PDF pp.163–164. |
| MAN-1720 | E | Refeito: dedução de empuxo relaciona o empuxo requerido no ponto de autopropulsão à resistência do casco rebocado. Lewis Vol. II §4.5, printed p.161 / PDF p.170. |
| MAN-1721 | A | Refeito para tratar eficiência ideal do propulsor: a rotação transmitida à esteira deixa energia cinética rotacional e reduz a eficiência ideal. Lewis Vol. II §§2.3–2.4, printed pp.133–134 / PDF pp.142–143. |
| MAN-1722 | B | Refeito: hélices coaxiais em sentidos opostos recuperam parte da energia rotacional da esteira da hélice dianteira. Lewis Vol. II §10.7, printed pp.231–233 / PDF pp.240–242. |
| MAN-1723 | C | Refeito: circulação induzida pelo ângulo de ataque produz sustentação no leme. Lewis Vol. III §14.1, printed pp.291–292 / PDF pp.300–301. |
| MAN-1724 | D | Refeito: momento de guinada é a componente transversal da força do leme aplicada no centro de pressão, multiplicada pelo braço longitudinal. Lewis Vol. III §14.1, printed pp.292–293 / PDF pp.301–302. |
| MAN-1725 | E | Refeito: razão de aspecto é AR = b²/S, com b como vão médio e S como área de perfil. Lewis Vol. III §14.1, printed p.291 / PDF p.300. |
| MAN-1726 | A | Refeito: após o ângulo crítico de estol, a separação aumenta, a sustentação deixa de crescer e pode diminuir. Lewis Vol. III §14.2, printed pp.293–294 / PDF pp.302–303. |

**Fontes primárias da Biblioteca:**
- Lewis, *Principles of Naval Architecture*, Volume II, Second Revision, 1988; Library file `libfile_016a134222c08191acaaf65643ed7673`.
- Lewis, *Principles of Naval Architecture*, Volume III, Second Revision, first printing November 1989; Library file `libfile_a1e618858e888191ad2c56aa36d4ad01`.

A taxonomia existente dos itens 1717–1726 já correspondia aos capítulos/seções consultados e foi preservada. Enunciados, alternativas e justificativas foram reconstruídos; gabaritos, IDs, módulos e topic_code foram preservados.

### Implementação do lote 148

- Pack: `data/question-restorations/manobrabilidade-audit-lote-148.json`.
- Loader importa e agrega o pack à camada de restauração.
- Teste cumulativo ampliado de 37 para 47 IDs, incluindo PNA II §§2, 4, 7, 10 e PNA III §14.
- Commits: pack `f2c9fcc`; loader `190a61e`; teste `3d20f54`.

### Pendências após os lotes independentes

- MAN-1703–1712: dependência de Larsson & Raven, *Ship Resistance and Flow*, Chapters 1–8; cópia integral primária ainda não localizada na Biblioteca.
- MAN-1716: a definição da razão de avanço está em Lewis Vol. II §3.1, seção que não consta no recorte autorizado da bibliografia PSCPP para esta matéria; não homologada.
- As pendências de lotes anteriores (MAN-1662, MAN-1664–1668, MAN-1679–1686) continuam na fila de revisão.
