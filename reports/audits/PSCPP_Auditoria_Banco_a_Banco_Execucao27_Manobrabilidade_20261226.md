# PSCPP_Auditoria_Banco_a_Banco — execução 27 — Manobrabilidade — 26/12/2026

## Reconciliação da versão vigente
- Repositório: noconvescomdavi/simulado-pscpp.
- Main publicada confirmada pelo deployment Production: `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Banco canônico `data/questions/manobrabilidade.json`: blob `7d91a960b5901e1595e723d0382ddd3693616a62`; 4.089 registros. Leitura direta na main confirmou MAN-1754 original com gabarito D e fonte MSC.1/Circ.1228 — referência não correspondente ao conteúdo.
- Catálogo `data/study/bibliography.js`: blob `e5ab2901f77987859aa4148b8b08189a508e7472`.
- Loader da main `lib/question-restorations.js`: blob `a337a1ae264aec158c7e7926e7f331070b40e4a4`.
- PR #432 OPEN/DRAFT; branch `audit/manobrabilidade-1741-1743-fontes-20261224`; HEAD documental confirmado `05473a600f8dddf44e9dead3c88482b3f154ae8f`; comparação main...HEAD: 122 commits à frente, 0 atrás, base `ed166b3`, não merged.
- PRs/issue de auditoria concorrentes encontrados por busca GitHub: #422, #431, #419 e issues históricas de Manobrabilidade; ainda requerem reconciliação de sobreposição de escopo antes de merge.

## Lote individual — MAN-1754: análise semântica e fonte
- Override atual: `data/question-restorations/manobrabilidade-auditoria-man1754.json`, blob `9e8e1f4ce8940d2c83f84ed69c2a7861405bfdd6`.
- Fonte primária lida na Biblioteca: `A.601(15).pdf`, IMO Resolution A.601(15), Annex, PDF p.5 (página impressa -4-), §§3.1–3.3; leitura de texto e imagem. Files citation: `turn22file0`.
- §3.1: pilot card preenchido pelo comandante, fornece ao prático a condição atual de carga, propulsão, equipamento de manobra e demais equipamentos relevantes; os dados podem ser usados sem ensaios especiais.
- §3.2: wheelhouse poster permanece exposto no passadiço, contém dados gerais e informação detalhada de características de manobra; desempenho real pode diferir por ambiente, casco e carregamento.
- §3.3: manoeuvring booklet fica disponível a bordo, contém detalhes abrangentes e outros dados, inclui a informação do poster; parte dos dados pode ser estimada e parte obtida em provas; pode ser complementado durante a vida do navio.
- O override de MAN-1754 usa corretamente Annex §§3.1–3.3, impressa p.4 / PDF p.5–6 conforme a paginação editorial do arquivo (a página PDF 5 contém a página impressa -4-). O gabarito B corresponde à combinação das três funções e à condição atual do navio.
- A fonte confirma o conteúdo e a unicidade de B: A troca pilot card/poster é falsa; C é falsa porque booklet não se limita a uma única prova; D é falsa porque pilot card registra condição atual; E é falsa porque os três documentos têm funções distintas e complementares.
- A questão original da main tinha enunciado artificial sobre aumento de esforço propulsivo e fonte MSC.1/Circ.1228; isso era desalinhamento material. O override já existente no PR corrige o alinhamento para A.601(15), preservando ID.
- Comparação semântica focada com itens canônicos próximos:
  - MAN-291 cobre somente a enumeração dos três formatos.
  - MAN-292 e MAN-293 cobrem autoria/conteúdo e preenchimento do pilot card.
  - MAN-294 e MAN-295 cobrem exposição e limitações do poster.
  - MAN-296 e MAN-297 cobrem abrangência, atualização e origem dos dados do booklet.
  - MAN-351–353 repetem definições isoladas dos três documentos.
  - MAN-404/405 e diversos itens de assertivas/VF repetem proposições isoladas ou duplicadas.
- Conclusão semântica: há sobreposição temática alta com a família MAN-291–297 e MAN-351–353; contudo, MAN-1754 é uma questão aplicada de síntese que exige selecionar a conduta correta diante de divergência entre a condição de carregamento atual e a condição de referência do poster, integrando os três documentos. Não foi identificada duplicata textual ou equivalência de tarefa com os itens focais examinados. Recomenda-se mantê-la como item integrador, mas catalogar a relação de cobertura e evitar publicar outro item que apenas replique essa combinação.
- Decisão: nenhum novo ajuste de enunciado, alternativa, justificativa ou gabarito foi comprovadamente necessário nesta rodada; não alterar o override. MAN-1754 pode ser considerada individualmente cotejada quanto à fonte, resposta única e distinção funcional, com ressalva de sobreposição temática controlada (não duplicidade exata).
- IDs, gabarito B, taxonomia `a601::s1`, módulo 6 e topic_id preservados. Banco canônico, histórico de aluno e estados de atividade não alterados.

## Testes, PR e produção
- Actions para SHA de código `64daef7ded5fba3b1c19d4e00218f7e5c0ee4c38`: gate dedicado Manobrabilidade MAN-1741–1762 SUCCESS (run 51871894525); Audit Main Question Banks SUCCESS (51871894563); Full Question Bank Audit SUCCESS (51871894500). CI FAILURE (51871894465) e PSCPP Integral Bank Audit FAILURE (51871894444), falhas globais não atribuídas a MAN-1754; a integral mantém problema de taxonomia Arte Naval.
- O SHA `05473a6` é descendente documental do código testado `64daef7`; nenhum código novo foi escrito nesta execução. O gate específico passou no ancestral de código.
- Vercel Preview exato para HEAD documental `05473a6`: READY, deployment `dpl_CJ6u1yFBsKeZ5nULF1qXGAVgzxxQ`, URL https://estibordo-pscpp-krpxh30mp-estibordo.vercel.app.
- Production continua READY apenas para SHA `ed166b3cab90597c527b286c8fe526d873f1260d`, deployment `dpl_D8raSBukkJzgsTe3TZXR3vEHoixc`, domínio https://estibordo-pscpp.vercel.app. Nenhuma correção do PR #432 está publicada em produção.
- PR #432 permanece OPEN/DRAFT; não houve merge nem promoção.

## Checkpoint e pendências
- Biblioteca pesquisada pelo prefixo `PSCPP_Auditoria_Banco_a_Banco`: nenhum checkpoint retornado. A Biblioteca ainda apresenta limitação de armazenamento conhecida (`library_storage_limit_exceeded`); portanto, não declarar upload concluído.
- Próximas pendências em Manobrabilidade: reconciliar PRs concorrentes e verificar cobertura dos IDs do PR #432; MAN-1744 ainda tem inspeção visual opcional das figuras 117–120 se forem usadas como evidência; revisar próximo ID não coberto sem saltar lacunas. MAN-1754 deixa de ser pendência de sobreposição individual, com a ressalva registrada acima.
- Não iniciar Navegação em Águas Restritas enquanto a auditoria e integração de Manobrabilidade não estiverem concluídas.
- Nenhum dado de usuário, histórico, estado de atividade/quarentena, questão em quarentena, banco separado do Simulado PSCPP ou registro Neon foi alterado.
