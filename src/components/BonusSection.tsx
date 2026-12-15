import { Gift, Lock } from "lucide-react";
import { CtaButton } from "@/components/CtaButton";
import { siteConfig } from "@/config/site";

export function BonusSection() {
  return (
    <section className="bg-cocoa py-14 text-cream sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Bonus Description */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-caramel/50 bg-espresso/70 px-3.5 py-1.5 text-xs font-bold tracking-wide text-caramel-light uppercase">
              <Gift className="h-4 w-4" aria-hidden="true" />
              <span>Bônus Incluso</span>
            </div>

            <h2 className="mt-4 font-serif text-2xl leading-snug font-bold text-cream sm:text-3xl lg:text-4xl">
              {siteConfig.bonusTitle}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-sand/85">
              Não sabe o que escrever na legenda do anúncio? Junto com o guia
              principal, você recebe{" "}
              <strong className="font-semibold text-cream">
                5 textos prontos (também chamados de copy)
              </strong>{" "}
              para diferentes momentos de venda. Basta adaptar para os seus
              sabores e sua cidade.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="rounded-lg bg-espresso px-3.5 py-2 text-sm text-sand/75 line-through">
                De {siteConfig.bonusAnchorPrice}
              </span>
              <span className="rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-4 py-2 text-sm font-bold text-emerald-300">
                Por R$ 0 (Incluso no seu acesso)
              </span>
            </div>

            <div className="mt-7">
              <CtaButton
                href="#oferta"
                label="Garantir o guia com o bônus"
              />
            </div>
          </div>

          {/* Copy Preview Card */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-caramel/35 bg-espresso p-6 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <span className="text-xs font-bold tracking-wider text-caramel-light uppercase">
                  Prévia do Modelo 1 (Desejo &amp; Sabor)
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-cocoa px-2.5 py-1 text-[11px] font-medium text-sand/80">
                  <Lock className="h-3 w-3 text-caramel-light" aria-hidden="true" />
                  Material completo em PDF
                </span>
              </div>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-sand/90">
                <p className="font-semibold text-cream">
                  &ldquo;A vida é muito curta para brigadeiros sem graça.&rdquo;
                </p>
                <p>
                  Nossos brigadeiros gourmet são feitos com os melhores
                  ingredientes, para explodir de sabor na sua boca. Cada mordida
                  é uma experiência inesquecível de pura doçura...
                </p>
                <div
                  className="space-y-2 rounded-xl border border-white/5 bg-cocoa/60 p-3 select-none"
                  aria-hidden="true"
                >
                  <p className="text-sand/70 blur-[3px]">
                    Experimente o [Sabor Principal] ou monte sua caixa com
                    [Número] unidades dos seus favoritos.
                  </p>
                  <p className="text-sand/70 blur-[3px]">
                    Peça agora e transforme seu dia! Clique no link ou envie um
                    WhatsApp para [Seu WhatsApp].
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs font-medium text-caramel-light">
                + 4 outros modelos prontos (Rotina, Presente/Festas, Escassez e
                Bônus Exclusivo) e instruções de adaptação no arquivo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
