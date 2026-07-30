import { Link, useRouterState } from "@tanstack/react-router";
import { Compass, Layers, Store } from "lucide-react";
import { cn } from "@/lib/utils";
import { useHub } from "@/store/hub";

const NAV = [
  { to: "/", label: "Marketplace", icon: Store, exact: true },
  { to: "/community", label: "Community", icon: Compass, exact: false },
  { to: "/collection", label: "My Collection", icon: Layers, exact: false },
] as const;

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { items } = useHub();

  const isActive = (to: string, exact: boolean) =>
    exact ? pathname === to : pathname.startsWith(to);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary font-display text-base text-primary-foreground"
          >
            C
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-lg leading-tight font-semibold">
              Collector&rsquo;s Hub
            </span>
            <span className="hidden text-xs text-muted-foreground sm:block">
              Discover, collect, share
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="flex items-center gap-1">
          {NAV.map((entry) => {
            const active = isActive(entry.to, entry.exact);
            return (
              <Link
                key={entry.to}
                to={entry.to}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors sm:px-3",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <entry.icon className="h-4 w-4 shrink-0" aria-hidden />
                <span className="hidden sm:inline">{entry.label}</span>
                {entry.to === "/collection" && items.length > 0 ? (
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[11px] font-semibold",
                      active ? "bg-primary-foreground/20" : "bg-accent text-accent-foreground",
                    )}
                  >
                    {items.length}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
