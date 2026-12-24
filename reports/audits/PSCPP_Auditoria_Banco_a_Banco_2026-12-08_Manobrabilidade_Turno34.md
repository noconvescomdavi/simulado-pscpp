# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — Turno 34

Data: 2026-12-08
Banco em execução: Manobrabilidade
Baseline main: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
Banco canônico: data/questions/manobrabilidade.json
Blob canônico: 7d91a960b5901e1595e723d0382ddd3693616a62
Registros canônicos: 4.089
Bibliografia vigente: data/study/bibliography.js — e5ab2901f77987859aa4148b8b08189a508e7472
Catálogo consultado: lib/question-banks.js — 572238a1deef060fb28d64caab44bb827b017cfd
Taxonomia consultada: lib/question-taxonomy.js — 3cec7318366e1f3c521cd6dd52a1c98f1ef984af
Loader baseline: lib/question-restorations.js — a337a1ae264aec158c7e7926e7f331070b40e4a4

## Lote individual concluído: MAN-1117

Fonte primária lida visualmente: Larsson & Raven, Ship Resistance and Flow (2010), arquivo da Biblioteca LARSSON C. Ship resistance and flow..pdf, library_file_id libfile_95cb7b83c88881918c6b19329b66c55d.

- §8.2.1, páginas impressas 99–100 (PDF 119–120): modelo conectado ao carro de reboque/dinamômetro, ensaio em velocidade constante, registro da velocidade e força de resistência, corridas em diferentes velocidades por condição de deslocamento/trim.
- §8.4.2, páginas impressas 105–106 (PDF 125–126): esteira nominal medida no plano do propulsor com o modelo sem hélice; distingue-se do campo com propulsor operando e informa sobre influxo e risco de cavitação.

Defeito: questão pedia INCORRETA. A alternativa B chamava a esteira nominal de pressão atmosférica (falsa); C e E repetiam semanticamente a afirmação verdadeira de que ensaio de resistência estima componentes por força de reboque do modelo. A reconstrução elimina a alternativa redundante, substitui B por uma proposição verdadeira não redundante e deixa E como única incorreta (ensaio convencional exclusivamente autopropelido, contradito por §8.2.1).

Estado: corrigida na restauração individual, não no banco canônico.
ID: MAN-1117 preservado.
Gabarito: B → E após reconstrução do item.
Módulo, topic, topic_code (quando presente), taxonomia/chapter_id e estado de atividade preservados.
Restauração: data/question-restorations/manobrabilidade-fontes-lote-139.json
Blob da restauração: 5710ab6619b9a794c88ed045a30a479b66bb1af2
Loader: import manFontesLote139 e inclusão em auditedContentEdits.manobrabilidade.
Blob do loader na branch: 7059879b745a273dcb5f13be051b7870cb7c3557

## Validação executada
- JSON parse: passou.
- ID e cinco chaves A–E: passaram.
- Textos das alternativas distintos: passou.
- Gabarito E existente: passou.
- Única alternativa incorreta: conferência manual contra §§8.2.1 e 8.4.2.
- Import e inclusão no mapa do loader: confirmados.
- Compare main...branch: ahead 2, behind 0; apenas os dois arquivos acima.
- CI: 48021075075 — IN_PROGRESS.
- Full Question Bank Audit: 48021075162 — IN_PROGRESS.
- Audit Main Question Banks: 48021075170 — IN_PROGRESS.
- Testes autenticados de runtime/filtros/conteúdo servido ainda pendentes.

## PR e deploy
PR #408: https://github.com/noconvescomdavi/simulado-pscpp/pull/408
OPEN, DRAFT; head b5f8446ad5461b20f8ed173f432435c90f53e430; não merged.
PRs anteriores concorrentes: #402, #406, #407; continuam abertos, portanto não integrar em main sem reconciliação.
Produção Vercel consultada: READY para main b3db0c3ddda46c7deb87ae239a0ef33f848c8341 (deployment dpl_HkzNv6SxobosrpxCDTcK6Y57fgfX). A correção MAN-1117 ainda não está publicada.
Preview deste PR: aguardar deployments automáticos.

## Outros IDs
MAN-1114: revisão ainda pendente de citação precisa; §3.3.2 é candidato de similitude, exige cotejo integral.
MAN-1115: revisão ainda pendente; localização no capítulo 6 precisa ser individualizada.
MAN-1116: revisão parcial anterior; precisa cotejo integral e rastreabilidade de página.
MAN-1118: revisão ainda pendente; verificar escopo de §8.2.1.
MAN-1119–1123: fontes Lewis PNA II; revisão individual não concluída.
MAN-1094: dependência de fonte/localizador autorizado.
MAN-1095–1110: estados e revisões anteriores preservados; homologação funcional e reconciliação das restaurações anteriores continuam pendentes.

## Checkpoint Biblioteca
Busca na Biblioteca por prefixo PSCPP_Auditoria_Banco_a_Banco não retornou checkpoint mais recente desta sequência; resultados encontrados eram arquivos históricos de outros blocos e auditorias. A cópia nesta rodada ainda não foi gravada na Biblioteca. Não declarar upload concluído.

## Integridade
Nenhuma alteração em data/questions/manobrabilidade.json.
Nenhuma alteração no banco separado do Simulado PSCPP.
Nenhum dado de usuário, histórico, tentativa ou estado de atividade alterado.
Nenhuma questão em quarentena reativada.
Neon não utilizado.

## Próximo lote
Permanecer em Manobrabilidade. Acompanhar os três workflows do PR #408; revisar MAN-1114–1116 e MAN-1118–1123 individualmente com as fontes primárias; reconciliar #402/#406/#407/#408; validar loader, catálogo, filtros e conteúdo autenticado. Não avançar para Navegação em Águas Restritas antes de concluir Manobrabilidade.
