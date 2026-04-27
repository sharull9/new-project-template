import { getLocaleDirection } from "@/constants";
import { cn } from "@/lib/utils";
import {
  NuqsProvider,
  QueryProvider,
  ThemeProvider,
  TranslationProvider,
  UIProvider,
} from "@/providers";
import "@/styles/globals.css";
import { tenant } from "@/tenant";
import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { Figtree, Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...tenant.seo,
  title: tenant.seo.applicationName,
  description: tenant.seo.description,
};

async function LocaleLayout({ children }: React.PropsWithChildren) {
  const locale = await getLocale();
  const direction = getLocaleDirection(locale);
  return (
    <html lang={locale} dir={direction} suppressHydrationWarning>
      {children}
    </html>
  );
}

export default function RootLayout({
  children,
}: Readonly<React.PropsWithChildren>) {
  return (
    <Suspense fallback="Loading portal...">
      <LocaleLayout>
        <body
          className={cn(
            geistSans.variable,
            geistMono.variable,
            figtree.variable,
            "font-sans antialiased min-h-dvh h-dvh"
          )}
        >
          <ThemeProvider>
            <TranslationProvider>
              <NuqsProvider>
                <QueryProvider>
                  <UIProvider>{children}</UIProvider>
                </QueryProvider>
              </NuqsProvider>
            </TranslationProvider>
          </ThemeProvider>
        </body>
      </LocaleLayout>
    </Suspense>
  );
}
