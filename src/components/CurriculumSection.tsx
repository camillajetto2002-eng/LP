"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  BookOpen,
  CalendarDays,
  CheckSquare,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  ListChecks,
} from "lucide-react";

const chapters = [
  {
    num: "Cap. 01",
    title: "Saindo do Zero a Zero",
    description:
      "Por que depender só de indicação deixa suas vendas instáveis e como trazer clientes novos da sua região toda semana.",
  },
  {
    num: "Cap. 02",
    title: "A Base de Anúncios que Vendem",
    description:
      "Como montar ofertas que vendem rápido (Kit Degustação e Kit Festa em Casa) e quanto investir no começo sem comprometer o caixa.",
  },
  {
    num: "Cap. 03",
    title: "Sua Primeira Campanha no Ar",
    description:
      "Passo a passo no Gerenciador de Anúncios para ignorar o botão “Turbinar” e subir sua campanha no raio de 5 a 10 km direto para o WhatsApp.",
  },
  {
    num: "Cap. 04",
    title: "Fotos e Vídeos que Geram Pedidos",
    description:
      "Como fotografar brigadeiros no celular usando a luz da janela e o corte ao meio, além de uma estrutura simples de legenda em 3 partes.",
  },
  {
    num: "Cap. 05",
    title: "Seu Plano de Lucro Contínuo",
    description:
      "Checklist de 9 itens para revisar antes de publicar e um roteiro semanal para organizar seus primeiros 30 dias de anúncios.",
  },
];

const pdfPreviews = [
  {
    src: "/images/preview-2.webp",
    badge: "Cap. 03 • Página real do guia",
    title: "Campanha de WhatsApp em 5 etapas",
    caption: "Configuração exata no Gerenciador para receber mensagens.",
  },
  {
    src: "/images/preview-1.webp",
    badge: "Cap. 04 • Página real do guia",
    title: "Fotos no celular + Fórmula de legenda",
    caption: "Dicas práticas de Stories/Reels e estrutura de texto em 3 partes.",
  },
  {
    src: "/images/preview-3.webp",
    badge: "Cap. 05 • Página real do guia",
    title: "Checklist de segurança de 9 pontos",
    caption: "Conferência completa antes de ativar qualquer anúncio.",
  },
  {
    src: "/images/preview-4.webp",
    badge: "Bônus • Página real dos textos",
    title: "Modelo 1: Texto pronto para adaptar",
    caption: "Texto pronto com instruções de uso para colar no seu anúncio.",
  },
];

const insidePreviews = [
  {
    icon: ListChecks,
    badge: "Cap. 03 • Passo a passo",
    title: "Configuração da campanha em 5 etapas",
    items: [
      "O botão exato para atrair mensagens (sem desperdiçar dinheiro em curtidas)",
      "Localização por pino no seu bairro (5 a 10 km)",
      "Faixa etária estratégica (24 a 45 anos) e orçamento inicial",
    ],
  },
  {
    icon: CheckSquare,
    badge: "Cap. 05 • Checklist",
    title: "Checklist de segurança de 9 pontos",
    items: [
      "Conferência de página, WhatsApp Business e forma de pagamento",
      "Validação de raio geográfico e posicionamento em Reels e Stories",
      "Regra de ouro para não mexer antes da hora",
    ],
  },
  {
    icon: CalendarDays,
    badge: "Cap. 05 • Rotina",
    title: "Calendário prático de 30 dias",
    items: [
      "Semana 1: Colocar anúncio no ar e responder em até 10 min",
      "Semana 2: Ver em 2 minutos o que traz mensagens e trocar fotos sem chutar",
      "Semanas 3 e 4: Refinar público local e aumentar pedidos com segurança",
    ],
  },
];

