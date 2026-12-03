# ARQUITETURA — Como o código está organizado

> Guia técnico para quem for mexer no projeto (pessoas ou agentes). Produto: [PRD.md](PRD.md) · Visual: [DESIGN.md](DESIGN.md) · Regras: [REGRAS_DE_NEGOCIO.md](REGRAS_DE_NEGOCIO.md)

---

## 1. Stack

| Camada | Tecnologia |
|---|---|
| Framework | React 19 + TanStack Start / TanStack Router (rotas por arquivo, SSR) |
| Build | Vite 8 + Nitro (saída em `.output/`) |
| Estilo | Tailwind CSS v4 (tokens em `src/styles.css`) |
| Motion | Motion (`motion/react`) + Lenis (scroll suave) |
| 3D | three.js + @react-three/fiber + @react-three/drei (só no `/monte`) |
| Linguagem | TypeScript estrito (`exactOptionalPropertyTypes`, `noPropertyAccessFromIndexSignature`) |
| Qualidade | ESLint + Prettier |

## 2. Comandos

```bash
npm install          # dependências
npm run dev          # desenvolvimento (Vite)
npm run build        # build de produção (.output/)
npx tsc --noEmit     # checagem de tipos
npx eslint src       # lint (deve ficar zerado)
npx prettier --write src
```

## 3. Estrutura

```
public/
  models/tshirt.glb        # modelo 3D otimizado (CC-BY, ver Regras §7)
  ouroboros.png            # ícone e imagem de compartilhamento
src/
  assets/                  # fotos de produto, editoriais e marca (webp/jpg)
  components/
    motion/                # base de motion: Lenis, transição, cursor, primitivas, hooks
    customizer/TeeScene.tsx# cena 3D do "Monte sua peça" (lazy)
    site/                  # Nav, Footer, Reveal, SizeGuideModal, HomeSections (lookbook, próximo drop, portais, chamada final)
    reactbits/             # GlitchDecryptText (título do hero)
  data/
    products.ts            # catálogo comercial (camada 2)
    drops.ts               # drops/capítulos (camada 3)
    customizer.ts          # cores, locais, estampas e preços do configurador
  lib/whatsapp.ts          # número oficial e mensagens de pedido
  routes/                  # páginas (TanStack Router)
  styles.css               # tokens, utilitários, regras de motion/transição
```

## 4. Rotas

| Rota | Arquivo | Conteúdo |
|---|---|---|
| `/` | `routes/index.tsx` | Home |
| `/products` (`?peca=<id>`) | `routes/products.tsx` | Loja + painel da peça |
| `/monte` | `routes/monte.tsx` | Monte sua peça (3D) |
| `/drops/$slug` | `routes/drops.$slug.tsx` | Página do drop |
| `/manifesto` | `routes/manifesto.tsx` | Manifesto |
| `/universe` | `routes/universe.tsx` | Universo |
| `/archive` | `routes/archive.tsx` | Arquivo de capítulos |

`src/routeTree.gen.ts` é **gerado** pelo dev server — não editar à mão.

## 5. Tarefas comuns

- **Adicionar/alterar produto:** editar `src/data/products.ts` (fotos em `src/assets/products/current/`). Atualizar a tabela em REGRAS_DE_NEGOCIO.md §2.
- **Mudar preços do configurador:** `src/data/customizer.ts` (`BASE_PRICE`, `PLACEMENTS[].price`).
- **Ajustar posição de estampa no 3D:** `PLACEMENTS[].position/size/angle` em `customizer.ts`; largura do corte em `WIDEN` (`TeeScene.tsx`).
- **Trocar o modelo 3D:** substituir `public/models/tshirt.glb` (otimizar com `npx @gltf-transform/cli optimize in.glb out.glb --compress meshopt --texture-compress false`), recalibrar `PLACEMENTS` e manter o crédito da licença.
- **Lançar um drop:** definir `price` em `drops.ts` → a página sai de "EM BREVE" e passa a vender.
- **Trocar o número do WhatsApp:** `SUBVERSE_WHATSAPP_NUMBER` em `src/lib/whatsapp.ts`.

## 6. Convenções

- Textos do site em **português**; comentários de código em português.
- Animações usam as primitivas de `components/motion/` e seguem DESIGN.md §6.3 (regras de performance).
- Nada dependente do navegador no primeiro render (SSR): use `useMounted`, `useComfortReducedMotion`, `useMediaQuery` (que começam iguais ao servidor).
- Imagens novas: WebP no tamanho exibido.
- Commits em português no padrão `feat:`, `fix:`, `docs:`, `refactor:`.

## 7. Checklist antes de subir

- [ ] `npx tsc --noEmit` e `npx eslint src` sem erros.
- [ ] `npm run build` ok; bundle principal sem three.js.
- [ ] Testado em 1440 px e 375 px.
- [ ] Testado com "reduzir movimento" ligado (sem scroll suave, cursor e cortina; conteúdo animado normal).
- [ ] Console do navegador sem erros (inclusive hidratação).
- [ ] Fluxo de compra: abrir peça → tamanho → WhatsApp com mensagem correta.
