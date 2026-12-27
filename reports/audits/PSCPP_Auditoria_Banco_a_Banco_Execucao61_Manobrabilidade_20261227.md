# PSCPP — Auditoria banco a banco — Execução 61
Data: 27/12/2026
Banco ativo: Manobrabilidade
Status: correção individual implementada; validação automatizada pendente; sem merge/produção.

## Reconciliação
- Main lida nesta execução: `ed166b3cab90597c527b286c8fe526d873f1260d`.
- Banco canônico: `data/questions/manobrabilidade.json`, blob `7d91a960b5901e1595e723d0382ddd3693616a62`, 4.089 questões.
- Catálogo: `data/study/bibliography.js`, blob `e5ab2901f77987859aa4148b8b08189a508e7472`.
- Loader da branch: `lib/question-restorations.js`; a branch já importava e servia MAN-1782. A restauração editorial ocorre na camada de serving dos cadernos; o banco canônico e o banco separado do Simulado PSCPP não foram alterados.
- Catálogo vigente inclui PNA III, Chapter IX, Section 14, páginas impressas 300–324, abrangendo §14.6.

## Correções deste lote
### MAN-1783
- Antes: enunciado genérico e artificial sobre “discussão de segurança antes de uma manobra em baixa velocidade”; distratores absolutos e justificativa genérica.
- Depois: pergunta delimitada ao efeito da geometria do casco e da folga variável na razão de aspecto efetiva do leme; cinco alternativas reconstruídas; gabarito C preservado.
- Fonte primária: Lewis, *Principles of Naval Architecture*, Volume III, Chapter IX §14.6, páginas impressas 308–309 / PDF 317–318. PDF original da Biblioteca, páginas 317–318 lidas diretamente.
- Evidência textual: a condição idealizada de ensaio contra groundboard não se reproduz junto ao casco; a folga aumenta com a deflexão porque o casco raramente é plano e normal à madre; a razão de aspecto efetiva diminui com o ângulo e as características de sustentação divergem das obtidas contra groundboard.
- Localizador bibliográfico: `pna-v3::ch9-s14`; catálogo Section 14, pp.300–324.
- Limitação: busca semântica global por duplicatas não concluída; não se certifica unicidade global.

### MAN-1782
- Correção anterior preservada sem alteração: gabarito B, Lewis PNA III §14.7, impressa p.310 / PDF p.319, Fig.143 impressa p.309 / PDF p.318.

## Arquivos alterados na branch
- Novo: `data/question-restorations/manobrabilidade-auditoria-man1783.json`.
- Atualizado: `lib/question-restorations.js`, import e registro no conjunto `manobrabilidade`.
- Novo: `scripts/test-manobrabilidade-1783.mjs`.
- Atualizado: `.github/workflows/manobrabilidade-1782.yml`, agora executa ambos os testes MAN-1782 e MAN-1783.
- Banco canônico não alterado.

## Testes e gates
- Teste de serving/filtros MAN-1783 criado, mas ainda não executado por Actions nesta captura.
- Workflow dedicado expandido para MAN-1782 e MAN-1783; resultado pendente.
- Não declarar aprovação técnica até resultado SUCCESS do workflow e comparação dos gates globais com a baseline.
- PR #432 permanece OPEN/DRAFT; não houve merge.
- CI e PSCPP Integral Bank Audit anteriores apresentavam falhas globais; verificar novamente no novo HEAD e distinguir baseline de regressão.

## Deploy
- Deployment anterior de checkpoint `f8dc574c549d05ee5e7e59bba822431e4cac381f` foi READY em Preview, não Production.
- Não houve publicação em Production nesta execução. Aguardar deployment do HEAD atualizado e confirmar ambiente/SHA; Production atual continua vinculada à main.

## Pendências e próximo lote
1. Confirmar Actions do novo HEAD para MAN-1783 e gates globais.
2. Confirmar Preview READY do SHA atualizado e teste de serving/filtros.
3. Revisar MAN-1784 em lote individual, sem pular IDs anteriores pendentes.
4. Manter MAN-1781 bloqueada até autorização do recorte §17.9; manter MAN-3915 dependente da fonte primária.
5. Não iniciar Navegação em Águas Restritas enquanto Manobrabilidade estiver pendente.

## Preservações
Nenhum ID foi removido. Gabaritos MAN-1782 B e MAN-1783 C preservados. Nenhum dado de aluno, histórico, Neon, estado de quarentena ou banco separado do Simulado PSCPP foi alterado.