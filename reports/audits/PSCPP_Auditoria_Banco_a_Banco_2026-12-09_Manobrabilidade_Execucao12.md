# PSCPP_Auditoria_Banco_a_Banco — Manobrabilidade — execução 12
Data: 2026-12-09
Status: MAN-958 corrigida em branch/PR; não integrada à main nem publicada em produção.

## Versão vigente e precedência
Repositório: noconvescomdavi/simulado-pscpp
Main/base dos PRs #410–#413: b3db0c3ddda46c7deb87ae239a0ef33f848c8341.
- data/questions/manobrabilidade.json — blob 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 questões; MAN-958 canônica existe com gabarito B.
- lib/question-restorations.js — blob a337a1ae264aec158c7e7926e7f331070b40e4a4.
- data/study/bibliography.js — blob e5ab2901f77987859aa4148b8b08189a508e7472.
O loader importa manobrabilidade-fontes-lote-91..138 em auditedContentEdits; a função applyContentEditorialRestoration aplica auditedContentEdits antes de contentEdits. Foi localizada MAN-958 no lote 132, blob original 4d60ba4247099e58e6b76c8b3069e145d078d2bc. Portanto, o conteúdo efetivo é a versão restaurada do lote 132, não a redação canônica antiga.

## MAN-958 — revisão e correção
ID MAN-958; registro servido pelo lote 132; gabarito B; sequência V–F–V–F.
Fonte primária: Lewis, Principles of Naval Architecture, Second Revision (third edition), Volume III. Folha de rosto: Second Revision; direitos autorais 1989; first printing November 1989 (PDF pp.1–3). Portanto, o ano 1989 está correto; não se deve “corrigir” para 1988 apenas pelo nome do arquivo.
Cotejo individual:
- I verdadeira: §14.2 mostra curvas de força normal versus ângulo de ataque para leme em corrente livre e no jato do propulsor (PDF p.302; página impressa 293).
- II falsa: §14.2 define estol como descontinuidade na curva de sustentação associada ao avanço da separação do escoamento (PDF p.302; impressa 293).
- III verdadeira: §14.4 explica que razão de aspecto finita produz escoamento cruzado entre os lados de alta e baixa pressão, reduzindo sustentação para mesmo ângulo de ataque (PDF pp.307–308; impressas 298–299).
- IV falsa: §14.6 demonstra que proximidade/forma do casco altera a razão de aspecto efetiva e a sustentação do leme conforme a deflexão, sem depender de águas rasas (PDF pp.317–318; impressas 308–309).
Correção aplicada ao arquivo efetivo: edição explicitada como “Second Revision (third edition), 1989”; localizador expandido para §§14.2, 14.4 e 14.6; explicação substituída por justificativa individual I–IV com páginas. ID, cinco alternativas, gabarito B, módulo, topic_code, taxonomia e estado foram preservados.
Blob atualizado: efeaeec2c7f61b019cb12c418ba0681bb7008ac6.
Commit: 4cb3cead9e1c5887a56fb04206a59fd6f347051a.

## Catálogo
Taxonomia `pna-v3::ch9-s14` corresponde à Section 14. Entretanto, a entrada pna-v3 no catálogo usa pageStart 300/pageEnd 324, enquanto as páginas impressas visíveis no PDF para os trechos cotejados são 293, 298–299 e 308–309. A faixa do catálogo requer reconciliação editorial própria; não foi alterada neste PR. A questão não deve ser considerada totalmente homologada no catálogo até essa discrepância ser resolvida.

## PRs de auditoria
- #410 OPEN, não merged, head 1c1c512f707d64f052a1809500d73e5118cda08b.
- #411 OPEN, não merged, head f616fb73becb984f6bac8db2b45d4ae9a3d66334.
- #412 OPEN, não merged, head 6a017ac7b2f3c9fb6046371857db32d0c224b7dc; lote declarado MAN-951–956.
- #413 OPEN · DRAFT, head 4cb3cead9e1c5887a56fb04206a59fd6f347051a; altera somente data/question-restorations/manobrabilidade-fontes-lote-132.json.
PR #256 Arte Naval está merged em dd5de5b5f63cfcd8f0d9090edc55cfd9ac2d98b9. O corpo declara 1.522 questões de Fonseca validadas, e ressalva que mérito dos demais gabaritos ainda requer revisão individual. Recalcular saldo da revisão de Arte Naval na versão vigente continua pendente.

## Testes e deploy
JSON parseado após edição e invariantes de ID/gabarito/alternativas/módulo/taxonomia comparados. GitHub Actions: nenhuma workflow run retornada para SHA 4cb3cead9e1c5887a56fb04206a59fd6f347051a (eventos pull_request e push). Status agregado do commit: Vercel pending.
Preview Vercel: deployment dpl_3AkesrCffdY7aobuWiJ8H9cXAkQg, state BUILDING, SHA correto 4cb3cead9e1c5887a56fb04206a59fd6f347051a. URL de inspeção: https://vercel.com/estibordo/estibordo-pscpp/3AkesrCffdY7aobuWiJ8H9cXAkQg.
Produção permanece READY para main SHA b3db0c3ddda46c7deb87ae239a0ef33f848c8341; nenhum deploy de produção deste PR.
Nenhum merge executado.

## Próximo lote
1. Reconciliar a faixa de páginas pna-v3 no catálogo com a edição/PDF primário.
2. Confirmar carregamento real e filtros do caderno no preview depois de READY.
3. Prosseguir MAN-959 e seguintes; Manobrabilidade continua o único banco ativo.
4. Revisar MAN-951–957 e PRs concorrentes #410–#412 sem presumir correções publicadas.
5. Só iniciar Navegação em Águas Restritas depois de fechar Manobrabilidade.
