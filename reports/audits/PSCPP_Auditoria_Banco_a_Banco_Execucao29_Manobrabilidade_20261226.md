# PSCPP_Auditoria_Banco_a_Banco — execução 29
Data: 2026-12-26

## Banco único
Manobrabilidade. Lote individual revisado: MAN-1764. Nenhum outro banco foi iniciado.

## Reconciliação da versão
- Main consultada: `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Banco canônico: `data/questions/manobrabilidade.json`; blob `7d91a960b5901e1595e723d0382ddd3693616a62`; 4.089 registros.
- Catálogo vigente na branch: `data/study/bibliography.js`.
- Loader/serving: `lib/question-restorations.js` e `lib/question-banks-source.js`; o override editorial é aplicado pelo mapa `auditedContentEdits`.
- PR #432: OPEN/DRAFT, base main, HEAD de código/documentação `ae4237d89534cc3f21ea225d660292175ec17d77`; mergeable reportado true. Nenhum merge.
- Alterações deste lote: override MAN-1764, loader, catálogo, teste dedicado e filtro de workflow (PR e push).

## MAN-1764 — cotejo individual
**Registro canônico:** localizado no JSON vigente. O item original tinha gabarito D e cinco alternativas, mas enunciado genérico ("discussão de segurança antes de uma manobra em baixa velocidade") sem pertinência com o conceito de camada-limite; alternativas repetiam moldura verbal; fonte ampla "Chapters 1–8".

**Fonte primária:** Larsson & Raven, *Ship Resistance and Flow* (2010), PDF original `LARSSON C. Ship resistance and flow..pdf`, recuperado e lido na Biblioteca.
- Chapter 6 §6.2.1 — *Physical Description of the Boundary Layer*: página impressa 51 / PDF p.70.
- §6.2.2: impressa p.52 / PDF p.71.
- §6.2.3: impressas pp.52–53 / PDF pp.71–72.

**Evidência textual efetivamente lida:** a condição de não deslizamento torna nula a velocidade relativa na interface sólido-fluido; ao afastar-se da superfície, a velocidade aumenta numa região de pequena espessura em relação às dimensões do corpo. Essa camada cobre a superfície e geralmente cresce a jusante. Na aproximação de primeira ordem, a região externa com gradientes de velocidade desprezíveis é tratada como invíscida. §6.2.3 descreve medidas de espessura. As páginas 70–72 foram lidas; a imagem disponível da p.72 foi inspecionada, mas a imagem da p.71 não estava disponível.

**Correção implementada:**
- Enunciado substituído por pergunta direta sobre a definição da camada-limite junto ao casco.
- Cinco alternativas reescritas com proposições distintas; somente D combina posição junto à superfície, pequena espessura relativa, condição de não deslizamento e efeitos viscosos.
- Gabarito D preservado após cotejo; justificativa agora separa camada-limite do escoamento externo.
- Localizador específico e taxonomia de seção adicionados: `larsson-resistance::ch6-s6-2-1`, página impressa 51 / PDF p.70.
- Catálogo atualizado com §6.2.1, pp.51–51.
- Override conectado ao serving; teste dedicado inclui ID, gabarito, alternativas, locator, filtro e preservação dos estados.
- Workflow dedicado atualizado para disparar no novo pack em pull_request e push.

**Sobreposição:** MAN-1758 foi comparada. Ela avalia tensão de cisalhamento, viscosidade efetiva e coeficientes de atrito (Eqs. 6.1–6.3 e 6.7–6.8); MAN-1764 avalia a definição física da camada-limite. Há relação temática, mas tarefas distintas no recorte comparado; não foi identificada duplicidade textual/funcional.

## Arquivos/commits desta execução
- Novo override: `data/question-restorations/manobrabilidade-auditoria-man1764.json` — commit inicial `0787715edace8872b27fe7ceee96d2f601589bd8`.
- Loader: commit `0f97c521a69d301ab91a24c8b0e88baf169c25c4`.
- Catálogo: commit `175d872c972948d1172e566fb9e195db242272e5`.
- Teste: commit `2758a44345eec2eac7197768efbf0774612a1616`.
- Workflow pull_request: commit `9eea8a7858d51ba81413d4d76efd80a528db3074`.
- Workflow push: commit/HEAD `ae4237d89534cc3f21ea225d660292175ec17d77`.

## Preservação
ID MAN-1764, gabarito D, módulo e topic_code preservados. Banco canônico não alterado. Override não escreve `active`, `status`, `validation_status` ou `quarantine_reason`. Nenhum histórico de aluno, Neon ou banco separado do Simulado PSCPP foi alterado.

## Testes e deploy
- Teste atualizado em `scripts/test-manobrabilidade-1741-1743.mjs`; foi incluído no workflow dedicado. Resultado remoto ainda não confirmado nesta gravação; não declarar SUCCESS nem build aprovado antes do run terminar.
- Commit `ae4237d` tem status combinado Vercel pending.
- Preview deployment: `dpl_FGoipNqk23eFaDTtyRHvyoYkfBjC`, estado QUEUED, SHA exato `ae4237d`.
- Production continua READY somente para main `ed166b3cab90597c527b286c8fe526d873f1260d`; a correção não está publicada.
- PR #432 segue OPEN/DRAFT. PRs concorrentes de Manobrabilidade ainda precisam de reconciliação; gates globais de CI/Arte Naval permanecem bloqueios anteriores, sem atribuição automática a este lote.

## Biblioteca e continuidade
- Busca/listagem da Biblioteca por `PSCPP_Auditoria_Banco_a_Banco` não localizou checkpoint correspondente nos resultados consultados; upload deste relatório será tentado separadamente. Não considerar Biblioteca concluída sem confirmação de sucesso.
- Próxima execução: permanecer em Manobrabilidade; identificar o próximo ID efetivamente pendente no canônico e nos overrides; acompanhar Actions e Preview do HEAD atualizado; reconciliar PRs concorrentes antes de merge.
- NAR, Legislação, Meteorologia/Oceanografia, Comunicações e Conhecimentos Gerais ainda não iniciados.
- Revisão residual de Arte Naval após PR #256 permanece para o final; saldo anterior de 1.497 não foi recalculado nesta execução.
