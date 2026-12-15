import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Termos de Uso | ${siteConfig.brandName}`,
  description: `Termos de Uso e Política de Reembolso de ${siteConfig.productTitle}.`,
};

export default function TermosPage() {
  return (
    <main className="min-h-screen bg-cream py-12 text-ink sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-caramel transition-colors hover:text-espresso"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Voltar para a página principal
        </Link>

        <h1 className="mt-6 font-serif text-3xl font-bold text-espresso sm:text-4xl">
          Termos de Uso
        </h1>
        <p className="mt-2 text-sm text-muted">
          Última atualização: {new Date().getFullYear()} •{" "}
          {siteConfig.brandName}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted sm:text-base">
          <section>
            <h2 className="font-serif text-xl font-bold text-espresso">
              1. Objeto e Entrega do Produto Digital
            </h2>
            <p className="mt-2">
              O produto comercializado nesta página consiste no material digital{" "}
              <strong className="text-ink">{siteConfig.productTitle}</strong>{" "}
              acompanhado do bônus{" "}
              <strong className="text-ink">{siteConfig.bonusTitle}</strong>,
              entregues em formato PDF após a confirmação do pagamento. Trata-se
              de um guia educacional sobre divulgação e anúncios locais, não
              incluindo receitas culinárias nem consultoria individual.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-espresso">
              2. Garantia e Política de Reembolso ({siteConfig.guaranteeDays}{" "}
              dias)
            </h2>
            <p className="mt-2">
              Em conformidade com o Código de Defesa do Consumidor, você conta
              com garantia incondicional de {siteConfig.guaranteeDays} dias
              corridos a partir da data da compra para solicitar o cancelamento e
              reembolso integral de {siteConfig.priceFormatted} diretamente pela
              plataforma de pagamento ou através do nosso e-mail de suporte.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-espresso">
              3. Licença de Uso e Propriedade Intelectual
            </h2>
            <p className="mt-2">
              Todo o conteúdo dos arquivos em PDF é de uso pessoal e
              intransferível da compradora. É proibida a reprodução, revenda ou
              distribuição gratuita dos arquivos digitais sem autorização prévia
              por escrito.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-espresso">
              4. Isenção de Responsabilidade
            </h2>
            <p className="mt-2">
              As estratégias ensinadas visam auxiliar na divulgação local de
              doces gourmet, mas não constituem garantia de faturamento ou lucro
              fixo. Os resultados dependem da execução das campanhas, qualidade do
              produto, região de atendimento e agilidade no WhatsApp.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-espresso">
              5. Suporte
            </h2>
            <p className="mt-2">
              Em caso de dúvidas sobre acesso ou reembolso, entre em contato pelo
              e-mail{" "}
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="font-semibold text-caramel underline"
              >
                {siteConfig.contactEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
