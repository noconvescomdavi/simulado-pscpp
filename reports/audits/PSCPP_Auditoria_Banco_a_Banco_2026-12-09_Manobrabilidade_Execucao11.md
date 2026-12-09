# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 11 — 2026-12-09

## Reconciliação GitHub
- Repositório: noconvescomdavi/simulado-pscpp
- Main usada como baseline: b3db0c3ddda46c7deb87ae239a0ef33f848c8341
- Banco canônico: data/questions/manobrabilidade.json
- Blob canônico na main: 7d91a960b5901e1595e723d0382ddd3693616a62 (4.089 questões)
- Loader na main: lib/question-restorations.js — a337a1ae264aec158c7e7926e7f331070b40e4a4
- A main NÃO importa manobrabilidade-fontes-lote-139.json; esse arquivo não existe na main.
- No HEAD do PR #412, loader 7059879b745a273dcb5f13be051b7870cb7c3557 importa o lote; restauração blob 60d6b79612966bdcd24b69beca28c4de0a59eaf6 contém apenas MAN-951–956.
- PR #412 aberto, draft, head 6a017ac7b2f3c9fb6046371857db32d0c224b7dc. MAN-957–964 não estão no lote 139.
- PR #411 aberto/draft head f616fb73becb984f6bac8db2b45d4ae9a3d66334; PR #410 aberto/draft head 1c1c512f707d64f052a1809500d73e5118cda08b. Ambos concorrentes no loader/Manobrabilidade.
- PR #412 checks no SHA 6a017ac: Full Question Bank Audit SUCCESS; Audit Main Question Banks SUCCESS; CI FAILURE.

## Lote desta execução: MAN-957 (revisão parcial; não homologada)
- Registro lido do banco canônico vigente.
- Gabarito atual: B. A combinação é coerente: I verdadeira (leme compensado tem área de balanceamento à vante do eixo da madre); II falsa (força no leme não é sempre nula com hélice em funcionamento); III verdadeira (força lateral cresce com ângulo até limitações de separação/estol); IV falsa (interação casco-leme não é sempre desprezível).
- Fonte primária localizada na Biblioteca: Lewis, Principles of Naval Architecture, Volume III, Second Revision, 1988 (PDF identificado como Volume III, 1988; registro da questão diz 1989 — divergência bibliográfica).
- Evidência lida: discussão de balanceamento e área móvel à vante da linha central do stock, Volume III, páginas impressas 310–311; descrição de força hidrodinâmica do leme e interação com casco/apêndices, páginas impressas 292–293; separação/estol e efeitos de escoamento em páginas 315–316.
- Defeitos editoriais observados: enunciado usa contextualização repetitiva artificial; justificativa não explica cada assertiva; localizador “selected Sections 1,3,4,5,6,10,12,13,14” é excessivamente amplo; edição 1989 diverge do arquivo-fonte catalogado (1988).
- Decisão: não alterar o banco nesta execução. Resposta B está sustentada em nível conceitual, mas revisão bibliográfica integral, conferência do catálogo pna-v3 e localizadores precisos de força/interação precisam ser concluídos antes de corrigir proveniência e justificativa.
- Nenhuma alteração de conteúdo foi feita; nenhum ID, gabarito, histórico ou estado de atividade foi alterado.

## Vercel
- Preview do PR #412: deployment dpl_D9m6P9jT1sUheSje8vhJMruo6P5c READY para SHA 6a017ac7b2f3c9fb6046371857db32d0c224b7dc.
- Isso é preview de branch, não produção.
- Nenhuma correção desta fila está integrada à main nem comprovadamente publicada em produção.

## Biblioteca
- Busca semântica encontrou checkpoints históricos de Manobrabilidade e o PDF fonte; não confirmou checkpoint cumulativo mais recente com prefixo PSCPP_Auditoria_Banco_a_Banco. Cópia durável nesta execução feita no GitHub; gravação na Biblioteca não confirmada.

## Próximo lote
- Permanecer em Manobrabilidade.
- Concluir cotejo bibliográfico MAN-957: confirmar edição vigente do Volume III no catálogo, mapear páginas impressas e seções exatas para leme compensado, força no leme e interação casco-leme; revisar justificativa e redundância sem alterar gabarito B se confirmado.
- Depois seguir MAN-958–964.
- Não avançar para Navegação em Águas Restritas até concluir Manobrabilidade.
- Não fazer merge enquanto PRs #410–#412 não forem reconciliados e CI/runtime/filtros/build/smoke não estiverem aprovados.
- Banco separado do Simulado PSCPP, dados de usuários, histórico, estados de atividade, Neon e questões em quarentena permaneceram intocados.
