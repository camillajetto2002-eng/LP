import Link from "next/link";
import { CtaButton } from "@/components/CtaButton";
import { siteConfig } from "@/config/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-espresso pb-24 text-sand/80 md:pb-12">
      {/* Final CTA Reminder */}
      <div className="border-b border-white/10 bg-cocoa/60 px-4 py-10 text-center sm:px-6">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-serif text-2xl font-bold text-cream sm:text-3xl">
            Pronta para colocar seus primeiros anúncios locais no ar?
          </h2>
          <p className="mt-2.5 text-sm text-sand/85 sm:text-base">
            Garanta agora o guia completo + bônus com 5 textos prontos para
            anúncios por {siteConfig.priceFormatted} (pagamento único).
          </p>
          <div className="mt-6 flex justify-center">
            <CtaButton
              href={
                siteConfig.isExternalCheckout ? siteConfig.checkoutUrl : "#oferta"
              }
              trackCheckout={siteConfig.isExternalCheckout}
              label="Garantir meu acesso agora"
            />
          </div>
        </div>
      </div>

      {/* Legal & Meta Compliance Footer */}
      <div className="mx-auto max-w-5xl px-4 pt-8 text-center text-xs leading-relaxed text-sand/65 sm:px-6">
        <p className="font-semibold text-sand/85">
          © {currentYear} {siteConfig.brandName}. Todos os direitos reservados.
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <Link
            href="/privacidade"
            className="underline-offset-4 transition-colors hover:text-caramel-light hover:underline"
          >
            Política de Privacidade
          </Link>
          <span className="hidden sm:inline" aria-hidden="true">•</span>
          <Link
            href="/termos"
            className="underline-offset-4 transition-colors hover:text-caramel-light hover:underline"
          >
            Termos de Uso
          </Link>
          <span className="hidden sm:inline" aria-hidden="true">•</span>
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="underline-offset-4 transition-colors hover:text-caramel-light hover:underline"
          >
            Suporte: {siteConfig.contactEmail}
          </a>
        </div>

        <p className="mx-auto mt-5 max-w-3xl text-[11px] leading-relaxed text-sand/50">
          Este site não é afiliado ao Facebook, Instagram ou à Meta Platforms,
          Inc. Depois que você sai do Facebook ou Instagram, a responsabilidade
          não é deles, e sim do nosso site. Os resultados variam de acordo com
          a dedicação, qualidade dos produtos, orçamento investido e
          atendimento de cada confeiteira. Não fazemos promessas de ganhos
          garantidos.
        </p>
      </div>
    </footer>
  );
}
