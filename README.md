# SUBVERSE

> **PARA OS QUE NÃO SE ENCAIXAM.**
> Site da SubVerse — marca brasileira de streetwear underground.

## Documentação

| Documento | Para quê |
|---|---|
| [PRD.md](PRD.md) | O que o site precisa fazer e por quê (requisitos, métricas, roadmap) |
| [REGRAS_DE_NEGOCIO.md](REGRAS_DE_NEGOCIO.md) | Catálogo, preços, medidas, pedidos via WhatsApp, drops, configurador, licenças |
| [DESIGN.md](DESIGN.md) | Sistema visual, componentes, motion e regras de performance |
| [ARQUITETURA.md](ARQUITETURA.md) | Stack, estrutura de pastas, rotas, tarefas comuns e checklist |
| [AGENTS.md](AGENTS.md) | Diretrizes para agentes de IA que trabalham no projeto |

## Rodando

```bash
npm install
npm run dev       # desenvolvimento
npm run build     # produção (.output/)
npx tsc --noEmit  # tipos
npx eslint src    # lint
```

## Páginas

`/` Home · `/products` Loja · `/monte` Monte sua peça (3D) · `/drops/001` Drop 001 · `/manifesto` · `/universe` · `/archive`

## Créditos

Modelo 3D base da camiseta: "Tshirt" por [Tabbuso](https://sketchfab.com/Tabbuso), licença [CC-BY 4.0](https://creativecommons.org/licenses/by/4.0/).
