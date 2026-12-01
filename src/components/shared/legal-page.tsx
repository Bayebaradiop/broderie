import type { ReactNode } from "react";
import { Breadcrumbs, PageHeader } from "./misc";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHeader eyebrow="Informations légales" title={title} description={`Dernière mise à jour : ${updated}`}>
        <Breadcrumbs items={[{ label: title }]} />
      </PageHeader>
      <article className="container-page max-w-3xl py-14 text-[15px] leading-relaxed text-muted-foreground [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-brand [&_li]:mb-1 [&_p]:mb-4 [&_strong]:text-foreground [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-5">
        <p className="rounded-2xl border border-gold/40 bg-gold-100/40 p-4 text-sm">
          Texte de démonstration : à faire relire et compléter par un professionnel du droit avant la mise en ligne.
        </p>
        {children}
      </article>
    </>
  );
}
