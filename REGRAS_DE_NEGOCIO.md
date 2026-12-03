# REGRAS DE NEGÓCIO — SubVerse

> Regras comerciais que o site precisa respeitar. Quando uma regra mudar, atualize **este arquivo e o dado no código** indicado em cada seção.
> Contexto de produto: [PRD.md](PRD.md) · Visual: [DESIGN.md](DESIGN.md)

---

## 1. Camadas da marca

| Camada | O que é | Pode ser vendido? |
|---|---|---|
| 1. Legado / Beta | Referência histórica | Não |
| 2. Produtos comerciais atuais | Peças com foto real e preço | **Sim** |
| 3. Universo SubVerse (Drops, Manifesto, Filosofia, Ouroboros) | Narrativa e capítulos | Só peças de drop **com preço definido** |

**RN-1.1** Peça sem preço definido **nunca** é exibida como à venda; aparece como **EM BREVE**.
**RN-1.2** Conteúdo de marca não pode ficar entre a pessoa e os produtos (os produtos vêm primeiro na Home).

## 2. Catálogo atual

Fonte no código: `src/data/products.ts`

| Peça | ID | Preço | Tecido | Gramatura | Tamanhos |
|---|---|---|---|---|---|
| Oversized Eclipse | `oversized-eclipse` | R$ 149,90 | 100% Algodão Penteado | 240 g/m² | P M G GG |
| Shadow | `shadow-suedine` | R$ 169,90 | Malha Suedine Premium | 260 g/m² | P M G GG |
| Void | `void-minimal` | R$ 139,90 | 100% Algodão 240g | 240 g/m² | P M G GG |
| Black Soul | `black-soul` | R$ 179,90 | Suedine Premium Heavy | 260 g/m² | M G GG |

**RN-2.1** Todo produto à venda tem: foto real, preço, tecido, gramatura, modelagem, cor e tamanhos.
**RN-2.2** O tamanho pré-selecionado é **M** (ou o primeiro disponível, se não houver M).
**RN-2.3** Cada peça tem link direto `/products?peca=<id>` para divulgação (Instagram, WhatsApp).
**RN-2.4** Estampas com marcas de terceiros (ex.: "OFF WHITE") não devem ser usadas em peças novas nem no configurador — só arte autoral ou licenciada.

## 3. Tamanhos e tabela de medidas

Fonte no código: `src/components/site/SizeGuideModal.tsx`

| Tamanho | Comprimento | Largura | Manga |
|---|---|---|---|
| P | 70 cm | 50 cm | 21 cm |
| M | 72 cm | 55 cm | 22 cm |
| G | 75 cm | 57 cm | 23 cm |
| GG | 79 cm | 61 cm | 24 cm |

**RN-3.1** As medidas podem variar até 1–2 cm; medidas feitas com a peça em superfície plana.
**RN-3.2** Recomendação ao cliente: escolher o tamanho usual (o caimento já é oversized).
**RN-3.3** A tabela é única para camisetas; calças/moletons de drops precisam de tabela própria antes do lançamento.

## 4. Pedido e atendimento (WhatsApp)

Fonte no código: `src/lib/whatsapp.ts`

**RN-4.1** O site **não** processa pagamento. Todo pedido é finalizado no WhatsApp oficial: **+55 14 99750-7665** (`5514997507665`).
**RN-4.2** A mensagem é gerada automaticamente e contém, no mínimo: peça, código, tamanho e valor.

Formatos:

```
Compra (Loja):
Olá, SubVerse! Quero comprar esta peça:
• Coleção: LOJA SUBVERSE
• Peça: <nome> (<código>)
• Valor: R$ <preço>
• Tamanho: <tamanho>

Aviso de lançamento (drop em breve):
Olá, SubVerse! Quero ser avisado(a) no lançamento:
• Coleção: <drop>
• Peça: <nome>

Monte sua peça:
Olá, SubVerse! Montei minha peça no site:
• Cor da camiseta / Tamanho / Cor da estampa
• <Local>: <Estampa> (<tamanho %>)  — um por local
• Valor estimado: R$ <total>
Vou mandar a imagem da peça aqui na conversa.
```

