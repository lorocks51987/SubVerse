# DESIGN — Sistema visual e de motion da SubVerse

> Como o site deve **parecer e se mover**. Requisitos de produto: [PRD.md](PRD.md) · Regras comerciais: [REGRAS_DE_NEGOCIO.md](REGRAS_DE_NEGOCIO.md)

---

## 1. Princípios

1. **Preto, branco e concreto.** Sem cores de marca além do monocromático; o contraste é a identidade.
2. **Editorial cinematográfico.** Tipografia gigante, fotos grandes, cenas que reagem ao scroll.
3. **Comprar é fácil; ler é opcional.** Toda página leva à Loja em 1 clique; textos de compra são diretos.
4. **Movimento com propósito.** Animação guia o olhar e revela conteúdo — nunca esconde produto nem atrasa a compra.
5. **Leve no celular.** Se um efeito trava em celular comum, ele sai.

## 2. Cores (tokens em `src/styles.css`)

| Token | Valor | Uso |
|---|---|---|
| `--background` | `oklch(0.09 0 0)` | Fundo geral |
| `--foreground` | `oklch(0.97 0 0)` | Texto principal, botões primários |
| `--muted-foreground` | `oklch(0.62 0 0)` | Texto secundário, labels |
| `--border` | `oklch(0.26 0 0)` | Linhas e divisores |
| `--concrete` | `oklch(0.42 0 0)` | Superfícies "concreto" |
| `--ink` | `oklch(0.05 0 0)` | Preto mais profundo |

- Fotos de produto e de rua em **cor**: a interface é preto e branco, e o contraste com as fotos coloridas de rua é o que dá energia ao site. Editoriais do drop podem continuar P&B.
- Use as classes de token (`bg-background`, `text-foreground`…), nunca cores soltas.

## 3. Tipografia

| Família | Classe/uso | Papel |
|---|---|---|
| **Anton** | `font-display`, `display-xl`, `display-lg` | Títulos, nomes de peças, preços |
| **Archivo** | `font-sans` (padrão) | Parágrafos e descrições |
| **JetBrains Mono** | `tech`, `font-mono` | Labels, metadados, botões, contadores |

- Labels técnicos em **CAIXA ALTA** (`tech`: 11 px, espaçamento 0.18em). Nenhum rótulo menor que `text-[0.65rem]` — legibilidade no celular.
- Títulos de compra curtos e legíveis; poesia fica no manifesto.

## 4. Layout e espaçamento

- Largura máxima do conteúdo: `max-w-[1600px]`; laterais `px-5` (celular) / `md:px-8`.
- Menu fixo de 64 px (`h-16`); páginas internas começam com `pt-24 md:pt-28`.
- Respiros verticais: celular `py-14`/`py-16`, desktop `md:py-28`/`md:py-36`. **No celular, aproveitar o espaço** — nada de seções com altura vazia.
- Grade de produtos: 2 colunas no celular, 4 no desktop.

## 5. Componentes

- **Botão primário:** fundo branco, texto preto, Mono em caixa alta, altura ≥ 48 px; no hover inverte (preto com borda branca).
- **Botão secundário:** só borda (`border-border/60`), texto branco.
- **Pílulas de escolha** (tamanho, tecido, cor da estampa): o destaque branco **desliza** entre opções (`layoutId`).
- **Card de produto:** foto 3:4 em cor, selo "PEÇA 0X", gramatura, nome (Anton) + preço; hover dá **zoom na foto**; botão COMPRAR.
- **Selo EM BREVE:** fundo branco, texto preto, uma linha (`whitespace-nowrap`).
- **Painel de produto:** desliza da direita no desktop, sobe de baixo no celular.
- **Tabela de medidas:** modal com tabela + desenho da camiseta indicando onde medir.

## 6. Motion

### 6.1 Base (`src/components/motion/`)
- **Scroll suave:** Lenis (`SmoothScroll.tsx`), `lerp 0.1`. Modais travam o scroll com `useScrollLock`.
- **Transição de página:** View Transitions API + cortina com o nome da página (`PageTransition.tsx`). Não roda em mudança só de `?query`.
- **Cursor próprio** (desktop com mouse): cresce em links; vira bolha com texto via `data-cursor="COMPRAR"` etc.
- **Primitivas** (`primitives.tsx`): `SplitReveal`, `ParallaxImage`, `Pinned` (cena travada, com `mobileHeight`), `ScrubWords`, `HorizontalScroll`, `VelocityMarquee`, `Magnetic`, `ChapterNav`, `ScrollProgressBar`.
- **Curvas:** `EASE_EDITORIAL [0.16, 1, 0.3, 1]` (entradas), `EASE_CURTAIN [0.76, 0, 0.24, 1]` (cortinas/wipes).

