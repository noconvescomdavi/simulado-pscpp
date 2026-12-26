# PSCPP — Auditoria banco a banco — Execução 43

Data: 2026-12-26
Banco: Manobrabilidade
ID revisado e corrigido: MAN-1775
Main: ed166b3cab90597c527b286c8fe526d873f1260d
Banco canônico: data/questions/manobrabilidade.json
Blob SHA: 7d91a960b5901e1595e723d0382ddd3693616a62
PR: #432 (OPEN/DRAFT; não merged)
Branch: audit/manobrabilidade-1741-1743-fontes-20261224
Head antes deste checkpoint: 258daae4fc318f91b1d72d0e4c1be4b2846adb37

MAN-1775: gabarito E preservado; enunciado e alternativas reconstruídos para testar a decomposição da eficiência quase-propulsiva segundo Lewis, PNA Vol. II, Chapter VI §4.6–4.7, página impressa 153/PDF 162, Eq. (39). A fonte define eficiência quase-propulsiva como produto de eficiência do casco, eficiência rotativa relativa e eficiência do propulsor em água aberta. Catálogo pna-v2 já existia. Taxonomia chapter_id corrigida para pna-v2::ch6-s4. Override conectado ao serving; teste e workflow dedicados atualizados até MAN-1775.

Varredura do banco canônico: 49 registros com topic exatamente “Eficiência propulsiva”; busca textual expandida encontrou 52 ocorrências com variações em tags/explicações. Identificada família de formulações genéricas e distratores fracos. Só MAN-1775 corrigida nesta rodada; demais itens da família continuam pendentes de revisão individual. MAN-1773 e MAN-1774 mantidas distintas (interação geral e fração de dedução de empuxo).

Commits: pack 3a6ce115a7729026659958d9e4c78a2685e095ab; loader 78417150e5caf6fffe299ae2bfb9804b43266d36; test 04990e0f0fe832283beed60ea570711e8788af7b e 258daae4fc318f91b1d72d0e4c1be4b2846adb37; workflow da1b3c409542b667c33c962858d78e0eac216080 e a52752e6efa01c7862c14b01f330fddc8a57f667.

Testes: gate final SHA 258daae4 ainda QUEUED; runs anteriores em andamento. Nenhum SUCCESS novo declarado. Preview Vercel SHA 258daae4 QUEUED (dpl_AoZ5kotDqxLGTsaR7s22tDMte9eU). Production READY somente para main SHA ed166b3; correções não publicadas.

Pendências: confirmar gates/Preview; MAN-1759 fonte primária autorizada; MAN-1744 inspeção visual; MAN-1754 sobreposição; MAN-1770 possível duplicidade; família de Eficiência propulsiva (demais itens); reconciliar PRs concorrentes e descrição stale do PR #432 antes do merge. Não avançar para NAR até concluir Manobrabilidade.

Banco canônico, dados de usuários, histórico, estados de atividade/quarentena, banco separado do Simulado PSCPP e Neon não alterados. Fórmula (39) confirmada no texto extraído da página; imagem da página não retornou bloco visual utilizável.
