# PSCPP_Auditoria_Banco_a_Banco — execução 46
Data: 2026-12-26
Banco ativo: Manobrabilidade
PR: https://github.com/noconvescomdavi/simulado-pscpp/pull/432

## Reconciliação
- Main: ed166b3cab90597c527b286c8fe526d873f1260d.
- Banco canônico: data/questions/manobrabilidade.json.
- Blob SHA confirmado na main: 7d91a960b5901e1595e723d0382ddd3693616a62; 4.089 registros (JSON lido e filtrado por ID).
- Serving: lib/question-restorations.js; banco efetivamente servido passa por lib/question-banks-source.js.
- Catálogo bibliográfico: data/study/bibliography.js.
- PR #432: OPEN, DRAFT, mergeable=true; base SHA ed166b3cab90597c527b286c8fe526d873f1260d; head anterior bfe216ee0179d7719214d8880b156dc1564a1764.
- Banco canônico e dados dos alunos não foram alterados.

## MAN-1754 — divergência resolvida por cotejo primário
- Registro canônico main: gabarito D, mas enunciado genérico sobre “informação de manobra a bordo”, com justificativa e referência ampla a MSC.1/Circ.1228 §§1, 3 e 4.2; a referência não sustenta adequadamente o conteúdo específico.
- Override já presente no PR: gabarito B; enunciado aplicado à diferença entre condição de carregamento atual e condição de referência do wheelhouse poster.
- Fonte primária oficial consultada nesta execução: IMO Resolution A.601(15), adotada 19 Nov 1987, emitida 4 Jan 1988, Annex §§1.1–1.2 e §§3.1–3.3, PDF oficial https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.601(15).pdf.
- Evidência direta do PDF:
  - Annex §1.2 (PDF p.3): três formatos — pilot card, wheelhouse poster e manoeuvring booklet.
  - §3.1 (PDF p.4): pilot card preenchido pelo comandante e destinado ao prático; deve descrever condição atual de carregamento, propulsão e equipamento de manobra; dados disponíveis sem novos ensaios especiais.
  - §3.2 (PDF p.4): wheelhouse poster permanentemente exposto; desempenho pode diferir por condições ambientais, casco e carregamento.
  - §3.3 (PDF p.4): booklet disponível a bordo com detalhes abrangentes e outros dados relevantes.
- Conclusão: alternativa B do override é a única que combina corretamente o preenchimento atualizado do pilot card, a função referencial do poster e o booklet abrangente. A, C, D e E contradizem diretamente §§3.1–3.3. Gabarito B homologado para o conteúdo efetivamente servido.
- A divergência não deve ser descrita como “gabarito D corrigido na main”: o JSON canônico permanece D; o override conectado ao serving já substitui a apresentação ao aluno por B. Identidade MAN-1754 preservada.
- Arquivo override: data/question-restorations/manobrabilidade-auditoria-man1754.json; blob SHA 9e8e1f4ce8940d2c83f84ed69c2a7861405bfdd6.
- Loader confirma import e inclusão em auditedContentEdits. Teste dedicado contém expected {id: MAN-1754, answer: B, work: a601, chapter: a601::s1}, verifica o localizador §§3.1–3.3, o cenário de carregamento, alternativa B e distinção literal de MAN-291. O serving é testado pela coleção mergedQuestions.
- Escopo de duplicidade limitado: teste prova não-identidade literal com MAN-291; não é certificação de ausência de sobreposição semântica em todo o banco.

## MAN-1776 e MAN-1775
- MAN-1776: override presente e ligado ao serving; Lewis PNA Vol II (1988), Chapter VI §10.7, p.233/PDF pp.242–243; gabarito A; fonte primária na Biblioteca; correção individual registrada no checkpoint 45.
- MAN-1775: override presente; gabarito E; topic_id e tracking.topic.id alinhados a pna-v2::ch6-s4 no HEAD anterior, conforme checkpoint 45.

## Estado técnico do PR #432
- Head antes deste checkpoint: bfe216ee0179d7719214d8880b156dc1564a1764.
- Arquivos de serving/teste/workflow lidos nesse SHA; pack MAN-1754 conectado, pack MAN-1776 conectado.
- GitHub Actions para bfe216e: Manobrabilidade MAN-1741–1776 SUCCESS; Audit Main Question Banks SUCCESS; Full Question Bank Audit SUCCESS; CI FAILURE; PSCPP Integral Bank Audit FAILURE.
- Combined status: Vercel pending na consulta ao status do commit, mas consulta direta ao deployment retornou READY.
- CI e PSCPP Integral Bank Audit permanecem bloqueios globais; não atribuir automaticamente a Manobrabilidade.
- Vercel Preview deployment dpl_75oEyc16ztB74yA2PBTT8WuwB7X6: READY, git SHA exatamente bfe216ee0179d7719214d8880b156dc1564a1764, projeto estibordo-pscpp. É Preview da branch, não Production.
- Production continua sem confirmação de promoção para esse SHA; não houve merge nem promoção.
- PR continua DRAFT; não converter para ready nem mesclar.

## Pendências restantes de Manobrabilidade
- MAN-1759: cópia primária autorizada da fonte Larsson & Raven para Eq. 5.31 ainda precisa ser confirmada; versão proposta D não homologada definitivamente.
- MAN-1744: inspeção visual de figuras/equações ainda pendente.
- MAN-1770: alerta de duplicidade automática não comprovado por comparação semântica individual.
- Família de eficiência propulsiva: 49 registros na triagem anterior; saldo de revisão individual não foi recalculado nesta execução.
- Reconciliar PRs concorrentes abertos de Manobrabilidade e eventuais sobreposições em loader/testes/workflows.
- Título/descrição histórica do PR e sua matriz de escopo precisam ser atualizados antes de pedir revisão formal; preservar histórico de comentários.

## Próximo lote
Permanecer exclusivamente em Manobrabilidade. Prioridade: MAN-1759 com fonte primária autorizada; em seguida MAN-1744 (figuras) e MAN-1770 (comparação individual). Não iniciar Navegação em Águas Restritas antes de fechar, integrar e publicar Manobrabilidade.

## Preservações
Nenhuma escrita no banco canônico, dados de aluno, histórico, estado de atividade/quarentena, banco separado do Simulado PSCPP ou Neon. Nenhuma questão em quarentena reativada.
