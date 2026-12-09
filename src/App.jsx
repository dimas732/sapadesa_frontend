import { useEffect, useState } from 'react';
import Navbar from './components/navbar';
import HeroSection from './components/hero_section';
import TrackReportSection from './components/track_report_section';
import CreateReportModal from './components/create_report_modal';
import HowItWorksSection from './components/how_it_work_section';
import AboutSection from './components/about_section';
import Footer from './components/footer_section';
import LoginAdminPage from './components/login_admin_page';
import { getAuthToken, getStoredUser, clearAuthSession } from './services/api';
import DashboardAdmin from './components/dashboard_admin_page';

function normalizePath(pathname) {
  const cleaned = String(pathname || '').replace(/\/+$/, '');
  return cleaned || '/';
}

function isLoginLocation(hash, pathname) {
  const path = normalizePath(pathname);
  return (
    hash === '#/admin/login' ||
    hash === '#/auth/login' ||
    path === '/admin/login' ||
    path === '/auth/login'
  );
}

function isDashboardLocation(hash, pathname) {
  const path = normalizePath(pathname);
  return hash === '#/admin/dashboard' || path === '/admin/dashboard';
}

export default function App() {
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [locationState, setLocationState] = useState(() => ({
    hash: window.location.hash,
    pathname: window.location.pathname,
  }));
  const [adminUser, setAdminUser] = useState(() => getStoredUser());

  useEffect(() => {
    const syncLocation = () => {
      setLocationState({
        hash: window.location.hash,
        pathname: window.location.pathname,
      });
      setAdminUser(getStoredUser());
    };

    window.addEventListener('hashchange', syncLocation);
    window.addEventListener('popstate', syncLocation);
    return () => {
      window.removeEventListener('hashchange', syncLocation);
      window.removeEventListener('popstate', syncLocation);
    };
  }, []);

  const navigateTo = (target) => {
    if (!target || target === '/') {
      window.history.pushState({}, '', '/');
      if (window.location.hash) {
        window.history.replaceState({}, '', '/');
      }
    } else if (target.startsWith('#')) {
      window.location.hash = target;
    } else {
      window.history.pushState({}, '', target);
    }

    setLocationState({
      hash: window.location.hash,
      pathname: window.location.pathname,
    });
  };

  const handleAdminLoginSuccess = (authData) => {
    setAdminUser(authData?.user || getStoredUser());
    navigateTo('/admin/dashboard');
  };

  const handleAdminLogout = () => {
    clearAuthSession();
    setAdminUser(null);
    navigateTo('/admin/login');
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  if (isLoginLocation(locationState.hash, locationState.pathname)) {
    return <LoginAdminPage onLogin={handleAdminLoginSuccess} />;
  }

  if (isDashboardLocation(locationState.hash, locationState.pathname)) {
    const token = getAuthToken();
    if (!token) {
      return <LoginAdminPage onLogin={handleAdminLoginSuccess} />;
    }

    return (
      <div className="min-h-screen w-full bg-[#f8faf9] text-slate-900 p-6 sm:p-10">
        <div className="mx-auto max-w-5xl rounded-2xl bg-white p-6 shadow-sm border border-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h1 className="text-xl font-bold text-[#173c32]">Dashboard Perangkat Desa</h1>
              <p className="text-sm text-slate-600">
                Masuk sebagai:{' '}
                <span className="font-semibold">
                  {adminUser?.name || adminUser?.email || 'Perangkat Desa'}
                </span>{' '}
                {adminUser?.role ? `(${adminUser.role})` : ''}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigateTo('/')}
                className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Halaman Warga
              </button>
              <button
                type="button"
                onClick={handleAdminLogout}
                className="rounded-lg bg-[#1b4d3e] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#164030] cursor-pointer"
              >
                Keluar
              </button>
            </div>
          </div>

          <div className="mt-6 text-sm text-slate-600">
            Sesi login aktif. Area ini siap kita isi dengan tabel laporan warga, pembaruan status/tanggapan, dan data penduduk.
          </div>
        </div>
      </div>
    );
  }

 // Jika tombol Lapor Sekarang diklik,
// tampilkan halaman laporan secara full screen.
if (isReportModalOpen) {
  return (
    <CreateReportModal
      isOpen={true}
      onClose={() => setIsReportModalOpen(false)}
    />
  );
}

// Halaman Beranda
return (
  <div className="min-h-screen w-full bg-[#f8faf9] text-slate-900 flex flex-col">
    <Navbar
      onOpenLogin={() => navigateTo('/admin/login')}
      onOpenReport={() => setIsReportModalOpen(true)}
    />

    <main className="flex-1 w-full">
      <HeroSection
        onCreateReport={() => setIsReportModalOpen(true)}
        onCheckStatus={() => scrollToSection('lacak-status')}
      />

      <TrackReportSection />
      <HowItWorksSection />
      <AboutSection />
      <Footer />
    </main>
  </div>
);  }