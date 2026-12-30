# PSCPP_Auditoria_Banco_a_Banco — execução 21
Data: 23/12/2026. Banco ativo: Manobrabilidade.
Main: b3db0c3ddda46c7deb87ae239a0ef33f848c8341; banco canônico data/questions/manobrabilidade.json, blob 7d91a960b5901e1595e723d0382ddd3693616a62, 4.089 registros; loader main lib/question-restorations.js, blob a337a1ae264aec158c7e7926e7f331070b40e4a4; catálogo data/study/bibliography.js, blob e5ab2901f77987859aa4148b8b08189a508e7472.

## Fonte primária consultada
Larsson, Lars; Raven, Hoyte C. Ship Resistance and Flow. The Principles of Naval Architecture Series, SNAME, 2010. PDF da Biblioteca: LARSSON C. Ship resistance and flow..pdf; Google Drive ID 13HdSKrNRXnV7T2tuKRleVVt7VTYmY7iZ.
Leitura direta: Chapter 3 §§3.2–3.3.2, páginas impressas 10–12 (PDF 27–29); Chapter 6 §6.2.1, página impressa 51 (PDF 70); Chapter 6 §6.4.4, páginas impressas 60–61 (PDF 79–80).

## Questões corrigidas
| ID | Gabarito | Defeito | Correção concreta | Fonte |
|---|---|---|---|---|
| MAN-1707 | B preservado | Enunciado template e locator “Chapters 1–8”. | Pergunta direta sobre semelhança de superfície livre; alternativas distinguem Fn, Rn, Euler, Weber e velocidade dimensional; justificativa inclui Fn=V/√(gL). | Ch.3 §3.2 Eq.(3.13), §3.3.1, pp.10–12. |
| MAN-1708 | C preservado | Enunciado template e locator amplo. | Explica incompatibilidade entre Fn e Rn em escalas distintas com mesmo fluido; solução prática de manter Fn e corrigir efeitos viscosos. | Ch.3 §§3.3.1–3.3.2, pp.11–12. |
| MAN-1709 | D preservado | Enunciado template e mecanismo de separação não especificado. | Gradiente adverso na popa; alternativa correta descreve desaceleração, desprendimento e escoamento reverso. | Ch.6 §6.4.4, pp.60–61. |
| MAN-1710 | E preservado | Enunciado template e locator amplo; condição de não deslizamento ausente. | Define camada limite por não deslizamento, gradiente de velocidade e espessura pequena. | Ch.6 §6.2.1, p.51. |

## Duplicidade e limites
Candidatos temáticos encontrados: MAN-021, MAN-024, MAN-358, MAN-465, MAN-517, MAN-518, MAN-573, MAN-781, MAN-009, MAN-010 e MAN-516. Comparação integral de enunciados e alternativas ainda pendente; não declarar unicidade global nem aprovação técnica final. IDs, gabaritos, banco canônico, estados de atividade/quarentena e banco separado do Simulado PSCPP preservados.

## PR, testes e produção
Alterações adicionadas ao PR #430, branch audit/manobrabilidade-preservar-atividade-1703-20261222, pack 143 e import no loader, teste dedicado, workflow e este relatório. Os testes e build serão executados pelo GitHub Actions após o push. Não houve merge. CI global ainda registra a falha conhecida ANV-0006; gate integral de Arte Naval permanece independente e inalterado. Produção continua sem prova de conter estas correções.
Próximo lote: MAN-1711 em diante; permanecer em Manobrabilidade.
