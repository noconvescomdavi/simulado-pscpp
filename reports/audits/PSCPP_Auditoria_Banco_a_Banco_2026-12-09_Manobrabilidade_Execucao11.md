# PSCPP — checkpoint cumulativo — Manobrabilidade
Data: 2026-12-09

## Escopo desta rodada
Revisão individual de MAN-958. Não iniciar outro banco.

## Versão GitHub observada
Repositório: noconvescomdavi/simulado-pscpp
Branch `main` confirmada na busca de branches. O conector não forneceu o commit HEAD da branch nesta rodada; portanto, não atribuir SHA de commit. Hashes de blobs lidos:
- `data/questions/manobrabilidade.json`: `7d91a960b5901e1595e723d0382ddd3693616a62`
- `lib/question-restorations.js`: `a337a1ae264aec158c7e7926e7f331070b40e4a4`
- `data/study/bibliography.js`: `e5ab2901f77987859aa4148b8b08189a508e7472`
- `data/question-restorations/manobrabilidade-01.json`: `b9ac1e5a9c57937cf331f8e795355e98d0cbcaa6`
- `data/question-restorations/manobrabilidade-02.json`: `e6466af1a9dfa87369c33ed9a80d12605b122aed`
- `data/question-restorations/manobrabilidade-03.json`: `2b6440ae624b345409b457b773c81a165b134787`

O loader da main importa arquivos manobrabilidade-01..05 e outros arquivos adicionais. Não foi confirmado nesta rodada qual arquivo/override efetivamente vence para MAN-958. Não modificar até mapear precedência e registro servido.

## Fonte primária — MAN-958
Arquivo da Biblioteca: Lewis E.V., *Principles of Naval Architecture*, Second Revision, Volume III, 1988.
PDF interno: `file_00000000cc94820e96e089a66666040b`.
Cotejo direto de páginas impressas:
- p. 302: início do recorte de hidrodinâmica de superfícies de controle; trecho extraído contém continuação da seção 14.4.
- pp. 307–309: seção 14.6, influência da forma do casco na razão de aspecto efetiva; descreve aumento da razão efetiva, variação com ângulo de leme e estol, e efeito do casco adjacente.
- Sumário do volume: seção 14.2, *Flow Around a Ship's Rudder*, p. 302; 14.4, *Effect of Aspect Ratio*, p. 307; 14.6, *Influence of Hull Shape on Effective Aspect Ratio*, p. 317.

Texto recuperado de MAN-958 na fonte histórica `ESTIBORDO-7-Bancos-Todas-as-Questoes.txt`:
I. Escoamento do propulsor sobre o leme pode elevar velocidade local e efetividade em certas condições — verdadeira.
II. Estol do leme é fenômeno exclusivamente estrutural — falsa.
III. Razão de aspecto relaciona dimensões da superfície e influencia características hidrodinâmicas — verdadeira.
IV. Interação casco-leme ocorre apenas em águas rasas — falsa.
Alternativas incluem B = V-F-V-F; gabarito armazenado B.

Conclusão parcial: sequência B é conceitualmente coerente com o material primário localizado. Porém, a justificativa atual é apenas um localizador genérico para Chapter IX, Sections 1,3,4,5,6,10,12,13,14; não explica cada assertiva nem individualiza páginas. A primeira assertiva ainda requer conferência pontual do texto integral de 14.2. Não homologar nem mudar gabarito nesta rodada.

## Defeitos editoriais observados
O enunciado usa enchimento contextual artificial e repetitivo. As quatro assertivas cobrem subtemas diferentes do mesmo capítulo. A explicação não demonstra por que II e IV são falsas. Recomenda-se reescrever com texto técnico direto e justificativa por assertiva, após mapear a fonte e a precedência efetiva.

## CI e PR
Para commit histórico `6a017ac7b2f3c9fb6046371857db32d0c224b7dc`, Actions retornou:
- Full Question Bank Audit: SUCCESS
- Audit Main Question Banks: SUCCESS
- CI: FAILURE
Isso não comprova estado atual do PR #412 nem valida o HEAD da main.

## Pendências
1. Recuperar HEAD exato da main e estados atuais dos PRs #410–#412.
2. Identificar o arquivo canônico/override que efetivamente serve MAN-958 e seu hash na main.
3. Concluir conferência de 14.2 e confirmar página impressa exata para o primeiro item.
4. Reescrever justificativa e localizadores somente após essa conferência.
5. Rodar testes comparativos base/main vs branch para loader, filtros e conteúdo renderizado.
6. Confirmar deploy de produção para SHA integrado.
7. Não alterar banco separado do Simulado PSCPP, dados de alunos, histórico, atividade ou quarentena.

## Próximo lote
Continuar Manobrabilidade: concluir MAN-958 (fonte 14.2 e caminho servido) e depois MAN-959. Não avançar para Navegação em Águas Restritas.
