"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Boxes, PackageCheck, ShieldCheck, Store, TrendingUp } from "lucide-react";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] overflow-hidden">
      <nav className="h-[72px] border-b border-[var(--border-hairline)] px-5 md:px-10 flex items-center justify-between bg-[var(--bg-canvas)]">
        <Link href="/" className="flex items-center gap-2.5 text-[var(--ink-primary)] no-underline">
          <span className="w-9 h-9 rounded-[12px] bg-[var(--ink-primary)] text-[var(--bg-canvas)] flex items-center justify-center">
            <ShieldCheck size={20} strokeWidth={2.4} />
          </span>
          <strong className="text-[19px] tracking-[-0.035em]">Kemas</strong>
        </Link>
        <div className="hidden md:flex items-center gap-7 text-[13px] font-semibold text-[var(--ink-secondary)]">
          <a href="#features" className="no-underline hover:text-[var(--ink-primary)]">Fitur</a>
          <a href="#how" className="no-underline hover:text-[var(--ink-primary)]">Cara kerja</a>
          <Link href="/login" className="no-underline">Masuk</Link>
        </div>
        <Link href="/login" className="h-10 px-4 rounded-[12px] bg-[var(--amber)] text-white no-underline flex items-center gap-2 text-[13px] font-bold">
          Coba demo <ArrowRight size={15} />
        </Link>
      </nav>

      <section className="relative px-5 md:px-10 pt-12 md:pt-20 pb-16 md:pb-24 max-w-[1280px] mx-auto grid lg:grid-cols-[1.05fr_.95fr] gap-10 items-center">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
          <div className="inline-flex items-center gap-2 h-8 px-3 rounded-full border border-[var(--olive-border)] bg-[var(--olive-soft)] text-[var(--olive-text)] text-[11px] font-bold">
            <span className="w-2 h-2 rounded-full bg-[var(--olive)]" /> BANYUMAS · DATA DEMO
          </div>
          <h1 className="mt-5 max-w-[720px] text-[46px] sm:text-[58px] lg:text-[72px] leading-[0.98] tracking-[-0.055em] m-0">
            Bahan baku aman.<br />
            <span className="text-[var(--berry)]">Warung tetap untung.</span>
          </h1>
          <p className="mt-6 max-w-[610px] text-[16px] md:text-[18px] leading-7 text-[var(--ink-secondary)]">
            Organizer stok, pencarian supplier aman, deteksi penipuan, dan perlindungan ongkir dalam satu tempat untuk warung, kafe, dan reseller kecil.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link href="/login" className="h-12 px-5 rounded-[12px] bg-[var(--amber)] text-white no-underline flex items-center justify-center gap-2 text-[14px] font-bold">
              Mulai kelola warung <ArrowRight size={17} />
            </Link>
            <a href="#features" className="h-12 px-5 rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] no-underline flex items-center justify-center text-[14px] font-bold">
              Lihat cara kerjanya
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[12px] text-[var(--ink-muted)]">
            <span className="flex items-center gap-1.5"><BadgeCheck size={14} className="text-[var(--olive-text)]" /> HET/HAP check</span>
            <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-[var(--berry)]" /> Fraud scan</span>
            <span className="flex items-center gap-1.5"><PackageCheck size={14} className="text-[var(--indigo)]" /> Logistics guard</span>
          </div>
        </motion.div>

        <motion.div className="luma-hero-card pantry-grid relative min-h-[420px] md:min-h-[520px] p-5 md:p-8 overflow-hidden" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}>
          <div className="relative z-10 luma-panel p-4 md:p-5">
            <div className="flex items-center justify-between">
              <div><div className="text-[10px] font-bold text-[var(--ink-muted)]">RESTOCK QUEUE</div><strong className="text-[15px]">Warung Mbak Sari</strong></div>
              <span className="badge badge-amber">3 PRIORITAS</span>
            </div>
            <div className="mt-4 grid gap-2">
              {[
                ["Beras SPHP", "12 / 20 kg", "1.7 hari"],
                ["Minyakita", "4 / 10 L", "1.1 hari"],
                ["Gula Curah", "3 / 6 kg", "2.0 hari"],
              ].map(([name, stock, left]) => (
                <div key={name} className="h-[58px] rounded-[12px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-[10px] bg-[var(--amber-soft)] text-[var(--amber-text)] flex items-center justify-center"><Boxes size={16} /></span>
                  <span className="flex-1"><strong className="block text-[12px]">{name}</strong><span className="mono text-[10px] text-[var(--ink-muted)]">{stock}</span></span>
                  <span className="badge badge-amber mono">{left}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute left-8 right-8 bottom-7 z-10 grid grid-cols-2 gap-3">
            <div className="luma-panel p-4">
              <div className="w-9 h-9 rounded-[12px] bg-[var(--olive-soft)] text-[var(--olive-text)] flex items-center justify-center"><TrendingUp size={18} /></div>
              <div className="mono mt-3 text-[16px] font-bold">Rp1.185.600</div>
              <div className="text-[10px] text-[var(--ink-muted)]">Estimasi restock aman</div>
            </div>
            <div className="luma-panel p-4 rotate-[2deg]">
              <div className="w-9 h-9 rounded-[12px] bg-[var(--berry-soft)] text-[var(--berry)] flex items-center justify-center"><ShieldCheck size={18} /></div>
              <div className="mono mt-3 text-[16px] font-bold">2 dicekal</div>
              <div className="text-[10px] text-[var(--ink-muted)]">Rp292.800 risiko DP</div>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="features" className="px-5 md:px-10 py-14 md:py-20 border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-xl">
            <span className="text-[11px] font-bold text-[var(--berry-text)]">SATU LAYAR, EMPAT KEPUTUSAN</span>
            <h2 className="mt-3 text-[34px] md:text-[44px] leading-tight tracking-[-0.04em] m-0">Belanja aman jadi kebiasaan.</h2>
          </div>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              [Boxes, "Monitor stok", "Batas stok dan burn rate selalu terlihat.", "olive"],
              [Store, "Bandingkan supplier", "Lihat harga, ongkir, HAP, dan riwayat.", "indigo"],
              [ShieldCheck, "Cegah penipuan", "Blokir 2-hop ring, nota palsu, dan DP berisiko.", "berry"],
              [PackageCheck, "Lindungi terima barang", "Validasi resi, timbang, dan selisih pengiriman.", "amber"],
            ].map(([Icon, title, text, tone]) => (
              <article key={title as string} className="luma-panel p-5 min-h-[190px]">
                <span className={`w-11 h-11 rounded-[14px] flex items-center justify-center ${
                  tone === "olive" ? "bg-[var(--olive-soft)] text-[var(--olive-text)]" :
                  tone === "berry" ? "bg-[var(--berry-soft)] text-[var(--berry)]" :
                  tone === "amber" ? "bg-[var(--amber-soft)] text-[var(--amber-text)]" : "bg-[var(--indigo-soft)] text-[var(--indigo)]"
                }`}>{(() => { const C = Icon as typeof Boxes; return <C size={21} />; })()}</span>
                <h3 className="mt-5 mb-2 text-[16px]">{title as string}</h3>
                <p className="m-0 text-[13px] leading-6 text-[var(--ink-secondary)]">{text as string}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="px-5 md:px-10 py-14 md:py-20">
        <div className="max-w-[1280px] mx-auto luma-hero-card px-6 md:px-10 py-8 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-7">
          <div>
            <span className="text-[11px] font-bold text-[var(--indigo)]">SIAP BELANJA LEBIH AMAN</span>
            <h2 className="mt-2 mb-0 text-[28px] md:text-[38px] tracking-[-0.04em]">Mulai dari warung sendiri.</h2>
          </div>
          <Link href="/login" className="h-12 px-6 rounded-[12px] bg-[var(--amber)] text-white no-underline flex items-center justify-center gap-2 text-[14px] font-bold shrink-0">
            Masuk demo Kemas <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
