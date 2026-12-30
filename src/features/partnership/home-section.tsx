import Image from "next/image";
import { TextLink } from "@/components/ui/text-link";
import { akp, partnershipPath } from "@/config/partnership";
import { localePath, type Locale } from "@/i18n/config";
import { getPartnershipCopy } from "@/i18n/partnership";
import "./home-section.css";

export function ArchitecturalPartnership({ locale }: { locale: Locale }) {
  const copy = getPartnershipCopy(locale).home;

  return (
    <section id="architectural-partnership" className="section partnership-home" aria-labelledby="partnership-title">
      <header>
        <p className="section-label">{copy.label}</p>
        <h2 id="partnership-title">{copy.headline} <em>{copy.dialogue}</em></h2>
      </header>
      <figure>
        <div className="partnership-marks" dir="ltr">
          <span className="wordmark" lang="en">BMYGYM</span>
          <span aria-hidden="true">×</span>
          <Image {...akp.logo} alt={akp.name} sizes="(max-width: 767px) 88px, 132px" quality={90} />
        </div>
        <figcaption>
          <p className="section-label" dir="ltr" lang="en">BMYGYM × AKP</p>
          <p className="partnership-cities">
            <span>{copy.valencia}</span> <span aria-hidden="true">|</span> <span>{copy.berlin}</span>
          </p>
        </figcaption>
      </figure>
      <div className="partnership-intro">
        <p className="section-label">{copy.credential}</p>
        <p>{copy.text}</p>
        <TextLink href={localePath(locale, partnershipPath)}>{copy.link}</TextLink>
      </div>
    </section>
  );
}
