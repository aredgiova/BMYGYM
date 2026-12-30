import en from "./en-partnership.json" with { type: "json" };
import de from "./de-partnership.json" with { type: "json" };
import es from "./es-partnership.json" with { type: "json" };
import fr from "./fr-partnership.json" with { type: "json" };
import ru from "./ru-partnership.json" with { type: "json" };
import it from "./it-partnership.json" with { type: "json" };
import ar from "./ar-partnership.json" with { type: "json" };
import type { Locale } from "./config.ts";

export type PartnershipCopy = typeof en;

const partnershipCopy: Record<Locale, PartnershipCopy> = { en, de, es, fr, ru, it, ar };

export function getPartnershipCopy(locale: Locale): PartnershipCopy {
  return partnershipCopy[locale];
}