**RN-4.3** Envio para todo o Brasil, com rastreio.

## 5. Drops (capítulos)

Fonte no código: `src/data/drops.ts`

| Status | Exibição | Ação |
|---|---|---|
| `ACTIVE` **sem** preço | Selo EM BREVE, "Preço e data revelados no lançamento" | ME AVISE NO LANÇAMENTO |
| `ACTIVE` **com** preço | Selo DISPONÍVEL | COMPRAR PELO WHATSAPP |
| `ARCHIVED` | Esgotado / arquivado | Sem compra; link para o Archive |

**RN-5.1** Tiragem limitada por peça, **sem reposição**.
**RN-5.2** Quando a tiragem acaba, o capítulo é arquivado definitivamente.
**RN-5.3** Drops atuais: **001 — Moldados** (ativo, em breve: Tee, Hoodie, Pants) · **000 — Prólogo** (arquivado, 30 peças).

## 6. Monte sua peça (configurador 3D) — protótipo

Fonte no código: `src/data/customizer.ts`

### 6.1 Peça
| Item | Regra |
|---|---|
| Cores | Preto, Branco, Bege, Cinza (as lisas disponíveis) |
| Cor da estampa | Branca ou Preta; troca sozinha para contrastar ao mudar a cor da peça |
| Tamanhos | P, M, G, GG (tabela da §3) |

### 6.2 Locais e preços (**PROVISÓRIOS — validar com a produção**)
| Local | Lado | Acréscimo |
|---|---|---|
| Peça base (lisa) | — | R$ 129,90 |
| Peito | Frente | + R$ 15,00 |
| Frente centro | Frente | + R$ 30,00 |
| Costas | Costas | + R$ 35,00 |
| Nuca | Costas | + R$ 10,00 |
| Manga | Lateral, no meio da manga (área máx. 8 × 5 cm) | + R$ 12,00 |

**RN-6.1** Preço = peça base + soma dos locais estampados. É **estimado**; o valor final é confirmado na conversa.
**RN-6.2** Tamanho da estampa ajustável de 60% a 130% do tamanho base do local (limites reais dependem da área de impressão).
**RN-6.3** Estampas disponíveis: somente da SubVerse (hoje provisórias: Ouroboros, Logo SV, letreiro SUBVERSE e seis artes geradas com IA para o protótipo — Olho farpado, Spray, Fora do molde, Não se encaixam, Gótico, Ouroboros spray; todas serão trocadas pelas autorais). Arte nova entra em `src/assets/prints/` como WebP branco com fundo transparente e é cadastrada em `PRINTS` (`src/data/customizer.ts`).
**RN-6.4** Ao pedir, a imagem da peça montada é baixada para o cliente enviar na conversa.
**RN-6.5** Upload de arte do cliente: **fora de escopo** até decisão (exige checagem de qualidade e termo de direitos).

### 6.3 Pendências com a produção
- Técnica de impressão (DTF, silk…) e custo real por local.
- Área máxima imprimível por local (define os limites da RN-6.2).
- Corte oversized real para o modelo 3D.

## 7. Propriedade intelectual e licenças

**RN-7.1** Modelo 3D da camiseta: "Tshirt" por **Tabbuso** (Sketchfab), licença **CC-BY 4.0** — uso comercial permitido **com crédito obrigatório**, exibido no rodapé do `/monte`. Remover o crédito viola a licença.
**RN-7.2** Fontes (Anton, Archivo, JetBrains Mono) via Google Fonts — licença OFL.
**RN-7.3** Fotos e artes da marca pertencem à SubVerse; não usar marcas de terceiros (RN-2.4).
