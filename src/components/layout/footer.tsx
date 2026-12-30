import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { localePath, type Locale } from "@/i18n/config";
import type { CommonCopy } from "@/i18n/types";
import { CookieSettingsButton } from "@/components/privacy/cookie-notice";
import { businessConfig } from "@/config/business";
import { partnershipPath } from "@/config/partnership";

export function Footer({locale, copy, homeLabel}: {locale: Locale; copy: CommonCopy["footer"]; homeLabel: string}) {
  const home = localePath(locale);
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Link href={home + "#home"} className="footer-wordmark" dir="ltr" aria-label={homeLabel}><bdi lang="en" dir="ltr">BMYGYM</bdi></Link>
          <p>{copy.tagline}</p>
          <p className="footer-territories" lang="en" dir="ltr">LAND · SEA · AIR</p>
        </div>
        <div className="footer-identity">
          <section aria-labelledby="footer-address-title">
            <h2 id="footer-address-title">{copy.businessAddress}</h2>
            <address className="footer-address" lang="en" dir="ltr">
              <span>{businessConfig.name}</span>
              <span>{businessConfig.address.streetAddress}</span>
              <span>{businessConfig.address.extendedAddress}</span>
              <span>{businessConfig.address.postalCode} {businessConfig.address.addressLocality}, {businessConfig.address.countryName}</span>
            </address>
          </section>
          <section className="footer-contact" aria-labelledby="footer-enquiries-title">
            <h2 id="footer-enquiries-title">{copy.privateEnquiries}</h2>
            <a href={`mailto:${businessConfig.email}`}><bdi dir="ltr">{businessConfig.email}</bdi><Arrow diagonal /></a>
            <p>{copy.appointmentOnly}</p>
          </section>
        </div>
      </div>
      <div className="footer-explore">
        <nav aria-label={copy.explore}>
          <Link href={localePath(locale, "founder")}>{copy.founder}</Link>
          <Link href={localePath(locale, "journal")}>{copy.journal}</Link>
          <Link href={localePath(locale, partnershipPath)}>{copy.partnerships}</Link>
          <Link href={localePath(locale, "retreats")}>{copy.retreats}</Link>
          <Link href={localePath(locale, "private-consultation")}>{copy.consultation}</Link>
        </nav>
        <Link href={home + "#home"} className="back-top">{copy.top}<Arrow diagonal /></Link>
      </div>
      <div className="footer-bottom">
        <small>{copy.rights}</small>
        <nav aria-label={copy.legalNav}>
          <Link href={localePath(locale, "legal")}>{copy.legal}</Link>
          <Link href={localePath(locale, "privacy")}>{copy.privacy}</Link>
          <Link href={home + "#enquiry"}>{copy.contact}</Link>
          <Link href={localePath(locale, "cookies")}>{copy.cookies}</Link>
          <CookieSettingsButton>{copy.cookieSettings}</CookieSettingsButton>
          <Link href={localePath(locale, "accessibility")}>{copy.accessibility}</Link>
        </nav>
      </div>
    </footer>
  );
}
