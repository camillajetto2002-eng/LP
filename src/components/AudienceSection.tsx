import { Check, X } from "lucide-react";

const forWho = [
  "Você já faz brigadeiros ou doces gourmet saborosos em casa, mas depende só de indicações.",
  "Nunca criou uma campanha no Gerenciador de Anúncios e precisa de um passo a passo do zero.",
  "Quer atrair clientes da sua própria cidade ou bairro direto para o WhatsApp.",
  "Pode começar investindo pouco (R$ 10 a R$ 15 por dia) e usar fotos do próprio celular.",
  "Quer um material objetivo para aplicar ainda esta semana, sem precisar virar especialista em anúncios.",
];

const notForWho = [
  "Ainda não faz seus doces e busca um livro de receitas (aqui o foco é 100% atrair clientes para os brigadeiros que você já sabe fazer).",
  "Procura fórmulas mágicas de ganho garantido sem produzir nem atender seus clientes.",
  "Já domina anúncios avançados e roda campanhas profissionais com alto orçamento.",
  "Prefere não tirar fotos simples no celular nem atender clientes interessados pelo WhatsApp.",
];

export function AudienceSection() {
  return (
    <section className="bg-cream py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-widest text-caramel uppercase">
            Antes de comprar
          </span>
          <h2 className="mt-2 font-serif text-2xl font-bold text-espresso sm:text-3xl lg:text-4xl">
            Para quem é este guia (e para quem não é)
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {/* For Who */}
          <div className="rounded-2xl border border-emerald-600/25 bg-emerald-50/40 p-6 sm:p-7">
            <h3 className="font-serif text-xl font-bold text-espresso">
              É para você se...
            </h3>
            <ul className="mt-5 space-y-3.5">
              {forWho.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink sm:text-base">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Not For Who */}
          <div className="rounded-2xl border border-caramel/20 bg-sand/50 p-6 sm:p-7">
            <h3 className="font-serif text-xl font-bold text-espresso">
              NÃO é para você se...
            </h3>
            <ul className="mt-5 space-y-3.5">
              {notForWho.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-muted sm:text-base">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-espresso/15 text-espresso">
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
