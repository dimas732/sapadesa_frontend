import { useMemo, useState } from 'react';
import logo from '../assets/logo-sapadesa.png';

const CATEGORIES = [
  'Infrastruktur & Jalan',
  'Fasilitas Umum',
  'Kebersihan & Lingkungan',
  'Pelayanan Administrasi',
  'Lainnya',
];

// Lima data ini contoh. Angka statistik di dashboard mengikuti desain figma ya
const INITIAL_REPORTS = [
  {
    id: 'SD-2026-001',
    title: 'Jalan Berlubang di Dusun 02',
    category: 'Infrastruktur & Jalan',
    date: '01 Des 2026',
    fullDate: '01 Desember 2026',
    status: 'Masuk',
    reporter: 'Ahmad Fauzi',
    whatsapp: '081234567890',
    location: 'Dusun 02, RT 03/RW 01, jalan menuju balai desa.',
    description:
      'Terdapat beberapa lubang pada ruas jalan di Dusun 02. Saat hujan, lubang terisi air dan menyulitkan warga yang melintas. Mohon dilakukan pemeriksaan dan perbaikan agar akses jalan kembali aman.',
  },
  {
    id: 'SD-2026-002',
    title: 'Lampu Jalan Mati',
    category: 'Fasilitas Umum',
    date: '30 Nov 2026',
    fullDate: '30 November 2026',
    status: 'Diproses',
    reporter: 'Siti Aminah',
    whatsapp: '081234567891',
    location: 'Jalan utama Dusun 01, dekat pos ronda.',
    description:
      'Lampu penerangan jalan tidak berfungsi sehingga area sekitar menjadi gelap pada malam hari. Mohon dilakukan pengecekan dan perbaikan.',
  },
  {
    id: 'SD-2026-003',
    title: 'Sampah Menumpuk',
    category: 'Kebersihan & Lingkungan',
    date: '29 Nov 2026',
    fullDate: '29 November 2026',
    status: 'Selesai',
    reporter: 'Rudi Hartono',
    whatsapp: '081234567892',
    location: 'Area tempat pembuangan sementara Dusun 03.',
    description:
      'Terdapat tumpukan sampah yang belum diangkut dan menimbulkan bau tidak sedap bagi warga sekitar. Mohon dilakukan pengangkutan dan pembersihan.',
  },
  {
    id: 'SD-2026-004',
    title: 'Saluran Air Tersumbat',
    category: 'Infrastruktur & Jalan',
    date: '28 Nov 2026',
    fullDate: '28 November 2026',
    status: 'Diproses',
    reporter: 'Dewi Lestari',
    whatsapp: '081234567893',
    location: 'RT 02/RW 04, samping rumah Ketua RT.',
    description:
      'Saluran air tersumbat oleh endapan dan sampah sehingga aliran air tidak lancar. Kondisi ini berpotensi menyebabkan genangan ketika hujan.',
  },
  {
    id: 'SD-2026-005',
    title: 'Kerusakan Fasilitas Umum',
    category: 'Fasilitas Umum',
    date: '27 Nov 2026',
    fullDate: '27 November 2026',
    status: 'Masuk',
    reporter: 'Agus Setiawan',
    whatsapp: '081234567894',
    location: 'Balai pertemuan warga Dusun 02.',
    description:
      'Salah satu fasilitas di balai pertemuan warga mengalami kerusakan dan perlu diperiksa agar dapat digunakan kembali.',
  },
];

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
    close: <path d="m18 6-12 12M6 6l12 12" />,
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
    Masuk: 'bg-[#fff0df] text-[#a85b08]',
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

