"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, BadgeCheck, Boxes, ShieldCheck, Store, UserRound } from "lucide-react";
import { useAppState } from "@/src/lib/store";
import { useToast } from "@/src/components/ui/Toast";

export default function LoginPage() {
  const router = useRouter();
  const { dispatch } = useAppState();
  const showToast = useToast();
  const [email, setEmail] = useState("sari@warung.demo");
  const [password, setPassword] = useState("kemas");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const enter = (role: "Buyer" | "Moderator") => {
    dispatch({ type: "SIGN_IN", role });
    showToast(role === "Buyer" ? "Workspace Warung Mbak Sari siap dibuka." : "Mode moderator aktif.", "success");
    router.push(role === "Moderator" ? "/moderation" : "/onboarding");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = "Masukkan alamat email yang valid.";
    if (password.trim().length < 6) nextErrors.password = "Password harus berisi minimal 6 karakter.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) enter("Buyer");
  };

  return (
    <main className="min-h-screen bg-[var(--bg-surface)] text-[var(--ink-primary)] lg:grid lg:grid-cols-[1.05fr_.95fr]">
      <section className="dot-grid flex min-h-[300px] flex-col justify-between gap-9 px-5 py-6 sm:px-9 sm:py-8 lg:min-h-screen lg:px-12 lg:py-10">
        <Link href="/" className="flex w-fit items-center gap-2.5 text-[var(--ink-primary)] no-underline">
          <span className="grid h-10 w-10 place-items-center rounded-[14px] bg-[var(--ink-primary)] text-[var(--bg-canvas)]"><ShieldCheck size={21} /></span>
          <strong className="text-[19px] tracking-[-.04em]">Kemas</strong>
          <span className="badge mono ml-1 text-[9px]">BANYUMAS</span>
        </Link>

        <div className="max-w-[570px]">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--olive-border)] bg-[var(--olive-soft)] px-3 py-1.5 text-[10px] font-bold tracking-[.08em] text-[var(--olive-text)]">
            <BadgeCheck size={13} /> SAFE SOURCING WORKSPACE
          </span>
          <h1 className="m-0 max-w-[510px] text-[32px] leading-[1.08] tracking-[-.045em] sm:text-[42px] lg:text-[48px]">
            Belanja lebih aman, <span className="text-[var(--berry)]">warung lebih tenang.</span>
          </h1>
          <p className="mb-0 mt-4 max-w-[480px] text-[14px] leading-7 text-[var(--ink-secondary)] sm:text-[15px]">
            Pantau stok, bandingkan pemasok, dan lindungi setiap pesanan—semua dari satu workspace untuk usaha kecil.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {[
            { icon: Boxes, value: "7", label: "bahan baku", tone: "bg-[var(--amber-soft)] text-[var(--amber-text)]" },
            { icon: ShieldCheck, value: "2", label: "risiko dicekal", tone: "bg-[var(--berry-soft)] text-[var(--berry)]" },
            { icon: Store, value: "6", label: "pemasok demo", tone: "bg-[var(--indigo-soft)] text-[var(--indigo)]" },
          ].map(({ icon: Icon, value, label, tone }) => (
            <div key={label} className="luma-panel min-w-0 p-3 sm:p-4">
              <span className={`grid h-8 w-8 place-items-center rounded-[10px] ${tone}`}><Icon size={16} /></span>
              <div className="mono mt-3 text-[18px] font-bold sm:text-[21px]">{value}</div>
              <div className="mt-0.5 truncate text-[10px] text-[var(--ink-muted)] sm:text-[11px]">{label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="flex items-center justify-center px-5 py-9 sm:px-9 lg:px-12">
        <div className="w-full max-w-[430px]">
          <div className="mb-7">
            <div className="text-[11px] font-bold uppercase tracking-[.12em] text-[var(--amber-text)]">Selamat datang</div>
            <h2 className="mb-2 mt-2 text-[27px] tracking-[-.045em] sm:text-[31px]">Masuk ke workspace</h2>
            <p className="m-0 text-[13px] leading-6 text-[var(--ink-secondary)]">Gunakan akun demo untuk menjelajahi Kemas. Tidak ada data yang dikirim ke server.</p>
          </div>

          <form noValidate onSubmit={handleSubmit} className="luma-panel p-5 sm:p-6">
            <label htmlFor="login-email" className="block text-[12px] font-bold">Email</label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => { setEmail(event.target.value); setErrors((current) => ({ ...current, email: undefined })); }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "login-email-error" : undefined}
              className="form-control"
            />
            {errors.email && <p id="login-email-error" className="form-error mb-0 mt-1.5">{errors.email}</p>}

            <label htmlFor="login-password" className="mt-4 block text-[12px] font-bold">Password</label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => { setPassword(event.target.value); setErrors((current) => ({ ...current, password: undefined })); }}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "login-password-error" : undefined}
              className="form-control"
            />
            {errors.password && <p id="login-password-error" className="form-error mb-0 mt-1.5">{errors.password}</p>}

            <button type="submit" className="btn btn-primary mt-5 h-12 w-full justify-between rounded-[12px] px-4">
              <span className="inline-flex items-center gap-2"><ShieldCheck size={16} /> Masuk sebagai pemilik</span><ArrowRight size={16} />
            </button>
            <p className="mb-0 mt-3 text-center text-[10px] text-[var(--ink-muted)]">Akun demo · {email || "email"} · data tersimpan di perangkat ini</p>
          </form>

          <div className="my-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.1em] text-[var(--ink-muted)]">
            <span className="h-px flex-1 bg-[var(--border-hairline)]" /> akses cepat demo <span className="h-px flex-1 bg-[var(--border-hairline)]" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <button type="button" onClick={() => enter("Buyer")} className="luma-panel flex min-h-[82px] items-center gap-3 p-4 text-left transition hover:-translate-y-0.5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-[var(--amber-soft)] text-[var(--amber-text)]"><Store size={18} /></span>
              <span><strong className="block text-[12px]">Warung Mbak Sari</strong><span className="mt-1 block text-[10px] text-[var(--ink-muted)]">Masuk sebagai pemilik</span></span>
            </button>
            <button type="button" onClick={() => enter("Moderator")} className="luma-panel flex min-h-[82px] items-center gap-3 p-4 text-left transition hover:-translate-y-0.5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-[var(--indigo-soft)] text-[var(--indigo)]"><UserRound size={18} /></span>
              <span><strong className="block text-[12px]">Pratinjau moderator</strong><span className="mt-1 block text-[10px] text-[var(--ink-muted)]">Antrian audit demo</span></span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
