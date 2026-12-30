# PSCPP — Auditoria Banco a Banco — Execução 56
## Manobrabilidade — revisão individual MAN-1667 (dependência bibliográfica mantida)
Data: 2026-12-27

## 1. Reconciliação
- Repositório: `noconvescomdavi/simulado-pscpp`.
- `main`: `ed166b3cab90597c527b286c8fe526d873f1260d` (ref `refs/heads/main` consultada nesta execução).
- Banco canônico: `data/questions/manobrabilidade.json`; blob SHA `7d91a960b5901e1595e723d0382ddd3693616a62`; 4.089 registros.
- Catálogo: `data/study/bibliography.js`; blob SHA `e5ab2901f77987859aa4148b8b08189a508e7472`.
- Loader da branch de auditoria: `lib/question-restorations.js`; blob SHA `3badcdc414485516678ec6be4ddc81429ca83992`.
- PR #432 OPEN/DRAFT, branch `audit/manobrabilidade-1741-1743-fontes-20261224`, HEAD `1bcffabc6c53b72b8a7cede6a3dddb829fe3abcb`, base main `ed166b3...`.
- PR #433 OPEN/DRAFT trata MAN-1664; PR #434 trata MAN-3916; PR #435 trata MAN-3920. Nenhum merge nesta execução.

## 2. Reconciliação do progresso
- Checkpoint cumulativo mais recente localizado no branch #432: Execução 55 (`reports/audits/PSCPP_Auditoria_Banco_a_Banco_Execucao55_Manobrabilidade_20261227.md`, blob SHA `a3f67991e3efb3ec502fffbadd019da975268b0c`).
- Execução 55 registra MAN-1665 e MAN-1668 corrigidas; MAN-1664 e MAN-1667 pendentes naquele lote.
- PR #433 desde então contém correção individual de MAN-1664, com fonte Lewis PNA II §10.6, páginas impressas 230–231/PDF 239–240, gabarito D preservado. Seu gate dedicado terminou SUCCESS; CI e PSCPP Integral Bank Audit terminaram FAILURE; Audit Main e Full Question Bank Audit SUCCESS.
- MAN-1667 permanece sem override no pack `data/question-restorations/manobrabilidade-auditoria-man1665-1668.json` (blob `88f1686f205214633d5f19e01b3f45115ab2fe71`), que contém somente MAN-1665 e MAN-1668.

## 3. Revisão individual de MAN-1667
Registro canônico consultado diretamente em `data/questions/manobrabilidade.json`:
- ID MAN-1667; gabarito B.
- Enunciado atual é um template genérico de “nota técnica para uma prova de aceitação”.
- Alternativa B afirma genericamente que eficiência propulsiva depende do desempenho do propulsor e das interações entre casco e propulsor.
- As demais alternativas são absolutas ou conceitualmente inadequadas (100%, independência do ponto de operação, dependência apenas do diâmetro, aumento necessário com cavitação).
- Fonte declarada: Lewis, PNA Volume II, 2nd Revision, 1988, Chapter VI — Propulsion, Sections 1, 2, 4, 6, 7 e 10; taxonomy/tracking apontam para `pna-v2::ch6-s1` (Powering of Ships, pp.136–139).

### Fonte primária consultada
PDF da Biblioteca: `Lewis E.V. Principles of Naval Architecture Second Revision. Volume II, 1988.pdf`, file ID `file_00000000ef94820e8f9ae0718efd9071`.
- Páginas PDF 145–148, impressas 136–139, lidas e renderizadas.
- PDF p.149, impressa p.140, também lida: a obra apresenta a eficiência global do propulsor pela relação `η₀ = TV/(2πnQ)` e relaciona a eficiência de elemento de pá ao avanço, torque e velocidade de rotação.
- O conteúdo efetivamente lido na faixa impressa 136–139 inclui forças e desempenho de seção de pá, geometria e velocidade relativa; o catálogo do PSCPP registra Section 1 em pp.136–139 e Section 2 em pp.140–151.
- A fórmula de eficiência localizada em p.140 aparece no desenvolvimento de teoria do propulsor/elemento de pá; não é suficiente, isoladamente, para validar a frase genérica de MAN-1667 sobre eficiência propulsiva global e interação casco–propulsor.
- A seção 4 do catálogo (pp.154–162) cobre interação casco–propulsor, mas a leitura desta execução não cotejou integralmente §§4.1–4.6 para estabelecer a combinação de fatores descrita na alternativa B.

### Decisão
MAN-1667 **permanece pendente e não homologada**. Não foi feita correção no texto, gabarito, taxonomia ou serving. A revisão comprovou que a fonte e a taxonomia declaradas são excessivamente amplas/desalinhadas com a proposição genérica, mas não estabeleceu ainda um enunciado técnico substituto com localizador primário suficiente e resposta única demonstrada. O gabarito B permanece provisório, não validado.

## 4. Testes, PR e deploy
- Não houve mudança de código nesta execução; portanto, não foi disparado novo gate para MAN-1667.
- No HEAD `1bcffabc...` do PR #432: gates dedicados MAN-1777–1780, MAN-1741–1776, MAN-1665/1668 e MAN-1338/1392/1446 SUCCESS; Audit Main Question Banks SUCCESS; Full Question Bank Audit SUCCESS; CI FAILURE; PSCPP Integral Bank Audit FAILURE.
- PR #433: gate MAN-1664 SUCCESS; CI FAILURE; PSCPP Integral Bank Audit FAILURE; Audit Main e Full Audit SUCCESS.
- PRs #432–#435 permanecem OPEN/DRAFT; sem merge.
- Vercel Preview do SHA `1bcffabc...`: READY (`dpl_EqK1ZbeFxa6QCTbysrdUYyTW6bXn`), ambiente Preview (`target:null`).
- Production: READY somente para main SHA `ed166b3...` (`dpl_D8raSBukkJzgsTe3TZXR3vEHoixc`). Nenhuma correção dos PRs #432–#435 está publicada em produção.

## 5. Biblioteca e cópia durável
- Busca na Biblioteca pelo prefixo `PSCPP_Auditoria_Banco_a_Banco` não encontrou checkpoint correspondente recente; resultados retornaram materiais de auditoria antigos sem o prefixo exigido.
- Este documento é a Execução 56. Upload para a Biblioteca será tentado nesta execução; se falhar, o erro será registrado sem apagar arquivos existentes.
- Cópia no GitHub será gravada em `reports/audits/PSCPP_Auditoria_Banco_a_Banco_Execucao56_Manobrabilidade_20261227.md` no branch #432.

## 6. Próximo lote
Permanecer em Manobrabilidade. Concluir cotejo individual de MAN-1667 com Lewis PNA II §§1.4, 2.5 e 4.4–4.6 (conforme aplicável), páginas e equações exatas; decidir se a questão deve testar eficiência do propulsor em água aberta, eficiência rotativa relativa, eficiência do casco ou coeficiente propulsivo global. Só então reconstruir enunciado, cinco alternativas, justificativa, taxonomia e tracking, preservando o ID e o gabarito se tecnicamente defensável.

Depois de MAN-1667, continuar as pendências documentadas de Manobrabilidade e reconciliar PRs concorrentes. Não iniciar Navegação em Águas Restritas antes de concluir e publicar Manobrabilidade.

Nenhum dado de aluno, histórico, active/status/quarantine, banco separado do Simulado PSCPP ou dado Neon foi alterado. Nenhuma questão em quarentena foi reativada.
