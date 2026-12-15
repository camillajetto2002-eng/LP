"use client";

import { useState } from "react";
import { ChevronDown, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";

const faqs = [
  {
    question: "Nunca fiz anúncios online antes. Vou conseguir aplicar?",
    answer:
      "Sim. O guia foi escrito exatamente para confeiteiras iniciantes que nunca usaram o Gerenciador de Anúncios. Ele mostra do zero como criar a conta, fugir do botão “Turbinar” e configurar cada tela da campanha de WhatsApp passo a passo.",
  },
  {
    question: `Quanto preciso investir em anúncios além dos ${siteConfig.priceFormatted} do guia?`,
    answer:
      "Você decide o seu orçamento diário. No guia explicamos como começar com segurança investindo entre R$ 10 e R$ 15 por dia no seu bairro, com total controle para pausar ou ajustar quando quiser.",
  },
  {
    question: "Por que investir neste guia se existem vídeos grátis no YouTube?",
    answer:
      "Vídeos soltos no YouTube geralmente são feitos para lojas grandes ou agências, com termos técnicos que confundem quem faz doces em casa. Aqui você recebe o roteiro exato de 30 minutos para brigadeiros gourmet locais, o checklist pré-publicação e os 5 textos prontos para copiar e colar sem perder tempo nem queimar orçamento.",
  },
  {
    question: "Preciso de câmera profissional ou saber editar vídeos?",
    answer:
      "Não. O Capítulo 4 ensina como fotografar e gravar vídeos curtos usando apenas o seu celular e a luz natural de uma janela, incluindo o enquadramento do brigadeiro cortado ao meio.",
  },
  {
    question: "O e-book contém receitas de brigadeiro gourmet?",
    answer:
      "Não. O material é 100% focado em vendas e anúncios locais no Meta Ads (Facebook e Instagram) para quem já sabe fazer seus doces e quer atrair clientes da cidade todos os dias no WhatsApp.",
  },
  {
    question: "Serve apenas para brigadeiro gourmet ou também para outros doces?",
    answer:
      "Embora os exemplos e os 5 textos prontos do bônus sejam focados em brigadeiros gourmet, toda a estrutura de anúncio local para WhatsApp funciona perfeitamente para bolos no pote, brownies, trufas, doces para festa e kits presenteáveis.",
  },
  {
    question: "Como e quando recebo o material?",
    answer:
      "Assim que o pagamento for confirmado (no Pix ou cartão, a liberação é imediata), você recebe por e-mail o acesso direto à plataforma de compra para baixar o Guia Principal e o Bônus em PDF quando quiser.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-t border-caramel/15 bg-sand/40 py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <span className="text-xs font-bold tracking-widest text-caramel uppercase">
            Dúvidas
          </span>
          <h2 className="mt-2 font-serif text-2xl font-bold text-espresso sm:text-3xl lg:text-4xl">
            Ainda ficou com alguma dúvida antes de começar?
          </h2>
        </div>

        <div className="mt-9 space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-caramel/20 bg-white shadow-xs"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-serif text-base font-bold text-espresso transition-colors hover:bg-sand/40 sm:px-6 sm:py-5 sm:text-lg"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-caramel transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-caramel/10 px-5 pt-3 pb-5 text-sm leading-relaxed text-muted sm:px-6 sm:text-base">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Platform-only support note (No WhatsApp link) */}
        <div className="mt-8 flex flex-col items-center justify-center gap-2 rounded-2xl border border-caramel/20 bg-white px-5 py-4 text-center text-xs text-muted sm:flex-row sm:text-sm">
          <Mail className="h-4 w-4 shrink-0 text-caramel" aria-hidden="true" />
          <p>
            Todo o suporte pós-compra, acesso aos PDFs e eventuais solicitações
            são realizados diretamente pela plataforma de venda ou pelo e-mail{" "}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="font-semibold text-espresso underline underline-offset-4 hover:text-caramel"
            >
              {siteConfig.contactEmail}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
