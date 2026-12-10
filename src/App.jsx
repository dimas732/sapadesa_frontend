import { useEffect, useState } from 'react';
import Navbar from './components/navbar';
import HeroSection from './components/hero_section';
import TrackReportSection from './components/track_report_section';
import CreateReportModal from './components/create_report_modal';
import HowItWorksSection from './components/how_it_work_section';
import AboutSection from './components/about_section';
import Footer from './components/footer_section';
import LoginAdminPage from './components/login_admin_page';
import DashboardAdmin from './components/dashboard_admin_page';
import AdminPendudukPage from './components/admin_penduduk_page';
import { getAuthToken, getStoredUser, clearAuthSession } from './services/api';

const ALLOWED_ROLES = ['admin', 'kades', 'operator'];

function normalizePath(pathname) {
  const cleaned = String(pathname || '').replace(/\/+$/, '');
  return cleaned || '/';
}

function hasAllowedRole(user) {
  const role = String(user?.role || '').toLowerCase();
  return !role || ALLOWED_ROLES.includes(role);
}

function isLoginLocation(hash, pathname) {
  const path = normalizePath(pathname);
  return (
    hash === '#/perangkat-desa/masuk' ||
    hash === '#/admin/login' ||
    hash === '#/auth/login' ||
    path === '/perangkat-desa/masuk' ||
    path === '/admin/login' ||
    path === '/auth/login'
  );
}

function isDashboardLocation(hash, pathname) {
  const path = normalizePath(pathname);
  return (
    hash === '#/perangkat-desa/dashboard' ||
    hash === '#/admin/dashboard' ||
    path === '/perangkat-desa/dashboard' ||
    path === '/admin/dashboard'
  );
}

export default function App() {
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [adminTab, setAdminTab] = useState('dashboard');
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

  // Shortcut tersembunyi (Ctrl + Alt + A) untuk membuka halaman login perangkat desa
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.altKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        navigateTo('/perangkat-desa/masuk');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleAdminLoginSuccess = (authData) => {
    const nextUser = authData?.user || getStoredUser();
    setAdminUser(nextUser);
    setAdminTab('dashboard');
    navigateTo('/perangkat-desa/dashboard');
  };

  const handleAdminLogout = () => {
    clearAuthSession();
    setAdminUser(null);
    setAdminTab('dashboard');
    navigateTo('/');
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  if (isLoginLocation(locationState.hash, locationState.pathname)) {
    return (
      <LoginAdminPage
        onLogin={handleAdminLoginSuccess}
        onBack={() => navigateTo('/')}
      />
    );
  }

  if (isDashboardLocation(locationState.hash, locationState.pathname)) {
    const token = getAuthToken();
    const currentUser = adminUser || getStoredUser();

    if (!token || !hasAllowedRole(currentUser)) {
      return (
        <LoginAdminPage
          onLogin={handleAdminLoginSuccess}
          onBack={() => navigateTo('/')}
        />
      );
    }

    if (adminTab === 'penduduk') {
      return (
        <AdminPendudukPage
          user={currentUser}
          onLogout={handleAdminLogout}
          onBackToHome={() => navigateTo('/')}
          onNavigateDashboard={() => setAdminTab('dashboard')}
        />
      );
    }

    return (
      <DashboardAdmin
        user={currentUser}
        onLogout={handleAdminLogout}
        onBackToHome={() => navigateTo('/')}
        onNavigatePenduduk={() => setAdminTab('penduduk')}
      />
    );
  }

  if (isReportModalOpen) {
    return (
      <CreateReportModal
        isOpen={true}
        onClose={() => setIsReportModalOpen(false)}
      />
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#f8faf9] text-slate-900 flex flex-col">
      <Navbar onOpenReport={() => setIsReportModalOpen(true)} />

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
  );
}