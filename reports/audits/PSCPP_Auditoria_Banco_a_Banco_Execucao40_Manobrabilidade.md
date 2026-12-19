# PSCPP_Auditoria_Banco_a_Banco — execução 40
## Banco: Manobrabilidade
**Data:** 11/12/2026  
**Main observada:** `b3db0c3ddda46c7deb87ae239a0ef33f848c8341` (confirmada pelos checkpoints do PR e pelo blob canônico; o SHA do banco continua idêntico).  
**Banco canônico:** `data/questions/manobrabilidade.json` — blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 registros.  
**Serving:** `lib/question-banks-source.js`; restaurações: `lib/question-restorations.js`; filtros: `lib/question-filters.js`.  
**PR de trabalho:** #422, branch `audit/manobrabilidade-1634-1643`.  
**Checkpoint anterior localizado:** execução 33 versionada na branch do PR. Busca de título exato na Biblioteca não retornou arquivo correspondente; checkpoints continuam versionados no repositório/PR.  

## 1. Reconciliação e integridade
- O banco canônico permanece com 4.089 questões e blob SHA inalterado.
- A restauração de MAN-1654–1658 está no lote 144; o teste ampliado no commit `091682d72f587ec33de6f8206d38fbe8e58e4b00` verifica 24 IDs servidos, gabaritos, facetas, proveniência, atividade e duplicidades exatas.
- O workflow desse commit registrou sucesso em Audit Main Question Banks e Full Question Bank Audit; falha em PSCPP Integral Bank Audit e CI. O status combinado do commit consultado contém Vercel pending. Não inferir que o Preview READY de um SHA anterior comprova este commit.
- A automação persistente está ativa. Nenhuma mudança foi feita em bancos do Simulado PSCPP, histórico de alunos, Neon ou estados de quarentena.

## 2. Revisão individual MAN-1659–1663
Fonte primária consultada na Biblioteca: E. V. Lewis, *Principles of Naval Architecture*, Second Revision, Volume II (1988), Chapter VI — Propulsion. PDF da Biblioteca `file_00000000ef94820e8f9ae0718efd9071`.

| ID | Gabarito canônico | Cotejo primário | Resultado nesta rodada |
|---|---:|---|---|
| MAN-1659 | D | Section 2, printed pp. 139–141: forças por elemento de pá e integração para obter empuxo T e torque Q. | Conceito de empuxo axial é compatível; enunciado e alternativas apresentam molde artificial repetido. Localizador atual é excessivamente amplo. |
| MAN-1660 | E | Section 2, printed pp. 139–141: torque Q decorre do momento das forças tangenciais e é integrado ao longo da pá. | Conceito de torque no eixo é compatível; molde artificial e localizador genérico precisam ser corrigidos. |
| MAN-1661 | A | Section 2, printed p. 137: avanço axial da hélice em uma revolução da superfície helicoidal define o passo geométrico; pp. 137–138 distinguem passo e escorregamento. | Definição da alternativa A é compatível. **Inconsistência taxonômica provável:** banco aponta `pna-v2::ch6-s6`, mas a evidência consultada está na Section 2. Confirmar IDs do catálogo antes de alterar. |
| MAN-1662 | B | Section 3, printed pp. 143–145: análise dimensional, coeficientes não dimensionais e substituição por nD para definir J. | Relação J = VA/(nD) é compatível. **Inconsistência taxonômica provável:** banco aponta `pna-v2::ch6-s2`, mas a evidência está na Section 3. Confirmar ID canônico do catálogo. |
| MAN-1663 | C | Section 7.1, printed pp. 171–172: cavitação ocorre quando a pressão local cai até a pressão de vapor, formando cavidades; fonte também descreve perda de empuxo, ruído, vibração e erosão. | Conceito da alternativa C é compatível; localizador genérico deve ser substituído por Section 7.1, pp. 171–172. |

### Problemas editoriais comuns confirmados
As cinco questões repetem a expressão artificial “ao preparar uma nota técnica para uma prova de aceitação” no enunciado e dentro das alternativas. As justificativas repetem o mesmo molde. Isso reduz clareza e cria redundância sem valor avaliativo.

### Gabaritos e unicidade
Na leitura individual do conteúdo canônico:
- MAN-1659 D: definição de empuxo; demais opções confundem empuxo com torque, sentido de operação, escoamento ou potência.
- MAN-1660 E: definição de torque; demais opções confundem torque com força lateral, velocidade, resistência ou independência de rotação.
- MAN-1661 A: passo geométrico; demais opções confundem dimensão do cubo, largura de pá, posição relativa ou avanço real.
- MAN-1662 B: razão de avanço; demais opções são grandezas diferentes ou dimensões incorretas.
- MAN-1663 C: mecanismo e efeitos da cavitação; demais opções contradizem a fonte.
As chaves D/E/A/B/C são tecnicamente plausíveis e foram preservadas nesta rodada. A revisão psicométrica e a validação da camada servida após reconstrução editorial ainda não foram executadas.

## 3. Decisão e pendências
Nenhuma alteração de questão foi aplicada nesta rodada: a correção de taxonomy_id requer confirmar os IDs reais do catálogo/bibliografia e a precedência efetiva de overrides. Não criar um novo pack antes dessa reconciliação.

**Próximo lote obrigatório, ainda em Manobrabilidade:**
1. Consultar o catálogo e a taxonomia canônicos para mapear corretamente Chapter VI Sections 2, 3 e 7.
2. Confirmar a relação entre `taxonomy.chapter_id`, `tracking.chapter.id`, `source.locator` e facetas servidas.
3. Reconstruir MAN-1659–1663 sem o molde repetitivo, com justificativas específicas e localizadores impressos individuais; preservar IDs e chaves D/E/A/B/C.
4. Criar restauração versionada, integrá-la ao loader sem alterar o banco canônico, ampliar testes de runtime/filtros e comparar com a baseline.
5. Reexecutar CI, auditoria integral e produção build. Só integrar após gates obrigatórios verdes e branch protegida permitir.

**Não iniciar Navegação em Águas Restritas enquanto Manobrabilidade tiver pendências.**
