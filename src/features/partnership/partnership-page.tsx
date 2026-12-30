import Image from "next/image";
import { Arrow } from "@/components/ui/arrow";
import { akp } from "@/config/partnership";
import { localePath, type Locale } from "@/i18n/config";
import type { PartnershipCopy } from "@/i18n/partnership";
import type { CommonCopy } from "@/i18n/types";
import "./partnership-page.css";

// Keep each separator with the preceding term when the diagram wraps.
function roleDetails(text: string) {
  return text.replaceAll(" · ", "\u00a0· ");
}

export function PartnershipPage({ locale, nav, copy }: {
  locale: Locale;
  nav: CommonCopy["nav"];
  copy: PartnershipCopy;
}) {
  const { diagram } = copy;
  return (
    <>
      <div className="section partnership-page">
        <header className="partnership-heading">
          <p className="section-label">{nav.partnerships}</p>
          <h1>{copy.headline}</h1>
          <p className="section-subtitle"><em>{copy.subtitle}</em></p>
        </header>
        <section className="partner-profile" aria-labelledby="partner-name">
          <div>
            <Image {...akp.logo} alt={akp.name} sizes="(max-width: 767px) 112px, 152px" quality={90} />
            <h2 id="partner-name" lang="de" dir="ltr">{akp.name}</h2>
            <p>{copy.location}</p>
          </div>
          <div className="partner-description">
            <p>{copy.intro}</p>
            <p>{copy.collaboration}</p>
            <p className="section-label">{copy.disciplines}</p>
            <a className="text-link" href={akp.url} hrefLang="de">
              <span>{copy.partnerLink}</span><Arrow diagonal />
            </a>
          </div>
        </section>
      </div>
      <section className="partnership-diagram" aria-labelledby="partnership-result">
        <div className="section">
          <ul className="partnership-roles" role="list">
            <li>
              <p className="section-label" lang="en" dir="ltr">BMYGYM</p>
              <h3>{diagram.vision}</h3>
              <p>{roleDetails(diagram.visionDetails)}</p>
            </li>
            <li>
              <p className="section-label" lang="de" dir="ltr">{akp.name.toUpperCase()}</p>
              <h3>{diagram.architecture}</h3>
              <p>{roleDetails(diagram.architectureDetails)}</p>
            </li>
            <li>
              <p className="section-label">{diagram.specialists}</p>
              <h3>{diagram.craftsmanship}</h3>
              <p>{roleDetails(diagram.craftsmanshipDetails)}</p>
            </li>
          </ul>
          <svg className="partnership-arrow" width="22" height="52" viewBox="0 0 22 52" fill="none" aria-hidden="true">
            <path d="M11 0v50M3 42l8 8 8-8" stroke="currentColor" />
          </svg>
          <h2 id="partnership-result">{diagram.result}</h2>
          <p className="section-label">{diagram.environments}</p>
          <a className="button button-dark" href={`${localePath(locale)}#enquiry`}>
            {nav.enquiry}<Arrow diagonal />
          </a>
        </div>
      </section>
    </>
  );
}
