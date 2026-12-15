import { ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";

export function GuaranteeSection() {
  return (
    <section className="bg-cream py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-6 rounded-3xl border border-caramel/25 bg-sand/50 p-6 text-center sm:flex-row sm:p-8 sm:text-left">
          <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl border border-caramel/40 bg-espresso text-caramel-light shadow-md">
            <ShieldCheck className="h-8 w-8" aria-hidden="true" />
            <span className="mt-0.5 text-[10px] font-bold tracking-wider uppercase">
              {siteConfig.guaranteeDays} Dias
            </span>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-espresso sm:text-3xl">
              Garantia de {siteConfig.guaranteeDays} dias
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              Você pode baixar o material, ler os 5 capítulos e conferir os
              textos prontos com calma. Se dentro de {siteConfig.guaranteeDays}{" "}
              dias achar que o conteúdo não serve para o seu momento, peça o
              reembolso pela própria plataforma de pagamento e devolvemos 100% do
              valor pago.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
