import { NextIntlClientProvider } from "next-intl";
import React from "react";

export function TranslationProvider({ children }: React.PropsWithChildren) {
  return <NextIntlClientProvider>{children}</NextIntlClientProvider>;
}
