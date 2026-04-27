"use client";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { RouteGroup, RouteItem, ROUTES } from "@/lib/route";
import { cn } from "@/lib/utils";
import { formatForDisplay, useHotkey } from "@tanstack/react-hotkeys";
import { SearchIcon } from "lucide-react";
import type { Route } from "next";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useMemo, useState } from "react";

const SEARCH_SHORTCUT = "Mod+K";
const ROUTE_GROUPS = [
  "Overview",
  "Operations",
  "Finance",
  "Admin",
] satisfies RouteGroup[];

function isActiveRoute(pathname: string, href: Route) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function SearchBar({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const common = useTranslations("Common");
  const nav = useTranslations("Nav");

  const groupedRoutes = useMemo(() => {
    return ROUTES.reduce((groups, route) => {
      groups[route.group] = [...(groups[route.group] ?? []), route];
      return groups;
    }, {} as Record<RouteGroup, RouteItem[]>);
  }, []);

  useHotkey(SEARCH_SHORTCUT, () => setOpen((value) => !value), {});

  const runCommand = useCallback(
    (href: Route) => {
      setOpen(false);
      router.push(href);
    },
    [router]
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className={cn(
            "border-input bg-card text-muted-foreground hover:bg-muted/60 focus-visible:border-ring focus-visible:ring-ring/50 hidden h-9 min-w-64 items-center gap-2 rounded-lg border px-3 text-sm shadow-xs transition-colors outline-none focus-visible:ring-3 lg:flex xl:min-w-80",
            className
          )}
        >
          <SearchIcon className="size-4 shrink-0" />
          <span className="truncate text-start">{common("search")}</span>
          <KbdGroup className="ms-auto gap-1">
            <Kbd>{formatForDisplay(SEARCH_SHORTCUT)}</Kbd>
          </KbdGroup>
        </button>
      </DialogTrigger>
      <DialogContent
        className="top-[18%] w-[calc(100%-2rem)] max-w-xl translate-y-0 overflow-hidden p-0"
        showCloseButton={false}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>{common("search")}</DialogTitle>
          <DialogDescription>{nav("brandName")}</DialogDescription>
        </DialogHeader>
        <Command
          filter={(value, search, keywords) => {
            const haystack = [value, ...(keywords ?? [])]
              .join(" ")
              .toLowerCase();
            return haystack.includes(search.toLowerCase()) ? 1 : 0;
          }}
        >
          <CommandInput placeholder={common("search")} />
          <CommandList>
            <CommandEmpty>{common("noResults")}</CommandEmpty>
            {ROUTE_GROUPS.map((group) => (
              <CommandGroup key={group} heading={nav(`groups.${group}`)}>
                {groupedRoutes[group]?.map((route) => (
                  <SearchRouteItem
                    key={route.key}
                    route={route}
                    active={isActiveRoute(pathname, route.href)}
                    label={nav(`routes.${route.key}` as any)}
                    groupLabel={nav(`groups.${route.group}`)}
                    onSelect={runCommand}
                  />
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}

function SearchRouteItem({
  active,
  groupLabel,
  label,
  onSelect,
  route,
}: {
  active: boolean;
  groupLabel: string;
  label: string;
  onSelect: (href: Route) => void;
  route: RouteItem;
}) {
  const Icon = route.icon;

  return (
    <CommandItem
      value={label}
      keywords={[route.title, route.href, groupLabel]}
      onSelect={() => onSelect(route.href)}
      className={cn(active && "bg-muted text-foreground")}
      aria-current={active ? "page" : undefined}
    >
      <Icon className="size-4" />
      <span className="truncate">{label}</span>
      {active ? <CommandShortcut>{groupLabel}</CommandShortcut> : null}
    </CommandItem>
  );
}
