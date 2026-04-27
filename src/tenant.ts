type TenantLocale = "en" | "ar";

type TenantBrandTheme = {
  light: {
    primary: string;
    primaryForeground: string;
    secondary: string;
    secondaryForeground: string;
    accent: string;
    accentForeground: string;
    background: string;
    foreground: string;
    muted: string;
    mutedForeground: string;
    border: string;
    ring: string;
    sidebar: string;
    sidebarForeground: string;
    sidebarPrimary: string;
    sidebarPrimaryForeground: string;
  };
  dark: {
    primary: string;
    primaryForeground: string;
    secondary: string;
    secondaryForeground: string;
    accent: string;
    accentForeground: string;
    background: string;
    foreground: string;
    muted: string;
    mutedForeground: string;
    border: string;
    ring: string;
    sidebar: string;
    sidebarForeground: string;
    sidebarPrimary: string;
    sidebarPrimaryForeground: string;
  };
  radius: { base: string };
};

type TenantContact = {
  email?: string;
  phone?: string;
  supportEmail?: string;
  address?: string;
};

type TenantSeoConfig = {
  applicationName: string;
  titleDefault: string;
  titleTemplate: string;
  description: string;
  keywords: string[];
  robots: { index: boolean; follow: boolean };
  ogImage?: string;
};

type TenantFeatureFlags = {
  multilingualUi: boolean;
  miningOperations: boolean;
  manufacturingModule: boolean;
  ganttChart: boolean;
  cementApproval: boolean;
  truckLoadMonitor: boolean;
  financialLedger: boolean;
  alertsSystem: boolean;
};

type TenantAssets = {
  logoLight?: string;
  logoDark?: string;
  favicon?: string;
  ogImage?: string;
};

type TenantConfig = {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  legalName?: string;
  appUrl: string;
  cookiePrefix: string;
  defaultLocale: TenantLocale;
  supportedLocales: TenantLocale[];
  rtlLocales: TenantLocale[];
  contact: TenantContact;
  assets: TenantAssets;
  seo: TenantSeoConfig;
  features: TenantFeatureFlags;
  theme: TenantBrandTheme;
};

export const tenant = {
  id: "infoware-erp",
  slug: "infoware-construction-erp",
  name: "Infoware Construction ERP",
  shortName: "InfowareERP",
  legalName: "Infoware Solutions Pvt. Ltd.",
  appUrl: "http://localhost:3000",
  cookiePrefix: "infoware-construction-erp",
  defaultLocale: "en",
  supportedLocales: ["en", "ar"],
  rtlLocales: ["ar"],

  contact: {
    email: "info@infoware.in",
    supportEmail: "support@infoware.in",
    phone: "+91 22 0000 0000",
    address: "Mumbai, India",
  },

  assets: {
    favicon: "/favicon.ico",
    logoLight: "/infoware-logo.png",
    logoDark: "/infoware-logo-dark.png",
    ogImage: "/og/default.png",
  },

  seo: {
    applicationName: "Infoware Construction ERP",
    titleDefault: "Infoware Construction ERP – Operations Management",
    titleTemplate: "%s | Infoware ERP",
    description: "End-to-end ERP for construction and mining operations.",
    keywords: [
      "construction erp",
      "site management",
      "weighbridge",
      "inventory",
      "gantt",
    ],
    robots: { index: false, follow: false },
    ogImage: "/og/default.png",
  },

  features: {
    multilingualUi: true,
    miningOperations: true,
    manufacturingModule: true,
    ganttChart: true,
    cementApproval: true,
    truckLoadMonitor: true,
    financialLedger: true,
    alertsSystem: true,
  },

  theme: {
    light: {
      primary: "oklch(0.45 0.18 250)",
      primaryForeground: "oklch(0.98 0 0)",

      secondary: "oklch(0.96 0.02 250)",
      secondaryForeground: "oklch(0.2 0.04 250)",

      accent: "oklch(0.78 0.18 80)",
      accentForeground: "oklch(0.18 0.04 80)",

      background: "oklch(1 0 0)",
      foreground: "oklch(0.15 0.02 250)",

      muted: "oklch(0.96 0.01 250)",
      mutedForeground: "oklch(0.55 0.03 250)",

      border: "oklch(0.88 0.02 250)",
      ring: "oklch(0.45 0.18 250)",

      sidebar: "oklch(0.16 0.04 250)",
      sidebarForeground: "oklch(0.92 0.01 250)",

      sidebarPrimary: "oklch(0.78 0.18 80)",
      sidebarPrimaryForeground: "oklch(0.1 0 0)",
    },

    dark: {
      primary: "oklch(0.55 0.18 250)",
      primaryForeground: "oklch(0.98 0 0)",

      secondary: "oklch(0.28 0.04 250)",
      secondaryForeground: "oklch(0.95 0 0)",

      accent: "oklch(0.72 0.18 80)",
      accentForeground: "oklch(0.1 0.02 80)",

      background: "oklch(0.13 0.03 250)",
      foreground: "oklch(0.95 0 0)",

      muted: "oklch(0.25 0.03 250)",
      mutedForeground: "oklch(0.65 0.03 250)",

      border: "oklch(1 0 0 / 10%)",
      ring: "oklch(0.55 0.18 250)",

      sidebar: "oklch(0.10 0.03 250)",
      sidebarForeground: "oklch(0.92 0 0)",

      sidebarPrimary: "oklch(0.72 0.18 80)",
      sidebarPrimaryForeground: "oklch(0.1 0 0)",
    },

    radius: { base: "0.5rem" },
  },
} satisfies TenantConfig;

export type { TenantConfig, TenantFeatureFlags, TenantLocale };
