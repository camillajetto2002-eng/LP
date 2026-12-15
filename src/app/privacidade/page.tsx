import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Política de Privacidade | ${siteConfig.brandName}`,
  description: `Política de Privacidade e proteção de dados pessoais (LGPD) de ${siteConfig.brandName}.`,
};

export default function PrivacidadePage() {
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
          Política de Privacidade
        </h1>
        <p className="mt-2 text-sm text-muted">
          Última atualização: {new Date().getFullYear()} •{" "}
          {siteConfig.brandName}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted sm:text-base">
          <section>
            <h2 className="font-serif text-xl font-bold text-espresso">
              1. Coleta de Informações
            </h2>
            <p className="mt-2">
              Ao navegar nesta página de vendas, podemos utilizar cookies e
              tecnologias de mensuração (como o Pixel da Meta) para entender o
              desempenho de nossas campanhas e melhorar sua experiência de
              navegação. Caso decida adquirir o material{" "}
              <strong className="text-ink">{siteConfig.productTitle}</strong>,
              seus dados de pagamento e contato são processados diretamente em
              ambiente seguro pela plataforma de checkout parceira.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-espresso">
              2. Uso dos Dados
            </h2>
            <p className="mt-2">
              As informações fornecidas no momento da compra (como nome e e-mail)
              são utilizadas exclusivamente para liberar o acesso ao produto
              digital em PDF, enviar comprovantes e prestar suporte ao cliente, em
              conformidade com a Lei Geral de Proteção de Dados (LGPD, Lei nº
              13.709/2018).
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-espresso">
              3. Compartilhamento de Informações
            </h2>
            <p className="mt-2">
              Não vendemos, alugamos ou compartilhamos seus dados pessoais com
              terceiros para fins não relacionados à entrega do produto adquirido
              ou ao cumprimento de obrigações legais.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl font-bold text-espresso">
              4. Direitos do Titular e Contato
            </h2>
            <p className="mt-2">
              Você pode solicitar acesso, correção ou exclusão de seus dados de
              contato a qualquer momento enviando um e-mail para{" "}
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
