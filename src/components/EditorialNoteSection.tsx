import { siteConfig } from "@/config/site";

export function EditorialNoteSection() {
  return (
    <section className="bg-cream pb-12 pt-4 sm:pb-16 sm:pt-6">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-3xl border border-caramel/25 bg-sand/60 p-6 shadow-xs sm:p-8">
          <div className="text-center">
            <span className="text-xs font-bold tracking-widest text-caramel uppercase">
              Na prática
            </span>
            <h2 className="mt-2 font-serif text-2xl font-bold text-espresso sm:text-3xl">
              O que muda a partir de hoje
            </h2>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-caramel/20 bg-white p-5">
              <span className="text-xs font-bold tracking-wider text-muted uppercase">
                Continuando como está
              </span>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                Seguir postando no Instagram esperando indicações ou gastar no
                botão{" "}
                <strong className="text-espresso">&ldquo;Turbinar&rdquo;</strong>{" "}
                sem saber se o anúncio está chegando nas pessoas certas.
              </p>
            </div>

            <div className="rounded-2xl border border-caramel/40 border-l-4 border-l-caramel bg-white p-5 shadow-xs">
              <span className="text-xs font-bold tracking-wider text-caramel uppercase">
                Seguindo o passo a passo
              </span>
              <p className="mt-2 text-sm leading-relaxed text-ink sm:text-base">
                Investir{" "}
                <strong className="text-espresso">
                  {siteConfig.installmentsLabel}
                </strong>{" "}
                uma única vez, configurar sua campanha em poucos minutos e
                colocar seus brigadeiros na frente de quem mora perto de você.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
