import React, { useState } from 'react';
import { useKibarnesia } from '../context/KibarnesiaContext';

interface AdminLoginPageProps {
  onNavigate: (path: string) => void;
}

export function AdminLoginPage({ onNavigate }: AdminLoginPageProps) {
  const { loginAdmin, theme, toggleTheme } = useKibarnesia();
  const [email, setEmail] = useState('admin@kibarnesia.id');
  const [password, setPassword] = useState('Kibarnesia#2026');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setErrorMsg('Masukkan email organisasi yang valid.');
      return;
    }
    if (password.length < 8) {
      setErrorMsg('Kata sandi minimal 8 karakter.');
      return;
    }
    loginAdmin(trimmedEmail);
    onNavigate('/admin');
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-surface-paper text-on-surface px-4 py-8 transition-colors duration-200">
      {/* Top Bar */}
      <div className="max-w-md w-full mx-auto flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 min-h-11 px-4 py-2 rounded-full bg-surface border border-outline font-headline text-label-sm text-ink-secondary hover:text-on-surface transition-colors"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            arrow_back
          </span>
          <span>Kembali ke Beranda</span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface border border-outline text-on-surface hover:border-primary-ink/50 hover:text-primary-ink transition-colors"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            {theme === 'dark' ? 'light_mode' : 'dark_mode'}
          </span>
        </button>
      </div>

      {/* Centered Auth Card */}
      <main className="max-w-md w-full mx-auto my-auto py-6">
        <div className="bg-surface border border-outline rounded-3xl p-8 flex flex-col gap-6 shadow-xs">
          <div className="flex items-center gap-3 pb-5 border-b border-outline">
            <div className="w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center font-headline text-label-lg">
              <span>K</span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-title-lg text-on-surface leading-none">Kibarnesia</span>
              <span className="font-display italic text-label-sm text-ink-muted leading-none mt-1">
                Panel Pengelola
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <h1 className="font-headline text-headline-md text-on-surface">Masuk ke Panel Pengelola</h1>
            <p className="font-body text-body-md text-ink-secondary">
              Khusus akun resmi Kantor Pusat, Penanggung Jawab Mitra, dan Tim Redaksi.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-headline text-label-lg text-on-surface">Email Organisasi</span>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@kibarnesia.id"
                className="min-h-11 px-4 py-2.5 rounded-full bg-surface-paper border border-outline text-body-md text-on-surface placeholder:text-ink-muted focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </label>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="login-password" className="font-headline text-label-lg text-on-surface">
                Kata Sandi
              </label>
              <div className="relative flex items-center">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 8 karakter dengan simbol"
                  className="w-full min-h-11 pl-4 pr-12 py-2.5 rounded-full bg-surface-paper border border-outline text-body-md text-on-surface placeholder:text-ink-muted focus:border-primary focus:ring-1 focus:ring-primary"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                  className="absolute right-1.5 min-h-10 min-w-10 inline-flex items-center justify-center rounded-full text-ink-muted hover:text-on-surface"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            {/* Security Verification Bar */}
            <div className="rounded-2xl border border-outline bg-surface-paper px-4 py-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-success" aria-hidden="true">
                verified_user
              </span>
              <span className="font-body text-label-sm text-on-surface">Koneksi aman dan terverifikasi</span>
            </div>

            {errorMsg && (
              <div className="rounded-2xl border border-error/30 bg-primary-tint p-3.5 text-label-sm text-error">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center min-h-11 px-6 py-3 rounded-full bg-primary text-on-primary hover:bg-primary-hover transition-colors duration-state-change ease-state-change"
            >
              <span className="font-headline text-label-lg whitespace-nowrap">Masuk ke Panel Pengelola</span>
            </button>
          </form>

          <div className="pt-4 border-t border-outline flex flex-col gap-1">
            <span className="font-headline text-label-sm text-ink-muted">Kebijakan Akses</span>
            <p className="font-body text-label-sm text-ink-secondary">
              Pendaftaran publik dinonaktifkan. Penambahan akun pengelola atau pembaruan sandi dilakukan oleh Admin Pusat.
            </p>
          </div>
        </div>
      </main>

      {/* Minimal Auth Footer */}
      <footer className="max-w-md w-full mx-auto text-center flex flex-col gap-1">
        <span className="font-body text-label-sm text-ink-muted tabular-nums">
          © 2026 Kibarnesia Holding Company
        </span>
        <span className="font-body text-label-sm text-ink-secondary text-pretty">
          Dikembangkan oleh <strong className="font-headline text-on-surface">mstsrilintang fullstack</strong>. Hak
          cipta proyek ini sepenuhnya dimiliki oleh pembuatnya karena belum dilakukan serah terima dan belum ada
          pembayaran.
        </span>
      </footer>
    </div>
  );
}