export function CurriculumSection() {
  const [openChapter, setOpenChapter] = useState<number | null>(0);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const scrollCarousel = (direction: "prev" | "next") => {
    const el = carouselRef.current;
    if (!el) return;
    const step = 300;
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-cream py-12 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-caramel uppercase">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Conteúdo do guia
          </span>
          <h2 className="mt-2 font-serif text-2xl font-bold text-espresso sm:text-3xl lg:text-4xl">
            O que você vai aprender nos 5 capítulos
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-lg">
            Linguagem simples e exemplos reais para você ler e colocar no ar
            no mesmo dia.
          </p>
        </div>

        {/* Desktop: 5 Chapters Grid */}
        <div className="mt-9 hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-3">
          {chapters.map((chapter) => (
            <div
              key={chapter.num}
              className="flex flex-col rounded-2xl border border-caramel/20 bg-white p-6 shadow-xs"
            >
              <span className="inline-block w-fit rounded-md bg-sand px-2.5 py-1 text-xs font-bold tracking-wide text-caramel uppercase">
                {chapter.num}
              </span>
              <h3 className="mt-3.5 font-serif text-xl font-bold text-espresso">
                {chapter.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                {chapter.description}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile: Compact Chapter Accordion to reduce scroll fatigue */}
        <div className="mt-7 space-y-2.5 md:hidden">
          {chapters.map((chapter, index) => {
            const isOpen = openChapter === index;
            return (
              <div
                key={chapter.num}
                className="overflow-hidden rounded-2xl border border-caramel/20 bg-white shadow-xs"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenChapter(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
                >
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold tracking-wider text-caramel uppercase">
                      {chapter.num}
                    </span>
                    <p className="font-serif text-base font-bold text-espresso">
                      {chapter.title}
                    </p>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-caramel transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="border-t border-caramel/10 px-4 pt-2.5 pb-4 text-sm leading-relaxed text-muted">
                    {chapter.description}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Real PDF Pages Carousel: "Espie páginas reais por dentro" */}
        <div className="mt-11 overflow-hidden rounded-3xl border border-caramel/25 bg-sand/70 p-5 sm:mt-14 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-caramel uppercase">
                <Eye className="h-4 w-4" aria-hidden="true" />
                Espie páginas reais por dentro
              </span>
              <h3 className="mt-1.5 font-serif text-2xl font-bold text-espresso sm:text-3xl">
                Veja páginas reais antes de comprar
              </h3>
              <p className="mt-1.5 text-xs text-muted sm:text-sm">
                Deslize para o lado para ver como o conteúdo é organizado por
                dentro.
              </p>
            </div>

            <div className="hidden shrink-0 items-center gap-2 sm:flex">
              <button
                type="button"
                aria-label="Página anterior"
                onClick={() => scrollCarousel("prev")}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-caramel/35 bg-white text-espresso transition-colors hover:bg-espresso hover:text-caramel-light"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Próxima página"
                onClick={() => scrollCarousel("next")}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-caramel/35 bg-white text-espresso transition-colors hover:bg-espresso hover:text-caramel-light"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
          >
            {pdfPreviews.map((page) => (
              <div
                key={page.src}
                className="w-[245px] shrink-0 snap-start overflow-hidden rounded-2xl border border-caramel/30 bg-white shadow-sm sm:w-[270px]"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-cream">
                  <Image
                    src={page.src}
                    alt={`${page.title} (${page.badge})`}
                    fill
                    sizes="270px"
                    className="object-cover object-top"
                  />
                  {/* Subtle bottom protection fade + authentic preview tag */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-espresso/85 via-espresso/30 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-full bg-espresso/90 px-2.5 py-1 text-[10px] font-bold tracking-wide text-caramel-light uppercase shadow-xs">
                    Prévia real do PDF
                  </span>
                  <span className="absolute bottom-2.5 left-3 text-[11px] font-semibold text-cream">
                    {page.badge}
                  </span>
                </div>
                <div className="p-3.5">
                  <p className="font-serif text-sm font-bold text-espresso sm:text-base">
                    {page.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {page.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Close-up Photo + Key Practical Deliverables */}
          <div className="mt-8 grid items-center gap-6 border-t border-caramel/20 pt-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-caramel/30 shadow-md">
                <Image
                  src="/images/creative-closeup.webp"
                  alt="Brigadeiro gourmet cortado ao meio mostrando recheio cremoso sob luz natural"
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover"
                />
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-muted">
                No Cap. 04 você aprende a tirar fotos assim usando apenas o
                celular e a luz de uma janela.
              </p>
            </div>

            <div className="space-y-3.5 lg:col-span-7">
              {insidePreviews.map((preview) => {
                const Icon = preview.icon;
                return (
                  <div
                    key={preview.title}
                    className="rounded-2xl border border-caramel/20 bg-cream p-4 shadow-xs sm:p-5"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-espresso text-caramel-light">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-[11px] font-bold tracking-wider text-caramel uppercase">
                          {preview.badge}
                        </span>
                        <h4 className="mt-0.5 font-serif text-base font-bold text-espresso sm:text-lg">
                          {preview.title}
                        </h4>
                        <ul className="mt-2 space-y-1">
                          {preview.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs text-muted sm:text-sm"
                            >
                              <span
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-caramel"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
