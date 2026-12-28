"use client";

import React from "react";
import Link from "next/link";
import { Search, Sun, Moon } from "lucide-react";
import { useStore } from "@/lib/store";
import { KemasMark } from "@/components/brand/KemasMark";
import { Badge } from "@/components/ui/Badge";

interface TopBarProps {
  title?: string;
  onOpenSearch: () => void;
}

export function TopBar({ title, onOpenSearch }: TopBarProps) {
  const { state, dispatch } = useStore();

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 sm:px-6">
      <div className="flex items-center gap-3 min-w-0">
        <Link href="/" className="md:hidden shrink-0">
          <KemasMark size={28} />
        </Link>
        <div className="min-w-0">
          <h1 className="font-display text-base sm:text-lg font-bold text-[var(--ink-primary)] truncate">
            {title || state.storeName}
          </h1>
          <p className="text-xs text-[var(--ink-muted)] truncate">
            {state.kecamatan} · {state.role}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <Badge variant="neutral" className="hidden sm:inline-flex">
          SYNTHETIC DEMO DATA
        </Badge>
        <button
          type="button"
          onClick={onOpenSearch}
          aria-label="Search"
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-hover)] cursor-pointer"
        >
          <Search className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() =>
            dispatch({ type: "SET_THEME", theme: state.theme === "light" ? "dark" : "light" })
          }
          aria-label="Toggle theme"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-hover)] cursor-pointer"
        >
          {state.theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
}
