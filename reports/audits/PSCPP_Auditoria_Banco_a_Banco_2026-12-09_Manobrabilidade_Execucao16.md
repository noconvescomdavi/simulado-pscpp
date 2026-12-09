# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 16
Data: 2026-12-09

## Estado e proveniência
- Repositório: noconvescomdavi/simulado-pscpp
- Main HEAD: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
- Banco canônico: data/questions/manobrabilidade.json — blob 7d91a960b5901e1595e723d0382ddd3693616a62 — 4.089 registros.
- Loader: lib/question-restorations.js — blob a337a1ae264aec158c7e7926e7f331070b40e4a4.
- Catálogo: data/study/bibliography.js — blob e5ab2901f77987859aa4148b8b08189a508e7472.
- O loader importa manobrabilidade-fontes-lote-133.json e inclui manFontesLote133 em auditedContentEdits.manobrabilidade.
- Restauração servida para MAN-961: data/question-restorations/manobrabilidade-fontes-lote-133.json — blob c9bbf788a3949229413e771ec3068ae5e6c52308.
- O lote 139 do PR #412 não existe na main (404); existe somente na branch do PR, blob 60d6b79612966bdcd24b69beca28c4de0a59eaf6. Portanto MAN-951–956 ainda não estão publicadas por esse lote.

## MAN-961 — revisão individual concluída nesta execução
- Versão servida: restauração lote 133; gabarito B; sequência V-F-V-F.
- Fonte: Bertram, Practical Ship Hydrodynamics, 2ª ed., 2012, cap. 6, §6.4.3, PDF pp. 283–284 (páginas impressas do capítulo 282–283).
- Evidência primária: PracticalShipHydrodynamics.pdf, páginas PDF 283–285. §6.4.3 descreve leme semibalanceado com horn e força transversal em curva de giro aproximadamente metade da de leme spade de mesma área; flap rudder Becker com aba móvel no bordo de fuga e aumento de 60–70% da sustentação máxima; aleta fixa superior melhora yaw checking, mas somente a parte móvel é decisiva para course-changing.
- I verdadeira; II falsa; III verdadeira; IV falsa. Gabarito B é único e coerente.
- A restauração contém justificativa individualizada e localizador específico. ID, módulo, topic_code, taxonomia e estado preservados.
- Decisão: MAN-961 já estava corrigida e servida na main pelo lote 133; nenhuma alteração nova necessária. Não criar PR redundante.

## PRs e CI
- PR #412 OPEN/DRAFT: Auditoria Manobrabilidade — lote 139 (MAN-951–956); restauração ainda fora da main. PR body informa dependências de CI/runtime, loader e filtros.
- PR #413 OPEN/DRAFT: evidência MAN-958; altera lote 132. Não integrado.
- PRs #410 e #411 permanecem concorrentes que alteram loader/restaurações; reconciliar antes de qualquer merge.
- Workflow runs consultados para SHA 6a017ac7b2f3c9fb6046371857db32d0c224b7dc: Full Question Bank Audit SUCCESS; Audit Main Question Banks SUCCESS; CI FAILURE. Isso não equivale a aprovação técnica.

## Produção Vercel
- Projeto estibordo/estibordo-pscpp.
- Último deployment production listado: READY, dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX.
- SHA publicado: b3db0c3ddda46c7deb87ae239a0ef33f848c8341 (main).
- MAN-961 está contida na main publicada. Correções propostas nos PRs #412/#413 não estão publicadas.

## IDs e progresso
- MAN-951–956: correções propostas no PR #412, não publicadas; lote 139 branch-only.
- MAN-957: pendência herdada de cotejo/homologação; não revalidada nesta execução.
- MAN-958: correção bibliográfica/explicação proposta no PR #413, não publicada.
- MAN-959: evidência anterior registrada; não revalidada nesta execução.
- MAN-960: revisão anterior registrada; não revalidada nesta execução.
- MAN-961: conferida tecnicamente nesta execução; já corrigida e servida na main pelo lote 133.
- Próximo lote: MAN-962; identificar restauração prevalente, cotejar fonte primária e catálogo.

## Limitações e invariantes
- Nenhuma alteração de código, banco, loader ou catálogo nesta execução; nenhum novo PR ou merge.
- Não alterados: banco separado do Simulado PSCPP, dados de usuários, histórico, estados de atividade, questões em quarentena ou Neon.
- Saldo pendente de Arte Naval não recalculado nesta execução; a fila ainda não chegou à etapa final.
