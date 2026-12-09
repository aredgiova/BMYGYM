"use client";

import { createContext, useContext } from "react";
import type { Locale } from "@/i18n/config";

const EditorialLanguageContext = createContext<Record<Locale, string> | null>(null);

export function EditorialLanguageProvider({ paths, children }: {
  paths: Record<Locale, string>;
  children: React.ReactNode;
}) {
  return <EditorialLanguageContext.Provider value={paths}>{children}</EditorialLanguageContext.Provider>;
}

export function useEditorialLanguages() { return useContext(EditorialLanguageContext); }
