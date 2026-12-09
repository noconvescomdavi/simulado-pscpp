# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 12
Data: 2026-12-09

## Reconciliação da versão vigente
- main: `b3db0c3ddda46c7deb87ae239a0ef33f848c8341`.
- Banco canônico: `data/questions/manobrabilidade.json`, 4.089 registros, blob `7d91a960b5901e1595e723d0382ddd3693616a62`.
- Loader: `lib/question-restorations.js`, blob `a337a1ae264aec158c7e7926e7f331070b40e4a4`; importa os lotes `manobrabilidade-01.json` a `manobrabilidade-05.json`.
- Restauração efetiva: `data/question-restorations/manobrabilidade-05.json`, blob anterior `fb481e920ac5bf678172a4759ca9b6c689f7ae86`, novo blob `fa1a46f4ac91f5b4386540461c126850acb11d0b`.
- Catálogo: `data/study/bibliography.js`, blob `e5ab2901f77987859aa4148b8b08189a508e7472`; `msc137`, capítulo `msc137::annex6`.
- Observação de linhagem: há registro MAN-964 no banco canônico e um override com o mesmo ID na restauração importada pelo loader. A versão efetivamente servida é a restauração; a correção foi feita somente nela.

## Revisão individual MAN-964
- Versão efetiva anterior: questão genérica de diâmetro tático, alternativas A/C/D/E implausíveis e referência ampla a “Annex 6 sections 4-6”.
- Fonte primária: IMO Resolution MSC.137(76), Annex 6, §4.2.4, p. 3 do Annex (PDF USCG: https://navcen.uscg.gov/sites/default/files/pdf/marcomms/imo/msc_resolutions/Resolution%20MSC.137%2876%29.pdf).
- O §4.2.4 define tactical diameter como a distância percorrida pelo ponto médio do navio, desde a ordem de leme até a mudança de rumo de 180°, medida perpendicularmente ao rumo original.
- Correção: enunciado específico; distratores distinguem advance (longitudinal a 90°), transfer (transversal a 90°), track reach (trajetória na parada a ré total) e projeção longitudinal a 180°; resposta única B.
- ID, gabarito B, módulo, topic_code, topic e taxonomia preservados. Apenas enunciado, alternativas, justificativa, localizador e metadado técnico foram alterados na restauração efetiva.

## Implementação
- Branch: `audit/manobrabilidade-man964-msc137-20261209`, criada a partir da main.
- Commit da alteração: `0f5e1bbab17bf58fc67b9da818da9ac0c9f494c2`.
- Arquivo: `data/question-restorations/manobrabilidade-05.json`.
- Novo blob: `fa1a46f4ac91f5b4386540461c126850acb11d0b`.
- Questões no arquivo de restauração: 99; alteração individual apenas MAN-964.

## PR #414 — estado independente
- PR #414 continua OPEN/DRAFT, branch `audit/manobrabilidade-man963-msc137-20261209`.
- Vercel Preview para SHA `e80e424...` e checkpoint SHA `8c842419...` reportados READY; o comentário do Cloudflare Workers para `8c842419...` reportou deployment failed. Não confundir Vercel com Cloudflare.
- Workflows do SHA `8c842419...`: Full Question Bank Audit SUCCESS; Audit Main Question Banks SUCCESS; CI FAILURE.
- Nenhum merge feito; a validação de runtime e os checks obrigatórios continuam pendentes.

## Testes e produção desta execução
- JSON da restauração foi parseado e serializado sem erro; verificação local estrutural apenas.
- PR e workflows específicos serão acompanhados após abertura.
- Nenhuma alegação de runtime/filter validado.
- Produção permanece associada à main SHA `b3db0c3...`; correções de MAN-963/964 ainda não foram integradas.
- Preview Vercel READY de MAN-963 não equivale a produção; deployment Cloudflare separado falhou.

## Pendências
- MAN-951–956 PR #412; MAN-957 cotejo parcial; MAN-958 PR #413; MAN-959–962 revisões anteriores registradas; MAN-963 PR #414; MAN-964 corrigida nesta branch, aguardando PR/checks; MAN-965 em diante pendentes.
- PRs concorrentes #407, #408, #410–#413 precisam de reconciliação e comparação com main; não mesclar em lote sem análise de conflitos.
- Main CI tem falha preexistente relatada relacionada a ANV-0006; verificar logs para confirmar baseline.
- Próxima revisão: MAN-965, mantendo Manobrabilidade como único banco ativo.

Nenhum dado de usuário, histórico, estado de atividade, banco separado do Simulado PSCPP ou questão em quarentena foi alterado. Neon não foi necessário.
