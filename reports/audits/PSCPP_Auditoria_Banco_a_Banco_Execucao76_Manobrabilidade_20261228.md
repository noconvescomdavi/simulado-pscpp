# PSCPP_Auditoria_Banco_a_Banco — execução 76 — Manobrabilidade

Data: 2026-12-28 (America/Sao_Paulo)

## Reconciliação
- Repositório: `noconvescomdavi/simulado-pscpp`
- Branch de revisão individual: `audit/manobrabilidade-man1780-pna-v3-20261228`
- Main lida nesta execução: `ed166b3cab90597c527b286c8fe526d873f1260d`
- Banco canônico: `data/questions/manobrabilidade.json`
- Blob do banco canônico: `7d91a960b5901e1595e723d0382ddd3693616a62`
- Total canônico: 4.089 questões
- Catálogo: `data/study/bibliography.js`, blob `e5ab2901f77987859aa4148b8b08189a508e7472`
- Loader na main: `lib/question-restorations.js`, blob `a337a1ae264aec158c7e7926e7f331070b40e4a4`
- Serving: `lib/question-banks-source.js`, blob `3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed`
- PR #436 (MAN-3918), HEAD `98ce5951a1c05e522b0bb95c1e6ffc0c2daa41be`, OPEN; reteste do step individual passou, job global ainda em andamento.
- PR #437 (MAN-1780), HEAD `2bb203d0ca11816b7608edbc6c1445275c2244a5`, OPEN; workflows em andamento.
- PR amplo: #432, OPEN; não integrado.
- PRs concorrentes identificados: #433, #434 e #435, OPEN.

## Lote individual desta execução
### MAN-1780 — revisada e correção implementada
- Canônico: gabarito E; módulo 3; `topic_code=3.24`; bibliografia `pna-v3`; capítulo `pna-v3::ch9-s14`.
- Fonte primária lida diretamente na Biblioteca: Lewis (ed.), *Principles of Naval Architecture*, Volume III, Second Revision, 1989, Chapter IX, §14.1–§14.3.
- Páginas impressas 291–296; PDF pp. 300–305; Figuras 122–126.
- Evidência específica:
  - §14.1, pp. impressas 291–292 / PDF 300–301: o leme desenvolve força hidrodinâmica; componentes de sustentação, arrasto e força transversal de controle; o ângulo de ataque resulta do escoamento relativo.
  - §14.2, p. impressa 293 / PDF 302: estol é descontinuidade na curva sustentação × ângulo de ataque; separação avança pela corda, reduz a inclinação e, no ângulo crítico, a sustentação deixa de crescer e passa a diminuir.
  - §14.3, pp. impressas 294–296 / PDF 303–305: Reynolds e rugosidade afetam o ângulo de estol e a sustentação máxima.
- Defeito confirmado: enunciado e alternativas canônicos eram templated/generic, não definiam a relação entre ângulo de ataque, força de controle e estol. A alternativa E era a única plausível, mas a redação não distinguia ângulo geométrico do leme e ângulo de ataque efetivo.
- Correção: novo override específico, enunciado e alternativas reconstruídos; gabarito E preservado; cinco alternativas; explicação distingue estol de cavitação.
- IDs, módulo, topic_code, dificuldade, estilo, tags e estado canônico preservados.
- Catálogo: a entrada `pna-v3::ch9-s14` já existe com seção Hydrodynamics of Control Surfaces; sem alteração necessária no catálogo.
- Serving: novo arquivo conectado por `applyContentEditorialRestoration` via `auditedContentEdits.manobrabilidade`.
- Arquivos alterados na branch:
  - `data/question-restorations/manobrabilidade-pna-v3-man1780.json`
  - `lib/question-restorations.js`
  - `scripts/test-manobrabilidade-1780.mjs`
  - `.github/workflows/ci.yml`
- Teste dedicado cobre serving, gabarito, cinco alternativas, fonte, localizador, taxonomia, filtros e preservação de tags/estado.

### MAN-3918 — correção anterior, sem repetição
- PR #436 continua OPEN, não merged.
- Teste individual falhou em 2026-12-28 no run 52288249437, não por conteúdo: Node 20 não carregou JSON importado por `lib/question-restorations.js` sem o loader do projeto.
- Diagnóstico no log: `ERR_IMPORT_ASSERTION_TYPE_MISSING` para `data/question-restorations/comunicacoes.json`.
- Corrigido o comando do workflow no branch #436 para usar `node --no-warnings --experimental-loader ./scripts/pscpp-json-loader.mjs`.
- Commit dessa correção: `98ce5951a1c05e522b0bb95c1e6ffc0c2daa41be`.
- Aguardando nova execução Actions para confirmar.

