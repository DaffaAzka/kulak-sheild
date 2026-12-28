"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { Search, X } from "lucide-react";

const routes = [
  ["Overview", "/overview"],
  ["Bahan Baku", "/inventory"],
  ["Sourcing & Fraud", "/sourcing"],
  ["Recommendations", "/recommendations"],
  ["Orders & Receive", "/orders"],
  ["Suppliers", "/suppliers"],
  ["Watchlist", "/watchlist"],
  ["Moderation", "/moderation"],
  ["Settings", "/settings"],
] as const;

export function CommandPalette({ open, setOpen }: { open: boolean; setOpen: (open: boolean) => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const filtered = routes.filter(([label, href]) =>
    `${label} ${href}`.toLowerCase().includes(query.toLowerCase())
  );

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) setQuery("");
    setOpen(nextOpen);
  };

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-[rgba(35,39,25,.28)]" />
        <Dialog.Content className="fixed left-1/2 top-[96px] z-[91] flex max-h-[88dvh] w-[min(520px,calc(100vw-32px))] -translate-x-1/2 flex-col overflow-y-auto rounded-[22px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2 shadow-[var(--shadow-panel)]">
          <Dialog.Title className="sr-only">Search navigation</Dialog.Title>
          <Dialog.Description className="sr-only">Jump to a Kemas page</Dialog.Description>
          <div className="h-11 flex items-center gap-2 border-b border-[var(--border-hairline)] px-2">
            <Search size={16} className="text-[#8A94A6]" />
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Jump to..."
              className="h-full flex-1 border-0 bg-transparent text-[13px] text-[var(--ink-primary)] outline-none"
            />
            <Dialog.Close aria-label="Close" className="w-7 h-7 rounded-[6px] text-[#667085] flex items-center justify-center"><X size={14} /></Dialog.Close>
          </div>
          <div className="pt-1">
            {filtered.map(([label, href]) => (
              <button
                key={href}
                type="button"
                onClick={() => {
                  setQuery("");
                  setOpen(false);
                  router.push(href);
                }}
                className="h-10 w-full rounded-[8px] px-3 flex items-center text-left text-[13px] text-[#344054] hover:bg-[#F4F5F7] dark:text-[#A1A9B5] dark:hover:bg-[#1C2026]"
              >
                {label}
                <span className="mono ml-auto text-[10px] text-[#98A2B3]">{href}</span>
              </button>
            ))}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
