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
