import { Quote } from "lucide-react";
import { siteConfig } from "@/config/site";

export function TestimonialsSection() {
  if (siteConfig.testimonials.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-caramel/15 bg-cream py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-widest text-caramel uppercase">
            Quem já aplicou o método
          </span>
          <h2 className="mt-2 font-serif text-2xl font-bold text-espresso sm:text-3xl">
            Relatos reais de confeiteiras
          </h2>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {siteConfig.testimonials.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-caramel/20 bg-white p-6 shadow-xs"
            >
              <div>
                <Quote
                  className="h-6 w-6 text-caramel/70"
                  aria-hidden="true"
                />
                <p className="mt-3 text-sm leading-relaxed text-ink">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="mt-5 border-t border-caramel/10 pt-3">
                <p className="text-sm font-bold text-espresso">{item.name}</p>
                <p className="text-xs text-muted">
                  {item.role ? `${item.role} • ` : ""}
                  {item.location}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
