# Progresso — FUTURAS ESTRELAS (retomar sessão)

Estado: **QA pós-afinar ✓ + Ficha de inscrição 1–5 ✓ (tudo por commitar). Pendente (só depende do utilizador): URLs sociais para footer clicável + domínio (SITE_URL/WHATSAPP_NUMBER) + dados donativo (DONATION_*).**

## Sessão atual (parte 4): ficha de inscrição — 1 a 5 + design
### Alterações feitas (lint ✓, tsc ✓, build ✓ 15 rotas, qa-shot ✓, form testado no browser ✓)
1. **Validação no cliente** (`InscricaoForm.tsx`): `inscricaoSchema.safeParse(form)` **antes** do `fetch` — submit vazio mostra os 5 erros **sem qualquer pedido de rede** (medição: `posts: 0`). Só depois faz POST.
2. **Foco no 1º campo com erro**: `focusField()` → `document.getElementById(name)` + `focus({preventScroll})` + `scrollIntoView({block:"center"})`, chamado via `requestAnimationFrame` após `setErrors` (tanto no erro local como no `fieldErrors` do servidor). Cada erro tem `id="<campo>-error"` e o input `aria-describedby` a apontar para ele + `required`. *(Nota: não usar refs — o lint `react-hooks/refs` proíbe criar ref-callbacks em render; `getElementById` resolve e é mais simples.)*
3. **Rascunho automático**: grava em `localStorage["fe:inscricao:draft:v1"]` dentro de `set()` (só quando há valor; remove quando fica vazio); recupera no `useEffect` de montagem (após `setToday`, dentro de `try/catch`, só aceita chaves string não vazias); mostra "Recuperámos o rascunho anterior. [Limpar]" (`clearDraft`); limpa no sucesso.
4. **Número de referência**: `saveInscricao` devolve agora o id — Neon `INSERT … RETURNING id` (cast para `Record<string,unknown>[]`, o `neon()` v1 não aceita genérico), SQLite `result.lastInsertRowid`; a API devolve `{ok:true, referencia:"0010"}` (padStart 4) e o ecrã de sucesso mostra **"Número de referência #XXXX"**.
5. **Honeypot + rate limit** (`route.ts`): campo oculto `homepage` (`sr-only`, `tabIndex=-1`) → se preenchido, responde `{ok:true}` **sem guardar** e sem `referencia` (não denuncia o filtro); rate limit **5 pedidos / 10 min por IP** em `Map` no módulo (`x-forwarded-for`, limpeza acima de 500 chaves) → 429 com "Demasiadas tentativas…". *Em serverless/Vercel cada instância tem o seu bucket — reavaliar se mudar de hospedagem.*
6. **Design/preenchimento**: 3 secções numeradas (`01 —— ATLETA`, `02 —— ENCARREGADO`, `03 —— FUTEBOL`) com linha divisória; **barra de progresso "Preenchimento 0/5"** (conta só os obrigatórios, anima `transition-[width]`); inputs com `py-3` (alvos de toque maiores) + `focus:ring-2 focus:ring-gold-btn/25`; `maxLength` em todos, `autoComplete` (`name` no encarregado, `tel`, `email`, `off` nos restantes), `inputMode`, `enterKeyHint`.

### Testes executados (`scripts` temporários, removidos depois)
- Submit vazio → 5 erros, foco `nomeAtleta`, **0 pedidos de rede** ✓
- Preenche parcial → reload → valores + aviso de rascunho recuperados ✓; após sucesso rascunho = `null` ✓
- Blur com email inválido → `#email-error` ✓
- Submit válido → "Inscrição enviada!" + `#0009` (1 só POST) ✓
- Honeypot → `200 {ok:true}` sem `referencia` ✓
- Rate limit → `[400,400,400,429,429,429,429]` (janela já usada por C+honeypot) ✓
- `node scripts/qa-shot.js` → `{overflowDesktop:false, overflowMobile:false, api:200 ok+referencia, errors:[]}` ✓
- Screenshots: `page-inscricao.png` (desktop), `inscricao-mobile-erros.png` (erros vermelhos, sem overflow), `inscricao-progresso.png` (barra 2/5 = 40%) ✓
- **NOTA**: o `[role="alert"]` que aparece na página é o `__next-route-announcer__` do próprio Next (dentro de shadow DOM — o `querySelectorAll` não o vê, o Playwright sim). Não é do form.
- **NOTA QA**: o rate limit é memória do processo — **reiniciar o servidor antes de correr `qa-shot.js`** se a janela de 10 min estiver gasta, senão a API do teste dá 429.

