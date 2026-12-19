# PSCPP_Auditoria_Banco_a_Banco — execução 75
Data: 18/12/2026
Banco em execução: Manobrabilidade (único banco desta rodada)

## Reconciliação
- Repositório: noconvescomdavi/simulado-pscpp
- Main lida diretamente: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
- Banco canônico: data/questions/manobrabilidade.json
- Blob SHA: 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
- Catálogo main: data/study/bibliography.js, blob e5ab2901f77987859aa4148b8b08189a508e7472.
- Serving main: lib/question-banks-source.js, blob 3557d2ebd8c5f6e6b17a68b9bb5d4deacb1a27ed.
- PR #422 OPEN, branch audit/manobrabilidade-1634-1643, base main b3db0c3; head nesta fotografia 30bde9161a338e147365390b387ed798c9efcf09. Compare: 396 commits ahead, 0 behind; merge base main. Sem merge.
- Banco canônico e banco separado data/pscpp não editados.

## MAN-3903 — resultado da execução anterior reconciliado
- Workflow dedicado run 50373537184, job audit-manobrabilidade-3903: SUCCESS.
- A revisão de fonte e a restauração lote 187 permanecem registradas. Gabarito D, vetor F–F–V–V; não houve mudança nesta execução.
- CI global e PSCPP Integral Bank Audit continuam com falhas fora do conteúdo de Manobrabilidade: CI em arte-naval/ANV-0001, effective quality active=true, raw quality active=false por answer-leak:stem_answer_overlap, ausente do runtime; Integral Audit aponta 3.523 ocorrências de taxonomia em expansões AN-C10/Arte Naval sem question_type/provenance/IDs ANV esperados. Não foram alterados Arte Naval nem gates.

## MAN-3906 — revisão individual e correção implementada
Fonte primária lida diretamente na Biblioteca:
- Lewis, Edward V. (ed.), Principles of Naval Architecture, Volume II, Second Revision (3rd edition), 1988.
- PDF da Biblioteca: Lewis E.V. Principles of Naval Architecture Second Revision. Volume II, 1988.pdf.
- Chapter VI, Section 2: páginas impressas 140–141 (PDF 149–150).
- Chapter VI, Section 4.5: página impressa 152 (PDF 161).
- Drive ID: 12usJCuBo5b7MKuUdFjHE6OPx-Xq_WzVA.
- Catálogo runtime: pna-v2::ch6-s2, páginas 131–142; pna-v2::ch6-s4, páginas 145–153. Ambos os localizadores impressos estão cobertos.

Achado no canônico:
- MAN-3906 gabarito B.
- I/III repetiam a mesma definição genérica de força axial; II/IV repetiam a igualdade incorreta entre empuxo e torque.
- Comparação direta com os quatro registros de origem MAN-2307, MAN-2361, MAN-2415 e MAN-2469 confirmou a repetição dos mesmos dois padrões conceituais.
- Vetor corrigido: V–F–V–F; alternativa B permanece única e gabarito histórico B preservado.
- I: integração das contribuições radiais dT/dr e dQ/dr para obter T e Q.
- II: falso, empuxo e torque não são grandezas equivalentes.
- III: verdadeiro, teoria de quantidade de movimento: momento axial para empuxo e momento rotacional para torque.
- IV: falso, t é fração de dedução de empuxo baseada em T e resistência do casco rebocado, não fração de torque.
- O inventário bibliográfico marca LEW-II-1988 como localizado_recorte_pendente; o cotejo desta execução comprova somente as páginas e proposições citadas, não auditoria integral do volume.
- Unicidade semântica global não foi declarada.

Arquivos implementados no PR:
- data/question-restorations/manobrabilidade-audit-lote-188.json
- lib/question-restorations.js (import e integração à auditedContentEdits)
- scripts/test-manobrabilidade-audit-lote-188.mjs
- package.json (teste incluído em npm run validate)
- .github/workflows/manobrabilidade-audit-lote-188.yml (workflow independente)

O teste verifica ID, gabarito, taxonomia, localizadores, edição, páginas, serving, facetas de filtros e preservação do estado efetivo de qualidade/quarentena. O workflow independente inclui npm ci, teste específico e build. Ainda não foi retornado resultado do workflow 188; portanto, MAN-3906 está implementada, mas aguarda validação automatizada de integração e build.

## Gates e baseline
- No SHA 50b10c858c104b88ade32acd44b1084ba69be4d6: Full Question Bank Audit SUCCESS; Audit Main Question Banks SUCCESS; PIANC 121 CGE Quarantine SUCCESS; lotes MAN 171, 172, 174–176, 180–184 e 186 SUCCESS; MAN-3903 dedicado SUCCESS.
- CI FAILURE no teste de stems compartilhados: ANV-0001 ativo após correção editorial, mas ausente do runtime; qualidade efetiva ativa e qualidade bruta inativa por answer-leak:stem_answer_overlap. A falha não foi classificada como preexistente porque não foi feita comparação da mesma asserção com main.
- PSCPP Integral Bank Audit FAILURE em taxonomy validation; log lista 3.523 falhas em Arte Naval/AN-C10.
- MAN-3906 dedicado e novo SHA ainda aguardam execução; não homologado.
- Não houve alteração de testes de Arte Naval nem contorno de gates.

## Vercel
- Preview QUEUED para SHA 30bde9161a338e147365390b387ed798c9efcf09, deployment dpl_ARoaRC69XQKceFv9kD3V678cTQtX.
- Production continua associada à main b3db0c3 (verificação READY da main; não inclui este PR).
- Nenhuma correção publicada.

## PRs concorrentes
#404, #411, #417, #419, #420 e #421 continuam OPEN na fotografia consultada; precisam de reconciliação de sobreposições no loader compartilhado. MAN-1646 está no #404. Não integrar até resolver conflitos de serving e gates.

## Próximo lote
Permanecer em Manobrabilidade. Primeiro verificar o workflow MAN-3906 e Preview do head mais recente; depois revisar MAN-3909 (MSC.137(76)/MSC/Circ.1053) e MAN-3912 (Larsson & Raven), e rastrear MAN-B003-13 no caminho de extensão/restauração/runtime. MAN-1664/1665 já foram revisadas no lote 172 e não devem ser reabertas sem mudança de hash.

## Preservações
Nenhuma alteração no banco canônico, banco separado do Simulado PSCPP, dados/histórico de usuários, gabaritos históricos, estados de atividade ou quarentena; nenhuma questão reativada. Neon não utilizado.
