# PSCPP — Auditoria banco a banco — Execução 17 — Manobrabilidade
Data: 15/12/2026
Status: lote individual MAN-1689–MAN-1696 revisado; não homologado; sem alteração funcional nesta rodada.

## Reconciliação
- main observada: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
- Banco canônico: data/questions/manobrabilidade.json
- Blob SHA: 7d91a960b5901e1595e723d0382ddd3693616a62
- Registros: 4.089
- Serving: lib/question-banks-source.js
- Restaurações: lib/question-restorations.js
- Filtros: lib/question-filters.js
- PR de auditoria: #422, branch audit/manobrabilidade-1634-1643, OPEN, não integrado.
- O banco canônico em main permaneceu idêntico ao hash acima.

## Fontes primárias consultadas
1. Lewis (ed.), Principles of Naval Architecture, Volume III, Second Revision (1989), Chapter IX:
   - §13.2 Shallow-Water Effects, páginas impressas aproximadas 278–282.
   - §13.3 Effects of Narrow Channels, páginas impressas aproximadas 283–285.
   - §13.4 Interaction Between Two Vessels, páginas impressas aproximadas 286–290.
   - §13.5 Sinkage and Trim, páginas impressas 290 em diante.
   PDF da Biblioteca: Lewis E.V. Principles of Naval Architecture Second Revision. Volume III, 1988.pdf; Google Drive: https://drive.google.com/file/d/1Za6N1Cbbo6v_ZZ-g1UxFWQ82SLsMrOjp/view
   Texto extraído consultado; figuras/equações não foram inspecionadas visualmente.
