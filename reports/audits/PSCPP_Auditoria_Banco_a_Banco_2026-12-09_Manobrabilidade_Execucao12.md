# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 12
Data: 2026-12-09
Status: MAN-958 revisada parcialmente; sem alteração de conteúdo nesta rodada.

## Versão vigente
Repositório: noconvescomdavi/simulado-pscpp
Base main: b3db0c3ddda46c7deb87ae239a0ef33f848c8341 (base_sha comum dos PRs #410–#412 consultados).
- data/questions/manobrabilidade.json — blob 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 questões; MAN-958 no banco canônico, gabarito B.
- lib/question-restorations.js — blob a337a1ae264aec158c7e7926e7f331070b40e4a4.
- data/study/bibliography.js — blob e5ab2901f77987859aa4148b8b08189a508e7472.
Loader importa manobrabilidade-01..05 e lotes MSC.137/fontes 01..138. contentEdits abrange fontes 63..90; auditedContentEdits abrange fontes 91..138. MAN-958 não foi localizada nos lotes 133..138 consultados. A varredura de 91..132 não foi concluída; precedência efetiva para MAN-958 permanece não comprovada integralmente.

## MAN-958
ID MAN-958; registro canônico; gabarito B; sequência B = V–F–V–F.
Defeitos confirmados:
1. source.edition declara “2nd Revision, 1989”, mas o PDF primário disponível na Biblioteca está identificado como “Second Revision, Volume III, 1988”.
2. source.locator lista Chapter IX, Sections 1,3,4,5,6,10,12,13,14 sem localizar cada assertiva.
3. explanation apenas repete que B está correta; não justifica individualmente as proposições.
4. Enunciado usa contextualizações artificiais e repetitivas.

Fonte primária lida: Lewis, Principles of Naval Architecture, Volume III, Second Revision, 1988 (PDF da Biblioteca).
- PDF p. 411 / impressa p. 402: texto sobre efeitos do propeller race no leme, força/momento e atraso do stall angle.
- PDF p. 314 / impressa p. 305: efeito de aspect ratio, taper ratio, lift coefficient e stall angle.
- Sumário: Section 14 — Hydrodynamics of Control Surfaces; 14.2 p. 302; 14.4 p. 307; 14.6 p. 317. A correspondência exata da assertiva IV e a paginação completa de todas as proposições não foram fechadas nesta rodada.

Avaliação técnica provisória: I verdadeira; II falsa (stall não é exclusivamente estrutural); III verdadeira; IV falsa (interação casco-leme não ocorre apenas em águas rasas). Gabarito B é coerente, mas não homologado: faltam localizadores individualizados e justificativa demonstrativa. Nenhuma alteração foi feita.

## PRs de auditoria
- #410 OPEN, não merged, head 1c1c512f707d64f052a1809500d73e5118cda08b.
- #411 OPEN, não merged, head f616fb73becb984f6bac8db2b45d4ae9a3d66334.
- #412 OPEN, não merged, head 6a017ac7b2f3c9fb6046371857db32d0c224b7dc; título declara lote MAN-951–956.
Todos apontam base b3db0c3ddda46c7deb87ae239a0ef33f848c8341; nenhum foi integrado nesta execução.
- PR #256 Arte Naval: merged; merge commit dd5de5b5f63cfcd8f0d9090edc55cfd9ac2d98b9. Corpo declara 1.522 questões de Fonseca validadas (não 1.497) e registra mérito dos demais gabaritos pendente.

## Testes e deploy
Nenhum teste novo executado. Nenhum merge ou deploy realizado. Não foi confirmado Vercel READY para os SHAs dos PRs #410–#412 nesta execução. Produção não foi alterada.

## Integridade
Sem alteração no banco, loader, catálogo, Neon, dados de usuários, histórico, estados de atividade ou questões em quarentena.

## Próximo lote
1. Concluir leitura de Lewis para MAN-958, especialmente §§14.2/14.6 e localização do texto sobre propeller race.
2. Confirmar precedência de restaurações de MAN-958 nos lotes 91..132.
3. Corrigir apenas o arquivo efetivamente servido, preservando ID, gabarito e estados.
4. Prosseguir MAN-959; Manobrabilidade continua sendo o banco ativo.
