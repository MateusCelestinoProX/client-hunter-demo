# Graph Report - client-hunter-demo  (2026-12-17)

## Corpus Check
- 159 files · ~848,526 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 6983 nodes · 16110 edges · 171 communities (121 shown, 42 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 954 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d7a610cf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Lt
- Lt
- www/mcp-os/three.min.js
- public/mcp-os/three.min.js
- pt
- .toJSON
- vendor/three.min.js
- us
- ws
- ws
- copy
- Lt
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
- e
- Ce
- pt
- St
- ws
- ds
- sr
- e
- zl
- .copy
- vt
- ol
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
- q
- jc
- McpOsThemeManager
- q
- en
- ks
- it
- ks
- Lc
- Lc
- leadpulse-mcp.mjs
- xc
- xc
- en
- jc
- .copy
- yc
- xc
- yc
- it
- tn
- tn
- .z
- W
- .z
- yc
- prospeccao.ts
- be
- ._update
- ar
- ar
- yo
- Ce
- yo
- .update
- en
- wo
- compilerOptions
- CLAUDE.md — instruções para o agente
- V
- superpool.ts
- pesquisa.mjs
- mr
- site.mjs
- ls
- ENCICLOPÉDIA MESTRE DE COLD EMAIL & OUTREACH 2026/2027
- fe
- yo
- le
- le
- Client Hunter PRO 🎯✉️
- cnpj.mjs
- ia.mjs
- SuperPoolClient
- .update
- McpOsBackgroundProvider.tsx
- nc
- canais_aquisicao.test.mjs
- As perguntas
- nc
- nc
- Comece aqui — a configuração, uma vez só
- jo
- GoogleMapsScraperView.tsx
- CLIENT HUNTER PRO — MANUAL OPERACIONAL PARA AGENTES DE IA
- A régua — de onde vem a nota, e como mudar a sua
- O filtro de nicho — três níveis, e a ordem entre eles
- Plano de Implementação Arquitetural
- package.json
- ls
- qc
- Aprendizados da prospecção
- O painel — a sua lista numa tela
- Por que a IA entra em um lugar só
- As opções de cada etapa
- gmaps_botasaurus.py
- be
- Requisitos, tag de site e oportunidade — quem entra e qual venda cabe
- .rotateOnAxis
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
- qo
- qo
- fo
- wo
- Ko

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

## Communities (171 total, 42 thin omitted)

### Community 0 - "Lt"
Cohesion: 0.02
Nodes (17): ri(), ai, clone(), copy(), Ea(), ec, S(), s() (+9 more)

### Community 1 - "Lt"
Cohesion: 0.02
Nodes (26): ai, as(), copy(), Ea(), ec, S(), y(), A() (+18 more)

### Community 2 - "www/mcp-os/three.min.js"
Cohesion: 0.02
Nodes (82): _a, Ah, _allocateTargets(), ao(), _applyPMREM(), Ba, bind(), _blur() (+74 more)

### Community 3 - "public/mcp-os/three.min.js"
Cohesion: 0.02
Nodes (89): Ah, _allocateTargets(), ao(), _applyPMREM(), Ba, bi(), bind(), bindSkeletons() (+81 more)

### Community 4 - "pt"
Cohesion: 0.03
Nodes (4): eh, jt(), Mh, pt()

### Community 5 - ".toJSON"
Cohesion: 0.04
Nodes (10): ac, Al, r(), el, il(), Ll, ml, nl (+2 more)

### Community 6 - "vendor/three.min.js"
Cohesion: 0.02
Nodes (100): _allocateTargets(), ao(), _applyPMREM(), Ba, bind(), _blur(), br(), $c() (+92 more)

### Community 7 - "us"
Cohesion: 0.05
Nodes (12): clone(), cs, fs, hs, Jl, kl, Kn, Ql (+4 more)

### Community 8 - "ws"
Cohesion: 0.06
Nodes (51): bi(), bs, dispose(), ds(), F(), G(), k(), V() (+43 more)

### Community 9 - "ws"
Cohesion: 0.04
Nodes (78): bs, constructor(), d(), u(), dispose(), ei, s(), y() (+70 more)

### Community 10 - "copy"
Cohesion: 0.03
Nodes (13): ai, copy(), ec, S(), A(), Ne, re, rh (+5 more)

### Community 11 - "Lt"
Cohesion: 0.03
Nodes (8): ri(), as(), Ea(), en, is(), jn(), Lt, os()

### Community 12 - "constructor"
Cohesion: 0.04
Nodes (57): ze, br(), ca, co(), constructor(), d(), u(), Da (+49 more)

### Community 13 - ".toJSON"
Cohesion: 0.03
Nodes (11): ac, Al, r(), el, Ll, ml, nl, Rl (+3 more)

### Community 14 - "www/mcp-os/mcp-os-webgl.js"
Cohesion: 0.05
Nodes (64): buildStrandsPalette(), easePower2InOut(), flushPendingResumes(), getOptimizedDPR(), hexToRgb(), hexToRgbArr(), initAcidSquares(), initAntigravity() (+56 more)

### Community 15 - "se"
Cohesion: 0.03
Nodes (7): ht(), ia, la, se, vi(), h(), yt

### Community 16 - "se"
Cohesion: 0.04
Nodes (3): ia, se, yt

### Community 17 - "_"
Cohesion: 0.03
Nodes (52): _, ae(), at, bs(), bt(), ce(), ct(), dt (+44 more)

### Community 18 - "public/mcp-os/mcp-os-webgl.js"
Cohesion: 0.05
Nodes (64): buildStrandsPalette(), easePower2InOut(), flushPendingResumes(), getOptimizedDPR(), hexToRgb(), hexToRgbArr(), initAcidSquares(), initAntigravity() (+56 more)

### Community 19 - ".toJSON"
Cohesion: 0.03
Nodes (14): ac, Al, bl, r(), dc, el, fl, gl (+6 more)

### Community 20 - "_"
Cohesion: 0.03
Nodes (52): _, ae(), at, bs(), bt(), ce(), ct(), dt (+44 more)

### Community 21 - "constructor"
Cohesion: 0.05
Nodes (43): ca, constructor(), d(), u(), Da, v(), ei, s() (+35 more)

### Community 22 - "se"
Cohesion: 0.03
Nodes (8): as(), Da, ia, is(), la, os(), se, yt

### Community 23 - "e"
Cohesion: 0.04
Nodes (30): bindSkeletons(), cl, i(), dl, hl, ic, ii, il() (+22 more)

### Community 24 - "Ce"
Cohesion: 0.05
Nodes (11): Te(), Ce, fa, $l, parseObject(), qn, sh, ta (+3 more)

### Community 25 - "pt"
Cohesion: 0.03
Nodes (8): eh, je, jt(), pt(), _s(), n(), updateMatrixWorld(), Dt()

### Community 27 - "ws"
Cohesion: 0.06
Nodes (49): bi(), bs, dispose(), ds(), F(), G(), k(), V() (+41 more)

### Community 28 - "ds"
Cohesion: 0.11
Nodes (22): ds(), F(), G(), k(), V(), z(), ge, F() (+14 more)

### Community 29 - "sr"
Cohesion: 0.06
Nodes (16): cr, er, v(), ke, ki(), sr(), C(), et() (+8 more)

### Community 30 - "e"
Cohesion: 0.04
Nodes (34): ze, cl, i(), n(), dl, er(), H(), O() (+26 more)

### Community 31 - "zl"
Cohesion: 0.11
Nodes (7): n(), fo(), mo(), l(), pc, po, zl

### Community 32 - ".copy"
Cohesion: 0.05
Nodes (24): er, v(), he(), Ie(), ke, Lt, Ne(), or (+16 more)

### Community 34 - "ol"
Cohesion: 0.04
Nodes (23): bindSkeletons(), cl, n(), dl, ic, load(), oc, ol (+15 more)

### Community 35 - "vt"
Cohesion: 0.03
Nodes (5): bl, dc, fl, gl, vt

### Community 36 - "tn"
Cohesion: 0.05
Nodes (11): _a, bo, Do, dt(), $e(), is(), ms(), Qe() (+3 more)

### Community 37 - "MainActivity"
Cohesion: 0.07
Nodes (27): android.app.Activity, android.content.Intent, android.net.Uri, android.os.Bundle, android.os.Handler, MainActivity, NativeBridge, android.view.KeyEvent (+19 more)

### Community 38 - "app/page.tsx"
Cohesion: 0.08
Nodes (42): anosDesde(), COR, DetalheProspeccao(), DIAGNOSTICO, dynamic, notaGoogle(), OPORTUNIDADE, ScriptsAbordagem() (+34 more)

### Community 39 - "tn"
Cohesion: 0.05
Nodes (9): bo, dt(), $e(), ms(), Qe(), Rs, ss(), tn (+1 more)

### Community 40 - "Ce"
Cohesion: 0.02
Nodes (35): _e(), Ce, ci, clone(), fa, fs, hh, hs (+27 more)

### Community 41 - ".constructor"
Cohesion: 0.04
Nodes (12): Aa, Ah, bt, ct(), es(), li(), ns(), qc (+4 more)

### Community 42 - "sendportal.ts"
Cohesion: 0.08
Nodes (37): dynamic, dynamic, dynamic, GET(), FormNovaCampanha(), dynamic, NovaCampanhaPage(), dynamic (+29 more)

### Community 43 - "vt"
Cohesion: 0.03
Nodes (4): bl, fl, gl, vt

### Community 45 - "lucide-react"
Cohesion: 0.08
Nodes (31): body, display, metadata, viewport, BotaoEnriquecerBI(), handleEnriquecer(), ScriptsAbordagemProps, ComandoItem (+23 more)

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
Cohesion: 0.04
Nodes (12): _a, bo, Do, dt(), $e(), ms(), Qe(), Rs (+4 more)

### Community 52 - "pt"
Cohesion: 0.03
Nodes (6): eh, jt(), pt(), _s(), n(), updateMatrixWorld()

### Community 53 - "bt"
Cohesion: 0.04
Nodes (17): Re(), Aa, bt, ct(), ei, es(), gs, ii (+9 more)

### Community 54 - "W"
Cohesion: 0.07
Nodes (12): bi(), Fs(), _i(), on, pn, pt, Si(), un (+4 more)

### Community 56 - "St"
Cohesion: 0.03
Nodes (8): fs, Jl, kl, Kn, Ql, St, vl(), Yl

### Community 57 - ".constructor"
Cohesion: 0.05
Nodes (9): Aa, bt, ct(), es(), li(), ns(), Ra, Tt (+1 more)

### Community 58 - "sn"
Cohesion: 0.04
Nodes (12): an, cn, dn, fn, hn, la, ln, on (+4 more)

### Community 59 - "sn"
Cohesion: 0.05
Nodes (11): an, cn, dn, fn, hn, ln, on, pn (+3 more)

### Community 60 - "U"
Cohesion: 0.05
Nodes (15): ai(), ci(), di(), gi(), hi(), ii(), li(), mi() (+7 more)

### Community 61 - "sn"
Cohesion: 0.04
Nodes (12): an, cn, dn, fn, hn, ln, ls(), on (+4 more)

### Community 62 - "places.mjs"
Cohesion: 0.11
Nodes (30): CANAIS_DISPONIVEIS, coletarLeads(), inserirLead(), env, RAIZ, buscar(), buscarApify(), buscarBotasaurus() (+22 more)

### Community 63 - "U"
Cohesion: 0.05
Nodes (17): ai(), ci(), di(), fi(), gi(), hi(), ii(), li() (+9 more)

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

### Community 69 - "q"
Cohesion: 0.08
Nodes (9): As(), br, p(), gr, K, kr, nr, q (+1 more)

### Community 71 - "McpOsThemeManager"
Cohesion: 0.12
Nodes (11): ALL_IMAGES, FLOWERS_IMAGES, GALLERY_PRESETS, GYM_IMAGES, IMAGE_GALLERIES, isGalleryPreset(), MOTIVATION_IMAGES, RED_IMAGES (+3 more)

### Community 72 - "q"
Cohesion: 0.08
Nodes (10): As(), br, gr, K, kr, nr, q, Vr() (+2 more)

### Community 74 - "ks"
Cohesion: 0.10
Nodes (3): ge(), ks, me()

### Community 75 - "it"
Cohesion: 0.14
Nodes (4): Ds(), it, St, ui()

### Community 76 - "ks"
Cohesion: 0.10
Nodes (3): ge(), ks, me()

### Community 77 - "Lc"
Cohesion: 0.08
Nodes (4): bc, getInput(), getOutput(), Lc

### Community 78 - "Lc"
Cohesion: 0.08
Nodes (4): bc, getInput(), getOutput(), Lc

### Community 79 - "leadpulse-mcp.mjs"
Cohesion: 0.16
Nodes (23): buscarAnuncios(), ehDaEmpresa(), GENERICAS, normal(), POR_EMPRESA, resumirAnuncios(), buscarDecisoresLinkedIn(), detectarTechStack() (+15 more)

### Community 84 - ".copy"
Cohesion: 0.09
Nodes (10): he(), Ie(), Lt, Ne(), or, Ot, Ti(), ur() (+2 more)

### Community 88 - "it"
Cohesion: 0.14
Nodes (3): Ds(), it, St

### Community 89 - "tn"
Cohesion: 0.13
Nodes (7): fr(), A(), E(), m(), p(), ns(), tn

### Community 90 - "tn"
Cohesion: 0.15
Nodes (6): fr(), A(), E(), m(), ns(), tn

### Community 91 - ".z"
Cohesion: 0.08
Nodes (4): Gs(), Hs(), qs(), Xs()

### Community 92 - "W"
Cohesion: 0.06
Nodes (14): bi(), Fs(), _i(), on, pn, pt, rn, Si() (+6 more)

### Community 93 - ".z"
Cohesion: 0.08
Nodes (4): Gs(), Hs(), qs(), Xs()

### Community 95 - "prospeccao.ts"
Cohesion: 0.14
Nodes (19): dynamic, GET(), GoogleMapsScraperView(), dynamic, MapsScraperPage(), Prospeccao(), formatarLeadSqlite(), getSqliteDb() (+11 more)

### Community 96 - "be"
Cohesion: 0.14
Nodes (9): be(), gt, nn(), rn, l(), Se(), zr, h() (+1 more)

### Community 97 - "._update"
Cohesion: 0.10
Nodes (4): jo, Ko, wo, xo

### Community 98 - "ar"
Cohesion: 0.08
Nodes (8): ar, dr(), kt(), mr, Ot, pr(), Ut(), yr

### Community 99 - "ar"
Cohesion: 0.16
Nodes (3): ar, dr(), pr()

### Community 101 - "Ce"
Cohesion: 0.05
Nodes (8): Ce, gs, sh, ts(), Wl, v(), ys, Ee()

### Community 103 - ".update"
Cohesion: 0.16
Nodes (4): cs, is, rr, Ys()

### Community 104 - "en"
Cohesion: 0.05
Nodes (16): ca, cs, v(), en, fo(), go, hs, mn (+8 more)

### Community 105 - "wo"
Cohesion: 0.18
Nodes (3): jo, wo, xo

### Community 107 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 108 - "CLAUDE.md — instruções para o agente"
Cohesion: 0.11
Nodes (15): 1.1 O painel — a lista numa tela, 1. As possibilidades, 2.1 Os campos do nicho, 2. O cliente ideal — antes de qualquer nicho novo, 3. O que precisa estar configurado, 4.1 Aprendizados — a pasta melhora com o uso, 4. As travas — o que você NUNCA faz sozinho, 5. As armadilhas — o erro × o que ele significa (+7 more)

### Community 109 - "V"
Cohesion: 0.09
Nodes (4): De(), ji(), qi(), V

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

### Community 125 - ".update"
Cohesion: 0.16
Nodes (4): cs, is, rr, Ys()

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

### Community 147 - "be"
Cohesion: 0.16
Nodes (7): be(), gt, nn(), l(), Se(), h(), l()

### Community 148 - "Requisitos, tag de site e oportunidade — quem entra e qual venda cabe"
Cohesion: 0.33
Nodes (5): 1. Requisito elimina, 2. A tag de site separa as vendas, 3. Oportunidade: o marketing do site está fraco?, Juntando tudo, Requisitos, tag de site e oportunidade — quem entra e qual venda cabe

### Community 149 - ".rotateOnAxis"
Cohesion: 0.20
Nodes (3): Ee(), Te(), xe()

### Community 150 - "mcp_server.test.mjs"
Cohesion: 0.40
Nodes (3): __dirname, __filename, mcpScript

### Community 151 - "build_apk.sh"
Cohesion: 0.50
Nodes (3): JAVA_HOME, PATH, build_apk.sh script

### Community 152 - "generate_icons.py"
Cohesion: 0.67
Nodes (3): create_master_icon(), main(), generate_icons.py Gera ícones profissionais oficiais em alta definição para o…

### Community 167 - "fo"
Cohesion: 0.24
Nodes (4): fo(), mo(), l(), po

## Knowledge Gaps
- **329 isolated node(s):** `SOFT_IMAGES`, `MOTIVATION_IMAGES`, `GYM_IMAGES`, `FLOWERS_IMAGES`, `RED_IMAGES` (+324 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 2142 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **42 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ws()` connect `ws` to `.copy`, `Lt`, `public/mcp-os/three.min.js`, `vt`, `en`, `tn`, `pt`, `se`, `yo`, `Ce`, `.constructor`, `St`, `ds`, `e`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Why does `ws()` connect `ws` to `.copy`, `Lt`, `vt`, `tn`, `Ce`, `vendor/three.min.js`, `yo`, `.constructor`, `se`, `constructor`, `St`, `e`, `pt`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Why does `_` connect `_` to `Lt`, `Lt`, `vendor/three.min.js`, `public/mcp-os/mcp-os-webgl.js`, `be`, `Ce`, `e`, `.copy`, `V`, `U`, `q`, `en`, `it`, `ks`, `tn`, `W`, `.z`, `ar`, `Ce`, `.update`, `fe`, `le`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **What connects `SOFT_IMAGES`, `MOTIVATION_IMAGES`, `GYM_IMAGES` to the rest of the system?**
  _329 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Lt` be split into smaller, more focused modules?**
  _Cohesion score 0.02069115409693545 - nodes in this community are weakly interconnected._
- **Should `Lt` be split into smaller, more focused modules?**
  _Cohesion score 0.020132931447561637 - nodes in this community are weakly interconnected._
- **Should `www/mcp-os/three.min.js` be split into smaller, more focused modules?**
  _Cohesion score 0.020264681555004136 - nodes in this community are weakly interconnected._