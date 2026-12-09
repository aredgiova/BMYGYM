import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import type { Locale } from "@/i18n/config";
import type { CommonCopy } from "@/i18n/types";
import "./editorial.css";

export function EditorialLayout({ locale, copy, children }: {
  locale: Locale;
  copy: CommonCopy;
  children: React.ReactNode;
}) {
  return <>
    <Header isHome={false} locale={locale} copy={copy.nav} />
    <main id="main-content" tabIndex={-1} className="editorial-page">{children}</main>
    <Footer locale={locale} copy={copy.footer} homeLabel={copy.nav.home} />
  </>;
}
