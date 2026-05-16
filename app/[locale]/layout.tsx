import type React from "react";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import { DarkModeProvider } from "@/contexts/dark-mode-context";
import { SidebarProvider } from "@/contexts/sidebar-context";
import { LayoutWrapper } from "@/components/layout-wrapper";
import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n";
import { CookieBanner } from "@/components/cookie-banner";
import "../globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lambordi - Ekosistem Teknologi Terintegrasi",
  description: "Skalakan bisnis Anda dengan ekosistem teknologi terintegrasi.",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) notFound();

  let messages;
  try {
    messages = (await import(`@/messages/${locale}.json`)).default;
  } catch {
    notFound();
  }

  return (
    <html lang={locale} className={`${plusJakartaSans.variable} ${outfit.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <SidebarProvider>
          <DarkModeProvider>
            <NextIntlClientProvider locale={locale} messages={messages}>
              <LayoutWrapper>
                {children}
              </LayoutWrapper>
              <CookieBanner />
            </NextIntlClientProvider>
          </DarkModeProvider>
        </SidebarProvider>
      </body>
    </html>
  );
}
