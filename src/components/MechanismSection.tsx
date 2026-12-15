import { Camera, Check, MapPin, MessageCircle, X } from "lucide-react";
import { CtaButton } from "@/components/CtaButton";
import { siteConfig } from "@/config/site";

const steps = [
  {
    number: "01",
    icon: Camera,
    title: "Oferta & Foto no Celular",
    description:
      "Você monta uma oferta clara (como Kit Degustação de Fim de Semana ou Kit Festa em Casa) e faz fotos ou vídeos curtos usando a luz natural da janela.",
  },
  {
    number: "02",
    icon: MapPin,
    title: "Anúncio Local no Raio de 5–10 km",
    description:
      "No Gerenciador de Anúncios, sem clicar no botão “Turbinar”, você mostra seu doce só para quem mora perto de você, começando com R$ 10/dia.",
  },
  {
    number: "03",
    icon: MessageCircle,
    title: "Clientes Chamando no WhatsApp",
    description:
      "Pessoas da sua região veem o brigadeiro na tela, ficam com vontade e clicam para perguntar os sabores direto no seu WhatsApp.",
  },
];

const aloneMistakes = [
  "Assiste horas de vídeos genéricos feitos para grandes lojas ou agências",
  "Clica no botão “Turbinar” e atrai curtidas de pessoas longe do seu bairro",
  "Gasta R$ 50 a R$ 100 testando no escuro sem saber o que ajustar",
  "Trava na frente da tela sem saber o que escrever na legenda do anúncio",
];

const methodAdvantages = [
  "Segue um roteiro de 30 minutos criado só para confeiteiras locais",
  "Configura o raio de 5 a 10 km certo para o cliente pedir direto no WhatsApp",
  "Começa com segurança investindo a partir de R$ 10 a R$ 15 por dia",
  "Usa 5 modelos de texto prontos, bastando ajustar sabores e cidade",
];

export function MechanismSection() {
  return (
    <section className="border-y border-caramel/15 bg-sand py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-widest text-caramel uppercase">
            Como funciona
          </span>
          <h2 className="mt-2 font-serif text-2xl font-bold text-espresso sm:text-3xl lg:text-4xl">
            Como usar o celular para trazer clientes do seu bairro
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
            Sem site caro e sem precisar de milhares de seguidores. O processo
            funciona em 3 etapas:
          </p>
        </div>

        {/* 3-Step Flow */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative flex flex-col rounded-2xl border border-caramel/25 bg-cream p-6 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-espresso font-serif text-sm font-bold text-caramel-light">
                    {step.number}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-caramel/15 text-caramel">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="mt-5 font-serif text-xl font-bold text-espresso">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Visual UI Illustration (NOT a fake testimonial) */}
        <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-caramel/30 bg-espresso p-5 text-cream shadow-lg sm:p-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-caramel/20 text-caramel-light">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wider text-caramel-light uppercase">
                  Segmentação Local Ativa
                </p>
                <p className="text-sm font-medium text-sand">
                  Raio de 5 a 10 km ao redor do seu bairro • R$ 10 a R$ 15/dia
                </p>
              </div>
            </div>
            <span className="rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
              Objetivo: Mensagens no WhatsApp
            </span>
          </div>

          <div className="mt-4 rounded-xl border border-white/10 bg-cocoa p-4">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold text-cream">
                    Exemplo de fluxo do anúncio para o WhatsApp
                  </p>
                  <span className="text-[11px] text-sand/60">
                    Ilustração do método
                  </span>
                </div>
                <p className="mt-1 rounded-lg bg-espresso/70 px-3 py-2 text-xs leading-relaxed text-sand/90 sm:text-sm">
                  &ldquo;Oi! Vi o anúncio do Kit Degustação de Brigadeiros
                  Gourmet aqui perto. Ainda tem caixa disponível para hoje?&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Block */}
        <div className="mx-auto mt-10 max-w-4xl rounded-3xl border border-caramel/25 bg-cream p-6 shadow-xs sm:p-8">
          <h3 className="text-center font-serif text-xl font-bold text-espresso sm:text-2xl">
            Por que não tentar aprender tudo solto no YouTube?
          </h3>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-caramel/15 bg-sand/50 p-5">
              <p className="text-sm font-bold text-espresso">
                Tentando sozinha no YouTube ou no botão Turbinar
              </p>
              <ul className="mt-3.5 space-y-2.5">
                {aloneMistakes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-muted"
                  >
                    <X
                      className="mt-0.5 h-4 w-4 shrink-0 text-espresso/60"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-emerald-600/25 bg-emerald-50/40 p-5">
              <p className="text-sm font-bold text-espresso">
                Seguindo o {siteConfig.methodName}
              </p>
              <ul className="mt-3.5 space-y-2.5">
                {methodAdvantages.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-medium text-ink"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-7 flex justify-center">
            <CtaButton href="#oferta" label="Quero ver o que está incluso" />
          </div>
        </div>
      </div>
    </section>
  );
}
