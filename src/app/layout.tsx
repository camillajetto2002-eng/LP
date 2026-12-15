import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { EngagementTracker } from "@/components/EngagementTracker";
import { GoogleTag } from "@/components/GoogleTag";
import { MetaPixel } from "@/components/MetaPixel";
import { MicrosoftClarity } from "@/components/MicrosoftClarity";
import { siteConfig } from "@/config/site";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteBaseUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteBaseUrl),
  title: `${siteConfig.productTitle} | ${siteConfig.methodName}`,
  description:
    "Aprenda o passo a passo para anunciar seus brigadeiros e doces gourmet na sua cidade com fotos do celular, a partir de R$ 10/dia, e atrair pedidos todos os dias no WhatsApp.",
  openGraph: {
    title: `${siteConfig.productTitle} (${siteConfig.installmentsLabel} ou ${siteConfig.priceFormatted} à vista)`,
    description:
      "Método Vitrine Local no WhatsApp + Bônus com 5 modelos de copy prontas para anunciar seus brigadeiros gourmet na sua cidade.",
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: "/images/creative-closeup.webp",
        width: 1000,
        height: 750,
        alt: "Brigadeiro gourmet cortado ao meio | Método Vitrine Local no WhatsApp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.productTitle} | ${siteConfig.methodName}`,
    description:
      "Coloque seu 1º anúncio local no ar em 30 minutos e atraia pedidos de brigadeiro no WhatsApp.",
    images: ["/images/creative-closeup.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${playfair.variable} ${jakarta.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-cream text-ink antialiased selection:bg-caramel/25 selection:text-espresso"
      >
        <MetaPixel />
        <GoogleTag />
        <MicrosoftClarity />
        <EngagementTracker />
        {children}
      </body>
    </html>
  );
}
