# PSCPP_Auditoria_Banco_a_Banco — Execução 59
## Manobrabilidade — MAN-3916 e dependência MAN-3915
Data: 2026-12-27

### Reconciliação
- Main: ed166b3cab90597c527b286c8fe526d873f1260d
- Banco canônico: data/questions/manobrabilidade.json
- Blob SHA: 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros declarados.
- Serving: lib/question-banks-source.js importa applyContentEditorialRestoration e collectActiveQuestionBanks aplica a restauração editorial antes de isQuestionActive.
- Loader: lib/question-restorations.js.
- Catálogo: data/study/bibliography.js; msc1228 possui seções s1, s3 e s4.
- Branch: audit/manobrabilidade-man3916-msc1228-20261227

### MAN-3916 — revisão individual corrigida
- ID preservado; gabarito B preservado.
- Canônico: módulo 6, tópico Estado do mar, taxonomia msc1228::s1, topic_code PSCPP.V4.VF.10017.
- Defeito: I e III eram quase duplicadas e não tinham suporte específico no localizador; II e IV misturavam águas confinadas e ensaios em escala reduzida, fora do recorte bibliográfico. Justificativa não demonstrava cada proposição.
- Correção: quatro proposições reconstruídas diretamente da IMO MSC.1/Circ.1228, Annex §§1.1–1.3:
  - I verdadeira: condições adversas incluem ondas geradas pelo vento ou swell intenso (§1.1).
  - II falsa: a sensibilidade não é independente; depende da estabilidade real, geometria do casco, porte e velocidade (§1.2).
  - III verdadeira: afirma a dependência descrita no §1.2.
  - IV falsa: resultados do software de estabilidade a bordo são ferramenta de apoio à decisão (§1.3).
- Sequência V–F–V–F; gabarito B mantido.
- Localizador: Annex §§1.1–1.3, PDF p.3. Fonte oficial: https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/Stability/MSC.1-CIRC.1228.pdf
- Novo pack: data/question-restorations/manobrabilidade-audit-man3916-msc1228.json.
- Loader: conexão em auditedContentEdits.manobrabilidade em lib/question-restorations.js.
- Teste: scripts/test-manobrabilidade-man3916.mjs.
- Workflow: .github/workflows/manobrabilidade-man3916.yml.
- Gate dedicado PR run #52089678855: SUCCESS; `npm ci`, teste `Validate MAN-3916 editorial serving` e `npm run build` concluídos sem falhas. O run de push #52089674758 ainda estava em andamento na última consulta.
- O banco canônico não foi alterado. O merge editorial preserva active, status e validation_status omitidos no override. Nenhum dado de usuário, histórico, Neon, banco separado do Simulado PSCPP ou estado de quarentena foi alterado.

### MAN-3915 — dependência
A cópia da questão na Biblioteca e relatórios históricos mostram defeitos nas proposições III e IV e mistura de Chapter 1 com §9.3. O PDF primário Larsson & Raven, Ship Resistance and Flow (2010), Drive file ID 13HdSKrNRXnV7T2tuKRleVVt7VTYmY7iZ não abriu pela busca da Biblioteca nem pelo acesso web direto ao Drive. Não corrigido, sem override; depende do PDF primário para cotejo de páginas e edição.

### PRs, testes e deploy
- PR #434 criado para MAN-3916, Draft, base main.
- PR #433 permanece aberto/Draft, head 667ada9901d5ba0e654182c5fd5a2fb793fa5353; não integrado.
- PRs concorrentes consultados: #431, #426, #432, #430, #429, #428, #427, #425, #424, #423, #422, #419. Nenhum título/branch identificado para MAN-3916.
- No SHA 667ada99: Audit Main Question Banks SUCCESS; audit individual SUCCESS; CI FAILURE; Cloudflare Workers Build FAILURE. Não atribuir essas falhas a MAN-3916.
- Preview Vercel do PR #433: READY para SHA 667ada99.
- Production Vercel: READY somente para main SHA ed166b3; não contém as correções dos PRs #433/#434.
- Preview e checks do PR #434: pendentes.

### Biblioteca
Busca pelo prefixo PSCPP_Auditoria_Banco_a_Banco e pasta /PSCPP_Auditoria/Checkpoints não localizaram checkpoint mais recente desta série. Tentativas anteriores registraram library_storage_limit_exceeded. Este checkpoint foi versionado no repositório; não afirmo upload na Biblioteca.

### Próximo lote
1. Aguardar/analisar checks de PR #434, incluindo teste individual e build.
2. Verificar Preview de #434 no SHA final.
3. Obter o PDF primário de Larsson & Raven para concluir MAN-3915.
4. Continuar exclusivamente Manobrabilidade; não iniciar Navegação em Águas Restritas antes de fechar o banco.
