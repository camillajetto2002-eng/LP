// Configuracao central da Landing Page.
// Edite facilmente o nome da marca, parcelamento, checkout, depoimentos reais e IDs de rastreamento
// ou defina as variaveis NEXT_PUBLIC_* na Vercel.
//
// Variantes de headline prontas para teste A/B via URL (Message Match):
// - ?h=30min      (padrao: velocidade de configuracao em 30 minutos)
// - ?h=boca-a-boca (dor: sair da dependencia do boca a boca)
// - ?h=whatsapp   (mecanismo: celular como ima de encomendas no WhatsApp)
// - ?h=trafego    (intencao Google Ads: trafego pago para brigadeiros e doces gourmet)

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  quote: string;
  role?: string;
}

const DEFAULT_CHECKOUT_URL = "https://pay.hubla.com.br/yJNOLgWqqYjWNeFsLEHR";

const rawCheckoutUrl = (process.env.NEXT_PUBLIC_CHECKOUT_URL ?? "")
  .trim()
  .replace(/^["']|["']$/g, "");

const resolvedCheckoutUrl = rawCheckoutUrl || DEFAULT_CHECKOUT_URL;

// Para ativar a secao de prova social assim que receber os primeiros relatos reais e autorizados,
// adicione itens neste array (enquanto estiver vazio, a secao permanece oculta sem deixar espaco vazio):
// Exemplo:
// {
//   id: "depoimento-1",
//   name: "Mariana S.",
//   location: "Campinas, SP",
//   role: "Confeiteira artesanal",
//   quote: "Segui o passo a passo no sábado e no domingo já recebi mensagens no WhatsApp...",
// }
const testimonials: readonly TestimonialItem[] = [];

export const siteConfig = {
  brandName: "Doces que Vendem",
  methodName: "Método Vitrine Local no WhatsApp",
  productTitle: "Passo a Passo de Como Anunciar Doces Gourmet",
  productSubtitle:
    "Faça dinheiro lucrando com seus doces gourmet em casa através da internet.",
  bonusTitle: "5 Modelos de Copy Prontas para Anúncios de Brigadeiros Gourmet",
  price: 47,
  priceFormatted: "R$ 47",
  originalAnchorPrice: "R$ 160",
  bonusAnchorPrice: "R$ 29",
  installmentsCount: 11,
  installmentsValue: "R$ 5,08",
  installmentsLabel: "11x de R$ 5,08*",
  checkoutUrl: resolvedCheckoutUrl,
  isExternalCheckout: resolvedCheckoutUrl.startsWith("http"),
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || "",
  googleTagId: process.env.NEXT_PUBLIC_GOOGLE_TAG_ID?.trim() || "",
  googleAdsCheckoutLabel:
    process.env.NEXT_PUBLIC_GOOGLE_ADS_CHECKOUT_LABEL?.trim() || "",
  clarityId: process.env.NEXT_PUBLIC_CLARITY_ID?.trim() || "",
  contactEmail: "contato@docesquevendem.com.br",
  guaranteeDays: 7,
  testimonials,
} as const;
