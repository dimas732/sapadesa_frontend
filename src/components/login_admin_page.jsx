import { useState } from 'react';

const BRAND = '#1b4d3e';
const BRAND_DARK = '#13362b';

function LogoMark({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20h14V9.5" />
      <path d="M10 20v-5h4v5" />
    </svg>
  );
}

export default function LoginAdminPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading) return;

    if (!email.trim() || !password) {
      setErrorMsg('Isi email dan kata sandi terlebih dahulu.');
      return;
    }

    if (!onLogin) {
      setErrorMsg('Login belum terhubung ke server. Coba lagi setelah API siap.');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');
    try {
      await onLogin({ email: email.trim(), password });
    } catch (err) {
      setErrorMsg(err?.message || 'Email atau kata sandi tidak cocok. Periksa lagi lalu coba masuk kembali.');
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = () => {
    if (errorMsg) setErrorMsg('');
  };

  return (
    <div className="min-h-screen w-full bg-[#f3f3f3] flex items-center justify-center p-4 sm:p-8 font-['Poppins',sans-serif]">
      <div className="w-full max-w-[1100px] overflow-hidden rounded-[28px] bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)] md:grid md:grid-cols-2 md:min-h-[640px]">
        {/* Panel kiri: identitas portal */}
        <aside
          className="relative hidden md:flex flex-col justify-between overflow-hidden p-10 text-white"
          style={{ backgroundColor: BRAND }}
        >
          <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-[280px] w-[280px] rounded-full border border-white/10" />
          <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 h-[440px] w-[440px] rounded-full border border-white/[0.06]" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-52 -right-40 h-[500px] w-[500px] rounded-full"
            style={{ backgroundColor: BRAND_DARK }}
          />

          <div className="relative flex items-center gap-3">
            <div className="flex h-[34px] w-[34px] items-center justify-center rounded-lg bg-white/20">
              <LogoMark className="h-5 w-5 text-white" />
            </div>
            <span className="text-[15px] font-medium text-white/75">Aspirasi untuk desa</span>
          </div>

          <div className="relative max-w-[22rem]">
            <div className="mb-5 flex h-[43px] w-[43px] items-center justify-center rounded-xl bg-[#f57c00] shadow-[0_0_28px_rgba(245,124,0,0.45)]">
              <svg
                className="h-5 w-5 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="4" y="11" width="16" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
            </div>
            <p className="mb-2 text-[15px] font-medium text-[#72cef3]">Ruang kerja perangkat desa</p>
            <h1 className="text-[40px] font-bold leading-[1.15] tracking-tight">
              Kelola aspirasi warga dengan lebih baik.
            </h1>
            <p className="mt-5 text-[13px] leading-relaxed text-[#b6c6c1]">
              Tanggapi laporan, pantau penyelesaian, dan bangun pelayanan desa yang lebih responsif dalam satu tempat.
            </p>
          </div>

          <div className="relative flex items-center gap-3 text-[12px] text-[#8da59e]">
            <span aria-hidden="true" className="h-px w-6 bg-[#8da59e]/70" />
            Portal resmi pengelolaan layanan warga
          </div>
        </aside>

        {/* Panel kanan: form login */}
        <main className="flex items-center justify-center px-6 py-12 sm:px-10 md:py-10">
          <div className="w-full max-w-[330px]">
            {/* Brand ringkas, hanya tampil di layar kecil */}
            <div className="mb-8 flex items-center gap-2.5 md:hidden">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg text-white" style={{ backgroundColor: BRAND }}>
                <LogoMark className="h-4 w-4" />
              </div>
              <span className="text-sm font-semibold text-[#173c32]">SapaDesa</span>
            </div>

            <div className="mb-5 flex h-[34px] w-[34px] items-center justify-center rounded-lg bg-[#e8f1ee] text-[#1b4d3e]">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                <path d="m10 17 5-5-5-5" />
                <path d="M15 12H3" />
              </svg>
            </div>

            <h2 className="text-[28px] font-bold leading-tight text-[#173c32]">Login Admin</h2>
            <p className="mt-3 text-[13px] leading-relaxed text-[#66736f]">
              Masuk menggunakan akun perangkat desa untuk mengelola laporan dan aspirasi warga.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7">
              <label htmlFor="admin-email" className="mb-2 block text-[12px] font-medium text-[#0c231c]">
                Email
              </label>
              <input
                id="admin-email"
                name="email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearError();
                }}
                placeholder="Masukkan email Anda"
                aria-invalid={Boolean(errorMsg)}
                aria-describedby={errorMsg ? 'admin-login-error' : undefined}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-[13px] text-slate-900 placeholder:text-slate-300 outline-none transition focus:border-[#1b4d3e] focus:ring-2 focus:ring-[#1b4d3e]/20"
              />

              <label htmlFor="admin-password" className="mb-2 mt-5 block text-[12px] font-medium text-[#0c231c]">
                Kata Sandi
              </label>
              <input
                id="admin-password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  clearError();
                }}
                placeholder="••••••••"
                aria-invalid={Boolean(errorMsg)}
                aria-describedby={errorMsg ? 'admin-login-error' : undefined}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-[13px] text-slate-900 placeholder:text-slate-300 outline-none transition focus:border-[#1b4d3e] focus:ring-2 focus:ring-[#1b4d3e]/20"
              />

              <p
                id="admin-login-error"
                role="alert"
                aria-live="polite"
                className={errorMsg ? 'mt-3 rounded-lg bg-red-50 px-3 py-2 text-[12px] text-red-700' : 'sr-only'}
              >
                {errorMsg}
              </p>

              <button
                type="submit"
                disabled={isLoading}
                className="mt-4 flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#1b4d3e] text-[13px] font-medium text-white shadow-[0_8px_18px_rgba(27,77,62,0.25)] transition hover:bg-[#164030] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b4d3e] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isLoading ? 'Memproses…' : 'Masuk'}
                {!isLoading && (
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m9 6 6 6-6 6" />
                  </svg>
                )}
              </button>
            </form>

            <div className="mt-6 flex items-center gap-2 border-t border-slate-100 pt-4 text-[11px] text-[#919d99]">
              <svg
                className="h-3.5 w-3.5 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              Akses khusus perangkat desa yang berwenang
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
