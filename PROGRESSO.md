# Progresso — FUTURAS ESTRELAS (retomar sessão)

Estado: **Rota `/donativos` criada e verificada (lint/tsc/build/qa-shot ✓, screenshots desktop+mobile ✓) + zoom em faixas RESOLVIDO. Commitado (244c5ed + 7a1f156). Só falta domínio (SITE_URL/WHATSAPP_NUMBER) + dados de donativo (DONATION_IBAN/HOLDER/PAYPAL).**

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
