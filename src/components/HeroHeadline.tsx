"use client";

import { useEffect, useState } from "react";

type HeadlineVariantKey = "30min" | "boca-a-boca" | "whatsapp" | "trafego";

const variants: Record<
  HeadlineVariantKey,
  { before: string; highlight: string; after: string }
> = {
  "30min": {
    before: "Seu brigadeiro é elogiado por todo mundo, mas ",
    highlight: "o WhatsApp passa dias sem encomenda?",
    after: "",
  },
  "boca-a-boca": {
    before: "Pare de depender só do boca a boca: atraia ",
    highlight: "pedidos de brigadeiro gourmet",
    after: " no WhatsApp todos os dias",
  },
  whatsapp: {
    before: "Receba ",
    highlight: "encomendas de brigadeiro",
    after: " de quem mora no seu bairro direto no WhatsApp",
  },
  trafego: {
    before: "Tráfego pago para ",
    highlight: "brigadeiros e doces gourmet",
    after: ": o passo a passo local para receber pedidos no WhatsApp",
  },
};

export function HeroHeadline() {
  const [variantKey, setVariantKey] = useState<HeadlineVariantKey>("30min");

  useEffect(() => {
    const param = new URLSearchParams(window.location.search)
      .get("h")
      ?.trim()
      .toLowerCase();

    if (
      param === "30min" ||
      param === "boca-a-boca" ||
      param === "whatsapp" ||
      param === "trafego"
    ) {
      setVariantKey(param);
    }
  }, []);

  const content = variants[variantKey];

  return (
    <h1 className="mt-3.5 font-serif text-[1.75rem] leading-[1.15] font-bold tracking-tight text-cream sm:text-4xl lg:mt-4 lg:text-[2.7rem]">
      {content.before}
      <span className="text-caramel-light">{content.highlight}</span>
      {content.after}
    </h1>
  );
}
