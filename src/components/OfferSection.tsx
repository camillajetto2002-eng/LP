"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  CreditCard,
  Lock,
  Mail,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { CtaButton } from "@/components/CtaButton";
import { siteConfig } from "@/config/site";
import { trackViewContent } from "@/lib/tracking";

const stackItems = [
  {
    title: `Guia Prático: ${siteConfig.methodName}`,
    subtitle: "5 capítulos objetivos com exercícios práticos",
    value: "R$ 67",
  },
  {
    title: "Checklist de 9 Pontos Pré-Publicação",
    subtitle: "Para conferir antes de colocar qualquer anúncio no ar",
    value: "R$ 27",
  },
  {
    title: "Plano Guiado de 30 Dias",
    subtitle: "Rotina semanal pronta das Semanas 1 a 4",
    value: "R$ 37",
  },
  {
    title: `Bônus: ${siteConfig.bonusTitle}`,
    subtitle: "5 textos estruturados para adaptar e publicar",
    value: "R$ 29",
  },
];

export function OfferSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackedRef = useRef(false);
  const [showCheckoutNotice, setShowCheckoutNotice] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !trackedRef.current) {
          trackedRef.current = true;
          trackViewContent();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="oferta"
      ref={sectionRef}
      className="border-t border-caramel/15 bg-sand py-14 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl border-2 border-caramel bg-cream shadow-[0_24px_60px_-15px_rgba(28,18,12,0.18)]">
          {/* Card Header */}
          <div className="bg-espresso px-6 py-6 text-center text-cream sm:px-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-caramel/20 px-3.5 py-1 text-xs font-bold tracking-wider text-caramel-light uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Condição de lançamento
            </span>
            <h2 className="mt-3 font-serif text-2xl font-bold text-cream sm:text-3xl">
              Tudo o que acompanha o seu acesso
            </h2>
          </div>

          <div className="p-6 sm:p-8 lg:p-10">
            {/* Named Value Stack with Individual Anchors */}
            <ul className="divide-y divide-caramel/15 rounded-2xl border border-caramel/20 bg-white px-4 sm:px-6">
              {stackItems.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start justify-between gap-4 py-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600/15 text-emerald-700">
                      <Check
                        className="h-3.5 w-3.5 stroke-[3]"
                        aria-hidden="true"
                      />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-espresso sm:text-base">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-muted sm:text-sm">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-muted line-through sm:text-sm">
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>

            {/* Loss-Aversion Callout */}
            <div className="mt-6 rounded-2xl border border-caramel/30 bg-sand/70 p-4 text-center sm:p-5">
              <p className="text-sm leading-relaxed text-ink sm:text-base">
                <strong className="font-bold text-espresso">
                  Um único teste errado no botão &ldquo;Turbinar&rdquo; costuma
                  gastar R$ 50 a R$ 100 sem trazer pedidos.
                </strong>{" "}
                Aqui você paga menos do que isso uma única vez para anunciar do
                jeito certo.
              </p>
            </div>

            {/* Pricing Block with Installments */}
            <div className="mt-7 text-center">
              <p className="text-sm font-medium text-muted">
                Valor total somado:{" "}
                <span className="font-semibold text-espresso line-through">
                  De {siteConfig.originalAnchorPrice}
                </span>{" "}
                por apenas:
              </p>

              <div className="mt-2 font-serif text-4xl font-bold tracking-tight text-espresso sm:text-5xl">
                {siteConfig.installmentsLabel}
              </div>

              <p className="mt-1.5 text-base font-bold text-emerald-700 sm:text-lg">
                ou {siteConfig.priceFormatted} à vista no Pix ou Cartão
              </p>

              <p className="mt-2 text-xs font-medium text-caramel">
                Condição especial de lançamento com o Bônus dos 5 Textos Prontos
                incluso.
              </p>

              <div className="mt-6">
                <CtaButton
                  trackCheckout
                  fullWidth
                  label="Quero garantir meu acesso agora"
                  onLocalFallbackClick={() => setShowCheckoutNotice(true)}
                />
              </div>

              {showCheckoutNotice && !siteConfig.isExternalCheckout && (
                <p
                  role="status"
                  className="mt-3 rounded-xl border border-caramel/40 bg-sand px-4 py-2.5 text-xs font-medium text-espresso"
                >
                  Link de checkout ainda não configurado. Defina{" "}
                  <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px]">
                    NEXT_PUBLIC_CHECKOUT_URL
                  </code>{" "}
                  na Vercel ou em{" "}
                  <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px]">
                    src/config/site.ts
                  </code>{" "}
                  para direcionar ao pagamento (Kiwify, Hotmart, Cakto, etc.).
                </p>
              )}

              {/* Payment & Security Badges */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <QrCode
                    className="h-3.5 w-3.5 text-emerald-700"
                    aria-hidden="true"
                  />
                  Pix (liberação imediata)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CreditCard
                    className="h-3.5 w-3.5 text-caramel"
                    aria-hidden="true"
                  />
                  Cartão em até {siteConfig.installmentsCount}x
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Lock
                    className="h-3.5 w-3.5 text-emerald-700"
                    aria-hidden="true"
                  />
                  Compra 100% segura
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck
                    className="h-3.5 w-3.5 text-caramel"
                    aria-hidden="true"
                  />
                  Garantia de {siteConfig.guaranteeDays} dias
                </span>
              </div>

              <p className="mt-3 text-[11px] text-muted/85">
                *Parcelamento no cartão sujeito às taxas da plataforma de
                pagamento. Pagamento único, sem mensalidades.
              </p>
            </div>
          </div>
        </div>

        {/* 3-Step Post-Purchase Micro-Journey */}
        <div className="mt-7 rounded-2xl border border-caramel/25 bg-cream p-5 shadow-xs sm:p-6">
          <p className="text-center font-serif text-base font-bold text-espresso sm:text-lg">
            O que acontece depois que você clica no botão acima?
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-espresso text-caramel-light">
                <Lock className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold text-espresso sm:text-sm">
                  1. Pagamento seguro
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted">
                  Pix ou Cartão em até {siteConfig.installmentsCount}x na
                  plataforma oficial.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-espresso text-caramel-light">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold text-espresso sm:text-sm">
                  2. Acesso em 1 minuto
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted">
                  Link dos arquivos enviado automaticamente no seu e-mail.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-espresso text-caramel-light">
                <Smartphone className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold text-espresso sm:text-sm">
                  3. Baixe no celular
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted">
                  Leia e aplique hoje mesmo, sem instalar nenhum aplicativo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