## Sessão atual (parte 3): QA pós-afinar + fix da corrida do qa-shot
- **`scripts/qa-shot.js` — `ready()` corrigido** (a nota da parte 2 estava correta: o scroll não revelava as secções baixas):
  1. Espera `document.documentElement.dataset.revealReady === "1"` (timeout 6s) antes de scrollar — elimina a corrida com a hidratação do `Reveal`.
  2. Causa real do footer/QuemSomos a preto no screenshot mobile: `html { scroll-behavior: smooth }` (globals.css:16) faz o `window.scrollTo(0, y)` programático nunca alcançar as secções baixas antes de voltar ao topo → IntersectionObserver nunca disparava. Fix: `root.style.scrollBehavior = "auto"` durante a passagem (restaura no fim) + espera até todos os `[data-reveal]` terem `is-visible` (timeout 5s) antes de voltar ao topo.
- **Verificações**: `npm run lint` ✓, `npx tsc --noEmit` ✓, `npm run build` ✓ (15 rotas), `node scripts/qa-shot.js` → `{overflowDesktop:false, overflowMobile:false, api:{status:200,ok:true}, errors:[]}` ✓, `node scripts/qa-reveal-test.js` → before opacity 0 → after 1, SPA `/sobre` allVisible, errs [] ✓, `node scripts/qa-measure.js` → **scrollH 941** (hero 515, barra 515–641, cartão 510–651, h2 691, p 775, botão 835–879, cards 687–833, footer 884–941) = ref ✓.
- **Screenshots conferidos**: `home-desktop.png` (igual à referência) e `home-mobile-full.png` (Quem Somos completo + footer 1 linha com ícones + `#FuturasEstrelas`, sem preto).
- Servidor: rebuild + `next start` (porta 3000) antes do QA — obrigatório após editar fontes.

## Sessão atual (parte 2): animações cascata + afinar ritmo vertical
### A) Animações cascata (feito, verificado)
- Mecanismo sem libs: `globals.css` (`.anim-d1…d6` + `[data-reveal]`/`[data-cascade]` + prefers-reduced-motion), script inline no `<body>` (`has-reveal` antes da pintura + safety 4s via `data-reveal-ready`), `src/components/Reveal.tsx` (IntersectionObserver, re-observa no `usePathname` p/ SPA).
- Aplicado: Hero/PageHero (fade-up encadeado), ValuesBar, EventCard, QuemSomos, Footer + todas as páginas secundárias (sobre/academia/eventos/galeria/contato/inscricao/donativos).
- QA: `scripts/qa-reveal-test.js` ✓ (escondido antes do scroll → revela; SPA OK; errs []). `qa-shot.js` espera 1700ms no fim do scroll.
- ~~NOTA: `qa-shot.js` tem corrida com hidratação~~ ✓ RESOLVIDO na parte 3 (`waitForFunction(data-revealReady)` + `scroll-behavior:auto`).