2. IMO MSC.1/Circ.1228 (2007), Annex §§3.1.1 e 4.2.1, evidência de surf-riding/broaching-to e orientação geral de alterar rumo e/ou velocidade. PDF primário correspondente está na Biblioteca (relatório/proposta do bloco 137 aponta o arquivo de Drive https://drive.google.com/file/d/17AT9hwKHkq0LHbL1hhncqk8ONPArtsLT/view). Nesta execução a referência foi cotejada contra o relatório de extração anterior, não reaberta visualmente página a página.

## Revisão individual por ID

| ID | Tema / gabarito vigente | Cotejo e defeito | Ação |
|---|---|---|---|
| MAN-1689 | Águas rasas / D | Conceito central é compatível com Lewis §13.2, mas enunciado e todas as alternativas repetem “ao preparar uma nota técnica para uma prova de aceitação”; locator genérico lista §§1,3,4,5,6,10,12,13,14 e taxonomy chapter aponta §13.5. | Corrigir enunciado, distratores, explanation e locator para §13.2; não homologar ainda. |
| MAN-1690 | Squat / E | Definição de squat como resultante de sinkage e trim é confirmada por §13.5. Texto templated e locator/taxonomia abrangentes; locator precisa §13.5. | Reconstrução editorial necessária; gabarito E parece compatível com a definição consultada, mas sem homologação independente de alternativas. |
| MAN-1691 | Efeito de banco / A | A proposição sobre força lateral e momento de guinada junto à margem é consistente com o tratamento de canais estreitos em §13.3. Enunciado/alternativas templated; capítulo cadastrado como §13.5. | Corrigir locator para §13.3 e reconstruir alternativas. |
| MAN-1692 | Interação navio-navio / B | Lewis §13.4 documenta forças e momentos variáveis em encontros/ultrapassagens, dependentes das separações longitudinal/transversal, velocidade e posição. Página impressa 288 descreve risco elevado em posições próximas ao través e necessidade de correção de leme. | Corrigir locator para §13.4; reconstrução editorial e teste de resposta única pendentes. |
| MAN-1693 | Canal restrito / C | §13.3 trata confinamento lateral e efeitos de canal; a alternativa C é compatível em termos gerais. Enunciado/alternativas templated e capítulo aponta §13.5. | Corrigir locator para §13.3; reconstrução editorial pendente. |
| MAN-1694 | Folga sob a quilha / D | §13.5 trata squat/sinkage/trim e a necessidade de folga suficiente para evitar contato com o fundo. A relação entre UKC e squat está coerente em termos gerais; não se deve inferir uma margem numérica sem condições do navio/canal. | Especificar referência e limites; locator §13.5; não homologado. |
| MAN-1695 | Surf-riding / E | O mecanismo descrito é consistente com MSC.1/Circ.1228 Annex §3.1.1. Locator atual “Sections 1, 3 and 4.2” é impreciso. Enunciado e distratores têm moldura artificial repetitiva. | Corrigir locator para §3.1.1 (e §4.2.1 somente se a explicação incluir prevenção); reconstrução editorial pendente. |
| MAN-1696 | Broaching-to / A | A guinada súbita associada ao surf-riding em mar de popa/alheta é consistente com MSC.1/Circ.1228 §3.1.1. Locator genérico e texto templated; a resposta deve distinguir descrição do fenômeno de orientação preventiva. | Corrigir locator para §3.1.1; reconstrução editorial e cotejo completo das alternativas pendentes. |

### Conclusão do lote
- 8/8 registros extraídos diretamente do banco main e lidos integralmente.
- 8/8 exibem defeito editorial objetivo: moldura repetitiva sem contexto técnico necessário.
- 6 itens dependem de Lewis Chapter IX §§13.2–13.5; 2 dependem de IMO MSC.1/Circ.1228.
- A taxonomia chapter_id está excessivamente concentrada em pna-v3::ch9-s13; precisa ser individualizada para §13.2, §13.3, §13.4 e §13.5, e para msc1228::s3.
- Não há prova nesta rodada de duplicidade integral; os alertas do relatório de conferência 13.715 são triagem, não confirmação.
- Não foram alterados gabaritos, banco canônico, overrides, catálogo ou estado ativo/quarentena nesta rodada.
- Nenhuma homologação técnica declarada: a revisão de alternativas e unicidade requer reconstrução e segundo cotejo individual; figuras/equações do Lewis e páginas originais da IMO não foram inspecionadas visualmente nesta execução.

## Integridade e separação de bancos
O relatório da Biblioteca “PSCPP_Conferencia_13715_Questoes_Defeitos_e_Alertas” contém alertas SHARED_ID_VERSION_DIVERGENCE entre Cadernos/manobrabilidade e Simulado PSCPP/manobrabilidade. O banco do Simulado PSCPP é separado e NÃO foi alterado. Esses alertas exigem reconciliação de identidade/versão em trabalho próprio, sem propagar automaticamente alterações entre os dois bancos.

## Testes, PR e produção
- Workflows do SHA funcional 68eba575: Manobrabilidade Lote 180 SUCCESS; Full Question Bank Audit SUCCESS; Audit Main Question Banks SUCCESS; PIANC quarantine SUCCESS; CI FAILURE em ANV-0003; PSCPP Integral Bank Audit FAILURE em taxonomia Arte Naval/AN-C10. Esses gates globais permanecem bloqueadores e não foram contornados.
- PR #422 permanece OPEN, sem merge.
- Produção Vercel READY somente para main b3db0c3ddda46c7deb87ae239a0ef33f848c8341. Nenhuma correção do PR está publicada.
- Checkpoint salvo no GitHub; Biblioteca permanece com limite de armazenamento reportado anteriormente (library_storage_limit_exceeded).

## Próximo lote
Permanecer em Manobrabilidade. Reconstruir primeiro MAN-1689 e MAN-1690 em pack de restauração, com locator/taxonomia precisos, teste específico de serving/filtros e preservação de IDs/estados; depois MAN-1691–1694; por último MAN-1695–1696 com reabertura da fonte IMO. Não avançar para Navegação em Águas Restritas até fechar Manobrabilidade.
