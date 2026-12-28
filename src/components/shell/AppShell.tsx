"use client";

import React, { Suspense, useEffect, useState } from "react";
import { Sidebar } from "./Sidebar";
import { MobileBottomNav } from "./MobileBottomNav";
import { TopBar } from "./TopBar";
import { CommandPalette } from "./CommandPalette";

interface AppShellProps {
  title?: string;
  children: React.ReactNode;
}

export function AppShell({ title, children }: AppShellProps) {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (!isInput && e.key === "/") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="flex min-h-[100dvh] w-full overflow-x-clip bg-[var(--bg-bento)]">
      <Suspense fallback={null}>
        <Sidebar onOpenSearch={() => setSearchOpen(true)} />
      </Suspense>
      <div className="flex flex-1 flex-col min-w-0">
        <TopBar title={title} onOpenSearch={() => setSearchOpen(true)} />
        <main className="flex-1 min-w-0 px-4 py-5 sm:px-6 lg:px-8 pb-28 md:pb-8">
          <div className="mx-auto w-full max-w-[1440px] min-w-0">{children}</div>
        </main>
      </div>
      <Suspense fallback={null}>
        <MobileBottomNav />
      </Suspense>
      <CommandPalette open={searchOpen} setOpen={setSearchOpen} />
    </div>
  );
}