### B) Afinar +71px (feito — scrollH 1012→941, ref=941 ✓)
Comparação pixel-a-pixel ref (`UI Landing Page.png`) vs atual via `scripts/qa-scan.js`, `qa-overlay.js`, `qa-crop.js` (overlays em `scripts/qa/`).
- **Hero**: `lg:pb-1→pb-6`, subtítulo `lg:mt-6→mt-4`, botões `lg:mt-9→mt-3` (botões estavam encostados em baixo vs ref com respiro) → barra 527→515 (ref ~513).
- **EventCard**: `lg:gap-2 lg:p-5→gap-1.5 p-4`, label `lg:text-[15px]→[14px]` → cartão 157→141 (bottom 679→651, ref ~650).
- **page.tsx**: spacer `lg:h-3→lg:h-0` e `lg:h-1→lg:h-0`.
- **QuemSomos**: h2 `mt-3→mt-2` + `leading-[1.22]→[1.16]`, p `mt-3→mt-2`, botão wrapper `mt-5→mt-2`, botão `h-12→h-11`.
- **Footer**: `lg:py-4→lg:py-3.5` (h 61→57, ref 58).
- **Bola decorativa**: `h-[300px]→h-[285px]` (transbordava e dava scroll fantasma +10).
- **Medição final** (`node scripts/qa-measure.js`): scrollH **941 = ref** ✓; barra 515–641, cartão 510–651, label 660, h2 691, p 775, botão 835–879, cards 687–833 (ref 688–832), linha footer 884 (ref 883), fim 941 ✓ — todos ±5px.
- ~~Ainda NÃO re-verificado: qa-shot completo + screenshots mobile~~ ✓ (feito na parte 3).

### C) "Ligar" ícones sociais do footer — BLOQUEADO, precisa do utilizador
- Ícones hoje são decorativos (`<span>`). Para ligar **preciso das URLs**: Instagram, Facebook, YouTube (+ WhatsApp usa `WHATSAPP_NUMBER` quando existir). Não inventar URLs (regra crítica).
- Plano: env vars `SOCIAL_INSTAGRAM/FACEBOOK/YOUTUBE` (ou literais no `Footer.tsx` se o utilizador dar os links) → `<a target="_blank" rel="noopener noreferrer">`; sem URL mantém `<span>`.

### Pendências gerais
1. ~~Commitar TUDO + push~~ ✓.
2. ~~Correr `node scripts/qa-shot.js` e conferir screenshots (desktop+mobile) após afinar~~ ✓ (parte 3).
3. URLs sociais do utilizador → footer clicável. **BLOQUEADO** (não inventar URLs).
4. `.env`/Vercel: `SITE_URL`, `WHATSAPP_NUMBER`, `DONATION_IBAN/HOLDER/PAYPAL`.
5. Ficha de inscrição — **restantes melhorias (6, 7, 9) do plano**, pendentes de decisão:
   - 6. `experiencia`/`posicao` texto livre → `<select>` **precisa das opções oficiais do utilizador** (não inventar).
   - 7. Deteção de duplicado (mesmo telefone+nome em 24h) com aviso.
   - 9. Texto legal de proteção de dados de menores (Lei 22/11, Angola).
   - (1–5 + design feitos — ver "parte 4".)

## Sessão atual: página `/donativos` + correção de zoom
- **Zoom em faixas** (resolvido, ver secção abaixo) + **página nova `/donativos`**:
  - `src/app/donativos/page.tsx`: PageHero, 4 cards "Onde vai o teu apoio", secção "Como doar" (Transferência/Multicaixa com IBAN, PayPal, WhatsApp) + banner "ajudar sem dinheiro". Dados via env: `DONATION_IBAN`, `DONATION_HOLDER`, `DONATION_PAYPAL`, `WHATSAPP_NUMBER` — sem env, mostra fallbacks "em breve" (não inventar dados).
  - `src/components/CopyButton.tsx`: botão copiar IBAN (clipboard API + estado "Copiado" 2s).
  - Links: Header nav + `sitemap.ts` com `/donativos`.
  - `.env.example` já documenta as 3 variáveis DONATION_*.
  - Tweak `ValuesBar`: fonte dos títulos `clamp(9.5px,1.7cqw,13px)` (estavam grandes).
  - `scripts/qa-shot.js`: `/donativos` no loop de páginas + captura mobile fullPage com check de overflow.