function DetailReportModal({ report, onClose }) {
  if (!report) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#172a22]/35 p-3 backdrop-blur-[1px] sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-report-title"
        className="flex max-h-[92vh] w-full max-w-[820px] flex-col overflow-hidden rounded-[20px] border border-[#e8ece8] bg-white shadow-[0_24px_70px_rgba(15,35,27,0.22)]"
      >
        <header className="flex items-start justify-between gap-4 border-b border-[#edf0ed] px-6 py-5 sm:px-8">
          <div>
            <h3
              id="detail-report-title"
              className="text-xl font-bold text-[#194d3e] sm:text-2xl"
            >
              Detail Laporan
            </h3>
            <p className="mt-2 text-sm text-[#87928b]">
              Informasi lengkap laporan warga
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail laporan"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e4eae5] bg-[#f8faf8] text-[#53645b] transition hover:bg-[#edf3ef]"
          >
            <Icon name="close" size={19} />
          </button>
        </header>

        <div className="overflow-y-auto px-6 py-6 sm:px-8">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <h4 className="text-lg font-bold text-[#245445]">
              Informasi Laporan
            </h4>
            <StatusBadge status={report.status} />
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2">
            <div>
              <p className="text-xs text-[#89938d]">Nomor Tiket</p>
              <p className="mt-1.5 text-sm font-medium text-[#294d40]">
                {report.id}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#89938d]">Judul Laporan</p>
              <p className="mt-1.5 text-sm font-medium text-[#35443c]">
                {report.title}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#89938d]">Kategori</p>
              <p className="mt-1.5 text-sm font-medium text-[#35443c]">
                {report.category}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#89938d]">Nama Pelapor</p>
              <p className="mt-1.5 text-sm font-medium text-[#35443c]">
                {report.reporter}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#89938d]">Nomor WhatsApp</p>
              <p className="mt-1.5 text-sm font-medium text-[#35443c]">
                {report.whatsapp}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#89938d]">Tanggal Laporan</p>
              <p className="mt-1.5 text-sm font-medium text-[#35443c]">
                {report.fullDate}
              </p>
            </div>
          </div>

          <div className="my-7 border-t border-[#e8ede9]" />

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h4 className="text-lg font-bold text-[#245445]">
              Lokasi dan Deskripsi
            </h4>
          </div>

          <div className="space-y-5">
            <div>
              <p className="text-xs text-[#89938d]">Lokasi laporan </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#45534c]">
                {report.location}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#89938d]">Deskripsi laporan </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#45534c]">
                {report.description}
              </p>
            </div>
          </div>

        </div>

        <footer className="flex justify-end border-t border-[#edf0ed] bg-white px-6 py-4 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="min-w-[88px] rounded-lg bg-[#194d3e] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#123d31]"
          >
            Tutup
          </button>
        </footer>
      </section>
    </div>
  );
}

