import { useState } from "react";
import logo from "/assets/Logo.png";
import { apiRequest } from "../services/api";

const CATEGORIES = [
  "Infrastruktur",
  "Kebersihan dan Lingkungan",
  "Keamanan dan Ketertiban",
  "Pelayanan Publik",
  "Kesehatan",
  "Sosial dan Masyarakat",
  "Lainnya",
];

function VillageLandscape() {
  return (
    <svg
      viewBox="0 0 1200 400"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
    >
      <defs>
        <linearGradient id="villageSky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#153f32" />
          <stop offset="55%" stopColor="#789b73" />
          <stop offset="100%" stopColor="#f5cf83" />
        </linearGradient>
        <linearGradient id="villageField" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a5bd72" />
          <stop offset="100%" stopColor="#245a3c" />
        </linearGradient>
      </defs>

      <rect width="1200" height="400" fill="url(#villageSky)" />
      <circle cx="930" cy="105" r="55" fill="#fff2bd" opacity=".9" />

      <path
        d="M0 240 L160 145 L270 205 L430 95 L580 220 L720 115 L870 220 L1020 110 L1200 215 V400 H0Z"
        fill="#557b5c"
      />

      <path
        d="M0 290 Q220 220 430 285 T850 275 T1200 270 V400 H0Z"
        fill="url(#villageField)"
      />

      <path
        d="M0 340 Q250 275 520 340 T1200 320 V400 H0Z"
        fill="#194b35"
        opacity=".8"
      />

      <g fill="#72543a">
        <path d="M430 285 L455 255 L480 285 V320 H430Z" />
        <path d="M485 295 L510 265 L535 295 V330 H485Z" />
        <path d="M550 285 L574 255 L598 285 V325 H550Z" />
        <path d="M615 295 L640 265 L665 295 V330 H615Z" />
      </g>

      <g
        stroke="#173f2d"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      >
        <path d="M1100 400 Q1100 270 1090 170" />
        <path d="M1095 240 Q1040 165 1000 180" />
        <path d="M1095 255 Q1145 165 1170 180" />
        <path d="M1100 310 Q1045 255 1015 270" />
      </g>
    </svg>
  );
}

