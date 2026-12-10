import { useCallback, useEffect, useMemo, useState } from 'react';
import logo from '../assets/logo-sapadesa.png';
import { apiRequest, clearAuthSession } from '../services/api';
import CreatePendudukModal from './create_penduduk_modal';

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

function normalizePenduduk(raw, index = 0) {
  const nik = String(raw.nik ?? '').trim();
  const rt = String(raw.rt ?? '-').trim() || '-';
  const rw = String(raw.rw ?? '-').trim() || '-';
  return {
    key: String(raw.id ?? nik ?? `PEND-${index + 1}`),
    nik: nik || '-',
    nama_lengkap: raw.nama_lengkap || raw.nama || '-',
    jenis_kelamin: raw.jenis_kelamin || '-',
    tanggal_lahir: raw.tanggal_lahir ? formatDateShort(raw.tanggal_lahir) : '-',
    rt,
    rw,
    no_hp: raw.no_hp || '-',
    alamat: raw.alamat || '-',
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
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    chevron: <path d="m7 10 5 5 5-5" />,
    logout: (
      <>
        <path d="M10 17l5-5-5-5M15 12H3" />
        <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
      </>
    ),
  };

  return <svg {...common}>{paths[name]}</svg>;
}

export default function AdminPendudukPage({
  user,
  onLogout,
  onGoHome,
  onBackToHome,
  onNavigateDashboard,
  onNavigateLaporan,
}) {
  const [pendudukList, setPendudukList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [search, setSearch] = useState('');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const handleGoHome = () => {
    if (typeof onGoHome === 'function') onGoHome();
    else if (typeof onBackToHome === 'function') onBackToHome();
  };

  const handleGoLaporan = () => {
    if (typeof onNavigateLaporan === 'function') {
      onNavigateLaporan();
    } else {
      onNavigateDashboard?.();
    }
  };

  const fetchPenduduk = useCallback(async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await apiRequest('/penduduk');
      const rows = Array.isArray(res?.data)
        ? res.data
        : Array.isArray(res)
        ? res
        : [];
      setPendudukList(rows.map((item, idx) => normalizePenduduk(item, idx)));
    } catch (err) {
      if (err?.status === 401 || err?.status === 403) {
        clearAuthSession?.();
        onLogout?.();
        return;
      }
      setErrorMsg(
        err?.message || 'Gagal memuat data penduduk dari database.'
      );
    } finally {
      setLoading(false);
    }
  }, [onLogout]);

  useEffect(() => {
    fetchPenduduk();
  }, [fetchPenduduk]);

  const filteredPenduduk = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) return pendudukList;

    return pendudukList.filter(
      (item) =>
        item.nik.toLowerCase().includes(keyword) ||
        item.nama_lengkap.toLowerCase().includes(keyword) ||
        item.alamat.toLowerCase().includes(keyword) ||
        item.no_hp.toLowerCase().includes(keyword)
    );
  }, [pendudukList, search]);

  const displayName =
    user?.name || user?.nama_lengkap || user?.email || 'Perangkat Desa';
  const displayRole = user?.role || 'admin';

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
            onClick={onNavigateDashboard}
            className="flex w-full items-center gap-4 rounded-xl px-4 py-4 text-left text-sm text-white/90 transition hover:bg-white/10 cursor-pointer"
          >
            <Icon name="dashboard" size={21} />
            Dashboard
          </button>

          <button
            type="button"
            onClick={handleGoLaporan}
            className="flex w-full items-center gap-4 rounded-xl px-4 py-4 text-left text-sm text-white/90 transition hover:bg-white/10 cursor-pointer"
          >
            <Icon name="file" size={21} />
            Data Laporan
          </button>

          <button
            type="button"
            className="flex w-full items-center gap-4 rounded-xl bg-[#326b59] px-4 py-4 text-left text-sm font-semibold text-white cursor-pointer"
          >
            <Icon name="users" size={21} />
            Data Penduduk
          </button>
        </nav>

        <div className="mt-6 border-t border-white/15 px-4 pt-4 md:mt-auto md:mb-5">
          <button
            type="button"
            onClick={() => setShowProfile((v) => !v)}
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
        {/* TOP HEADER */}
        <header className="mb-10 flex flex-wrap items-center justify-between gap-5">
          <div>
            <h2 className="text-2xl font-bold text-[#194d3e] sm:text-[30px]">
              Data Penduduk
            </h2>
            <p className="mt-2 text-sm text-[#78867f]">
              Kelola data warga terdaftar untuk validasi pengajuan laporan.
            </p>
          </div>

          <div className="relative flex flex-wrap items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={fetchPenduduk}
              disabled={loading}
              className="rounded-xl border border-[#e0e6e1] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#194d3e] hover:bg-gray-50 disabled:opacity-60 cursor-pointer"
            >
              {loading ? 'Memuat...' : 'Muat Ulang'}
            </button>

            <button
              type="button"
              onClick={() => setIsCreateOpen(true)}
              className="rounded-xl bg-[#194d3e] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#123d31] cursor-pointer"
            >
              + Tambah Penduduk
            </button>

            <button
              type="button"
              onClick={() => setShowNotifications((v) => !v)}
              className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-[#e0e6e1] bg-white text-[#365c4c] hover:bg-gray-50 cursor-pointer"
              aria-label="Notifikasi"
            >
              <Icon name="bell" size={22} />
            </button>

            {showNotifications && (
              <div className="absolute right-0 top-14 z-30 w-64 rounded-xl border border-gray-100 bg-white p-4 shadow-lg">
                <p className="text-sm font-semibold">Notifikasi</p>
                <p className="mt-2 text-xs text-gray-500">
                  Total {filteredPenduduk.length} data penduduk tampil saat ini.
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

        {errorMsg && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
          >
            {errorMsg}
          </div>
        )}

        <section className="overflow-hidden rounded-2xl border border-[#e0e7e1] bg-white">
          <div className="p-5 sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <h3 className="text-lg font-bold text-[#245445]">
                  Daftar Penduduk Terdaftar
                </h3>
                <span className="rounded-full bg-[#eaf3ed] px-3 py-1 text-xs font-medium text-[#245445]">
                  {filteredPenduduk.length} penduduk
                </span>
              </div>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari NIK, nama, alamat, atau no. HP..."
                className="h-10 w-full sm:w-72 rounded-lg border border-[#e3e9e4] px-3.5 text-sm outline-none focus:border-[#245445]"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[880px] text-left text-sm">
              <thead className="bg-[#f3f6f3] text-xs font-semibold text-[#64746b]">
                <tr>
                  <th className="px-6 py-4">NIK</th>
                  <th className="px-6 py-4">Nama Lengkap</th>
                  <th className="px-6 py-4">JK</th>
                  <th className="px-6 py-4">Tgl. Lahir</th>
                  <th className="px-6 py-4">RT / RW</th>
                  <th className="px-6 py-4">No. HP</th>
                  <th className="px-6 py-4">Alamat</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-6 py-10 text-center text-sm text-gray-500"
                    >
                      Memuat data penduduk...
                    </td>
                  </tr>
                ) : filteredPenduduk.length === 0 ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-6 py-10 text-center text-sm text-gray-500"
                    >
                      Belum ada data penduduk yang cocok atau tersimpan.
                    </td>
                  </tr>
                ) : (
                  filteredPenduduk.map((row) => (
                    <tr
                      key={row.key}
                      className="border-b border-[#edf0ed] hover:bg-[#fafcf9]"
                    >
                      <td className="whitespace-nowrap px-6 py-4 font-medium text-[#285344]">
                        {row.nik}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 font-medium text-[#35443c]">
                        {row.nama_lengkap}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-[#65736c]">
                        {row.jenis_kelamin}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-[#65736c]">
                        {row.tanggal_lahir}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-[#65736c]">
                        RT {row.rt} / RW {row.rw}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-[#65736c]">
                        {row.no_hp}
                      </td>
                      <td className="px-6 py-4 text-[#829088]">{row.alamat}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-8 flex flex-wrap justify-between gap-3 text-xs text-[#98a39c]">
          <p>© 2026 SapaDesa</p>
          <p>Aspirasi warga, pelayanan desa yang lebih baik.</p>
        </footer>
      </main>

      <CreatePendudukModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreated={fetchPenduduk}
      />
    </div>
  );
}