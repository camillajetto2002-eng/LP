"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";
import { CtaButton } from "@/components/CtaButton";
import { siteConfig } from "@/config/site";

const presets = [25, 35, 45, 60];

export function RoiCalculator() {
  const [boxPrice, setBoxPrice] = useState<number>(35);

  const boxesToPayBack = Math.ceil(siteConfig.price / boxPrice);
  const totalRevenue = boxesToPayBack * boxPrice;

  return (
    <section className="border-t border-caramel/15 bg-cream py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-3xl border border-caramel/30 bg-sand/60 p-6 shadow-xs sm:p-8 lg:p-10">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-caramel uppercase">
              <Calculator className="h-4 w-4" aria-hidden="true" />
              Na prática
            </span>
            <h2 className="mt-2 font-serif text-2xl font-bold text-espresso sm:text-3xl">
              Faça a conta em 5 segundos: em quantas caixas o guia se paga?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              Selecione ou arraste para o preço médio da sua caixa de brigadeiros
              gourmet:
            </p>
          </div>

          <div className="mx-auto mt-7 max-w-xl">
            {/* Presets */}
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {presets.map((value) => {
                const isActive = boxPrice === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setBoxPrice(value)}
                    aria-pressed={isActive}
                    className={`rounded-xl border px-4 py-2 text-sm font-bold transition-all ${
                      isActive
                        ? "border-espresso bg-espresso text-caramel-light shadow-sm"
                        : "border-caramel/30 bg-white text-espresso hover:border-caramel"
                    }`}
                  >
                    R$ {value}
                  </button>
                );
              })}
            </div>

            {/* Range Slider */}
            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between text-xs font-semibold text-muted sm:text-sm">
                <span>Preço da sua caixa:</span>
                <span className="font-serif text-lg font-bold text-espresso">
                  R$ {boxPrice}
                </span>
              </div>
              <input
                type="range"
                aria-label="Preço médio da caixa de brigadeiros em reais"
                min={15}
                max={100}
                step={5}
                value={boxPrice}
                onChange={(e) => setBoxPrice(Number(e.target.value))}
                className="h-2.5 w-full cursor-pointer appearance-none rounded-lg bg-caramel/25 accent-espresso"
              />
              <div className="mt-1 flex justify-between text-[11px] text-muted">
                <span>R$ 15</span>
                <span>R$ 100</span>
              </div>
            </div>

            {/* Dynamic Output Card */}
            <div className="mt-6 rounded-2xl border border-caramel/35 bg-espresso p-5 text-center text-cream shadow-md sm:p-6">
              <p className="text-xs font-semibold tracking-wider text-caramel-light uppercase">
                Com sua caixa a R$ {boxPrice}
              </p>
              <p className="mt-2 font-serif text-2xl font-bold text-cream sm:text-3xl">
                {boxesToPayBack === 1
                  ? "Apenas 1 caixa"
                  : `Apenas ${boxesToPayBack} caixas`}{" "}
                <span className="text-emerald-400">
                  {boxesToPayBack === 1
                    ? "já paga o guia inteiro"
                    : "já pagam o guia inteiro"}
                </span>
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-sand/85">
                {boxesToPayBack === 1
                  ? "Essa 1 venda soma"
                  : `Essas ${boxesToPayBack} vendas somam`}{" "}
                <strong className="text-cream">R$ {totalRevenue}</strong>. Isso{" "}
                {boxesToPayBack === 1 ? "já cobre" : "já cobre"} os{" "}
                {siteConfig.priceFormatted} do guia, e todos os pedidos seguintes
                ficam para o seu negócio.
              </p>
            </div>

            <div className="mt-6 flex justify-center">
              <CtaButton
                href="#oferta"
                label="Garantir meu acesso agora"
              />
            </div>

            <p className="mt-3 text-center text-[11px] text-muted">
              Simulação matemática com base no preço da sua caixa. Resultados
              variam conforme dedicação, qualidade do produto e atendimento.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
