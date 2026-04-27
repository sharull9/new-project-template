import {
  IconBell,
  IconChartBar,
  IconChecklist,
  IconClipboardList,
  IconCrane,
  IconCurrencyDollar,
  IconDatabase,
  IconDroplet,
  IconFileInvoice,
  IconFileStack,
  IconLayoutDashboard,
  IconPackage,
  IconReceipt,
  IconRoad,
  IconScale,
  IconSettingsDollar,
  IconTimeline,
  IconTruck,
  IconTruckLoading,
  IconUsers,
} from "@tabler/icons-react";
import type { Route } from "next";
import { ComponentType } from "react";

export type RouteGroup = "Overview" | "Operations" | "Finance" | "Admin";

export type RouteItem = {
  key: string;
  title: string;
  href: Route;
  group: RouteGroup;
  icon: ComponentType<{ className?: string }>;
  module: string;
  specialties?: string[];
};

export const ROUTES: RouteItem[] = [
  {
    key: "dashboard",
    title: "Dashboard",
    href: "/",
    group: "Overview",
    icon: IconLayoutDashboard,
    module: "Dashboard",
    specialties: ["mining", "construction", "manufacturing"],
  },
  {
    key: "projects",
    title: "Projects & Sites",
    href: "/projects",
    group: "Overview",
    icon: IconClipboardList,
    module: "Projects & Sites",
    specialties: ["construction"],
  },
  {
    key: "weighbridge",
    title: "Construction Weigh Bridge",
    href: "/weighbridge",
    group: "Operations",
    icon: IconScale,
    module: "Construction Weigh Bridge",
    specialties: ["construction"],
  },
  {
    key: "miningwb",
    title: "Mining Weigh Bridge",
    href: "/mining-weighbridge",
    group: "Operations",
    icon: IconCrane,
    module: "Mining Weigh Bridge",
    specialties: ["mining"],
  },
  {
    key: "truckdiesel",
    title: "Truck Diesel Tracking",
    href: "/truck-diesel",
    group: "Operations",
    icon: IconRoad,
    module: "Truck Diesel Tracking",
    specialties: ["mining", "construction"],
  },
  {
    key: "diesel",
    title: "Generator Diesel Monitor",
    href: "/diesel",
    group: "Operations",
    icon: IconDroplet,
    module: "Generator Diesel Monitor",
    specialties: ["mining", "construction", "manufacturing"],
  },
  {
    key: "production",
    title: "Manufacturing",
    href: "/production",
    group: "Operations",
    icon: IconSettingsDollar,
    module: "Manufacturing",
    specialties: ["manufacturing"],
  },
  {
    key: "truckload",
    title: "Truck Load Monitor",
    href: "/truck-load",
    group: "Operations",
    icon: IconTruckLoading,
    module: "Truck Load Monitor",
    specialties: ["manufacturing"],
  },
  {
    key: "inventory",
    title: "Inventory & Stock",
    href: "/inventory",
    group: "Operations",
    icon: IconPackage,
    module: "Inventory & Stock",
    specialties: ["mining", "construction", "manufacturing"],
  },
  {
    key: "dispatch",
    title: "Dispatch Tracking",
    href: "/dispatch",
    group: "Operations",
    icon: IconTruck,
    module: "Dispatch Tracking",
    specialties: ["mining", "manufacturing"],
  },
  {
    key: "purchase",
    title: "Purchase Orders",
    href: "/purchase-orders",
    group: "Operations",
    icon: IconFileInvoice,
    module: "Purchase Orders",
    specialties: ["mining", "construction", "manufacturing"],
  },
  {
    key: "grn",
    title: "Goods Received Notes",
    href: "/grn",
    group: "Operations",
    icon: IconFileStack,
    module: "Goods Received Notes",
    specialties: ["mining", "construction", "manufacturing"],
  },
  {
    key: "cementapproval",
    title: "Cement Approval",
    href: "/cement-approval",
    group: "Operations",
    icon: IconChecklist,
    module: "Cement Approval",
    specialties: ["construction"],
  },
  {
    key: "gantt",
    title: "Gantt Chart",
    href: "/gantt",
    group: "Operations",
    icon: IconTimeline,
    module: "Projects & Sites",
    specialties: ["construction"],
  },
  {
    key: "payments",
    title: "Payments",
    href: "/payments",
    group: "Finance",
    icon: IconCurrencyDollar,
    module: "Payments",
    specialties: ["mining", "construction", "manufacturing"],
  },
  {
    key: "ledger",
    title: "Ledger & Accounts",
    href: "/ledger",
    group: "Finance",
    icon: IconReceipt,
    module: "Ledger & Accounts",
    specialties: ["mining", "construction", "manufacturing"],
  },
  {
    key: "vendors",
    title: "Parties & Vendors",
    href: "/vendors",
    group: "Finance",
    icon: IconUsers,
    module: "Parties & Vendors",
    specialties: ["mining", "construction", "manufacturing"],
  },
  {
    key: "reports",
    title: "Reports & MIS",
    href: "/reports",
    group: "Finance",
    icon: IconChartBar,
    module: "Reports & MIS",
    specialties: ["mining", "construction", "manufacturing"],
  },
  {
    key: "alerts",
    title: "Alerts & Notifications",
    href: "/alerts",
    group: "Admin",
    icon: IconBell,
    module: "Alerts & Notifications",
    specialties: ["mining", "construction", "manufacturing"],
  },
  {
    key: "users",
    title: "Users & Roles",
    href: "/users",
    group: "Admin",
    icon: IconUsers,
    module: "Users & Roles",
    specialties: ["mining", "construction", "manufacturing"],
  },
  {
    key: "domains",
    title: "Domains",
    href: "/dashboard/domains",
    group: "Admin",
    icon: IconDatabase,
    module: "Domains",
    specialties: ["mining", "construction", "manufacturing"],
  },
];

export const ROUTE_MAP = Object.fromEntries(
  ROUTES.map((route) => [route.key, route.href])
) as Record<string, Route>;

export function getRouteByPathname(pathname: string) {
  if (pathname === "/dashboard") {
    return ROUTES[0];
  }

  return ROUTES.find((route) => route.href === pathname) ?? ROUTES[0];
}
