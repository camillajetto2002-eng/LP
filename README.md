# Landing Page: Método Vitrine Local no WhatsApp

Página de vendas desenvolvida em **Next.js (App Router, TypeScript)** e **Tailwind CSS**, otimizada para campanhas de **Meta Ads** e **Google Ads** com foco em carregamento rápido no celular e hospedagem na **Vercel**.

## Tecnologias

- Next.js 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS v4
- Lucide React

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000` no navegador. Para gerar e testar o build de produção:

```bash
npm run build
npm run start
```

## Configuração de ambiente (Vercel e local)

Use o arquivo `.env.example` como referência e configure as variáveis abaixo no painel da **Vercel** (`Project Settings -> Environment Variables`):

| Variável | Obrigatória | Descrição |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_CHECKOUT_URL` | Sim (produção) | Link completo do checkout (Kiwify, Hotmart, Cakto, Kirvano, etc.). Enquanto estiver vazio, os botões finais apontam para `#oferta`. |
| `NEXT_PUBLIC_META_PIXEL_ID` | Recomendada | ID do Pixel da Meta Ads. Dispara automaticamente `PageView`, `ViewContent`, `InitiateCheckout`, `Scroll50` e `TimeOnPage30s`. |
| `NEXT_PUBLIC_GOOGLE_TAG_ID` | Opcional | ID do Google Analytics 4 (`G-...`) ou Google Ads (`AW-...`). |
| `NEXT_PUBLIC_GOOGLE_ADS_CHECKOUT_LABEL` | Opcional | Label de conversão do Google Ads (`AW-XXXX/YYYY`) disparado no clique de checkout. |
| `NEXT_PUBLIC_CLARITY_ID` | Opcional | ID do projeto no Microsoft Clarity para mapas de calor e gravações de sessão. |
| `NEXT_PUBLIC_SITE_URL` | Recomendada | URL final do domínio em produção (usada para metadados OpenGraph/WhatsApp). |

## Recursos de conversão e rastreamento

- **Repasse e persistência de UTMs:** Parâmetros `utm_*`, `fbclid`, `gclid`, `wbraid`, `gbraid`, `src` e `sck` ficam salvos em `sessionStorage` durante a sessão e são anexados automaticamente ao link do checkout (incluindo mapeamento de `src` e `sck`).
- **Testes A/B de headline por URL:**
  - Padrão / `?h=30min`
  - `?h=boca-a-boca`
  - `?h=whatsapp`
  - `?h=trafego`
- **Prova social configurável:** Adicione depoimentos reais e autorizados no array `testimonials` em `src/config/site.ts`. Enquanto estiver vazio, a seção fica oculta.
- **Páginas legais incluídas:** `/privacidade` e `/termos`.

## Privacidade dos arquivos do produto

A pasta `/pdf/` e todos os arquivos `*.pdf` estão bloqueados no `.gitignore` para não serem versionados no GitHub nem publicados na Vercel.
