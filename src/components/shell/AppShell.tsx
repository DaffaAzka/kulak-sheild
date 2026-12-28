"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Bell, Moon, Search, Sun } from "lucide-react";
import { useAppState } from "@/src/lib/store";
import { Sidebar } from "./Sidebar";
import { MobileBottomNav } from "./MobileBottomNav";
import { CommandPalette } from "./CommandPalette";
import { KemasMark } from "@/src/components/brand/KemasMark";

const routeTitles: Record<string, string> = {
  "/overview": "Overview",
  "/inventory": "Bahan Baku",
  "/sourcing": "Sourcing & Fraud",
  "/recommendations": "Recommendations",
  "/orders": "Orders & Receive",
  "/suppliers": "Suppliers",
  "/watchlist": "Watchlist",
  "/moderation": "Moderation",
  "/settings": "Settings",
  "/onboarding": "Onboarding",
};

function titleForPath(pathname: string) {
  const exact = routeTitles[pathname];
  if (exact) return exact;
  const match = Object.keys(routeTitles).find((route) => route !== "/" && pathname.startsWith(`${route}/`));
  return match ? routeTitles[match] : "Kemas";
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { state, dispatch } = useAppState();
  const [collapsed, setCollapsed] = useState(false);
  const [palette, setPalette] = useState(false);
  const publicRoute = pathname === "/" || pathname === "/login" || pathname === "/onboarding";

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const editing = target?.tagName === "INPUT" || target?.tagName === "TEXTAREA" || target?.tagName === "SELECT" || target?.isContentEditable;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPalette(true);
      } else if (!editing && event.key === "/") {
        event.preventDefault();
        setPalette(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px) and (max-width: 1023px)");
    const sync = () => setCollapsed(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  if (publicRoute) return <>{children}</>;

  const lowStockCount = state.inventory.filter((item) => item.stock < item.par).length;
  const activeProbeCount = state.suppliers.filter((supplier) => supplier.status === "AMBER" || supplier.status === "CRITICAL").length;
  const pendingOrderCount = state.orders.filter((order) => order.status !== "Completed").length;
  const currentTitle = titleForPath(pathname);

  const signOut = () => {
    dispatch({ type: "RESET" });
    router.push("/login");
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[var(--bg-bento,var(--bg-subtle))] text-[var(--ink-primary)]">
      <Sidebar
        pathname={pathname}
        collapsed={collapsed}
        onToggle={() => setCollapsed((value) => !value)}
        onSearch={() => setPalette(true)}
        storeName={state.storeName}
        kecamatan={state.kecamatan}
        role={state.role}
        lowStockCount={lowStockCount}
        activeProbeCount={activeProbeCount}
        pendingOrderCount={pendingOrderCount}
        onSignOut={signOut}
        dispatch={dispatch}
      />

      <div className={`min-h-screen min-w-0 transition-[margin-left] duration-200 ${collapsed ? "md:ml-[68px]" : "md:ml-[248px]"}`}>
        <div className="hidden md:block">
          <header className="h-[58px] sticky top-0 z-20 bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)] px-4 lg:px-6 flex items-center justify-between">
            <div className="min-w-0">
              <button
                type="button"
                onClick={() => setPalette(true)}
                className="h-10 w-[260px] rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 flex items-center gap-2 text-[12px] text-[var(--ink-muted)]"
              >
                <Search size={13} />
                <span className="truncate">Search bahan baku, supplier, PO...</span>
                <span className="mono ml-auto text-[10px]">⌘K</span>
              </button>
            </div>
            <div className="flex items-center gap-2">
              <span className="mono h-8 px-3 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center text-[9px] text-[var(--ink-muted)]">SYNTHETIC · BANYUMAS</span>
              <div className="h-9 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1 flex items-center">
                {(["Buyer", "Moderator"] as const).map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => dispatch({ type: "SET_ROLE", role })}
                    className={`h-[26px] px-3 rounded-full text-[11px] ${state.role === role ? "bg-[var(--bg-surface)] shadow-[0_1px_4px_rgba(35,39,25,.08)] font-bold" : "text-[var(--ink-muted)]"}`}
                  >
                    {role}
                  </button>
                ))}
              </div>
              <button type="button" aria-label="Toggle theme" onClick={() => dispatch({ type: "SET_THEME", theme: state.theme === "dark" ? "light" : "dark" })} className="w-9 h-9 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center justify-center text-[var(--ink-muted)]">
                {state.theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
              </button>
              <button type="button" aria-label="Notifications" className="relative w-9 h-9 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center justify-center text-[var(--ink-muted)]">
                <Bell size={15} />
                <span className="absolute right-[5px] top-[5px] w-[5px] h-[5px] rounded-full bg-[#EF4444]" />
              </button>
            </div>
          </header>
          <main className="flex-1 min-w-0 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 pb-28 md:pb-8">{children}</main>
        </div>

        <div className="md:hidden">
          <header className="h-[58px] sticky top-0 z-40 bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)] px-3 flex items-center gap-2.5">
            <KemasMark size={26} title="Kemas" />
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-bold truncate">{currentTitle}</div>
            </div>
            <button type="button" aria-label="Search" onClick={() => setPalette(true)} className="w-8 h-8 rounded-[8px] flex items-center justify-center text-[#667085]"><Search size={16} /></button>
            <button type="button" aria-label="Notifications" className="relative w-8 h-8 rounded-[8px] flex items-center justify-center text-[#667085]">
              <Bell size={16} />
              <span className="absolute right-[5px] top-[5px] w-[5px] h-[5px] rounded-full bg-[#EF4444]" />
            </button>
          </header>
          <main className="min-h-[calc(100vh-58px)] pb-28 md:pb-8 px-4 pt-4">{children}</main>
        </div>
      </div>

      <MobileBottomNav
        pathname={pathname}
        role={state.role}
        theme={state.theme}
        storeName={state.storeName}
        kecamatan={state.kecamatan}
        lowStockCount={lowStockCount}
        activeProbeCount={activeProbeCount}
        pendingOrderCount={pendingOrderCount}
        onSetRole={(role) => dispatch({ type: "SET_ROLE", role })}
        onSetTheme={(theme) => dispatch({ type: "SET_THEME", theme })}
        onSignOut={signOut}
      />

      <CommandPalette open={palette} setOpen={setPalette} />
    </div>
  );
}
