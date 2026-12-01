import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, PageHeader } from "@/components/shared/misc";
import { FaqList } from "@/components/shared/faq-list";
import { getFaq } from "@/lib/api";

export const metadata: Metadata = {
  title: "Questions fréquentes",
  description: "Commande, paiement, livraison, sur mesure, broderie, garantie des machines : toutes les réponses à vos questions.",
};

export default function FaqPage() {
  const faq = getFaq();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader eyebrow="Aide" title="Questions fréquentes" description="Tout ce qu'il faut savoir pour commander en toute sérénité.">
        <Breadcrumbs items={[{ label: "FAQ" }]} />
      </PageHeader>
      <div className="container-page max-w-4xl py-14">
        <FaqList items={faq} />
        <p className="mt-10 text-center text-muted-foreground">
          Vous ne trouvez pas votre réponse ?{" "}
          <Link href="/contact" className="font-semibold text-brand hover:underline">
            Contactez-nous
          </Link>
        </p>
      </div>
    </>
  );
}