- **Verificações**: `npm run lint` ✓, `npx tsc --noEmit` ✓, `npm run build` ✓ (15 rotas), `node scripts/qa-shot.js` → tudo false/ok/[] ✓; servidor reiniciado após rebuild.
- **Screenshots** `page-donativos.png` (1672) e `page-donativos-mobile.png` (390 fullPage): nav ativa, grid 2-col desktop, fallbacks "em breve" visíveis, footer 1 linha mobile, sem overflow.

## Sessão atual: site "muito ampliado" só ficava bem a 80% de zoom
- **Causa**: design afinado para viewport 1672×941 (referência `UI Landing Page.png`); em portátil 1366×768 a 100% tudo ficava grande/desproporcionado.
- **Solução aplicada** em `src/app/globals.css` (depois do `html { scroll-behavior }`): `zoom` do documento em **faixas de media query** só para desktop `min-width: 1024px`:
  - 1024–1123 → 0.65 · 1124–1223 → 0.70 · 1224–1323 → 0.75 · **1324–1423 → 0.81 (1366)** · 1424–1523 → 0.87 · 1524–1623 → 0.93 · 1624–1671 → 0.97 · ≥1672 → 1 (natural).
- **Alternativa testada e rejeitada**: `zoom: calc(100vw / 1672px)` funciona no Chromium mas não foi validada em Firefox/WebKit (binários Playwright não instalados) — as faixas são portáveis.
- **Verificações**: `npm run lint` ✓, `npx tsc --noEmit` ✓, `npm run build` ✓, `node scripts/qa-shot.js` → `overflowDesktop: false`, `overflowMobile: false`, API `{ok:true}`, `errors: []`.
- **Screenshot** `scripts/qa/final-1366.png` (1366×768): hero, barra de valores, cartão evento e Quem Somos cabem no ecrã sem ampliação — equivalente a ~80% de zoom.
- Testes Playwright manuais: sem overflow horizontal e sem colisões logo→nav→botão em 1024/1124/1280/1366/1440/1536/1672/1920; mobile 390 intacto (faixas só ≥1024).
- Nota: `zoom` em `html` mantém `position: fixed` do menu móvel a funcionar (só é usado <1024, onde não há zoom).

## Verificações finais (tudo ✓)
- `npm run lint` 0 erros, `npx tsc --noEmit` ✓, `npm run build` ✓ (14 rotas).
- `node scripts/qa-shot.js`: `overflowDesktop: false`, `overflowMobile: false`, API POST → `{ok:true}`, `errors: []`.
- Métricas homepage 1672px vs referência: parágrafo Quem Somos **2 linhas** (540px), hero/fim da barra 527 (ref ≈520), gap botão→footer 4px (ref ≈0), footer 61px (ref 58), `scrollH` = fim do footer (1012, sem scroll fantasma — bola decorativa `h-[380px]→h-[300px]`).
- Residual conhecido: página 1012 vs ref 941 (+71px acumulados no ritmo vertical do QuemSomos — aceitável; afinar só se o utilizador pedir).
- **Comparação visual desktop+mobile vs referências: conforme o esperado** (parágrafo 2 linhas, barra 4-em-linha mobile, cartão evento row, QuemSomos centrado/3 cards sem desc, footer 1 linha, header hambúrguer+botão).
- **Formulário `/inscricao` testado no browser**: submit vazio → fieldErrors vermelhos ✓; preencher+submit → "Inscrição enviada!" com "Fazer outra inscrição" ✓ (o 400 na consola é do submit vazio, esperado).
- **Páginas secundárias revistas** (`page-*.png`): sobre/academia/eventos/galeria/contato/inscricao sem desvios.

