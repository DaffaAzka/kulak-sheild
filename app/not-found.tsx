import Link from "next/link";
import { ArrowLeft, SearchX, ShieldCheck } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl items-center justify-center py-10">
      <section className="luma-hero-card w-full p-6 text-center md:p-9">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-[18px] bg-[var(--olive-soft)] text-[var(--olive-text)]"><SearchX size={24} /></div>
        <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--olive-border)] bg-[var(--olive-soft)] px-3 py-1 text-[10px] font-bold text-[var(--olive-text)]"><ShieldCheck size={12} /> Kemas workspace</div>
        <h1 className="mb-2 mt-3 text-2xl font-extrabold tracking-[-.04em]">We couldn’t find that page</h1>
        <p className="mx-auto mt-0 max-w-sm text-sm text-[var(--ink-muted)]">The address may be out of date, or this page may have moved. Head back to a familiar place to continue.</p>
        <div className="mt-5 flex flex-col justify-center gap-2 sm:flex-row">
          <Link href="/overview" className="btn btn-primary"><ArrowLeft size={14} /> Back to overview</Link>
          <Link href="/" className="btn">Open home</Link>
        </div>
      </section>
    </div>
  );
}