## Testes, PR e deploy
- MAN-1780: teste individual no run 52296584260 passou (step 6 SUCCESS), incluindo serving/fonte/filtros/quarentena. Build geral não executou até o fim porque o CI falhou antes, na etapa global de assertion stems.
- Audit Main Question Banks: run 52296584725 SUCCESS.
- Full Question Bank Audit: run 52296584379 SUCCESS.
- CI: run 52296584260 FAILURE na etapa `Complete assertion stems and shared component regression`; hashes actual/expected idênticos ao CI da main (run 51626842121), portanto falha preexistente, não regressão MAN-1780.
- PSCPP Integral Bank Audit: run 52296584442 FAILURE em taxonomia de Arte Naval (AN-C10-* / question_type/provenance), fora do escopo deste banco.
- PR específico MAN-1780: #437 OPEN, branch `audit/manobrabilidade-man1780-pna-v3-20261228`; o HEAD `2bb203d0ca11816b7608edbc6c1445275c2244a5` teve teste individual SUCCESS; o checkpoint será atualizado em novo commit.
- Vercel: Preview anterior #436 para SHA `a3b6e38aa742f49b084805e9bc4a0441717ade1f` está READY (deployment `dpl_92XF5Fm1Diiem2CbW2QG7u5DrGEi`). Novo Preview #436 para SHA `98ce5951a1c05e522b0bb95c1e6ffc0c2daa41be` está READY (deployment `dpl_HPgZ64ca7M7f7iiGTEu5aVhh95wq`). Preview #437 para SHA `2bb203d0ca11816b7608edbc6c1445275c2244a5` estava BUILDING na última consulta (deployment `dpl_67jpXm7oBUyyc9C4kqkvG9H6jp8L`). São previews, não produção.
- Production permanece na main `ed166b3cab90597c527b286c8fe526d873f1260d`; correções não publicadas.
- Falhas globais observadas: CI #436 passou no teste MAN-3918 após a correção do loader, mas falhou depois na mesma etapa global ANV-0006 observada na main; PSCPP Integral Bank Audit continua falhando em taxonomia de Arte Naval (AN-C10-* e question_type/provenance). Audit Main Question Banks e Full Question Bank Audit passaram no HEAD #436 anterior.
- Não houve merge, alteração de dados de alunos, Neon, histórico, estado de atividade ou banco separado do Simulado PSCPP.

## IDs concluídos e pendentes
- Revisões individuais com cotejo e evidência registrada: MAN-1754, MAN-1755, MAN-1759, MAN-1787, MAN-3918, MAN-1780 (este lote).
- Correções editoriais existentes ou implementadas em PRs: MAN-1787, MAN-3918, MAN-1780; PRs #432, #436 e #437 seguem sem merge.
- Pendências do banco: MAN-1781 (fonte específica §17.9); MAN-3915 (fonte primária Larsson & Raven ainda precisa ser reconciliada com fonte autorizada); MAN-1744 (reconciliação de proveniência/inspeção visual); MAN-1754 (sobreposição semântica); revisão de PRs #432–#436 e dos lotes antigos ainda não reconciliados.
- Nenhuma questão em quarentena foi reativada.

## Próximo lote
1. Confirmar o teste MAN-1780 e build no novo HEAD.
2. Confirmar conclusão do CI/build do PR #436 após corrigir o loader; o step MAN-3918 já passou no reteste.
3. Comparar checks com a baseline main e reconciliar PRs sobrepostos.
4. Continuar Manobrabilidade; não iniciar Navegação em Águas Restritas até integrar e publicar as correções verificadas do banco.
5. Depois seguir na ordem: NAR, Legislação e Regulamentação, Meteorologia e Oceanografia, Comunicações, Conhecimentos Gerais e, por último, Arte Naval com recálculo do saldo histórico de 1.497 gabaritos.

## Persistência
Este checkpoint é versionado no GitHub. A busca na Biblioteca por títulos com prefixo `PSCPP_Auditoria_Banco_a_Banco` não retornou checkpoint correspondente nesta execução. Tentativa de upload na Biblioteca ainda precisa ser feita; não declarar persistência na Biblioteca antes de confirmação.
