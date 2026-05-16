export const locales = ["id", "en", "zh"] as const;
export const defaultLocale = "id";

export type Locale = (typeof locales)[number];
