import type { Locale } from "./config";
import type { JournalCategory } from "@/content/journal";
import en from "./en-editorial.json";
import de from "./de-editorial.json";
import es from "./es-editorial.json";
import fr from "./fr-editorial.json";
import ru from "./ru-editorial.json";
import it from "./it-editorial.json";
import ar from "./ar-editorial.json";

export type EditorialCopy = {
  founder: {
    title: string;
    role: string;
    description: string;
    intro: string[];
    imageAlt: string;
    sections: { id: string; title: string; qualifications?: string[]; paragraphs: string[] }[];
    enquiry: string;
  };
  journal: {
    title: string;
    description: string;
    intro: string;
    emptyTitle: string;
    emptyText: string;
    founderLink: string;
    themesTitle: string;
    categories: Record<JournalCategory, string>;
    readArticle: string;
    by: string;
    published: string;
    updated: string;
    back: string;
  };
};

const dictionaries: Record<Locale, EditorialCopy> = { en, de, es, fr, ru, it, ar };
export function getEditorialCopy(locale: Locale): EditorialCopy { return dictionaries[locale]; }
