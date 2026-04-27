import { DirectionProvider } from "@/components/ui/direction";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { getLocaleDirection } from "@/constants";
import { getLocale } from "next-intl/server";
import React from "react";

export async function UIProvider({ children }: React.PropsWithChildren) {
  const locale = await getLocale();
  const direction = getLocaleDirection(locale);
  return (
    <DirectionProvider dir={direction}>
      <TooltipProvider>
        {children}
        <Toaster richColors closeButton />
      </TooltipProvider>
    </DirectionProvider>
  );
}
