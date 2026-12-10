import { useCallback, useEffect, useMemo, useState } from 'react';
import logo from '../assets/logo-sapadesa.png';
import { apiRequest, clearAuthSession } from '../services/api';
import ManageReportModal from './manage_file_report';
import AdminPendudukPage from './admin_penduduk_page';

const RAW_API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '');
const STATIC_BASE_URL = RAW_API_URL.replace(/\/api$/i, '');

const CATEGORIES = [
  'Infrastruktur',
  'Infrastruktur & Jalan',
  'Fasilitas Umum',
  'Kebersihan dan Lingkungan',
  'Kebersihan & Lingkungan',
  'Keamanan dan Ketertiban',
  'Pelayanan Publik',
  'Pelayanan Administrasi',
  'Kesehatan',
  'Sosial dan Masyarakat',
  'Lainnya',
];

const STATUS_OPTIONS = [
  'Semua Status',
  'Laporan Diterima',
  'Sedang Diverifikasi',
  'Dalam Tindak Lanjut',
  'Selesai',
  'Ditolak',
  'Masuk',
  'Diproses',
];

function resolvePhotoUrl(photoUrl) {
  if (!photoUrl) return null;
  if (/^https?:\/\//i.test(photoUrl)) return photoUrl;
  return `${STATIC_BASE_URL}${photoUrl.startsWith('/') ? '' : '/'}${photoUrl}`;
}

function formatDateShort(value) {
  if (!value) return '-';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function formatDateFull(value) {
  if (!value) return '-';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

function normalizeReport(raw, index = 0) {
  const ticketCode = raw.ticket_code || raw.id || `LAP-${index + 1}`;
  const rawPhoto = raw.photos || raw.photo_url || null;
  return {
    key: String(raw.id ?? ticketCode ?? index),
    id: String(raw.id ?? ticketCode),
    ticketCode: String(ticketCode),
    title: raw.title || 'Tanpa Judul',
    category: raw.category || 'Lainnya',
    date: formatDateShort(raw.created_at || raw.date),
    fullDate: formatDateFull(raw.created_at || raw.fullDate || raw.date),
    status: raw.status || 'Laporan Diterima',
    reporter:
      raw.reporter_name ||
      raw.nama_lengkap ||
      raw.reporter ||
      (raw.nik ? `NIK ${raw.nik}` : 'Warga Desa'),
    rtRw:
      raw.rt || raw.rw
        ? `RT ${raw.rt || '-'} / RW ${raw.rw || '-'}`
        : '',
    whatsapp: raw.whatsapp || '-',
    location: raw.location || '-',
    description: raw.description || '-',
    photos: Array.isArray(rawPhoto)
      ? rawPhoto.map(resolvePhotoUrl).filter(Boolean)
      : resolvePhotoUrl(rawPhoto),
    responseText: raw.response_text || '',
  };
}

function Icon({ name, size = 20 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  const paths = {
    dashboard: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
    file: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6M8 13h8M8 17h8" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    incoming: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 14h8" />
        <path d="m8 7 2 2 3-3" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    check: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    chevron: <path d="m7 10 5 5 5-5" />,
    left: <path d="m15 18-6-6 6-6" />,
    right: <path d="m9 18 6-6-6-6" />,
    logout: (
      <>
        <path d="M10 17l5-5-5-5M15 12H3" />
        <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
      </>
    ),
  };

  return <svg {...common}>{paths[name]}</svg>;
}

function StatusBadge({ status }) {
  const styles = {
    'Laporan Diterima': 'bg-[#fff0df] text-[#a85b08]',
    Masuk: 'bg-[#fff0df] text-[#a85b08]',
    'Sedang Diverifikasi': 'bg-[#dceff8] text-[#17658a]',
    'Dalam Tindak Lanjut': 'bg-[#e0e7ff] text-[#3730a3]',
    Diproses: 'bg-[#dceff8] text-[#17658a]',
    Selesai: 'bg-[#e8f3ec] text-[#285b45]',
    Ditolak: 'bg-[#fde8e7] text-[#a3342e]',
  };

  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium ${
        styles[status] || 'bg-gray-100 text-gray-700'
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

export default function DashboardAdmin({ user, onLogout, onGoHome, onBackToHome }) {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [reports, setReports] = useState([]);
  const [loadingReports, setLoadingReports] = useState(true);
  const [fetchError, setFetchError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua Status');
  const [categoryFilter, setCategoryFilter] = useState('Semua Kategori');
  const [selectedReportKey, setSelectedReportKey] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [page, setPage] = useState(1);

  const handleGoHome = () => {
    if (typeof onGoHome === 'function') onGoHome();
    else if (typeof onBackToHome === 'function') onBackToHome();
  };

  const fetchReportsFromDb = useCallback(async () => {
    setLoadingReports(true);
    setFetchError('');
    try {
      const res = await apiRequest('/reports');
      const rows = Array.isArray(res?.data)
        ? res.data
        : Array.isArray(res)
        ? res
        : [];
      setReports(rows.map((item, idx) => normalizeReport(item, idx)));
    } catch (err) {
      if (err?.status === 401 || err?.status === 403) {
        clearAuthSession?.();
        onLogout?.();
        return;
      }
      setFetchError(err?.message || 'Gagal mengambil data laporan dari database.');
    } finally {
      setLoadingReports(false);
    }
  }, [onLogout]);

  useEffect(() => {
    fetchReportsFromDb();
  }, [fetchReportsFromDb]);

  useEffect(() => {
    setPage(1);
  }, [search, statusFilter, categoryFilter]);

  const categoryOptions = useMemo(() => {
    const dynamicCats = reports.map((r) => r.category).filter(Boolean);
    return Array.from(new Set([...CATEGORIES, ...dynamicCats]));
  }, [reports]);

  const filteredReports = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return reports.filter((report) => {
      const matchesSearch =
        !keyword ||
        report.ticketCode.toLowerCase().includes(keyword) ||
        report.title.toLowerCase().includes(keyword) ||
        report.reporter.toLowerCase().includes(keyword);
      const matchesStatus =
        statusFilter === 'Semua Status' || report.status === statusFilter;
      const matchesCategory =
        categoryFilter === 'Semua Kategori' ||
        report.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [reports, search, statusFilter, categoryFilter]);

  const selectedReport =
    reports.find((report) => report.key === selectedReportKey) || null;

  const summaryCounts = useMemo(() => {
    const total = reports.length;
    const masuk = reports.filter((r) =>
      ['Laporan Diterima', 'Masuk'].includes(r.status)
    ).length;
    const diproses = reports.filter((r) =>
      ['Sedang Diverifikasi', 'Dalam Tindak Lanjut', 'Diproses'].includes(
        r.status
      )
    ).length;
    const selesai = reports.filter((r) => r.status === 'Selesai').length;

    return { total, masuk, diproses, selesai };
  }, [reports]);

  const stats = [
    {
      label: 'Total Laporan',
      value: summaryCounts.total,
      icon: 'file',
      color: 'bg-[#e9f3ed] text-[#205544]',
    },
    {
      label: 'Laporan Masuk',
      value: summaryCounts.masuk,
      icon: 'incoming',
      color: 'bg-[#fff0df] text-[#a85b08]',
    },
    {
      label: 'Sedang Diproses',
      value: summaryCounts.diproses,
      icon: 'clock',
      color: 'bg-[#dceff8] text-[#17658a]',
    },
    {
      label: 'Laporan Selesai',
      value: summaryCounts.selesai,
      icon: 'check',
      color: 'bg-[#e9f3ed] text-[#205544]',
    },
  ];

  const displayName = user?.name || user?.nama_lengkap || user?.email || 'Perangkat Desa';
  const displayRole = user?.role || 'admin';
  const pageSize = 5;
  const totalFiltered = filteredReports.length;
  const totalPages = Math.max(1, Math.ceil(totalFiltered / pageSize));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const displayReports = filteredReports.slice(startIndex, startIndex + pageSize);
  const displayStart = displayReports.length ? startIndex + 1 : 0;
  const displayEnd = startIndex + displayReports.length;

  if (activeMenu === 'penduduk') {
    return (
      <AdminPendudukPage
        user={user}
        onLogout={onLogout}
        onGoHome={onGoHome}
        onBackToHome={onBackToHome}
        onNavigateDashboard={() => setActiveMenu('dashboard')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f7f4] text-[#263b34] md:flex">
      {/* SIDEBAR */}
      <aside className="flex w-full flex-col bg-[#194d3e] text-white md:fixed md:inset-y-0 md:left-0 md:w-[255px]">
        <div className="flex items-center gap-3 px-7 py-8">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-white">
            <img
              src={logo}
              alt="Logo SapaDesa"
              className="h-full w-full object-contain p-1"
            />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">SapaDesa</h1>
            <p className="text-xs text-white/65">Panel administrasi</p>
          </div>
        </div>

        <div className="px-7 pt-5 text-[11px] font-semibold uppercase tracking-wide text-white/65">
          Menu Utama
        </div>

        <nav className="mt-4 space-y-2 px-4">
          <button
            type="button"
            onClick={() => setActiveMenu('dashboard')}
            className="flex w-full items-center gap-4 rounded-xl bg-[#326b59] px-4 py-4 text-left text-sm font-semibold cursor-pointer"
          >
            <Icon name="dashboard" size={21} />
            Dashboard
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveMenu('dashboard');
              setTimeout(() => {
                document
                  .getElementById('data-laporan')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }, 0);
            }}
            className="flex w-full items-center gap-4 rounded-xl px-4 py-4 text-left text-sm text-white/90 transition hover:bg-white/10 cursor-pointer"
          >
            <Icon name="file" size={21} />
            Data Laporan
          </button>
          <button
            type="button"
            onClick={() => setActiveMenu('penduduk')}
            className="flex w-full items-center gap-4 rounded-xl px-4 py-4 text-left text-sm text-white/90 transition hover:bg-white/10 cursor-pointer"
          >
            <Icon name="users" size={21} />
            Data Penduduk
          </button>
        </nav>

        <div className="mt-6 border-t border-white/15 px-4 pt-4 md:mt-auto md:mb-5">
          <button
            type="button"
            onClick={() => setShowProfile((value) => !value)}
            className="flex w-full items-center gap-3 rounded-xl p-2 text-left hover:bg-white/10 cursor-pointer"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#d4e5d9] text-sm font-bold text-[#194d3e]">
              {displayName.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{displayName}</p>
              <p className="text-xs text-white/65">{displayRole}</p>
            </div>
            <Icon name="chevron" size={17} />
          </button>

          {showProfile && (
            <div className="mt-2 rounded-lg bg-[#123d31] p-2">
              <button
                type="button"
                onClick={handleGoHome}
                className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-white/10 cursor-pointer"
              >
                Halaman Warga
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-red-200 hover:bg-white/10 cursor-pointer"
              >
                <Icon name="logout" size={16} />
                Keluar
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-w-0 flex-1 p-5 sm:p-7 md:ml-[255px] md:p-8">
        {/* HEADER */}
        <header className="mb-10 flex flex-wrap items-center justify-between gap-5">
          <div>
            <h2 className="text-2xl font-bold text-[#194d3e] sm:text-[30px]">
              Dashboard Admin
            </h2>
            <p className="mt-2 text-sm text-[#78867f]">
              Ringkasan pengelolaan aspirasi dan pengaduan warga.
            </p>
          </div>

          <div className="relative flex items-center gap-5">
            <button
              type="button"
              onClick={fetchReportsFromDb}
              disabled={loadingReports}
              className="rounded-xl border border-[#e0e6e1] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#194d3e] hover:bg-gray-50 disabled:opacity-60 cursor-pointer"
            >
              {loadingReports ? 'Memuat...' : 'Muat Ulang'}
            </button>

            <button
              type="button"
              onClick={() => setShowNotifications((value) => !value)}
              className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-[#e0e6e1] bg-white text-[#365c4c] hover:bg-gray-50 cursor-pointer"
              aria-label="Notifikasi"
            >
              <Icon name="bell" size={22} />
              {summaryCounts.masuk > 0 && (
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-orange-400" />
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 top-14 z-30 w-64 rounded-xl border border-gray-100 bg-white p-4 shadow-lg">
                <p className="text-sm font-semibold">Notifikasi</p>
                <p className="mt-2 text-xs text-gray-500">
                  Ada {summaryCounts.masuk} laporan baru yang menunggu pemeriksaan.
                </p>
              </div>
            )}

            <div className="hidden h-10 w-px bg-gray-200 sm:block" />
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#d4e5d9] font-bold text-[#194d3e]">
                {displayName.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-semibold">{displayName}</p>
                <p className="text-xs text-[#87928b]">{displayRole}</p>
              </div>
            </div>
          </div>
        </header>

        {fetchError && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
          >
            {fetchError}
          </div>
        )}

        {/* STATISTICS */}
        <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#e0e7e1] bg-white p-5"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
                >
                  <Icon name={stat.icon} size={22} />
                </div>
                <p className="text-sm text-[#65736c]">{stat.label}</p>
              </div>
              <h3 className="mt-3 text-3xl font-bold text-[#194d3e]">
                {loadingReports ? '…' : stat.value}
              </h3>
            </div>
          ))}
        </section>

        {/* REPORT TABLE */}
        <section
          id="data-laporan"
          className="overflow-hidden rounded-2xl border border-[#e0e7e1] bg-white"
        >
          <div className="p-5 sm:p-6">
            <div className="mb-7 flex flex-wrap items-center gap-4">
              <h3 className="text-xl font-bold text-[#245445]">
                Daftar Laporan Warga
              </h3>
              <span className="rounded-full bg-[#eaf3ed] px-3 py-1.5 text-xs font-medium text-[#245445]">
                {totalFiltered} laporan
              </span>
            </div>

            {/* SEARCH AND FILTER */}
            <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <label className="mb-2 block text-sm text-[#52635a]">
                  Pencarian
                </label>
                <div className="flex h-[53px] items-center gap-3 rounded-lg border border-[#e3e9e4] px-4 focus-within:border-[#245445]">
                  <Icon name="search" size={19} />
                  <input
                    type="text"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Cari nomor tiket, judul, atau nama pelapor..."
                    className="w-full bg-transparent text-sm outline-none placeholder:text-[#99a29d]"
                  />
                </div>
              </div>

              <div className="lg:col-span-3">
                <label className="mb-2 block text-sm text-[#52635a]">
                  Status
                </label>
                <select
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                  className="h-[53px] w-full rounded-lg border border-[#e3e9e4] bg-white px-4 text-sm outline-none focus:border-[#245445]"
                >
                  {STATUS_OPTIONS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-3">
                <label className="mb-2 block text-sm text-[#52635a]">
                  Kategori
                </label>
                <select
                  value={categoryFilter}
                  onChange={(event) => setCategoryFilter(event.target.value)}
                  className="h-[53px] w-full rounded-lg border border-[#e3e9e4] bg-white px-4 text-sm outline-none focus:border-[#245445]"
                >
                  <option>Semua Kategori</option>
                  {categoryOptions.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* TABLE */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-[#f3f6f3] text-xs font-semibold text-[#64746b]">
                <tr>
                  <th className="px-6 py-4">Nomor Tiket</th>
                  <th className="px-6 py-4">Judul Laporan</th>
                  <th className="px-6 py-4">Kategori</th>
                  <th className="px-6 py-4">Tanggal</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {loadingReports ? (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-6 py-12 text-center text-sm text-gray-500"
                    >
                      Memuat data laporan dari database...
                    </td>
                  </tr>
                ) : (
                  displayReports.map((report) => (
                    <tr
                      key={report.key}
                      className="border-b border-[#edf0ed] hover:bg-[#fafcf9]"
                    >
                      <td className="whitespace-nowrap px-6 py-4 font-medium text-[#285344]">
                        {report.ticketCode}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 font-medium text-[#35443c]">
                        {report.title}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-[#829088]">
                        {report.category}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-[#829088]">
                        {report.date}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <StatusBadge status={report.status} />
                      </td>
                      <td className="px-6 py-3 text-center">
                        <button
                          type="button"
                          onClick={() => setSelectedReportKey(report.key)}
                          className="rounded-lg bg-[#194d3e] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#123d31] cursor-pointer"
                        >
                          Detail
                        </button>
                      </td>
                    </tr>
                  ))
                )}

                {!loadingReports && displayReports.length === 0 && (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-6 py-12 text-center text-sm text-gray-500"
                    >
                      Tidak ada laporan yang sesuai dengan pencarian atau data di database masih kosong.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION DISPLAY */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-6">
            <p className="text-xs text-[#87928b]">
              Menampilkan {displayStart}–{displayEnd} dari {totalFiltered} laporan
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                aria-label="Halaman sebelumnya"
                className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 disabled:text-gray-300 disabled:hover:bg-transparent cursor-pointer disabled:cursor-not-allowed"
              >
                <Icon name="left" size={17} />
              </button>
              <span className="h-9 min-w-9 rounded-lg bg-[#194d3e] px-3 text-sm font-semibold text-white inline-flex items-center justify-center">
                {currentPage}
              </span>
              <span className="text-xs text-[#64746b]">dari {totalPages}</span>
              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                aria-label="Halaman berikutnya"
                className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 disabled:text-gray-300 disabled:hover:bg-transparent cursor-pointer disabled:cursor-not-allowed"
              >
                <Icon name="right" size={17} />
              </button>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-8 flex flex-wrap justify-between gap-3 text-xs text-[#98a39c]">
          <p>© 2026 SapaDesa</p>
          <p>Aspirasi warga, pelayanan desa yang lebih baik.</p>
        </footer>
      </main>

      <ManageReportModal
        report={selectedReport}
        onClose={() => setSelectedReportKey(null)}
        onUpdated={fetchReportsFromDb}
        canDelete={String(user?.role || '').toLowerCase() === 'admin'}
        onDeleteSuccess={fetchReportsFromDb}
      />
    </div>
  );
}