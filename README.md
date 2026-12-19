# Landing Page: Método Vitrine Local no WhatsApp

Página de vendas desenvolvida em **Next.js (App Router, TypeScript)** e **Tailwind CSS**, otimizada para campanhas de **Meta Ads** e **Google Ads**, com carregamento rápido no celular, páginas legais (`/privacidade` e `/termos`) e repasse automático de UTMs para o checkout.

## Tecnologias

- Next.js 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS v4
- Lucide React

## Requisitos mínimos

- **Node.js 20+ (LTS)**
- **npm 10+**
- Link de checkout ativo (Kiwify, Hotmart, Cakto, Kirvano ou equivalente)

## Como rodar localmente

1. Clone o repositório e entre na pasta do projeto:

```bash
git clone <URL_DO_REPOSITORIO>
cd <PASTA_DO_PROJETO>
```

2. Instale as dependências:

```bash
npm install
```

3. Crie um arquivo `.env.local` na raiz usando o `.env.example` como base e preencha suas variáveis:

```bash
cp .env.example .env.local
```

No Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse `http://localhost:3000` no navegador.

5. Para testar o build de produção localmente:

```bash
npm run build
npm run start
```

## Variáveis de ambiente

Configure as variáveis abaixo no painel da hospedagem (ou no `.env.local` em desenvolvimento):

| Variável | Obrigatória | Descrição |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_CHECKOUT_URL` | Sim (produção) | Link completo do checkout (ex: `https://pay.kiwify.com.br/seu-link`). Enquanto estiver vazio, os botões apontam para `#oferta` e exibem aviso de configuração. |
| `NEXT_PUBLIC_SITE_URL` | Recomendada | URL final do domínio com `https://` (ex: `https://seudominio.com.br`). Usada para metadados OpenGraph e pré-visualização no WhatsApp. |
| `NEXT_PUBLIC_META_PIXEL_ID` | Recomendada | ID numérico do Pixel da Meta Ads. Dispara `PageView`, `ViewContent`, `InitiateCheckout`, `Scroll50` e `TimeOnPage30s`. |
| `NEXT_PUBLIC_GOOGLE_TAG_ID` | Opcional | ID do Google Analytics 4 (`G-...`) ou Google Ads (`AW-...`). |
| `NEXT_PUBLIC_GOOGLE_ADS_CHECKOUT_LABEL` | Opcional | Label de conversão do Google Ads (`AW-XXXX/YYYY`) disparado no clique para checkout. |
| `NEXT_PUBLIC_CLARITY_ID` | Opcional | ID do projeto no Microsoft Clarity para mapas de calor e gravações de sessão no celular. |

**Importante:** no Next.js, variáveis iniciadas com `NEXT_PUBLIC_` são gravadas no código durante o `npm run build`. Sempre que alterar ou adicionar qualquer variável no painel da hospedagem, execute um **novo deploy / rebuild** para que a mudança entre em vigor.

## Personalização rápida (`src/config/site.ts`)

Você pode ajustar diretamente no arquivo `src/config/site.ts`:

- `brandName`: nome da marca exibido no rodapé e nas páginas legais.
- `contactEmail`: e-mail de suporte exibido no rodapé, FAQ e políticas.
- `price`, `priceFormatted`, `installmentsCount`, `installmentsValue`, `installmentsLabel`: valores e parcelamento exibidos na oferta e na barra fixa mobile.
- `guaranteeDays`: prazo de garantia (padrão: `7`).
- `testimonials`: lista de depoimentos reais e autorizados. Enquanto estiver vazia (`[]`), a seção permanece oculta automaticamente. Basta adicionar objetos no formato documentado no próprio arquivo para exibi-la.

## Como publicar em qualquer serviço de hospedagem

Escolha a opção correspondente à sua infraestrutura:

### 1. Vercel (recomendado)

