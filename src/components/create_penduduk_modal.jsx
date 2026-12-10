import { useEffect, useState } from 'react';
import { apiRequest } from '../services/api';

const INITIAL_FORM = {
  nik: '',
  nama_lengkap: '',
  jenis_kelamin: '',
  tanggal_lahir: '',
  alamat: '',
  rt: '',
  rw: '',
  no_hp: '',
};

export default function CreatePendudukModal({
  isOpen = false,
  onClose,
  onCreated,
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm(INITIAL_FORM);
      setErrorMsg('');
      setSuccessMsg('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !submitting) {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, submitting, onClose]);

  if (!isOpen) return null;

  const handleChange = (field) => (e) => {
    const rawValue = e.target.value;
    let nextValue = rawValue;

    if (field === 'nik') {
      nextValue = rawValue.replace(/\D/g, '').slice(0, 16);
    } else if (field === 'rt' || field === 'rw') {
      nextValue = rawValue.replace(/\D/g, '').slice(0, 5);
    } else if (field === 'no_hp') {
      nextValue = rawValue.replace(/[^0-9+]/g, '').slice(0, 20);
    }

    setForm((prev) => ({ ...prev, [field]: nextValue }));
    if (errorMsg) setErrorMsg('');
    if (successMsg) setSuccessMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const cleanNik = form.nik.trim();
    const cleanName = form.nama_lengkap.trim();
    const cleanAlamat = form.alamat.trim();
    const cleanRt = form.rt.trim().slice(0, 5);
    const cleanRw = form.rw.trim().slice(0, 5);
    const cleanHp = form.no_hp.trim().slice(0, 20);
    const cleanJk = form.jenis_kelamin.trim();
    const cleanTglLahir = form.tanggal_lahir.trim();

    if (!/^[0-9]{16}$/.test(cleanNik)) {
      setErrorMsg('NIK harus terdiri dari tepat 16 digit angka.');
      return;
    }
    if (!cleanName) {
      setErrorMsg('Nama lengkap wajib diisi.');
      return;
    }
    if (!cleanAlamat) {
      setErrorMsg('Alamat wajib diisi.');
      return;
    }
    if (cleanJk && !['L', 'P'].includes(cleanJk)) {
      setErrorMsg('Jenis kelamin harus L atau P.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const payload = {
        nik: cleanNik,
        nama_lengkap: cleanName,
        alamat: cleanAlamat,
        jenis_kelamin: cleanJk || null,
        tanggal_lahir: cleanTglLahir || null,
        rt: cleanRt ? cleanRt.padStart(2, '0').slice(0, 5) : null,
        rw: cleanRw ? cleanRw.padStart(2, '0').slice(0, 5) : null,
        no_hp: cleanHp || null,
      };

      const res = await apiRequest('/penduduk', {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      setSuccessMsg('Data penduduk berhasil disimpan ke database.');
      setForm(INITIAL_FORM);
      await onCreated?.(res?.data || res);
    } catch (err) {
      setErrorMsg(
        err?.message ||
          'Gagal menyimpan data penduduk. Periksa keunikan NIK dan data input.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#172a22]/35 p-3 backdrop-blur-[1px] sm:p-5"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !submitting) onClose?.();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-penduduk-title"
        className="flex max-h-[92vh] w-full max-w-[580px] flex-col overflow-hidden rounded-[20px] border border-[#e8ece8] bg-white shadow-[0_24px_70px_rgba(15,35,27,0.22)]"
      >
        <header className="flex items-start justify-between gap-4 border-b border-[#edf0ed] px-6 py-5">
          <div>
            <h3
              id="create-penduduk-title"
              className="text-xl font-bold text-[#194d3e]"
            >
              Tambah Data Penduduk
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#78867f]">
              Input data warga sesuai tabel penduduk desa.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label="Tutup modal tambah penduduk"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#e4eae5] bg-[#f8faf8] text-sm text-[#53645b] hover:bg-[#edf3ef] disabled:opacity-50 cursor-pointer"
          >
            ✕
          </button>
        </header>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="overflow-y-auto space-y-4 px-6 py-5"
        >
          <div>
            <label
              htmlFor="penduduk-nik"
              className="mb-1.5 block text-xs font-semibold text-[#263b34]"
            >
              NIK (16 Digit) *
            </label>
            <input
              id="penduduk-nik"
              name="nik"
              type="text"
              inputMode="numeric"
              value={form.nik}
              onChange={handleChange('nik')}
              placeholder="3515181201950001"
              className="h-10 w-full rounded-lg border border-[#e3e9e4] bg-white px-3.5 text-sm text-[#263b34] outline-none transition focus:border-[#194d3e]"
            />
          </div>

          <div>
            <label
              htmlFor="penduduk-nama"
              className="mb-1.5 block text-xs font-semibold text-[#263b34]"
            >
              Nama Lengkap *
            </label>
            <input
              id="penduduk-nama"
              name="nama_lengkap"
              type="text"
              value={form.nama_lengkap}
              onChange={handleChange('nama_lengkap')}
              placeholder="Nama lengkap sesuai KTP"
              className="h-10 w-full rounded-lg border border-[#e3e9e4] bg-white px-3.5 text-sm text-[#263b34] outline-none transition focus:border-[#194d3e]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="penduduk-jk"
                className="mb-1.5 block text-xs font-semibold text-[#263b34]"
              >
                Jenis Kelamin
              </label>
              <select
                id="penduduk-jk"
                name="jenis_kelamin"
                value={form.jenis_kelamin}
                onChange={handleChange('jenis_kelamin')}
                className="h-10 w-full rounded-lg border border-[#e3e9e4] bg-white px-3 text-sm text-[#263b34] outline-none transition focus:border-[#194d3e]"
              >
                <option value="">-- Pilih / Kosongkan --</option>
                <option value="L">Laki-laki (L)</option>
                <option value="P">Perempuan (P)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="penduduk-tgl-lahir"
                className="mb-1.5 block text-xs font-semibold text-[#263b34]"
              >
                Tanggal Lahir
              </label>
              <input
                id="penduduk-tgl-lahir"
                name="tanggal_lahir"
                type="date"
                value={form.tanggal_lahir}
                onChange={handleChange('tanggal_lahir')}
                className="h-10 w-full rounded-lg border border-[#e3e9e4] bg-white px-3.5 text-sm text-[#263b34] outline-none transition focus:border-[#194d3e]"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label
                htmlFor="penduduk-rt"
                className="mb-1.5 block text-xs font-semibold text-[#263b34]"
              >
                RT
              </label>
              <input
                id="penduduk-rt"
                name="rt"
                type="text"
                inputMode="numeric"
                value={form.rt}
                onChange={handleChange('rt')}
                placeholder="01"
                className="h-10 w-full rounded-lg border border-[#e3e9e4] bg-white px-3 text-sm text-[#263b34] outline-none transition focus:border-[#194d3e]"
              />
            </div>

            <div>
              <label
                htmlFor="penduduk-rw"
                className="mb-1.5 block text-xs font-semibold text-[#263b34]"
              >
                RW
              </label>
              <input
                id="penduduk-rw"
                name="rw"
                type="text"
                inputMode="numeric"
                value={form.rw}
                onChange={handleChange('rw')}
                placeholder="02"
                className="h-10 w-full rounded-lg border border-[#e3e9e4] bg-white px-3 text-sm text-[#263b34] outline-none transition focus:border-[#194d3e]"
              />
            </div>

            <div>
              <label
                htmlFor="penduduk-hp"
                className="mb-1.5 block text-xs font-semibold text-[#263b34]"
              >
                No. HP
              </label>
              <input
                id="penduduk-hp"
                name="no_hp"
                type="text"
                inputMode="tel"
                value={form.no_hp}
                onChange={handleChange('no_hp')}
                placeholder="08123456789"
                className="h-10 w-full rounded-lg border border-[#e3e9e4] bg-white px-3 text-sm text-[#263b34] outline-none transition focus:border-[#194d3e]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="penduduk-alamat"
              className="mb-1.5 block text-xs font-semibold text-[#263b34]"
            >
              Alamat *
            </label>
            <textarea
              id="penduduk-alamat"
              name="alamat"
              rows={2}
              value={form.alamat}
              onChange={handleChange('alamat')}
              placeholder="Alamat lengkap / dusun"
              className="w-full rounded-lg border border-[#e3e9e4] bg-white p-3 text-sm text-[#263b34] outline-none transition focus:border-[#194d3e]"
            />
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
            >
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div
              role="status"
              className="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800"
            >
              {successMsg}
            </div>
          )}

          <div className="flex justify-end gap-2.5 border-t border-[#edf0ed] pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="rounded-lg border border-[#e3e9e4] px-4 py-2.5 text-xs font-semibold text-[#52635a] hover:bg-slate-50 disabled:opacity-60 cursor-pointer"
            >
              Tutup
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-[#194d3e] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#123d31] disabled:opacity-60 cursor-pointer"
            >
              {submitting ? 'Menyimpan...' : 'Simpan Penduduk'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}