import { useState } from 'react';
import { apiRequest } from '../services/api';

const RAW_API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '');
const STATIC_BASE_URL = RAW_API_URL.replace(/\/api$/i, '');

const STATUS_BADGE = {
  'Laporan Diterima': 'bg-amber-50 text-amber-800 border-amber-200',
  'Sedang Diverifikasi': 'bg-sky-50 text-sky-800 border-sky-200',
  'Dalam Tindak Lanjut': 'bg-indigo-50 text-indigo-800 border-indigo-200',
  Selesai: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Ditolak: 'bg-rose-50 text-rose-800 border-rose-200',
};

function resolvePhotoUrl(photoUrl) {
  if (!photoUrl) return null;
  if (/^https?:\/\//i.test(photoUrl)) return photoUrl;
  return `${STATIC_BASE_URL}${photoUrl.startsWith('/') ? '' : '/'}${photoUrl}`;
}

export default function TrackReportSection() {
  const [ticketCode, setTicketCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [report, setReport] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    const code = ticketCode.trim().toUpperCase();
    setErrorMsg('');
    setReport(null);

    if (!code) {
      setErrorMsg('Masukkan kode tiket terlebih dahulu (contoh: LD-20261206-1234).');
      return;
    }

    setLoading(true);
    try {
      const res = await apiRequest(`/reports/track/${encodeURIComponent(code)}`);
      setReport(res?.data || res);
    } catch (err) {
      setErrorMsg(err.message || 'Nomor tiket tidak ditemukan.');
    } finally {
      setLoading(false);
    }
  };

  const photoSrc = resolvePhotoUrl(report?.photos);

  return (
    <section id="lacak-status" className="relative z-20 px-4 sm:px-6 -mt-10">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-6 sm:p-8 shadow-lg border border-slate-100 text-center">
        <h2 className="text-xl sm:text-2xl font-bold text-[#173c32]">
          Lacak Status Laporan Anda
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-500">
          Masukkan kode unik nomor tiket yang Anda dapatkan setelah mengirimkan aduan.
        </p>

        <form
          onSubmit={handleSearch}
          className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 max-w-xl mx-auto"
        >
          <input
            type="text"
            value={ticketCode}
            onChange={(e) => setTicketCode(e.target.value)}
            placeholder="Contoh: LD-20261206-1234"
            aria-label="Nomor Tiket Laporan"
            className="flex-1 rounded-lg border border-slate-200 bg-[#f9fbfa] px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#1b4d3e] focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#f39649] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#e28437] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {loading ? 'Mencari...' : 'Cari Laporan'}
          </button>
        </form>

        {errorMsg && (
          <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs sm:text-sm text-rose-700">
            {errorMsg}
          </div>
        )}

        {report && (
          <div className="mt-5 rounded-xl border border-slate-200 bg-[#f8faf9] p-4 sm:p-5 text-left">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-3">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Kode Tiket
                </span>
                <div className="text-base font-bold text-[#173c32]">
                  {report.ticket_code || ticketCode.toUpperCase()}
                </div>
              </div>
              <span
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                  STATUS_BADGE[report.status] || 'bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                {report.status || 'Laporan Diterima'}
              </span>
            </div>

            <div className="mt-3 space-y-1.5 text-sm">
              <div className="font-semibold text-slate-800">{report.title}</div>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                {report.description}
              </p>
              <div className="pt-1 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-500">
                {report.category && <span>Kategori: {report.category}</span>}
                {report.location && <span>Lokasi: {report.location}</span>}
                {report.reporter_name && (
                  <span>
                    Pelapor: {report.reporter_name}
                    {report.rt || report.rw ? ` (RT ${report.rt || '-'} / RW ${report.rw || '-'})` : ''}
                  </span>
                )}
              </div>
            </div>

            {photoSrc && (
              <div className="mt-3">
                <div className="text-xs font-semibold text-slate-500 mb-1.5">
                  Foto Bukti Laporan:
                </div>
                <img
                  src={photoSrc}
                  alt={`Foto bukti tiket ${report.ticket_code || ticketCode}`}
                  className="max-h-64 w-full sm:w-auto rounded-xl border border-slate-200 object-cover bg-white"
                />
              </div>
            )}

            {report.response_text && (
              <div className="mt-3 rounded-lg bg-white border border-emerald-100 p-3 text-xs sm:text-sm">
                <div className="font-semibold text-[#1b4d3e] mb-0.5">
                  Tanggapan Perangkat Desa:
                </div>
                <p className="text-slate-700">{report.response_text}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}