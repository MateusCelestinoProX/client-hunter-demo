# Graph Report - client-hunter-demo  (2026-11-29)

## Corpus Check
- 159 files · ~847,645 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 6975 nodes · 16088 edges · 165 communities (125 shown, 33 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 954 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6feb5602`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Lt
- Lt
- www/mcp-os/three.min.js
- public/mcp-os/three.min.js
- Lt
- .toJSON
- vendor/three.min.js
- Ce
- ws
- constructor
- copy
- en
- constructor
- .toJSON
- www/mcp-os/mcp-os-webgl.js
- se
- se
- _
- public/mcp-os/mcp-os-webgl.js
- .toJSON
- _
- constructor
- se
- ol
- Ce
- pt
- St
- ws
- ws
- V
- e
- en
- .copy
- vt
- us
- vt
- tn
- MainActivity
- app/page.tsx
- tn
- Ce
- .constructor
- sendportal.ts
- vt
- At
- lucide-react
- At
- prospectar.mjs
- getLocalDb
- V
- At
- tn
- pt
- bt
- W
- St
- St
- .constructor
- sn
- sn
- U
- sn
- places.mjs
- U
- McpOsThemeManager
- campanhas/page.tsx
- jc
- Lc
- painel/package.json
- be
- jc
- McpOsThemeManager
- .update
- q
- ks
- W
- ks
- Lc
- Lc
- leadpulse-mcp.mjs
- xc
- xc
- q
- jc
- .copy
- yc
- xc
- yc
- it
- tn
- tn
- .z
- pt
- .z
- yc
- prospeccao.ts
- be
- ._update
- ar
- ar
- yo
- .dispatchEvent
- yo
- .update
- zl
- ._update
- compilerOptions
- CLAUDE.md — instruções para o agente
- superpool.ts
- pesquisa.mjs
- mr
- site.mjs
- ls
- mr
- ENCICLOPÉDIA MESTRE DE COLD EMAIL & OUTREACH 2026/2027
- ls
- yo
- le
- le
- Client Hunter PRO 🎯✉️
- cnpj.mjs
- ia.mjs
- SuperPoolClient
- .rotateOnAxis
- McpOsBackgroundProvider.tsx
- nc
- canais_aquisicao.test.mjs
- As perguntas
- nc
- nc
- Comece aqui — a configuração, uma vez só
- ._update
- GoogleMapsScraperView.tsx
- CLIENT HUNTER PRO — MANUAL OPERACIONAL PARA AGENTES DE IA
- A régua — de onde vem a nota, e como mudar a sua
- O filtro de nicho — três níveis, e a ordem entre eles
- Plano de Implementação Arquitetural
- package.json
- qc
- qc
- Aprendizados da prospecção
- O painel — a sua lista numa tela
- Por que a IA entra em um lugar só
- As opções de cada etapa
- gmaps_botasaurus.py
- bc
- Requisitos, tag de site e oportunidade — quem entra e qual venda cabe
- bc
- mcp_server.test.mjs
- build_apk.sh
- generate_icons.py
- spec/route.ts
- campanhas/disparar/route.ts
- [id]/disparar/route.ts
- email-rapido/route.ts
- sync/route.ts
- open/[token]/route.ts
- install_apk.sh

## God Nodes (most connected - your core abstractions)
1. `_` - 208 edges
2. `_` - 208 edges
3. `Lt` - 135 edges
4. `Lt` - 135 edges
5. `Lt` - 135 edges
6. `copy()` - 128 edges
7. `copy()` - 128 edges
8. `copy()` - 128 edges
9. `vt` - 90 edges
10. `vt` - 90 edges

## Surprising Connections (you probably didn't know these)
- `comandoCnpj()` --indirect_call--> `cnpjValido()`  [INFERRED]
  prospectar.mjs → lib/cnpj.mjs
- `comandoAnuncios()` --calls--> `buscarAnuncios()`  [EXTRACTED]
  prospectar.mjs → lib/anuncios.mjs
- `comandoAnuncios()` --calls--> `resumirAnuncios()`  [EXTRACTED]
  prospectar.mjs → lib/anuncios.mjs
- `comandoBi()` --calls--> `enriquecerLeadComBI()`  [EXTRACTED]
  prospectar.mjs → lib/bi_enrichment.mjs
- `comandoCnpj()` --calls--> `consultarCnpj()`  [EXTRACTED]
  prospectar.mjs → lib/cnpj.mjs

## Import Cycles
- None detected.

## Communities (165 total, 33 thin omitted)

### Community 0 - "Lt"
Cohesion: 0.02
Nodes (19): ze, ai, as(), copy(), Ea(), ec, S(), ht() (+11 more)

### Community 1 - "Lt"
Cohesion: 0.02
Nodes (17): ai, as(), copy(), Ea(), S(), ht(), je, jn() (+9 more)

### Community 2 - "www/mcp-os/three.min.js"
Cohesion: 0.02
Nodes (90): Vr(), _a, Ah, ao(), _applyPMREM(), Ba, bind(), bindSkeletons() (+82 more)

### Community 3 - "public/mcp-os/three.min.js"
Cohesion: 0.02
Nodes (89): _a, Ah, _allocateTargets(), ao(), _applyPMREM(), Ba, bi(), _blur() (+81 more)

### Community 4 - "Lt"
Cohesion: 0.02
Nodes (7): eh, je, jn(), Lt, Mh, pt(), rh

### Community 5 - ".toJSON"
Cohesion: 0.02
Nodes (24): ac, Al, bl, r(), dc, n(), el, fl (+16 more)

### Community 6 - "vendor/three.min.js"
Cohesion: 0.02
Nodes (78): _allocateTargets(), ao(), _applyPMREM(), Ba, bi(), bind(), _blur(), bs (+70 more)

### Community 7 - "Ce"
Cohesion: 0.02
Nodes (27): Ce, cs, fa, fs, hh, hs, Jl, kl (+19 more)

### Community 8 - "ws"
Cohesion: 0.03
Nodes (72): Re(), _allocateTargets(), bi(), bs, d(), u(), dispose(), ds() (+64 more)

### Community 9 - "constructor"
Cohesion: 0.04
Nodes (54): br(), ci, co(), constructor(), d(), u(), Da, v() (+46 more)

### Community 10 - "copy"
Cohesion: 0.03
Nodes (12): ai, clone(), copy(), ec, S(), A(), jt(), Ne (+4 more)

### Community 11 - "en"
Cohesion: 0.03
Nodes (19): ri(), Ea(), en, fi(), Ga, hh, ls(), V() (+11 more)

### Community 12 - "constructor"
Cohesion: 0.05
Nodes (47): ze, br(), ca, cl, constructor(), Da, v(), i() (+39 more)

### Community 13 - ".toJSON"
Cohesion: 0.02
Nodes (14): ac, Al, bl, r(), el, fl, gl, Ll (+6 more)

### Community 14 - "www/mcp-os/mcp-os-webgl.js"
Cohesion: 0.05
Nodes (62): buildStrandsPalette(), easePower2InOut(), getOptimizedDPR(), hexToRgb(), hexToRgbArr(), initAcidSquares(), initAntigravity(), initAurora() (+54 more)

### Community 15 - "se"
Cohesion: 0.03
Nodes (12): as(), dl, ht(), ia, is(), la, oi(), os() (+4 more)

### Community 16 - "se"
Cohesion: 0.03
Nodes (8): Da, ec, ia, la, se, vi(), h(), yt

### Community 17 - "_"
Cohesion: 0.03
Nodes (54): _, ae(), at, bs(), bt(), ce(), ct(), dt (+46 more)

### Community 18 - "public/mcp-os/mcp-os-webgl.js"
Cohesion: 0.05
Nodes (61): buildStrandsPalette(), easePower2InOut(), getOptimizedDPR(), hexToRgb(), hexToRgbArr(), initAcidSquares(), initAntigravity(), initAurora() (+53 more)

### Community 19 - ".toJSON"
Cohesion: 0.03
Nodes (15): ac, Al, r(), clone(), el, go, il(), Ll (+7 more)

### Community 20 - "_"
Cohesion: 0.03
Nodes (50): _, ae(), at, bs(), bt(), ce(), ct(), dt (+42 more)

### Community 21 - "constructor"
Cohesion: 0.07
Nodes (48): br(), ci, constructor(), d(), u(), dc, i(), ei (+40 more)

### Community 22 - "se"
Cohesion: 0.03
Nodes (5): ia, la, oi(), se, yt

### Community 23 - "ol"
Cohesion: 0.04
Nodes (27): bindSkeletons(), cl, n(), dl, ic, ii, load(), oc (+19 more)

### Community 24 - "Ce"
Cohesion: 0.04
Nodes (16): Ce, fa, gs, $l, y(), parseObject(), qn, sh (+8 more)

### Community 25 - "pt"
Cohesion: 0.03
Nodes (3): eh, jt(), pt()

### Community 26 - "St"
Cohesion: 0.03
Nodes (8): fs, Jl, kl, Kn, Ql, St, vl(), Yl

### Community 27 - "ws"
Cohesion: 0.05
Nodes (52): dispose(), ds(), F(), G(), k(), V(), z(), Et (+44 more)

### Community 28 - "ws"
Cohesion: 0.05
Nodes (51): dispose(), ds(), F(), G(), k(), V(), z(), Et (+43 more)

### Community 29 - "V"
Cohesion: 0.05
Nodes (16): cr, De(), er, ji(), ke, ki(), qi(), sr() (+8 more)

### Community 30 - "e"
Cohesion: 0.05
Nodes (26): bindSkeletons(), cl, dl, hl, ic, il(), load(), oc (+18 more)

### Community 31 - "en"
Cohesion: 0.05
Nodes (15): ca, co(), v(), en, fo(), mn, mo(), l() (+7 more)

### Community 32 - ".copy"
Cohesion: 0.05
Nodes (26): er, v(), he(), Ie(), ke, Lt, Ne(), nn() (+18 more)

### Community 33 - "vt"
Cohesion: 0.03
Nodes (5): bl, fl, gl, vt, zo

### Community 34 - "us"
Cohesion: 0.05
Nodes (15): clone(), fs, Jl, kl, Kn, Ql, _s(), n() (+7 more)

### Community 35 - "vt"
Cohesion: 0.03
Nodes (5): ct(), es(), ns(), vt, Yl

### Community 36 - "tn"
Cohesion: 0.04
Nodes (12): _a, bo, Do, dt(), $e(), is(), ms(), Qe() (+4 more)

### Community 37 - "MainActivity"
Cohesion: 0.07
Nodes (27): android.app.Activity, android.content.Intent, android.net.Uri, android.os.Bundle, android.os.Handler, MainActivity, NativeBridge, android.view.KeyEvent (+19 more)

### Community 38 - "app/page.tsx"
Cohesion: 0.08
Nodes (42): anosDesde(), COR, DetalheProspeccao(), DIAGNOSTICO, dynamic, notaGoogle(), OPORTUNIDADE, ScriptsAbordagem() (+34 more)

### Community 39 - "tn"
Cohesion: 0.05
Nodes (10): bo, dt(), $e(), ic, ms(), parseMaterials(), Qe(), ss() (+2 more)

### Community 40 - "Ce"
Cohesion: 0.05
Nodes (13): Ee(), Te(), Ce, ci, fa, $l, parseObject(), pi() (+5 more)

### Community 41 - ".constructor"
Cohesion: 0.04
Nodes (11): Aa, Ah, bt, ct(), es(), li(), ns(), Ra (+3 more)

### Community 42 - "sendportal.ts"
Cohesion: 0.08
Nodes (37): dynamic, dynamic, dynamic, GET(), FormNovaCampanha(), dynamic, NovaCampanhaPage(), dynamic (+29 more)

### Community 43 - "vt"
Cohesion: 0.04
Nodes (3): Rs, Vs, vt

### Community 44 - "At"
Cohesion: 0.06
Nodes (3): At, fe, pe

### Community 45 - "lucide-react"
Cohesion: 0.08
Nodes (31): body, display, metadata, viewport, BotaoEnriquecerBI(), handleEnriquecer(), ScriptsAbordagemProps, ComandoItem (+23 more)

### Community 46 - "At"
Cohesion: 0.06
Nodes (3): xe(), At, fe

### Community 47 - "prospectar.mjs"
Cohesion: 0.10
Nodes (42): aderente(), semAcento(), justificarAnuncios(), urlBiblioteca(), decisor(), conexao(), consultar(), encerrar() (+34 more)

### Community 48 - "getLocalDb"
Cohesion: 0.14
Nodes (36): dbDir, dbPath, getLocalDb(), inicializarSchema(), atualizarMetricasCampanha(), criarCampanha(), listarCampanhas(), obterCampanha() (+28 more)

### Community 49 - "V"
Cohesion: 0.06
Nodes (6): cr, De(), ji(), ki(), qi(), V

### Community 51 - "tn"
Cohesion: 0.05
Nodes (9): bo, dt(), $e(), is(), ms(), Qe(), ss(), tn (+1 more)

### Community 53 - "bt"
Cohesion: 0.05
Nodes (13): Aa, bt, ct(), ei, es(), ii, li(), ns() (+5 more)

### Community 54 - "W"
Cohesion: 0.05
Nodes (15): bi(), Fs(), _i(), on, pn, pt, rn, rr (+7 more)

### Community 57 - ".constructor"
Cohesion: 0.05
Nodes (11): Aa, bt, ca, ei, ii, li(), parseTextures(), Ra (+3 more)

### Community 58 - "sn"
Cohesion: 0.05
Nodes (11): an, cn, dn, fn, hn, ln, on, pn (+3 more)

### Community 59 - "sn"
Cohesion: 0.05
Nodes (11): an, cn, dn, fn, hn, ln, on, pn (+3 more)

### Community 60 - "U"
Cohesion: 0.05
Nodes (17): ai(), ci(), di(), fi(), gi(), hi(), ii(), li() (+9 more)

### Community 61 - "sn"
Cohesion: 0.05
Nodes (10): an, cn, dn, fn, hn, ln, on, pn (+2 more)

### Community 62 - "places.mjs"
Cohesion: 0.11
Nodes (30): CANAIS_DISPONIVEIS, coletarLeads(), inserirLead(), env, RAIZ, buscar(), buscarApify(), buscarBotasaurus() (+22 more)

### Community 63 - "U"
Cohesion: 0.05
Nodes (15): ai(), ci(), di(), fi(), gi(), hi(), ii(), li() (+7 more)

### Community 64 - "McpOsThemeManager"
Cohesion: 0.10
Nodes (15): ALL_IMAGES, FLOWERS_IMAGES, GALLERY_PRESETS, GYM_IMAGES, IMAGE_GALLERIES, isGalleryPreset(), MOTIVATION_IMAGES, RED_IMAGES (+7 more)

### Community 65 - "campanhas/page.tsx"
Cohesion: 0.08
Nodes (25): dynamic, GET(), BotaoDisparar(), CampanhasPage(), dynamic, AmbientGlassShaderCanvas(), DocumentacaoView(), dynamic (+17 more)

### Community 67 - "Lc"
Cohesion: 0.08
Nodes (4): bc, getInput(), getOutput(), Lc

### Community 68 - "painel/package.json"
Cohesion: 0.06
Nodes (34): nextConfig, dependencies, lucide-react, next, pg, react, react-dom, server-only (+26 more)

### Community 69 - "be"
Cohesion: 0.07
Nodes (12): be(), br, gt, K, kr, nr, rn, l() (+4 more)

### Community 70 - "jc"
Cohesion: 0.07
Nodes (3): bind(), getValue(), jc

### Community 71 - "McpOsThemeManager"
Cohesion: 0.12
Nodes (11): ALL_IMAGES, FLOWERS_IMAGES, GALLERY_PRESETS, GYM_IMAGES, IMAGE_GALLERIES, isGalleryPreset(), MOTIVATION_IMAGES, RED_IMAGES (+3 more)

### Community 72 - ".update"
Cohesion: 0.08
Nodes (8): br, cs, is, K, kr, nr, Ys(), zr

### Community 73 - "q"
Cohesion: 0.08
Nodes (9): kr(), vr(), As(), en, p(), gr, q, sn (+1 more)

### Community 74 - "ks"
Cohesion: 0.10
Nodes (3): ge(), ks, me()

### Community 75 - "W"
Cohesion: 0.11
Nodes (6): Ds(), it, on, St, un, W

### Community 76 - "ks"
Cohesion: 0.10
Nodes (3): ge(), ks, me()

### Community 77 - "Lc"
Cohesion: 0.09
Nodes (3): getInput(), getOutput(), Lc

### Community 78 - "Lc"
Cohesion: 0.09
Nodes (3): getInput(), getOutput(), Lc

### Community 79 - "leadpulse-mcp.mjs"
Cohesion: 0.16
Nodes (23): buscarAnuncios(), ehDaEmpresa(), GENERICAS, normal(), POR_EMPRESA, resumirAnuncios(), buscarDecisoresLinkedIn(), detectarTechStack() (+15 more)

### Community 82 - "q"
Cohesion: 0.10
Nodes (6): As(), en, p(), gr, q, sn

### Community 84 - ".copy"
Cohesion: 0.10
Nodes (9): v(), he(), Lt, Ot, j(), tr, R(), ur() (+1 more)

### Community 88 - "it"
Cohesion: 0.14
Nodes (4): Ds(), it, St, ui()

### Community 89 - "tn"
Cohesion: 0.15
Nodes (6): fr(), A(), E(), m(), ns(), tn

### Community 90 - "tn"
Cohesion: 0.15
Nodes (6): fr(), A(), E(), m(), ns(), tn

### Community 91 - ".z"
Cohesion: 0.08
Nodes (4): Gs(), Hs(), qs(), Xs()

### Community 92 - "pt"
Cohesion: 0.09
Nodes (8): bi(), _i(), pn, pt, Si(), Ti(), vi(), zi()

### Community 93 - ".z"
Cohesion: 0.08
Nodes (4): Gs(), Hs(), qs(), Xs()

### Community 95 - "prospeccao.ts"
Cohesion: 0.14
Nodes (19): dynamic, GET(), GoogleMapsScraperView(), dynamic, MapsScraperPage(), Prospeccao(), formatarLeadSqlite(), getSqliteDb() (+11 more)

### Community 96 - "be"
Cohesion: 0.11
Nodes (10): be(), Ie(), Ne(), nn(), or, l(), Se(), h() (+2 more)

### Community 97 - "._update"
Cohesion: 0.10
Nodes (3): jo, Ko, wo

### Community 98 - "ar"
Cohesion: 0.17
Nodes (3): ar, dr(), pr()

### Community 99 - "ar"
Cohesion: 0.19
Nodes (3): ar, dr(), pr()

### Community 100 - "yo"
Cohesion: 0.14
Nodes (3): jo, qo, yo

### Community 101 - ".dispatchEvent"
Cohesion: 0.13
Nodes (6): gn(), gs, o(), v(), ys, Re()

### Community 102 - "yo"
Cohesion: 0.14
Nodes (3): jo, qo, yo

### Community 103 - ".update"
Cohesion: 0.13
Nodes (5): cs, Fs(), is, rr, Ys()

### Community 104 - "zl"
Cohesion: 0.12
Nodes (7): n(), fo(), mo(), l(), parseShapes(), po, zl

### Community 105 - "._update"
Cohesion: 0.12
Nodes (3): Ko, wo, xo

### Community 107 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 108 - "CLAUDE.md — instruções para o agente"
Cohesion: 0.11
Nodes (15): 1.1 O painel — a lista numa tela, 1. As possibilidades, 2.1 Os campos do nicho, 2. O cliente ideal — antes de qualquer nicho novo, 3. O que precisa estar configurado, 4.1 Aprendizados — a pasta melhora com o uso, 4. As travas — o que você NUNCA faz sozinho, 5. As armadilhas — o erro × o que ele significa (+7 more)

### Community 110 - "superpool.ts"
Cohesion: 0.20
Nodes (13): dynamic, GET(), dynamic, ProvedoresPage(), dynamic, ProvedoresPage(), Props, RecursosUsageView() (+5 more)

### Community 111 - "pesquisa.mjs"
Cohesion: 0.24
Nodes (16): AGREGADOR, cacheGlobal, GENERICAS, googleApify(), host(), marca(), NAO_E_SITE, nomeDe() (+8 more)

### Community 112 - "mr"
Cohesion: 0.15
Nodes (4): kt(), mr, Ut(), yr

### Community 113 - "site.mjs"
Cohesion: 0.23
Nodes (14): sinaisMarketing(), normalizarTelefone(), alcancar(), baixar(), enriquecerSite(), extrairDoHtml(), juntarLinks(), PAGINAS_INTERNAS (+6 more)

### Community 115 - "mr"
Cohesion: 0.15
Nodes (4): kt(), mr, Ut(), yr

### Community 116 - "ENCICLOPÉDIA MESTRE DE COLD EMAIL & OUTREACH 2026/2027"
Cohesion: 0.13
Nodes (14): 1. O NOVO CENÁRIO DE DELIVERABILITY (2026/2027), 2. A PSICOLOGIA DE COPY & A FÓRMULA DE ALEX HORMOZI, 3. A CIÊNCIA DOS 10 MILHÕES DE COLD EMAILS TESTADOS, 4. O PLAYBOOK DE CADÊNCIA EM 3 TOQUES (CADENCE ENGINE), 5. REGRAS DE IMPLEMENTAÇÃO NO CLIENT HUNTER & N8N, A Equação de Valor no Cold Outreach (Alex Hormozi), As Novas Regras Globais (Google Workspace & Microsoft 365), ENCICLOPÉDIA MESTRE DE COLD EMAIL & OUTREACH 2026/2027 (+6 more)

### Community 121 - "Client Hunter PRO 🎯✉️"
Cohesion: 0.14
Nodes (13): 1. Clonar o Repositório, 1. Multi-Scraper Multicanal, 2. Iniciar o Painel Web, 2. Motor Autônomo de Business Intelligence (BI), 3. SendPortal Enterprise & SuperPool Cluster, 4. Design System Apple Liquid Glass, 🏗️ Arquitetura do Software, Client Hunter PRO 🎯✉️ (+5 more)

### Community 122 - "cnpj.mjs"
Cohesion: 0.40
Nodes (12): cnpjValido(), consultarCnpj(), doBrasilApi(), doCnpjWs(), emailReceita(), espera(), formatar(), formatarCnae() (+4 more)

### Community 123 - "ia.mjs"
Cohesion: 0.23
Nodes (11): arquivoIa(), curto(), filas(), gravarRespostas(), LOTE_IA, montarPendentes(), PARA_A_IA(), PORTES (+3 more)

### Community 125 - ".rotateOnAxis"
Cohesion: 0.18
Nodes (3): Ee(), Te(), xe()

### Community 126 - "McpOsBackgroundProvider.tsx"
Cohesion: 0.29
Nodes (10): PaginaConfiguracoes(), ACCENT_COLOR_PRESETS, applyAccentColor(), hexToRgb(), lightenHex(), MCP_OS_GALLERIES, McpOsBackgroundProvider(), SECONDARY_COLOR_PRESETS (+2 more)

### Community 128 - "canais_aquisicao.test.mjs"
Cohesion: 0.26
Nodes (9): CANAIS, CANAIS_DISPONIVEIS, canalInfo(), inserirLeadLocal(), classificar(), FAIXAS, PESOS_PADRAO, ROTULOS (+1 more)

### Community 129 - "As perguntas"
Cohesion: 0.17
Nodes (11): 1. O que você vende, 2. Quem compra, 3. O tamanho certo — nem pequeno demais, nem grande demais, 4. Como está o marketing dela, 5. Quem fica de fora de qualquer jeito, A resposta da aula, para comparar, As perguntas, Dois caminhos (+3 more)

### Community 132 - "Comece aqui — a configuração, uma vez só"
Cohesion: 0.18
Nodes (10): Comece aqui — a configuração, uma vez só, Passo 1 — Deixar a pasta pronta, Passo 2 — A chave do Apify (uma conta faz a coleta inteira), Passo 3 — O banco (Supabase), Passo 4.1 — Gastar menos: Google Places e Serper (opcional), Passo 4 — A IA: nada para configurar, Passo 5.1 — Ver no painel, Passo 5 — A primeira rodada (+2 more)

### Community 134 - "GoogleMapsScraperView.tsx"
Cohesion: 0.24
Nodes (6): LeadProps, Props, CAMPOS_METADATA, CATEGORIAS_SUGERIDAS, CountryOption, PAISES_POPULARES

### Community 135 - "CLIENT HUNTER PRO — MANUAL OPERACIONAL PARA AGENTES DE IA"
Cohesion: 0.20
Nodes (9): 1. Identificação da Plataforma, 2. Como Operar o Sistema, 3. Catálogo das 24 Ferramentas MCP, 4. Playbook Canônico de Execução Autônoma, 5. Endpoints de Documentação de Máquina, Camada 1: Servidor MCP (Recomendado para Pair Programming & Agentes Locais), Camada 2: API REST HTTP (Recomendado para N8N, Webhooks e Agentes Remotos), Camada 3: CLI & Scripts Node.js (Subprocess / Shell) (+1 more)

### Community 136 - "A régua — de onde vem a nota, e como mudar a sua"
Cohesion: 0.22
Nodes (8): A conta fica gravada, A régua — de onde vem a nota, e como mudar a sua, As duas armadilhas que a nota esconde, Como mudar a régua — e por que você deveria, Link social cadastrado como site, Os nove sinais, Site morto, Sobre o e-mail colhido

### Community 137 - "O filtro de nicho — três níveis, e a ordem entre eles"
Cohesion: 0.22
Nodes (8): As três listas, na ordem em que decidem, Como testar o seu filtro sem gastar, Empresa sem site continua na lista, O filtro de nicho — três níveis, e a ordem entre eles, O fornecedor do nicho escapa da expressão fechada, Por que `confirma` vence `descarta`, Por que `descarta_forte` só aceita expressão fechada, Quem decide não é o nome

### Community 138 - "Plano de Implementação Arquitetural"
Cohesion: 0.22
Nodes (8): Fase 1: Gateway Client do SuperPool (`lib/superpool.mjs`), Fase 2: Motor Google Maps Scraper Nativo (`motores/gmaps/`), Fase 3: Roteamento de Enriquecimento com SuperPool, Fase 4: Servidor MCP Comercial Dedicado (`mcp/leadpulse-mcp.mjs`), Fase 5: Atualização do Painel Web Next.js, Fase 6: Validação Final e Documentação, Plano de Implementação Arquitetural, Sistema Comercial de Prospecção & Qualificação B2B com SuperPool Engine

### Community 139 - "package.json"
Cohesion: 0.22
Nodes (8): dependencies, pg, description, pg, name, private, type, version

### Community 142 - "Aprendizados da prospecção"
Cohesion: 0.25
Nodes (7): Aprendizados da prospecção, Critérios citados e ainda não medidos, Dados que mentem, Integrações, Integrações, Os seus aprendizados, Régua e requisitos

### Community 143 - "O painel — a sua lista numa tela"
Cohesion: 0.25
Nodes (7): As duas telas, Cuidados, Deixar com a sua cara, Ligar, O painel — a sua lista numa tela, O que você precisa, Se algo der errado

### Community 144 - "Por que a IA entra em um lugar só"
Cohesion: 0.25
Nodes (7): A consequência prática, O caminho, e onde a IA está, O que isso substituiu, O que é expressão regular, em uma frase, Onde a IA é insubstituível, Por que a IA entra em um lugar só, Por que ela ganha da IA no passo 3

### Community 145 - "As opções de cada etapa"
Cohesion: 0.25
Nodes (7): 1. Achar as empresas, 2. Ler o site, 3. Pesquisar no Google o que faltou (site, Instagram, LinkedIn, CNPJ), 4. O Instagram, 5. O CNPJ e o sócio, 6. Camadas extras (fora do exemplo da aula), As opções de cada etapa

### Community 146 - "gmaps_botasaurus.py"
Cohesion: 0.33
Nodes (5): extrair_place_id(), main(), Motor Nativo Google Maps Scraper (Integrado do repositório google-maps-…, Extrai ou sintetiza um ID único determinístico para deduplicação no banco., run_scraper_botasaurus()

### Community 148 - "Requisitos, tag de site e oportunidade — quem entra e qual venda cabe"
Cohesion: 0.33
Nodes (5): 1. Requisito elimina, 2. A tag de site separa as vendas, 3. Oportunidade: o marketing do site está fraco?, Juntando tudo, Requisitos, tag de site e oportunidade — quem entra e qual venda cabe

### Community 150 - "mcp_server.test.mjs"
Cohesion: 0.40
Nodes (3): __dirname, __filename, mcpScript

### Community 151 - "build_apk.sh"
Cohesion: 0.50
Nodes (3): JAVA_HOME, PATH, build_apk.sh script

### Community 152 - "generate_icons.py"
Cohesion: 0.67
Nodes (3): create_master_icon(), main(), generate_icons.py Gera ícones profissionais oficiais em alta definição para o…

## Knowledge Gaps
- **325 isolated node(s):** `SOFT_IMAGES`, `MOTIVATION_IMAGES`, `GYM_IMAGES`, `FLOWERS_IMAGES`, `RED_IMAGES` (+320 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 2138 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **33 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ws()` connect `ws` to `.copy`, `Lt`, `vt`, `tn`, `.dispatchEvent`, `vendor/three.min.js`, `Ce`, `yo`, `.constructor`, `se`, `constructor`, `St`, `ol`, `en`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Why does `_` connect `_` to `Lt`, `Lt`, `Ce`, `public/mcp-os/mcp-os-webgl.js`, `.copy`, `At`, `V`, `U`, `be`, `q`, `W`, `ks`, `tn`, `pt`, `.z`, `ar`, `.dispatchEvent`, `.update`, `mr`, `le`, `.rotateOnAxis`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Why does `ws()` connect `ws` to `.copy`, `Lt`, `us`, `public/mcp-os/three.min.js`, `vt`, `constructor`, `tn`, `se`, `yo`, `Ce`, `.constructor`, `St`, `e`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **What connects `SOFT_IMAGES`, `MOTIVATION_IMAGES`, `GYM_IMAGES` to the rest of the system?**
  _325 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Lt` be split into smaller, more focused modules?**
  _Cohesion score 0.019127316198445904 - nodes in this community are weakly interconnected._
- **Should `Lt` be split into smaller, more focused modules?**
  _Cohesion score 0.024643078833022965 - nodes in this community are weakly interconnected._
- **Should `www/mcp-os/three.min.js` be split into smaller, more focused modules?**
  _Cohesion score 0.017733990147783252 - nodes in this community are weakly interconnected._