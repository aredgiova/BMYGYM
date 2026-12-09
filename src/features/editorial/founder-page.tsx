import Image from "next/image";
import { TextLink } from "@/components/ui/text-link";
import { businessConfig } from "@/config/business";
import { founderPortrait } from "@/content/founder";
import { localePath, type Locale } from "@/i18n/config";
import type { EditorialCopy } from "@/i18n/editorial";

// Preserve the established BMYGYM palette, typography and editorial spacing.
// Supplied facts and the existing portrait lead; final copy awaits approval.
export function FounderPage({ locale, copy }: { locale: Locale; copy: EditorialCopy["founder"] }) {
  return <>
    <section className="section founder-introduction" aria-labelledby="founder-title">
      <div>
        <h1 id="founder-title"><bdi dir="ltr" lang="en">Bojana Pesic</bdi><span> — {copy.role}</span></h1>
        <p className="editorial-lead">{copy.intro}</p>
        <div className="founder-links">
          <TextLink href={`${localePath(locale)}#enquiry`}>{copy.enquiry}</TextLink>
          <TextLink href={businessConfig.founder.sameAs[0]}><bdi dir="ltr">XING</bdi></TextLink>
        </div>
      </div>
      <figure className="founder-page-portrait">
        <Image {...founderPortrait} alt={copy.imageAlt} preload sizes="(max-width: 767px) 100vw, 40vw" />
      </figure>
    </section>
    <div className="section founder-sections">
      {copy.sections.map(section => <section key={section.id} aria-labelledby={section.id}>
        <h2 id={section.id}>{section.title}</h2>
        <div>{section.paragraphs.map((paragraph, index) =>
          <p key={paragraph} {...(section.id === "vision" && index === 0 ? { lang: "en", dir: "ltr" as const } : {})}>{paragraph}</p>
        )}</div>
      </section>)}
    </div>
  </>;
}