### 6.2 Momentos assinados (não alterar sem aprovação)
- **Hero da Home:** fundo preto, sem foto. Ouroboros grande (90vmin) com brilho suave atrás; **o giro é só pelo scroll** (parado ele não se mexe), até 180°, enquanto dá zoom no meio até ~3,2× e some. Título SUBVERSE grande com glitch (`GlitchDecryptText`), parado e legível na primeira metade do trecho (180vh).
- **Manifesto na Home:** frases surgem palavra por palavra, cursor "_" piscando, traços que se desenham, segunda frase pela direita, axioma com Ouroboros girando ao lado. Nem "seco" demais, nem desfocado.

### 6.3 Regras de performance (aprendidas — seguir sempre)
- ✅ Cenas travadas curtas: hero 180vh, manifesto 240vh (200vh no celular), drop 200vh (160vh). Rolagem "presa" demais parece site lento.
- ❌ `text-shadow`/`drop-shadow` grandes em títulos que se movem ou letras que piscam (repintura a cada quadro).
- ❌ `backdrop-blur` em elementos fixos ou sobre conteúdo que rola.
- ❌ `mix-blend-mode` em camadas grandes ou fixas (o grão não usa blend).
- ❌ `will-change` em cada letra/palavra (cria centenas de camadas de GPU).
- ❌ `filter: blur()` animado por palavra.
- ❌ Duas suavizações no mesmo scroll (Lenis **+** spring).
- ✅ Progresso de scroll sempre por `useScrollProgress` (o Motion acelera opacity/clip-path com ScrollTimeline nativa e ignora o `offset` de seções travadas).
- ✅ Gatilho "entrou na tela" no **container** do título, nunca na palavra mascarada (ela nunca "aparece" para o IntersectionObserver).
- ✅ Faixas infinitas param fora da tela.
- ✅ 3D (three.js) só em rota própria, carregado com `React.lazy`.

### 6.4 Movimento reduzido, acessibilidade e SSR
- **Decisão da marca:** as animações de conteúdo (giro e zoom do Ouroboros, textos surgindo, cenas do scroll) aparecem para **todos** — muitos Windows vêm com "efeitos de animação" desligados, e o site pareceria parado.
- Para quem pede menos movimento no sistema, desligamos só o que pode incomodar: **scroll suave (Lenis), cursor próprio e cortina entre páginas** (`prefersReducedMotion()` / `useComfortReducedMotion()` em `motion/reducedMotion.ts`).
- `useReducedMotionSafe()` é o ponto único caso a marca queira voltar a respeitar a preferência em tudo.
- Dev: `localStorage.setItem("sv-force-motion", "1")` força motion completo para testes.
- SSR: hooks de preferência começam em `false` (igual ao servidor); nada aleatório no primeiro render (ex.: glifos iniciais do glitch são fixos).

## 7. Imagens

- Tudo em WebP no tamanho exibido: logo 320 px, Ouroboros 1200 px, fotos de cards/mosaico 1000 px no lado maior; 1600 px só para foto de tela cheia (chamada final, cena do drop).
- `loading="lazy"` e `decoding="async"` fora da primeira dobra.
- Modelo 3D otimizado com gltf-transform (meshopt), ~200 KB.

## 8. Voz e texto

| Contexto | Tom | Exemplos |
|---|---|---|
| Compra | Direto, curto | COMPRAR, VER PEÇAS, TAMANHO, PREÇO, COMPRAR PELO WHATSAPP |
| Marca | Poético, provocador | "Você foi ensinado a caber." · "Não é sobre o que você veste." |
| Status | Claro | EM BREVE, ESGOTADO, ME AVISE NO LANÇAMENTO |

- Sempre em português (menu editorial pode manter DROPS/UNIVERSE/ARCHIVE/MANIFESTO).
- Evitar jargão na compra ("artefato", "grade", "adquirir").

## 9. Do / Don't

| ✅ Fazer | ❌ Evitar |
|---|---|
| Produto visível logo após o hero | Esconder a loja atrás de texto |
| Fotos de rua grandes e em cor | Cores na interface fora do preto/branco |
| Testar em 375 px e com movimento reduzido | Efeito que só funciona no desktop |
| Usar as primitivas de motion existentes | Criar animação ad-hoc com efeitos caros |
| Mostrar "EM BREVE" em peça sem preço | Exibir "PREÇO A DEFINIR" como se fosse venda |
