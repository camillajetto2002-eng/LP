import { AlertCircle, Instagram, TrendingDown } from "lucide-react";

const painPoints = [
  {
    icon: TrendingDown,
    title: "Semanas cheias e semanas paradas",
    description:
      "Em alguns dias aparecem encomendas de conhecidas. Na semana seguinte o celular fica quieto, enquanto os boletos continuam vencendo.",
  },
  {
    icon: Instagram,
    title: "Postar todo dia e receber só curtidas",
    description:
      "Você produz, fotografa e publica nos Stories, mas o alcance cai e quase ninguém novo chama para pedir o cardápio.",
  },
  {
    icon: AlertCircle,
    title: "Seu brigadeiro é elogiado, mas falta cliente novo",
    description:
      "Quem prova gosta do sabor. Só falta fazer mais pessoas do seu bairro saberem que você vende.",
  },
];

export function PainSection() {
  return (
    <section className="bg-cream py-11 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-widest text-caramel uppercase">
            O cenário hoje
          </span>
          <h2 className="mt-2 font-serif text-2xl font-bold text-espresso sm:text-3xl lg:text-4xl">
            Por que só o boca a boca não paga as contas
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-lg">
            Indicação ajuda, mas é imprevisível. Enquanto você espera alguém
            lembrar do seu doce, clientes da sua própria cidade compram de quem
            aparece para eles todo dia.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-3">
          {painPoints.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-caramel/20 bg-white p-5 shadow-xs transition-shadow hover:shadow-md sm:p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sand text-caramel">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-serif text-lg font-bold text-espresso">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
