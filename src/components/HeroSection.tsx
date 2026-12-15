import Image from "next/image";
import { CheckCircle2, FileText, ShieldCheck, Sparkles } from "lucide-react";
import { CtaButton } from "@/components/CtaButton";
import { EbookMockup } from "@/components/EbookMockup";
import { HeroHeadline } from "@/components/HeroHeadline";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-espresso text-cream">
      {/* Subtle luxury radial lighting */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-caramel/12 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-14 lg:py-18">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Copy Column */}
          <div className="text-center lg:col-span-7 lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-caramel/40 bg-cocoa/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-caramel-light">
              <span>Método Vitrine Local | Guia + 5 Textos Prontos</span>
            </div>

            <HeroHeadline />

            <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-relaxed text-sand/85 sm:mt-4 sm:text-lg lg:mx-0">
              Aprenda a mostrar seus doces para quem mora perto de você com
              anúncios simples a partir de{" "}
              <strong className="font-semibold text-cream">R$ 10/dia</strong>,
              sem perder dinheiro no botão &ldquo;Turbinar&rdquo;.
            </p>

            {/* Compact Mobile Kit Preview Card (visible above the fold on mobile) */}
            <div className="mx-auto mt-4 flex max-w-md items-center gap-3.5 rounded-2xl border border-caramel/40 bg-cocoa/90 p-3 text-left shadow-lg lg:hidden">
              <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg border border-caramel/40">
                <Image
                  src="/images/hero-brigadeiros.webp"
                  alt="Brigadeiros gourmet do Método Vitrine Local"
                  fill
                  priority
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wider text-caramel-light uppercase">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Kit Completo em PDF
                </span>
                <p className="mt-0.5 text-xs leading-snug font-bold text-cream">
                  Guia Prático + 5 Textos Prontos + Plano de 30 Dias
                </p>
                <p className="mt-1 text-xs font-bold text-emerald-400">
                  {siteConfig.installmentsLabel}{" "}
                  <span className="font-medium text-sand/80">
                    ou {siteConfig.priceFormatted} à vista
                  </span>
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-col items-center gap-3 sm:mt-6 lg:items-start">
              <CtaButton
                href="#oferta"
                label="Quero atrair novos clientes"
              />

              <p className="text-xs font-semibold text-caramel-light sm:text-sm">
                <span className="hidden lg:inline">
                  {siteConfig.installmentsLabel} ou {siteConfig.priceFormatted} à
                  vista •{" "}
                </span>
                Acesso imediato no e-mail • Garantia incondicional de{" "}
                {siteConfig.guaranteeDays} dias
              </p>

              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs font-medium text-sand/80 lg:justify-start">
                <span className="inline-flex items-center gap-1.5">
                  <FileText
                    className="h-3.5 w-3.5 text-caramel-light"
                    aria-hidden="true"
                  />
                  Envio imediato por e-mail
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2
                    className="h-3.5 w-3.5 text-caramel-light"
                    aria-hidden="true"
                  />
                  Pagamento único
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck
                    className="h-3.5 w-3.5 text-caramel-light"
                    aria-hidden="true"
                  />
                  Compra 100% segura
                </span>
              </div>
            </div>
          </div>

          {/* Desktop 3D Mockup Column */}
          <div className="hidden lg:col-span-5 lg:block">
            <EbookMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