## Correção desta sessão: `public/images/stadium.jpg`
- A imagem original tinha **inset retangular embutido** (picture-in-picture, x≈110–274, y≈58–114) visível em `/eventos` e `/galeria`.
- Reparada com sharp: faixa inferior (y≥58) reconstruída a partir do pitch limpo do lado esquerdo (extract+flop+resize) com feather de 8px na junção; borda residual máxima 2.2 (invisível).
- Cache do Next Image limpo (`.next/cache/images`) e rebuild feito — `/_next/image` serve a versão limpa (edge@111 = 0).
- Ficheiros de debug removidos; screenshot `eventos-img-only.png` confirma estádio limpo.

## Programação oficial 19/12/26 (secção em `/eventos`)
- Timeline `<ol>` com 11 entradas (09h DJ → 14h30 fim), badge de hora dourado + linha conectora, dados exatamente como fornecidos pelo utilizador (não inventar).
- Título "Dia de actividade — das 10h00 às 14h30."; subtexto com data/local/DJ desde as 9h00.
- Verificado: lint ✓, tsc ✓, build ✓ (14 rotas), desktop ✓, mobile 390px `overflow: false` ✓, consola sem erros (o 404 inicial era manifest obsoleto — reiniciar `next start` após rebuild).

## Feito (todas as sessões)
- Design system em `globals.css` (@theme cores gold/ink, font Archivo via `next/font/google` 400–900 + itálico, utilitários `btn-gold`, `btn-ghost`, `label-gold`, `text-gold-gradient`, `card-dark`, `field-*`, animações fade-up).
- `layout.tsx`: `lang="pt"`, metadata PT + OG/keywords, monta Header + main + Footer globais.
- Componentes em `src/components/`: `Header`, `Hero`, `ValuesBar`, `EventCard`, `QuemSomos`, `Footer` (ícones sociais **não clicáveis**), `PageHero`, `InscricaoForm`.
- Páginas: `/`, `/sobre`, `/academia`, `/eventos`, `/galeria`, `/contato`, `/inscricao` — todas com metadata própria.
- Inscrições: `src/lib/schema.ts` (zod + `calcIdade` + `formatPhone`), `src/lib/db.ts` (`node:sqlite`, `data/inscricoes.db` gitignored), `POST /api/inscricoes` (valida, devolve fieldErrors); WhatsApp só via `process.env.WHATSAPP_NUMBER` (`.env.example`).
- SEO: `sitemap.ts`, `robots.ts` (usam `SITE_URL` ou localhost).
- QA: `scripts/qa-shot.js` — agora com `ready()` à prova de bloqueio (fonts/decode com timeout + scroll p/ lazy), listener de consola antes do `goto`, captura `home-mobile-full.png` (fullPage) e API test.

## Sessão atual (ronda desktop+mobile — escopo escolhido pelo utilizador)
Referências: `UI Landing Page.png` (desktop 1672×941) e `ui web App.png` (mobile 941×1672).

