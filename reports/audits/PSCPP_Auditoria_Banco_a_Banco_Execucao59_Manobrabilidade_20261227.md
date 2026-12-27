# PSCPP_Auditoria_Banco_a_Banco — execução 59 — Manobrabilidade
Data: 2026-12-27

## Reconciliação
- Main: ed166b3cab90597c527b286c8fe526d873f1260d
- Banco: data/questions/manobrabilidade.json; blob 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros.
- Catálogo: data/study/bibliography.js; blob e5ab2901f77987859aa4148b8b08189a508e7472.
- Loader main: lib/question-restorations.js; blob a337a1ae264aec158c7e7926e7f331070b40e4a4.
- Loader branch PR #432: blob 3badcdc414485516678ec6be4ddc81429ca83992.

## MAN-1782 — revisão individual
- Gabarito canônico B; tema leme compensado.
- Fonte primária: Lewis, Principles of Naval Architecture, Volume III, Second Revision / third edition, copyright 1989, Chapter IX §14.7, Influence of Fixed Structure and Flapped Control Surfaces. O nome do PDF contém 1988, mas o inventário vigente identifica copyright interno 1989.
- PDF original da Biblioteca: página impressa 310 / PDF p.319 afirma que a parte móvel incorpora área de compensação à vante da linha de centro da madre para reduzir o torque. Figura 143, página impressa 309 / PDF p.318, mostra lemes balanceados e semibalanceados.
- Conclusão: alternativa B é sustentada e única entre as opções atuais; gabarito preservado.
- Defeito editorial: contexto de discussão de segurança antes de uma manobra em baixa velocidade é artificial; distratores são simplistas. Recomenda-se reconstruir o enunciado e alternativas distinguindo área de compensação, eixo da madre, torque hidrodinâmico e suporte estrutural.
- Status: revisão técnica concluída; override editorial e teste ainda não implementados. Nenhum código alterado nesta execução.

## MAN-1781 — dependência bibliográfica
Lewis PNA III §17.9 (printed pp.401–403 / PDF pp.410–412) sustenta o efeito da race do propulsor sobre velocidade e forças no leme. Porém, o inventário PSCPP_INVENTARIO_FONTES_20261019.csv autoriza para LEW-III-1989 somente Chapter IX §§1,3,4,5,6,10,12,13,14. §17.9 está fora do recorte; obra consta como localizado_recorte_pendente. Gabarito A continua provisório. Não alterar sem ampliação formal do recorte ou fonte autorizada alternativa.

## Outros IDs e PRs
- MAN-1664 e MAN-1667 corrigidas no PR #433; D e B preservados. MAN-1667 usa §1.4 p.130/PDF 139 e conferência cruzada §4.7 p.153/PDF 162. Catálogo PNA II Sections 1–4 corrigido.
- MAN-3915 continua sem PDF primário Larsson & Raven (2010), Drive ID 13HdSKrNRXnV7T2tuKRleVVt7VTYmY7iZ; gabarito A não homologado.
- MAN-3916 no PR #434; MAN-3920 no PR #435, preservando active:false.
- PRs #432/#433/#434/#435 continuam abertos; sem merge.
- HEAD PR #433 5ad491ca81751223e7bf77477cefc36e6062c609: Audit Main SUCCESS; Full Audit SUCCESS; gate MAN-1664 SUCCESS; CI FAILURE; PSCPP Integral Bank Audit FAILURE (dívida de Arte Naval fora deste lote).
- Vercel Preview READY para 5ad491ca (dpl_9bmY92tGbAdEya9CKRRng81DL5KT). Production permanece no SHA main ed166b3; sem publicação das correções.

## Biblioteca e próximo lote
Busca do prefixo na Biblioteca sem resultados; listagem de /PSCPP_Auditoria/Checkpoints mostra apenas checkpoints antigos. Upload da execução 59 recusado com library_storage_limit_exceeded. Checkpoint durável commitado no PR #432 e comentário publicado. Próximo lote: implementar override e teste de MAN-1782; resolver autorização de §17.9 para MAN-1781; manter Manobrabilidade ativa até concluir e publicar o banco.

Nenhum dado de aluno, histórico, Neon, estado de atividade/quarentena ou banco separado do Simulado PSCPP foi alterado.