export default function DashboardAdmin({ user, onLogout, onGoHome }) {
  const [reports, setReports] = useState(INITIAL_REPORTS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua Status');
  const [categoryFilter, setCategoryFilter] = useState('Semua Kategori');
  const [selectedReportId, setSelectedReportId] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const filteredReports = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return reports.filter((report) => {
      const matchesSearch =
        report.id.toLowerCase().includes(keyword) ||
        report.title.toLowerCase().includes(keyword);
      const matchesStatus =
        statusFilter === 'Semua Status' || report.status === statusFilter;
      const matchesCategory =
        categoryFilter === 'Semua Kategori' ||
        report.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [reports, search, statusFilter, categoryFilter]);

  const selectedReport =
    reports.find((report) => report.id === selectedReportId) || null;

  // Angka ini mengikuti teks pada desain figma, bukan jumlah data contoh.
  const stats = [
    {
      label: 'Total Laporan',
      value: 120,
      icon: 'file',
      color: 'bg-[#e9f3ed] text-[#205544]',
    },
    {
      label: 'Laporan Masuk',
      value: 24,
      icon: 'incoming',
      color: 'bg-[#fff0df] text-[#a85b08]',
    },
    {
      label: 'Sedang Diproses',
      value: 36,
      icon: 'clock',
      color: 'bg-[#dceff8] text-[#17658a]',
    },
    {
      label: 'Laporan Selesai',
      value: 60,
      icon: 'check',
      color: 'bg-[#e9f3ed] text-[#205544]',
    },
  ];

  const displayName = user?.name || user?.email || 'Budi Santoso';
  const displayRole = user?.role || 'Administrator';
  const pageSize = 5;
  const displayReports = filteredReports.slice(0, pageSize);
  const displayStart = displayReports.length ? 1 : 0;
  const displayEnd = displayReports.length;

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
            className="flex w-full items-center gap-4 rounded-xl bg-[#326b59] px-4 py-4 text-left text-sm font-semibold"
          >
            <Icon name="dashboard" size={21} />
            Dashboard
          </button>
          <button
            type="button"
            onClick={() =>
              document
                .getElementById('data-laporan')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="flex w-full items-center gap-4 rounded-xl px-4 py-4 text-left text-sm text-white/90 transition hover:bg-white/10"
          >
            <Icon name="file" size={21} />
            Data Laporan
          </button>
        </nav>

        <div className="mt-6 border-t border-white/15 px-4 pt-4 md:mt-auto md:mb-5">
          <button
            type="button"
            onClick={() => setShowProfile((value) => !value)}
            className="flex w-full items-center gap-3 rounded-xl p-2 text-left hover:bg-white/10"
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
                onClick={onGoHome}
                className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-white/10"
              >
                Halaman Warga
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-red-200 hover:bg-white/10"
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
              onClick={() => setShowNotifications((value) => !value)}
              className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-[#e0e6e1] bg-white text-[#365c4c] hover:bg-gray-50"
              aria-label="Notifikasi"
            >
              <Icon name="bell" size={22} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-orange-400" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 top-14 z-30 w-64 rounded-xl border border-gray-100 bg-white p-4 shadow-lg">
                <p className="text-sm font-semibold">Notifikasi</p>
                <p className="mt-2 text-xs text-gray-500">
                  Ada 24 laporan yang menunggu pemeriksaan.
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
                {stat.value}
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
                120 laporan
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
                    placeholder="Cari nomor tiket atau judul laporan..."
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
                  <option>Semua Status</option>
                  <option>Masuk</option>
                  <option>Diproses</option>
                  <option>Selesai</option>
                  <option>Ditolak</option>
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
                  {CATEGORIES.map((category) => (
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
                {displayReports.map((report) => (
                  <tr
                    key={report.id}
                    className="border-b border-[#edf0ed] hover:bg-[#fafcf9]"
                  >
                    <td className="whitespace-nowrap px-6 py-4 font-medium text-[#285344]">
                      {report.id}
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
                        onClick={() => setSelectedReportId(report.id)}
                        className="rounded-lg bg-[#194d3e] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#123d31]"
                      >
                        Detail
                      </button>
                    </td>
                  </tr>
                ))}

                {displayReports.length === 0 && (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-6 py-12 text-center text-sm text-gray-500"
                    >
                      Tidak ada laporan yang sesuai dengan pencarian.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION DISPLAY */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-6">
            <p className="text-xs text-[#87928b]">
              Menampilkan {displayStart}–{displayEnd} dari 120 laporan
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled
                aria-label="Halaman sebelumnya"
                className="rounded-lg p-2 text-gray-400"
              >
                <Icon name="left" size={17} />
              </button>
              <button
                type="button"
                aria-current="page"
                className="h-9 min-w-9 rounded-lg bg-[#194d3e] px-3 text-sm font-semibold text-white"
              >
                1
              </button>
              <span className="px-1 text-sm text-[#64746b]">2</span>
              <span className="px-1 text-sm text-[#64746b]">3</span>
              <span className="px-1 text-sm text-[#87928b]">...</span>
              <span className="px-1 text-sm text-[#64746b]">24</span>
              <button
                type="button"
                disabled
                aria-label="Halaman berikutnya"
                className="rounded-lg p-2 text-gray-400"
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

      <DetailReportModal
        report={selectedReport}
        onClose={() => setSelectedReportId(null)}
      />
    </div>
  );
}