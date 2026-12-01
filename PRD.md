# PRD — Site SubVerse

> Documento de requisitos do produto. Fonte da verdade sobre **o que** o site precisa fazer e **por quê**.
> Regras comerciais detalhadas: [REGRAS_DE_NEGOCIO.md](REGRAS_DE_NEGOCIO.md) · Visual e motion: [DESIGN.md](DESIGN.md) · Código: [ARQUITETURA.md](ARQUITETURA.md)

---

## 1. Contexto

A SubVerse é uma marca brasileira de streetwear underground ("Para os que não se encaixam"). O site cumpre dois papéis ao mesmo tempo:

1. **Vender** as camisetas atuais (geração de caixa).
2. **Construir o universo da marca** (Drops, Manifesto, Universe, Archive, Ouroboros).

A venda acontece **pelo WhatsApp**: o site apresenta a peça, a pessoa escolhe o tamanho e é levada à conversa com o pedido já escrito. Não há carrinho nem pagamento no site.

## 2. Problema que originou a versão atual

Num teste com pessoas reais, **ninguém leu os textos e ninguém conseguiu achar os produtos**. Causas encontradas:

- As peças à venda não apareciam na Home; o link "PRODUCTS" ficava escondido entre itens editoriais.
- A Home exigia ~4 telas de rolagem antes de qualquer produto.
- A vitrine da Home mostrava peças conceituais sem preço ("PREÇO A DEFINIR").
- Textos de compra com jargão ("ADQUIRIR", "ARTEFATO", "GRADE").

**Princípio derivado:** a pessoa precisa chegar a um produto comprável **sem ler nada** — em no máximo 1 clique ou ~1,5 tela de rolagem a partir da Home.

## 3. Objetivos e métricas

| Objetivo | Como medir | Meta inicial |
|---|---|---|
| Achar produto sem esforço | Teste com usuários: tempo até abrir a primeira peça | < 10 s, sem ajuda |
| Converter em conversa | Cliques em "COMPRAR PELO WHATSAPP" / visitas à Loja | Acompanhar a partir do lançamento |
| Experiência de marca forte | Percepção nos testes ("bonito", "chamativo", "premium") | Feedback positivo da maioria |
| Leveza | Lighthouse mobile (Performance) | ≥ 85 nas páginas comerciais |
| Funcionar no celular | Testes em 375 px | Sem quebra de layout, alvos de toque ≥ 44 px |

## 4. Público

- **Principal:** jovens 16–30, cena urbana/underground, compram pelo Instagram e WhatsApp, navegam no celular.
- **Comportamento-chave:** não leem texto longo; decidem pela foto, pelo preço e pelo tamanho.

## 5. Escopo por camada (ver AGENTS.md)

| Camada | Conteúdo | Vende? |
|---|---|---|
| 1. Legado / Beta | Referência histórica | Não |
| 2. Produtos comerciais atuais | Camisetas com fotos reais (`src/data/products.ts`) | **Sim** |
| 3. Universo SubVerse | Drops, Manifesto, Filosofia, Ouroboros | Só quando um drop for lançado com preço |

As camadas **não se misturam**: peça conceitual sem preço nunca aparece como se estivesse à venda.

## 6. Requisitos funcionais

### 6.1 Navegação (todas as páginas)
- **R-NAV-1** Botão **LOJA** sempre visível e destacado (desktop e celular, sem abrir menu).
- **R-NAV-2** Links editoriais: Monte a sua, Drops, Universe, Archive, Manifesto.
- **R-NAV-3** Transição entre páginas com a cortina da marca; nunca bloquear a navegação.

### 6.2 Home (`/`)
- **R-HOME-1** O hero é o **original da marca**: Ouroboros girando e dando zoom com o scroll, título SUBVERSE com efeito glitch, frase "Para os que não se encaixam." — **não alterar sem aprovação explícita**.
- **R-HOME-2** Botão **VER PEÇAS** no hero, visível desde o primeiro segundo.
- **R-HOME-3** As peças à venda aparecem logo após o hero, com foto, nome, preço e COMPRAR.
- **R-HOME-4** O conteúdo de marca (manifesto, drop "em breve", universo) vem **depois** das peças.
- **R-HOME-5** Precisa ser bonita e chamativa sem atrapalhar a compra.

