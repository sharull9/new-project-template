declare module "*.css";

import { LOCALES } from "@/constants";
import { formats } from "@/i18n/request";
import "@tanstack/react-query";
import translations from "./src/translations/en.json";

type AppQueryNamespace =
  | "alerts"
  | "auth"
  | "cement-approval"
  | "dashboard"
  | "diesel"
  | "dispatch"
  | "erp"
  | "gantt"
  | "grn"
  | "inventory"
  | "ledger"
  | "locale"
  | "payments"
  | "permission-management"
  | "production"
  | "projects"
  | "purchase-orders"
  | "reports"
  | "test"
  | "truck-load"
  | "users"
  | "vendors"
  | "weighbridge";

type AppQueryKey = readonly [AppQueryNamespace, ...ReadonlyArray<unknown>];

declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof LOCALES)[number]["code"];
    Messages: typeof translations;
    Formats: typeof formats;
  }
}

declare module "@tanstack/react-query" {
  interface Register {
    queryKey: AppQueryKey;
    mutationKey: AppQueryKey;
  }
}
