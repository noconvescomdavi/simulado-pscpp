# PSCPP — Auditoria banco a banco — Execução 62
Data: 27/12/2026
Banco ativo: Manobrabilidade
Estado: MAN-1784 corrigida na branch; validação CI/Vercel pendente; sem merge/produção.

## Reconciliação
- Main confirmada pela deployment Production: `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Banco canônico: `data/questions/manobrabilidade.json`; blob `7d91a960b5901e1595e723d0382ddd3693616a62`; 4.089 registros.
- Catálogo main: `data/study/bibliography.js`; blob `e5ab2901f77987859aa4148b8b08189a508e7472`.
- Loader main: `lib/question-restorations.js`, blob `a337a1ae264aec158c7e7926e7f331070b40e4a4`; não contém as restaurações de MAN-1782/1783/1784.
- Branch de auditoria: `audit/manobrabilidade-1741-1743-fontes-20261224`.
- PR #432 permanece OPEN/DRAFT; PRs #433–#435 também abertos.
- A Biblioteca foi listada em `/PSCPP_Auditoria/Checkpoints`; não há checkpoint com o prefixo `PSCPP_Auditoria_Banco_a_Banco`. A execução 61 estava commitada no GitHub, não na pasta da Biblioteca.

## Revisão individual — MAN-1784
- Registro canônico: módulo 3, tópico 3.28 “Estol do leme”, dificuldade Difícil, estilo Conceitual, gabarito D.
- Defeito: enunciado e distratores contêm texto genérico repetido (“discussão de segurança antes de uma manobra em baixa velocidade”), tornando a questão editorialmente artificial e sem delimitação técnica adequada.
- Fonte primária: Lewis (ed.), *Principles of Naval Architecture*, Volume III, Second Revision; Chapter IX, §14.2 “Flow Around a Ship's Rudder”, páginas impressas 293–294, PDF 302–303. PDF da Biblioteca lido diretamente nas páginas 302–303.
- Evidência: §14.2 define estol como descontinuidade mais ou menos abrupta na curva sustentação versus ângulo de ataque; a separação avança ao longo da corda; no ângulo crítico a sustentação/força normal deixa de crescer abruptamente e passa a diminuir.
- Gabarito D mantido. Alternativas A, B, C e E foram reconstruídas como distratores que contradizem essa definição.
- Fonte no override: Chapter IX §14.2, pp.293–294 (PDF pp.302–303).
- Unicidade: D é a única alternativa compatível com a definição e a sequência física descritas no trecho.
- Busca semântica global de duplicidades não concluída; não se certifica ausência de duplicata semântica.
- Identidade, módulo, tópico, taxonomia, tracking e estados de atividade copiados do registro canônico sem alteração.

## Correção de catálogo — Lewis PNA III
- Catálogo main e branch registravam Chapter IX §14 “Hydrodynamics of Control Surfaces” em pp.300–324.
- Leitura direta do PDF na página PDF 300 mostrou que a Section 14 começa na página impressa 291, com §14.1. §14.2 está na p.293. Portanto o início 300 excluía indevidamente as páginas iniciais da própria Section 14.
- Corrigido na branch para pp.291–324. O limite final 324 foi mantido.
- A fonte da edição é o PDF cujo nome indica 1988; o registro bibliográfico PSCPP/inventário identifica copyright 1989. Divergência de metadado preservada, sem inventar equivalência editorial.

## Implementação
- Novo override: `data/question-restorations/manobrabilidade-auditoria-man1784.json`.
- Loader: `lib/question-restorations.js`, importa e agrega MAN-1784 em `auditedContentEdits.manobrabilidade`.
- Teste: `scripts/test-manobrabilidade-1784.mjs`, verifica ID/gabarito, cinco alternativas, preservação de campos/taxonomia/tracking/atividade, serving e filtros.
- Workflow `.github/workflows/manobrabilidade-1782.yml` ampliado para executar testes MAN-1782, MAN-1783 e MAN-1784.
- Catálogo `data/study/bibliography.js` corrigido de pageStart 300 para 291.
- Banco canônico não foi alterado.

## SHAs
- Branch antes desta execução: checkpoint 61 `da1cd51e2a3f7a785c851c779c298648a12478d9`.
- Pack MAN-1784 commit: `67d73d1debaa1b5120c62ac6fed748e8918b58f3`.
- Loader commit: `fa65d378a32ceb5602bf7485f3e611c000a0b1c9`.
- Teste commit: `9e9d137bc33d3f29fa81f2202c966501358e5285`.
- Workflow commit: `7286d50de62264a599dd2810db018842b7f911d2`.
- Catálogo commit: `56ab72b3bea5cf25067479a3ae91a0b47a3cc681`.
- SHA de referência do último commit desta execução: `56ab72b3bea5cf25067479a3ae91a0b47a3cc681`.

## Testes e deploy
- No SHA anterior `da1cd51`: workflow MAN-1782/1783 SUCCESS; Audit Main Question Banks SUCCESS; Full Question Bank Audit SUCCESS; CI FAILURE; PSCPP Integral Bank Audit FAILURE. O status Vercel ainda estava pendente naquele commit.
- Após os commits de MAN-1784, novo workflow `Manobrabilidade MAN-1782, MAN-1783 e MAN-1784` foi iniciado; no primeiro snapshot estava IN_PROGRESS. CI também IN_PROGRESS; demais gates QUEUED. Nenhum resultado final ainda.
- Preview de checkpoint 61 `da1cd51` está READY, porém checksConclusion=failed. Isso não aprova o conteúdo nem o substitui em Production.
- Production permanece READY no SHA main `ed166b3cab90597c527b286c8fe526d873f1260d`; nenhuma correção deste PR está publicada.

## Pendências e próximo lote
1. Aguardar Actions do novo HEAD `56ab72b`; investigar falhas, comparar com baseline e corrigir regressões comprovadas.
2. Confirmar Preview READY do SHA exato ou descendente e checks bem-sucedidos.
3. Manter PR #432 draft até gates/proteções aprovarem; não integrar enquanto houver falhas globais.
4. Próximo ID: MAN-1785, sem saltar dependências documentais anteriores MAN-1781 (§17.9 fora do recorte autorizado) e MAN-3915 (fonte Larsson & Raven pendente).
5. Não iniciar Navegação em Águas Restritas antes de concluir Manobrabilidade.

## Preservações
Nenhum dado de aluno, histórico, Neon, estado de quarentena ou banco separado do Simulado PSCPP foi alterado. Nenhuma questão em quarentena foi reativada.
