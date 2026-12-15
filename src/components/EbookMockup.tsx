import Image from "next/image";
import { Sparkles } from "lucide-react";

export function EbookMockup() {
  return (
    <div className="relative mx-auto flex w-full max-w-[360px] items-center justify-center pt-4 pb-10 sm:max-w-[410px] sm:pb-12">
      {/* Warm caramel ambient glow */}
      <div
        className="pointer-events-none absolute inset-6 rounded-full bg-caramel/20 blur-3xl"
        aria-hidden="true"
      />

      {/* 3D E-book Container */}
      <div className="relative z-10 w-[265px] sm:w-[300px]">
        {/* Page edges (right thickness illusion) */}
        <div
          className="absolute top-2 -right-2.5 bottom-2 w-4 rounded-r-lg border border-caramel/30 bg-gradient-to-r from-[#E8DCCB] via-[#F7F0E6] to-[#D8C5AE] shadow-lg"
          aria-hidden="true"
        />

        {/* Book Cover */}
        <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-caramel/45 bg-espresso shadow-[0_24px_50px_-12px_rgba(0,0,0,0.75)]">
          <Image
            src="/images/hero-brigadeiros.webp"
            alt="Brigadeiros gourmet artesanais na capa do guia"
            fill
            priority
            sizes="(max-width: 640px) 265px, 300px"
            className="object-cover object-center opacity-80"
          />

          {/* Editorial Dark Espresso Overlay for high text contrast */}
          <div
            className="absolute inset-0 bg-gradient-to-b from-espresso/95 via-espresso/65 to-espresso/95"
            aria-hidden="true"
          />

          {/* Book Spine Highlight */}
          <div
            className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/50 via-white/10 to-transparent"
            aria-hidden="true"
          />

          {/* Inner Gold Frame */}
          <div className="relative flex h-full flex-col justify-between p-5 pb-16 sm:p-6 sm:pb-18">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-caramel/50 bg-espresso/80 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-caramel-light uppercase backdrop-blur-xs">
                <span>Método Vitrine Local</span>
              </div>

              <h2 className="mt-3 font-serif text-xl leading-snug font-bold tracking-tight text-cream sm:text-2xl">
                Passo a Passo de Como Anunciar Doces Gourmet
              </h2>
              <div className="mt-2.5 h-0.5 w-12 bg-caramel" />
            </div>

            <div className="rounded-lg border border-caramel/30 bg-espresso/85 p-3 backdrop-blur-xs">
              <p className="text-[11px] leading-relaxed font-medium text-sand/95 sm:text-xs">
                Passo a passo para atrair pedidos no seu bairro pelo WhatsApp
                usando fotos do celular.
              </p>
            </div>
          </div>
        </div>

        {/* Floating Bonus Card */}
        <div className="absolute -right-2 -bottom-7 z-20 max-w-[205px] rounded-xl border border-caramel/60 bg-cocoa/95 p-3 shadow-2xl backdrop-blur-md sm:-right-8 sm:-bottom-8 sm:max-w-[215px] sm:p-3.5">
          <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-caramel-light uppercase">
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Bônus Incluso</span>
          </div>
          <p className="mt-1 font-serif text-xs leading-snug font-semibold text-cream sm:text-sm">
            5 Textos Prontos para Anúncios
          </p>
          <p className="mt-1 text-[11px] font-medium text-emerald-400">
            Grátis hoje (De R$ 29 por R$ 0)
          </p>
        </div>
      </div>
    </div>
  );
}