### 6.3 Loja (`/products`)
- **R-LOJA-1** Grade de produtos (2 colunas no celular, 4 no desktop) com filtro por tecido.
- **R-LOJA-2** Cada peça abre um painel com fotos, descrição, tamanho, tabela de medidas e **COMPRAR PELO WHATSAPP**.
- **R-LOJA-3** Cada peça tem link próprio compartilhável: `/products?peca=<id>`.

### 6.4 Monte sua peça (`/monte`) — protótipo
- **R-MONTE-1** Camiseta em 3D que gira (toque/mouse) com atalhos FRENTE / COSTAS / MANGA.
- **R-MONTE-2** Escolhas: cor da camiseta, cor da estampa, locais de estampa (com arte e tamanho por local), tamanho da peça.
- **R-MONTE-3** Preço estimado atualizado ao vivo (base + locais).
- **R-MONTE-4** Pedido pelo WhatsApp com o resumo e download da imagem da peça montada.
- **R-MONTE-5** O 3D só carrega nesta página; sem WebGL, mostrar aviso e manter o pedido possível.

### 6.5 Drops (`/drops/$slug`)
- **R-DROP-1** Drop ativo sem preço definido aparece como **EM BREVE** com botão **ME AVISE NO LANÇAMENTO** (WhatsApp).
- **R-DROP-2** Drop arquivado aparece como esgotado, sem botão de compra.
- **R-DROP-3** Página narrativa: capa, peça, tiragem, conceito, história, símbolo, Ouroboros, processo.

### 6.6 Manifesto, Universe, Archive
- **R-ED-1** Páginas editoriais com motion de leitura (cenas travadas, revelações), sempre com caminho de volta para a Loja.

### 6.7 Tabela de medidas
- **R-MED-1** Mesma tabela em todo o site, com os valores reais (ver Regras de negócio §3).

## 7. Requisitos não funcionais

- **Performance:** imagens em WebP no tamanho exibido; nada de efeitos caros (ver DESIGN.md §6); 3D isolado em chunk próprio.
- **Acessibilidade:** com "reduzir movimento" no sistema, desligar scroll suave, cursor próprio e cortina entre páginas (as animações de conteúdo continuam — decisão da marca, ver DESIGN.md §6.4); alvos de toque ≥ 44 px; textos alternativos nas fotos.
- **SSR:** sem *hydration mismatch* (nada aleatório ou dependente do navegador no primeiro render).
- **SEO:** título e descrição por página; imagem de compartilhamento `/ouroboros.png`.
- **Mobile first:** todo recurso validado em 375 px.

## 8. Fora de escopo (por enquanto)

- Carrinho, checkout e pagamento no site.
- Contas de usuário, estoque em tempo real.
- Upload de arte do cliente no "Monte sua peça" (decisão pendente).
- Realidade aumentada (há arquivo `.usdz`, ainda não usado).

## 9. Roadmap

1. Home nova (bonita e chamativa) mantendo o hero original.
2. Estampas autorais nas peças e no "Monte sua peça".
3. Preços reais e áreas de impressão confirmadas com a produção.
4. Modelo 3D no corte oversized da SubVerse (ajuste no Blender).
5. Medir cliques no WhatsApp (analytics).
6. Lançamento do Drop 001 — Moldados (preço, tiragem, data).

## 10. Perguntas em aberto

- O "Monte sua peça" aceita só estampas autorais ou também a arte do cliente?
- Quais locais e tamanhos máximos a produção imprime, e com qual técnica (DTF, silk)?
- Preço base da peça lisa e valor de cada local de estampa.
- Data, preço e tiragem do Drop 001.
