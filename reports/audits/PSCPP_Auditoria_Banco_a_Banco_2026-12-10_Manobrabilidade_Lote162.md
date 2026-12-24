# PSCPP — Manobrabilidade — Lote 162

Data: 2026-12-10. Branch: audit/manobrabilidade-lote-139-track-reach-20261203. Base main: b3db0c3ddda46c7deb87ae239a0ef33f848c8341.

## IDs revisados individualmente e corrigidos
- MAN-1644 — D preservado. MSC.1/Circ.1228, Anexo §3.3.1 (impresso p.3; PDF p.4): variação de estabilidade entre crista e cavado explica rolamento paramétrico.
- MAN-1645 — E preservado. MSC.1/Circ.1228, Anexo §4.2.3.2 (impresso p.6; PDF p.7): selecionar rumo e velocidade para evitar período de encontro próximo de TR ou 0,5 TR.
- MAN-1647 — B preservado. A.601(15), Anexo §§1.2 e 3.1–3.2 (impresso pp.3–4; PDF pp.4–5): Pilot Card, Wheelhouse Poster e dados da condição atual do navio.
- MAN-1648 — C preservado. MSC.1/Circ.1228, Anexo §1.2 (impresso p.1; PDF p.3): sensibilidade depende dos parâmetros reais de estabilidade, geometria do casco, porte e velocidade.

MAN-1646 não foi alterada: existe PR #404 dedicado a esse ID. Não duplicar a correção.

## Arquivos
- `data/question-restorations/manobrabilidade-fontes-lote-162.json`
- `lib/question-restorations.js` importa o lote e o inclui em `auditedContentEdits.manobrabilidade`.

## Limites e validação
Read-back de arquivo e loader será feito após os commits. Os workflows serão usados para validação estrutural e CI; testes automatizados não substituem a revisão documental individual. Não foi feito merge nem alteração na main, no banco canônico, no banco separado do Simulado PSCPP ou em dados de usuários.

## Fontes primárias
- IMO MSC.1/Circ.1228: https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/Stability/MSC.1-CIRC.1228.pdf
- IMO Resolution A.601(15): https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.601%2815%29.pdf
