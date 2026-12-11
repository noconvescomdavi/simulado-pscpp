# PSCPP_Auditoria_Banco_a_Banco — execução 42
## Banco: Manobrabilidade
Data: 11/12/2026

## Reconciliação
- Main lida diretamente: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Banco canônico: `data/questions/manobrabilidade.json`; blob `7d91a960b5901e1595e723d0382ddd3693616a62`; 4.089 registros.
- Serving: `lib/question-banks-source.js`; restaurações: `lib/question-restorations.js`; filtros: `lib/question-filters.js`.
- PR #422, branch `audit/manobrabilidade-1634-1643`; novo lote 145 registrado e conectado ao mapa de restaurações.
- Banco canônico e banco separado do Simulado PSCPP não foram modificados.

## Revisão individual e correções do lote 145
Fonte primária: Lewis, Edward V., *Principles of Naval Architecture*, Second Revision, Volume II (1988), arquivo da Biblioteca `file_00000000ef94820e8f9ae0718efd9071`. As páginas foram lidas nesta execução.

| ID | Chave canônica | Defeito concreto | Correção implementada | Localizador verificado |
|---|---:|---|---|---|
| MAN-1659 | D | Enunciado, cinco alternativas e justificativa repetiam molde artificial; a alternativa correta era genérica e não delimitava como se obtém T. | Enunciado agora pergunta qual grandeza resulta da integração das componentes axiais; distratores separam torque, potência, velocidade, empuxo e momento de leme. Justificativa distingue dT/dr de dQ/dr. | Chapter VI §2, pp. impressas 139–141 (integração de dT/dr e dQ/dr para obter T e Q). |
| MAN-1660 | E | Mesmo molde; justificativa não distinguia torque de empuxo, potência e passo. | Enunciado agora delimita o cálculo do torque total; alternativas distinguem momento tangencial, empuxo axial, potência, passo e pressão no casco. Justificativa explica a integração dos momentos elementares. | Chapter VI §2, pp. impressas 139–141. |
| MAN-1661 | A | Mesmo molde e confusão potencial entre passo geométrico e avanço real. | Enunciado agora define passo P por revolução; distratores distinguem raio, avanço real, distância circunferencial e ângulo. Justificativa separa geometria helicoidal de escorregamento. | Chapter VI §6, §§6.1–6.3, pp. impressas 164–166. |
| MAN-1663 | C | Mesmo molde; explicação não explicitava limiar de pressão nem separava início de cavitação dos danos posteriores. | Enunciado agora pergunta pela condição física de início; distratores distinguem pressão atmosférica, eixo parado, igualdade de pressão e turbulência. Justificativa separa formação de cavidades no limiar de pressão de vapor e efeitos posteriores de colapso. | Chapter VI §7.1, pp. 172–173; §§7.6–7.7, pp. 180–181. |

**Gabaritos preservados:** D, E, A e C. IDs, módulos, topic_code, topic_id, obra e estado de atividade preservados. Nenhuma questão foi reativada manualmente.

### MAN-1662 — dependência explícita
- Gabarito B e conteúdo canônico preservados.
- A formulação aponta para J = V_A/(nD), mas a evidência textual mais direta já identificada está na Section 3.1.
- A bibliografia PSCPP consultada para este recorte autoriza Chapter VI Sections 1, 2, 4, 6, 7 e 10; não foi demonstrada autorização da Section 3.
- Não corrigi nem homologuei MAN-1662. Próxima ação: localizar fonte permitida na Section 2 ou obter atualização formal da bibliografia/catálogo para Section 3.

## Implementação
- Novo pack: `data/question-restorations/manobrabilidade-audit-lote-145.json`.
- Loader: `lib/question-restorations.js`, importado e adicionado à coleção `auditedContentEdits.manobrabilidade`.
- Teste: `scripts/test-manobrabilidade-audit-lote-140.mjs`, ampliado de 24 para 28 IDs; verifica coleção servida, IDs/gabaritos, proveniência, obra/capítulo, facetas, filtros, unicidade das cinco opções, estado de atividade e duplicidade exata.
- Commits sequenciais: pack `195510e2e1790b509236b302ed4e4384c2d84cad`; loader `a6c784abe37874cca263e6c281ae68822977f7ba`; teste `1f0b61544ba323689415a31bf607e8248bb39400`.
- SHA final desta execução: `1f0b61544ba323689415a31bf607e8248bb39400`.

## Testes e gates
- O teste local não foi executado neste ambiente; a alteração do teste foi enviada à branch e depende do GitHub Actions para execução.
- A última execução conhecida do head anterior `7c1056b...`: Audit Main Question Banks SUCCESS; Full Question Bank Audit SUCCESS; CI FAILURE em ANV-0006; PSCPP Integral Bank Audit FAILURE em validate:taxonomy:arte-naval.
- ANV-0006 foi previamente reproduzido na baseline main; continua sendo gate vermelho, não suprimido.
- A falha taxonômica de Arte Naval está fora do diff de Manobrabilidade e não foi alterada.
- Aguardar workflows para o novo SHA `1f0b615...`; não declarar aprovação técnica antes do resultado.

## PR e deploy
- PR #422 permanece aberto; nenhum merge realizado.
- Preview/Production para o novo SHA ainda não confirmados.
- Production anteriormente READY somente para main `b3db0c3...`; não contém as alterações do PR.

## Biblioteca
- Busca de arquivos pelo prefixo `PSCPP_Auditoria_Banco_a_Banco` não encontrou checkpoint com esse prefixo exato. O relatório foi versionado no repositório; não se afirma upload na Biblioteca.
- Nenhum arquivo existente foi excluído.

## Próxima execução
1. Confirmar Actions e Preview para `1f0b615...`.
2. Corrigir somente eventual falha de runtime introduzida pelo lote 145.
3. Resolver a dependência bibliográfica de MAN-1662.
4. Revisar os próximos IDs de Manobrabilidade; não iniciar Navegação enquanto o banco permanecer pendente.
5. Reconciliar PRs concorrentes por ID antes de integração.
6. Merge apenas com gates/proteções atendidos; confirmar Production READY para o SHA integrado.

## Preservações
Nenhum dado ou histórico de aluno, banco separado do Simulado PSCPP, Neon, registro de quarentena ou política global foi alterado.
