import { useEffect, useState } from 'react';
import { apiRequest } from '../services/api';

const RAW_API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '');
const STATIC_BASE_URL = RAW_API_URL.replace(/\/api$/i, '');

const STATUS_OPTIONS = [
  'Laporan Diterima',
  'Sedang Diverifikasi',
  'Dalam Tindak Lanjut',
  'Selesai',
  'Ditolak',
];

const STATUS_BADGE_STYLES = {
  'Laporan Diterima': 'bg-[#fff0df] text-[#a85b08]',
  Masuk: 'bg-[#fff0df] text-[#a85b08]',
  'Sedang Diverifikasi': 'bg-[#dceff8] text-[#17658a]',
  'Dalam Tindak Lanjut': 'bg-[#e0e7ff] text-[#3730a3]',
  Diproses: 'bg-[#dceff8] text-[#17658a]',
  Selesai: 'bg-[#e8f3ec] text-[#285b45]',
  Ditolak: 'bg-[#fde8e7] text-[#a3342e]',
};

function resolvePhotoUrl(photoUrl) {
  if (!photoUrl) return null;
  if (/^https?:\/\//i.test(photoUrl)) return photoUrl;
  return `${STATIC_BASE_URL}${photoUrl.startsWith('/') ? '' : '/'}${photoUrl}`;
}

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium ${
        STATUS_BADGE_STYLES[status] || 'bg-gray-100 text-gray-700'
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

export default function ManageReportModal({
  report,
  onClose,
  onUpdated,
  canDelete = false,
  onDeleteSuccess,
}) {
  const [newStatus, setNewStatus] = useState('Laporan Diterima');
  const [responseText, setResponseText] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (report) {
      setNewStatus(
        STATUS_OPTIONS.includes(report.status) ? report.status : 'Laporan Diterima'
      );
      setResponseText(report.responseText || '');
      setFeedback('');
    }
  }, [report]);

  if (!report) return null;

  const photoSrc = resolvePhotoUrl(report.photos);

  const handleSave = async (e) => {
    e.preventDefault();
    if (saving || deleting) return;
    setFeedback('');

    if (!responseText.trim()) {
      setFeedback('Tanggapan atau catatan tindak lanjut wajib diisi.');
      return;
    }

    setSaving(true);
    try {
      await apiRequest(`/reports/${encodeURIComponent(report.id)}/status`, {
        method: 'PATCH',
        body: JSON.stringify({
          new_status: newStatus,
          response_text: responseText.trim(),
        }),
      });

      await onUpdated?.();
      onClose?.();
    } catch (err) {
      setFeedback(err?.message || 'Gagal memperbarui status dan tanggapan.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!canDelete || saving || deleting) return;
    setFeedback('');
    setDeleting(true);
    try {
      await apiRequest(`/reports/${encodeURIComponent(report.id)}`, {
        method: 'DELETE',
      });

      await onDeleteSuccess?.();
      onClose?.();
    } catch (err) {
      setFeedback(err?.message || 'Gagal menghapus laporan.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#172a22]/35 p-3 backdrop-blur-[1px] sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving && !deleting) {
          onClose?.();
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="manage-report-title"
        className="flex max-h-[92vh] w-full max-w-[820px] flex-col overflow-hidden rounded-[20px] border border-[#e8ece8] bg-white shadow-[0_24px_70px_rgba(15,35,27,0.22)]"
      >
        <header className="flex items-start justify-between gap-4 border-b border-[#edf0ed] px-6 py-5 sm:px-8">
          <div>
            <h3
              id="manage-report-title"
              className="text-xl font-bold text-[#194d3e] sm:text-2xl"
            >
              Kelola & Detail Laporan
            </h3>
            <p className="mt-1.5 text-sm text-[#87928b]">
              Periksa laporan warga, perbarui status, dan kirim tanggapan resmi.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={saving || deleting}
            aria-label="Tutup modal kelola laporan"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e4eae5] bg-[#f8faf8] text-[#53645b] transition hover:bg-[#edf3ef] disabled:opacity-50 cursor-pointer"
          >
            ✕
          </button>
        </header>

        <div className="overflow-y-auto px-6 py-6 sm:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h4 className="text-lg font-bold text-[#245445]">Informasi Laporan</h4>
            <StatusBadge status={report.status} />
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2">
            <div>
              <p className="text-xs text-[#89938d]">Nomor Tiket</p>
              <p className="mt-1 text-sm font-semibold text-[#294d40]">
                {report.ticketCode}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#89938d]">Judul Laporan</p>
              <p className="mt-1 text-sm font-medium text-[#35443c]">
                {report.title}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#89938d]">Kategori</p>
              <p className="mt-1 text-sm font-medium text-[#35443c]">
                {report.category}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#89938d]">Nama Pelapor</p>
              <p className="mt-1 text-sm font-medium text-[#35443c]">
                {report.reporter}
                {report.rtRw ? ` (${report.rtRw})` : ''}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#89938d]">Nomor WhatsApp</p>
              <p className="mt-1 text-sm font-medium text-[#35443c]">
                {report.whatsapp}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#89938d]">Tanggal Laporan</p>
              <p className="mt-1 text-sm font-medium text-[#35443c]">
                {report.fullDate}
              </p>
            </div>
          </div>

          <div className="my-6 border-t border-[#e8ede9]" />

          <div className="space-y-4">
            <div>
              <p className="text-xs text-[#89938d]">Lokasi Laporan</p>
              <p className="mt-1 text-sm leading-relaxed text-[#45534c]">
                {report.location}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#89938d]">Deskripsi Laporan</p>
              <p className="mt-1 text-sm leading-relaxed text-[#45534c]">
                {report.description}
              </p>
            </div>

            {photoSrc && (
              <div>
                <p className="text-xs text-[#89938d]">Foto Bukti</p>
                <img
                  src={photoSrc}
                  alt={`Foto bukti ${report.ticketCode}`}
                  className="mt-2 max-h-60 rounded-xl border border-[#e3e9e4] object-cover"
                />
              </div>
            )}
          </div>

          <form
            id="manage-report-form"
            onSubmit={handleSave}
            className="mt-7 border-t border-[#e8ede9] pt-6 space-y-4"
          >
            <h4 className="text-base font-bold text-[#245445]">
              Tindak Lanjut & Status
            </h4>

            <div>
              <label
                htmlFor="report-status-select"
                className="mb-1.5 block text-xs font-medium text-[#52635a]"
              >
                Status Baru
              </label>
              <select
                id="report-status-select"
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="h-10 w-full rounded-lg border border-[#e3e9e4] bg-white px-3 text-sm text-[#263b34] outline-none focus:border-[#245445]"
              >
                {STATUS_OPTIONS.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="report-response-textarea"
                className="mb-1.5 block text-xs font-medium text-[#52635a]"
              >
                Tanggapan Perangkat Desa
              </label>
              <textarea
                id="report-response-textarea"
                rows={3}
                value={responseText}
                onChange={(e) => setResponseText(e.target.value)}
                placeholder="Tuliskan tanggapan atau tindak lanjut untuk warga..."
                className="w-full rounded-lg border border-[#e3e9e4] bg-white p-3 text-sm text-[#263b34] outline-none focus:border-[#245445]"
              />
            </div>

            {feedback && (
              <p role="alert" className="text-xs font-medium text-rose-600">
                {feedback}
              </p>
            )}
          </form>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#edf0ed] bg-white px-6 py-4 sm:px-8">
          {canDelete ? (
            <button
              type="button"
              onClick={handleDelete}
              disabled={saving || deleting}
              className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 disabled:opacity-60 cursor-pointer"
            >
              {deleting ? 'Menghapus...' : 'Hapus Laporan'}
            </button>
          ) : (
            <span />
          )}

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              disabled={saving || deleting}
              className="rounded-lg border border-[#e3e9e4] px-4 py-2.5 text-xs font-semibold text-[#52635a] transition hover:bg-slate-50 disabled:opacity-60 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              form="manage-report-form"
              disabled={saving || deleting}
              className="rounded-lg bg-[#194d3e] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#123d31] disabled:opacity-60 cursor-pointer"
            >
              {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
            </button>
          </div>
        </footer>
      </section>
    </div>
  );
}