### Alterações feitas (todas verificadas: lint/tsc/build/qa-shot/visual/form ✓)
- **Hero**: foto desktop `h-[488px]→h-[648px]` (continua atrás do cartão de evento como na referência), fade inferior `h-40`, secção perdeu `overflow-hidden`, borda diagonal `h-[648px]`; **última correção**: `overflow-hidden` no contentor da borda diagonal (sem ela dava `overflowDesktop: true`).
- **Hero**: `lg:pb-8→lg:pb-1`, `min-h-[509px]→[490px]`; subtítulo mobile em 3 linhas (`<br className="lg:hidden">` após "campeões,").
- **page.tsx**: barra `lg:pt-2→pt-0`, cartão evento `-mt-[9px]→-mt-[5px]`, spacer antes do footer `lg:h-12→lg:h-1`.
- **ValuesBar**: altura `lg:h-[102px]→lg:h-[124px]` (referência ≈125); mobile agora **4 colunas numa linha**, ícone por cima (`scale-[0.78]`), texto 11px, divisores visíveis no mobile.
- **EventCard**: row em TODOS os tamanhos (foto `w-[48%] lg:w-[274px]`), fontes compactas (título 21→28px, p-4/p-5, gap-1.5/2) para cartão ≈145px como a referência.
- **QuemSomos**: parágrafo `max-w-[480px]→[540px]` (objetivo: **2 linhas** como referência), `mt-4→mt-3` (título/p), `mt-6→mt-5` + botão centrado no mobile (`flex justify-center lg:justify-start`), cards mobile `grid-cols-3` **sem descrição** (só ícone+título, como referência), `text-[12px] sm:text-[15px]`.
- **Header**: mobile = **hambúrguer à esquerda do botão** (ordem trocada), label sempre **"Inscreva-se Agora"** (antes "Inscrever"), hambúrguer = 3 linhas douradas sem caixa/borda, divisor vertical dourado após o logo (`sm:block`); nav desktop `ml-[260px]`.
- **Footer**: `lg:py-7→lg:py-4`; mobile = uma só linha (ícones à esquerda + `#FuturasEstrelas` à direita), texto central "Futuras Estrelas | Luanda, Angola" só `lg:block`.
- **Lint**: `/* eslint-disable @typescript-eslint/no-require-imports */` no topo de `qa-shot.js`; `eslint-disable-next-line react-hooks/set-state-in-effect` no `useEffect` do `new Date()` em `InscricaoForm` (regra nova; hidratação justifica).

### Verificações desta sessão
- `npm run lint` ✓ (0 erros), `npx tsc --noEmit` ✓, `npm run build` ✓ (14 rotas).
- `node scripts/qa-shot.js`: API POST → `{ok:true}` ✓, `errors: []` ✓, `overflowDesktop: false` ✓, `overflowMobile: false` ✓ (a primeira corrida deu `overflowDesktop: true` — resolvido com `overflow-hidden` no contentor da borda diagonal do Hero).
- Screenshots desktop+mobile conferidos vs referências ✓; form testado ✓; páginas secundárias revistas ✓; stadium.jpg reparado + cache limpo ✓.

## Decisões confirmadas pelo utilizador
- Botão "Assista ao Vídeo" → âncora `#video` (placeholder na homepage).
- Ícones sociais do footer → decorativos, não clicáveis.
- Idade no form → só coerência (data no passado, idade exibida); sem limites inventados.
- Ronda QA = **desktop + mobile completos** (escopo escolhido).

## Próximos passos
1. ~~Conferir screenshots novos~~ ✓ (feito).
2. ~~Testar form completo no browser~~ ✓ (feito — validação + sucesso OK).
3. ~~Rever screenshots das páginas secundárias~~ ✓ (feito — sem desvios; stadium.jpg reparado).
4. Quando houver domínio: preencher `SITE_URL` e `WHATSAPP_NUMBER` no `.env`.
5. Quando houver dados bancários: preencher `DONATION_IBAN`, `DONATION_HOLDER`, `DONATION_PAYPAL` (a página `/donativos` mostra "em breve" enquanto vazios).

## Como correr
```
npm run build; npm run start   # servidor (estava: next start na porta 3000)
node scripts/qa-shot.js        # screenshots em scripts/qa/ (~1 min)
```
Nota: o servidor `next start` usa o build — depois de editar fontes é **obrigatório** rebuildar (matar o processo da porta 3000, `npm run build`, `npm run start`).

## Regras críticas
- Não inventar: preços, horários, número de WhatsApp, URLs sociais.
- Conteúdo oficial: evento "Abertura Oficial", 19 Dezembro 2026 às 10H00, Campo do Mano Chaba, Cacuaco – Luanda.
- Sem scroll horizontal; imagens sem distorção; sem links quebrados.
- `cacheComponents: true` → **não** usar `export const dynamic` nas routes; `new Date()` não pode aparecer em render de client components (usar `useEffect`).
- Playwright MCP (browser) estava a dar timeout — usar `scripts/qa-shot.js` via node para QA.