1. Acesse a Vercel e clique em **Add New -> Project**.
2. Importe este repositório do GitHub.
3. O framework **Next.js** é detectado automaticamente (build: `npm run build`, saída padrão).
4. Abra **Environment Variables** e adicione as variáveis listadas acima (`NEXT_PUBLIC_CHECKOUT_URL`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_META_PIXEL_ID`, etc.).
5. Clique em **Deploy**.
6. Depois de publicado, conecte seu domínio em **Settings -> Domains** e atualize `NEXT_PUBLIC_SITE_URL` se necessário (fazendo redeploy em seguida).

### 2. Netlify

1. No painel da Netlify, clique em **Add new site -> Import an existing project**.
2. Selecione o repositório.
3. Configure:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next` (o plugin oficial `@netlify/plugin-nextjs` é ativado automaticamente).
4. Em **Site configuration -> Environment variables**, adicione as variáveis `NEXT_PUBLIC_*`.
5. Execute o deploy.

### 3. Render, Railway, Coolify ou EasyPanel (Node.js)

1. Crie um novo serviço web conectado a este repositório (runtime **Node.js 20+**).
2. Configure os comandos:
   - **Build command:** `npm install && npm run build`
   - **Start command:** `npm run start`
3. Cadastre todas as variáveis `NEXT_PUBLIC_*` no painel antes do deploy (o Next.js respeita automaticamente a variável `PORT` fornecida pela plataforma).
4. Ative o HTTPS e aponte seu domínio personalizado.

### 4. Servidor próprio ou VPS Linux (Ubuntu + Node.js + PM2 + Nginx)

1. Instale Node.js 20+ e PM2:

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs nginx
sudo npm install -g pm2
```

2. Clone o repositório, crie `.env.local` com as variáveis `NEXT_PUBLIC_*` e gere o build:

```bash
git clone <URL_DO_REPOSITORIO> /var/www/lp-brigadeiro
cd /var/www/lp-brigadeiro
cp .env.example .env.local
nano .env.local
npm ci
npm run build
```

3. Suba a aplicação com PM2 e ative inicialização automática:

```bash
pm2 start npm --name "lp-brigadeiro" -- start
pm2 save
pm2 startup
```

4. Configure o Nginx (`/etc/nginx/sites-available/lp-brigadeiro`) como proxy reverso:

```nginx
server {
    listen 80;
    server_name seudominio.com.br www.seudominio.com.br;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

5. Ative o site e instale o certificado SSL gratuito com Certbot:

```bash
sudo ln -s /etc/nginx/sites-available/lp-brigadeiro /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d seudominio.com.br -d www.seudominio.com.br
```

Para atualizar depois de um novo `git push`:

```bash
cd /var/www/lp-brigadeiro
git pull
npm ci
npm run build
pm2 restart lp-brigadeiro
```

### 5. Docker (qualquer nuvem com containers)

Se preferir publicar via container, crie um `Dockerfile` na raiz do projeto (lembre-se de passar as variáveis `NEXT_PUBLIC_*` como `build-arg` no build da imagem):

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .

ARG NEXT_PUBLIC_CHECKOUT_URL=""
ARG NEXT_PUBLIC_SITE_URL=""
ARG NEXT_PUBLIC_META_PIXEL_ID=""
ARG NEXT_PUBLIC_GOOGLE_TAG_ID=""
ARG NEXT_PUBLIC_GOOGLE_ADS_CHECKOUT_LABEL=""
ARG NEXT_PUBLIC_CLARITY_ID=""

ENV NEXT_PUBLIC_CHECKOUT_URL=$NEXT_PUBLIC_CHECKOUT_URL
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_META_PIXEL_ID=$NEXT_PUBLIC_META_PIXEL_ID
ENV NEXT_PUBLIC_GOOGLE_TAG_ID=$NEXT_PUBLIC_GOOGLE_TAG_ID
ENV NEXT_PUBLIC_GOOGLE_ADS_CHECKOUT_LABEL=$NEXT_PUBLIC_GOOGLE_ADS_CHECKOUT_LABEL
ENV NEXT_PUBLIC_CLARITY_ID=$NEXT_PUBLIC_CLARITY_ID

RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/package*.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.ts ./next.config.ts
EXPOSE 3000
CMD ["npm", "run", "start"]
```

Exemplo de build e execução:

```bash
docker build \
  --build-arg NEXT_PUBLIC_CHECKOUT_URL="https://pay.kiwify.com.br/seu-link" \
  --build-arg NEXT_PUBLIC_SITE_URL="https://seudominio.com.br" \
  --build-arg NEXT_PUBLIC_META_PIXEL_ID="123456789012345" \
  -t lp-brigadeiro .

docker run -d -p 3000:3000 --name lp-brigadeiro lp-brigadeiro
```

### 6. Hospedagem compartilhada ou estática (Hostinger, HostGator, cPanel, Cloudflare Pages estático, S3/R2)

Por padrão, este projeto usa servidor Node.js e otimização nativa de imagens do Next.js. Para hospedagens que aceitam apenas **HTML, CSS e JS estáticos** (sem Node.js):

1. No arquivo `next.config.ts`, ative a exportação estática e desative o otimizador de servidor de imagens:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

2. No arquivo `src/app/icon.tsx`, adicione no topo (caso o build estático solicite explicitamente):

```ts
export const dynamic = "force-static";
```

3. Preencha o `.env.local` com as variáveis `NEXT_PUBLIC_*` e gere a pasta estática `out/`:

```bash
npm install
npm run build
```

4. Envie todo o **conteúdo** da pasta `out/` para a raiz pública da hospedagem (por exemplo, `public_html/` no cPanel/Hostinger/HostGator) via FTP, Gerenciador de Arquivos ou deploy estático.

## Recursos de tráfego pago e conversão

- **Repasse e persistência de UTMs:** os parâmetros `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `fbclid`, `gclid`, `wbraid`, `gbraid`, `src` e `sck` ficam salvos em `sessionStorage` durante a sessão e são anexados automaticamente ao link de checkout (incluindo mapeamento de `src` e `sck` compatível com Kiwify, Hotmart, Cakto e Kirvano).
- **Testes A/B de headline por URL:** basta adicionar `?h=` no link do anúncio:
  - Padrão / `?h=30min`
  - `?h=boca-a-boca`
  - `?h=whatsapp`
  - `?h=trafego`
- **Eventos de rastreamento:**
  - Meta Pixel: `PageView`, `ViewContent` (ao chegar em `#oferta`), `InitiateCheckout`, `Scroll50` e `TimeOnPage30s`.
  - Google Tag (GA4 / Google Ads): `view_item`, `begin_checkout`, `conversion` (quando `NEXT_PUBLIC_GOOGLE_ADS_CHECKOUT_LABEL` está definido), `scroll50` e `timeonpage30s`.
- **Páginas legais incluídas:** `/privacidade` e `/termos`.

## Checklist antes de ativar os anúncios

- [ ] `NEXT_PUBLIC_CHECKOUT_URL` configurado com o link real e testado em aba anônima.
- [ ] `NEXT_PUBLIC_SITE_URL` configurado com `https://` do domínio final.
- [ ] Teste de link com `?utm_source=meta&utm_campaign=teste` confirmando que as UTMs chegam no checkout ao clicar nos botões.
- [ ] Eventos validados com **Meta Pixel Helper** e/ou **Google Tag Assistant** (`PageView`, `ViewContent`, `InitiateCheckout`).
- [ ] Visualização real no celular (carregamento de imagens, carrossel de páginas, calculadora e barra fixa inferior).
- [ ] Links `/privacidade` e `/termos` abrindo normalmente e com e-mail de suporte atualizado.

## Privacidade dos arquivos do produto

A pasta `/pdf/` e todos os arquivos `*.pdf` estão bloqueados no `.gitignore` para nunca serem versionados no GitHub nem publicados na hospedagem.