export default function CreateReportModal({
  isOpen = false,
  onClose,
  onSubmit,
  onSuccess,
}) {
  const [description, setDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [createdReport, setCreatedReport] = useState(null);

  if (!isOpen) return null;

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setError("Format foto harus JPG atau PNG.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Ukuran foto maksimal 5 MB.");
      event.target.value = "";
      return;
    }

    if (preview) URL.revokeObjectURL(preview);

    setError("");
    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const resetFormState = () => {
    if (preview) URL.revokeObjectURL(preview);
    setDescription("");
    setSelectedFile(null);
    setPreview(null);
    setError("");
    setCreatedReport(null);
  };

  const handleBack = () => {
    resetFormState();
    onClose?.();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const formEl = event.currentTarget;
    const formData = new FormData(formEl);

    const nik = String(formData.get("nik") || "").replace(/\D/g, "").trim();
    const namaLengkap = String(formData.get("nama_lengkap") || "").trim();
    const category = String(formData.get("category") || "").trim();
    const title = String(formData.get("title") || "").trim();
    const location = String(formData.get("location") || "").trim();
    const desc = String(formData.get("description") || "").trim();
    const whatsapp = String(formData.get("whatsapp") || "").trim();

    if (!/^[0-9]{16}$/.test(nik)) {
      setError("NIK harus terdiri dari tepat 16 digit angka.");
      return;
    }

    if (!namaLengkap) {
      setError("Nama lengkap wajib diisi sesuai data penduduk.");
      return;
    }

    if (desc.length < 10) {
      setError("Deskripsi laporan minimal 10 karakter.");
      return;
    }

    const fd = new FormData();
    fd.append("nik", nik);
    fd.append("nama_lengkap", namaLengkap);
    fd.append("category", category);
    fd.append("title", title);
    fd.append("location", location);
    fd.append("description", desc);
    if (whatsapp) {
      fd.append("whatsapp", whatsapp);
    }
    if (selectedFile) {
      fd.append("photos", selectedFile);
    }

    try {
      setLoading(true);

      let result;
      if (typeof onSubmit === "function") {
        result = await onSubmit(fd, {
          nik,
          nama_lengkap: namaLengkap,
          category,
          title,
          location,
          description: desc,
          whatsapp: whatsapp || undefined,
          photos: selectedFile,
        });
      } else {
        const res = await apiRequest("/reports", {
          method: "POST",
          body: fd,
        });
        result = res?.data?.data || res?.data || res;
      }

      setCreatedReport(result);
      formEl.reset();
      setDescription("");
      if (preview) URL.revokeObjectURL(preview);
      setSelectedFile(null);
      setPreview(null);
      onSuccess?.(result);
    } catch (err) {
      setError(err.message || "Gagal mengirim laporan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Formulir Aspirasi dan Pengaduan Warga"
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-xs"
    >
      <div className="min-h-screen w-full bg-[#edf4ef]">
        {/* NAVBAR */}
        <header className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur border-b border-slate-100">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 h-16">
            <div className="flex items-center gap-2.5">
              <img
                src={logo}
                alt="Logo SapaDesa"
                className="h-9 w-9 rounded-xl object-contain"
              />
              <div className="leading-tight">
                <div className="text-sm font-bold text-[#173c32]">SapaDesa</div>
                <div className="text-[10px] font-medium tracking-wider text-slate-400 uppercase">
                  Portal Layanan Warga
                </div>
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
              <button
                type="button"
                onClick={handleBack}
                className="hover:text-[#173c32] transition-colors cursor-pointer"
              >
                Beranda
              </button>
              <button
                type="button"
                onClick={handleBack}
                className="hover:text-[#173c32] transition-colors cursor-pointer"
              >
                Lacak Status
              </button>
              <button
                type="button"
                onClick={handleBack}
                className="hover:text-[#173c32] transition-colors cursor-pointer"
              >
                Cara Kerja
              </button>
              <button
                type="button"
                onClick={handleBack}
                className="hover:text-[#173c32] transition-colors cursor-pointer"
              >
                Tentang
              </button>
            </nav>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={handleBack}
                className="rounded-lg bg-[#1b4d3e] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#153d31] transition-colors cursor-pointer"
              >
                Kembali
              </button>
            </div>
          </div>
        </header>

        {/* HERO / BANNER */}
        <section className="w-full pt-5 pb-2 px-4 sm:px-6">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#2d5a4c] shadow-md min-h-[360px] sm:min-h-[390px] flex items-center">
            <div className="absolute inset-0 [&>svg]:w-full [&>svg]:h-full">
              <VillageLandscape />
            </div>

            <div className="absolute inset-0 bg-gradient-to-r from-[#153e30]/85 via-[#153e30]/50 to-transparent" />

            <div className="relative z-10 px-6 sm:px-10 py-10 pb-24 max-w-2xl">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Formulir Aspirasi &amp; Pengaduan Warga
              </h1>

              <p className="mt-3 text-sm sm:text-base text-white/90 leading-relaxed">
                Sampaikan laporan atau aspirasi Anda secara lengkap agar perangkat
                desa dapat menindaklanjuti dengan tepat dan cepat.
              </p>
            </div>
          </div>
        </section>

        {/* MAIN CONTENT */}
        <div
          id="laporan"
          className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 pb-12 -mt-16 z-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_290px] gap-5 items-start">
            {/* FORMULIR UTAMA */}
            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-5 sm:p-7">
              <div className="border-b border-slate-100 pb-4 mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-[#164b3c]">
                  Detail Laporan
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Isi informasi laporan dengan jelas dan benar sesuai data penduduk
                </p>
              </div>

              {createdReport ? (
                <div className="rounded-2xl border border-emerald-200 bg-[#f2fbf6] p-6 sm:p-8 text-center">
                  <div className="mx-auto w-12 h-12 rounded-full bg-[#dcf3e6] text-[#166534] flex items-center justify-center text-xl font-bold">
                    ✓
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#164b3c]">
                    Pengaduan Berhasil Terkirim
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto">
                    Simpan nomor tiket berikut untuk melacak status tindak lanjut laporan Anda:
                  </p>

                  <div className="mt-5 inline-block rounded-xl border border-emerald-300 bg-white px-6 py-3 text-lg sm:text-xl font-extrabold tracking-widest text-[#164b3c] shadow-xs">
                    {createdReport.ticket_code || "-"}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setCreatedReport(null)}
                      className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                    >
                      Buat Laporan Lain
                    </button>
                    <button
                      type="button"
                      onClick={handleBack}
                      className="px-6 py-2.5 rounded-xl bg-[#164b3c] hover:bg-[#0f382b] text-white text-sm font-semibold transition cursor-pointer"
                    >
                      Selesai &amp; Kembali
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* IDENTITAS WARGA */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                        NIK (16 Digit) <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="nik"
                        required
                        minLength={16}
                        maxLength={16}
                        inputMode="numeric"
                        placeholder="Contoh: 3515123456780001"
                        className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50/60 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-[#1b4d3e] focus:ring-4 focus:ring-[#1b4d3e]/10 focus:outline-none transition"
                      />
                    </div>

                    <div>
                      <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                        Nama Lengkap <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="nama_lengkap"
                        required
                        maxLength={120}
                        placeholder="Sesuai data kependudukan desa"
                        className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50/60 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-[#1b4d3e] focus:ring-4 focus:ring-[#1b4d3e]/10 focus:outline-none transition"
                      />
                    </div>
                  </div>

                  {/* KATEGORI DAN JUDUL */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                        Kategori Laporan <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <select
                          name="category"
                          required
                          defaultValue=""
                          className="w-full h-11 pl-3.5 pr-9 appearance-none rounded-xl border border-slate-200 bg-slate-50/60 text-sm text-slate-700 focus:bg-white focus:border-[#1b4d3e] focus:ring-4 focus:ring-[#1b4d3e]/10 focus:outline-none transition"
                        >
                          <option value="" disabled>
                            Pilih kategori laporan
                          </option>
                          {CATEGORIES.map((category) => (
                            <option key={category} value={category}>
                              {category}
                            </option>
                          ))}
                        </select>
                        <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                          ▼
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                        Judul Laporan <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="title"
                        required
                        maxLength={100}
                        placeholder="Contoh: Jalan berlubang di Dusun 02"
                        className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50/60 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-[#1b4d3e] focus:ring-4 focus:ring-[#1b4d3e]/10 focus:outline-none transition"
                      />
                    </div>
                  </div>

                  {/* LOKASI */}
                  <div>
                    <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                      Lokasi Kejadian <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="location"
                      required
                      placeholder="Tuliskan alamat atau titik lokasi kejadian"
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50/60 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-[#1b4d3e] focus:ring-4 focus:ring-[#1b4d3e]/10 focus:outline-none transition"
                    />
                  </div>

                  {/* DESKRIPSI */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-[13px] font-semibold text-slate-700">
                        Deskripsi Laporan <span className="text-rose-500">*</span>
                      </label>
                      <span className="text-xs font-medium text-slate-400">
                        {description.length}/1000
                      </span>
                    </div>
                    <textarea
                      name="description"
                      required
                      minLength={10}
                      maxLength={1000}
                      rows={4}
                      value={description}
                      onChange={(event) => setDescription(event.target.value)}
                      placeholder="Jelaskan kondisi, waktu kejadian, dan informasi penting lainnya..."
                      className="w-full resize-y min-h-[115px] px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 text-sm text-slate-800 placeholder:text-slate-400 leading-relaxed focus:bg-white focus:border-[#1b4d3e] focus:ring-4 focus:ring-[#1b4d3e]/10 focus:outline-none transition"
                    />
                  </div>

                  {/* FOTO DAN WHATSAPP */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                    {/* FOTO */}
                    <div>
                      <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                        Foto Bukti <span className="text-slate-400 font-normal">(Opsional)</span>
                      </label>
                      <label className="flex items-center gap-3.5 min-h-[84px] px-3.5 py-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/60 hover:bg-[#f2f8f4] hover:border-[#1b4d3e]/50 cursor-pointer transition">
                        {preview ? (
                          <img
                            src={preview}
                            alt="Preview foto"
                            className="w-12 h-12 rounded-lg object-cover border border-slate-200 shrink-0"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-[#eaf5ee] text-[#1b4d3e] flex items-center justify-center text-base font-bold shrink-0">
                            ↑
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="text-xs sm:text-sm font-semibold text-slate-700 truncate">
                            {selectedFile ? selectedFile.name : "Pilih file gambar"}
                          </p>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            JPG atau PNG, maks. 5 MB
                          </p>
                        </div>
                        <span className="rounded-lg bg-white border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 shrink-0">
                          Browse
                        </span>
                        <input
                          type="file"
                          name="photos"
                          accept="image/jpeg,image/png"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </label>
                    </div>

                    {/* WHATSAPP */}
                    <div>
                      <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">
                        Nomor WhatsApp <span className="text-slate-400 font-normal">(Opsional)</span>
                      </label>
                      <div className="flex items-stretch h-11 rounded-xl border border-slate-200 bg-slate-50/60 overflow-hidden focus-within:bg-white focus-within:border-[#1b4d3e] focus-within:ring-4 focus-within:ring-[#1b4d3e]/10 transition">
                        <span className="inline-flex items-center px-3 bg-slate-100/90 border-r border-slate-200 text-xs font-bold text-[#1b4d3e] select-none">
                          +62
                        </span>
                        <input
                          type="tel"
                          name="whatsapp"
                          placeholder="812 3456 7890"
                          className="w-full px-3.5 bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
                        />
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1.5">
                        Untuk menerima pembaruan status laporan.
                      </p>
                    </div>
                  </div>

                  {/* ERROR */}
                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm font-medium text-rose-700"
                    >
                      {error}
                    </div>
                  )}

                  {/* TOMBOL AKSI */}
                  <div className="flex flex-col-reverse sm:flex-row justify-end gap-2.5 border-t border-slate-100 pt-5">
                    <button
                      type="button"
                      onClick={handleBack}
                      disabled={loading}
                      className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-6 py-2.5 rounded-xl bg-[#f39649] hover:bg-[#e28437] text-white text-sm font-semibold shadow-sm transition disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {loading ? "Mengirim..." : "Kirim Pengaduan"}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* PANEL INFORMASI */}
            <aside className="flex flex-col gap-4">
              <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-5">
                <div className="w-9 h-9 rounded-full border-[3px] border-[#f3bd79] text-[#f3bd79] flex items-center justify-center text-xl font-bold mb-3.5">
                  i
                </div>

                <h3 className="text-lg font-bold text-[#164b3c] mb-4">
                  Sebelum mengirim
                </h3>

                <div className="space-y-3.5 text-xs sm:text-sm text-slate-500">
                  {[
                    "Pastikan informasi yang diberikan benar.",
                    "Gunakan bahasa yang jelas dan sopan.",
                    "Simpan nomor tiket untuk melacak status.",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2.5">
                      <span className="shrink-0 w-5 h-5 rounded-full bg-[#e0f2e8] text-[#39865d] flex items-center justify-center text-xs mt-0.5">
                        ✓
                      </span>

                      <p className="leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#176344] to-[#0d3e2d] rounded-2xl shadow-lg p-5 text-white">
                <h3 className="text-xs font-bold tracking-widest text-[#f6d27c] mb-2.5">
                  ♧ PRIVASI TERJAGA
                </h3>

                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  Data Anda hanya digunakan untuk keperluan tindak lanjut laporan
                  oleh perangkat desa.
                </p>

                <div className="mt-4 h-px bg-white/20" />

                <p className="text-[11px] text-white/60 mt-2.5">
                  SapaDesa - Portal Layanan Warga
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}