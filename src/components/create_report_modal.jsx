
import { useState } from "react";
import logo from '../../assets/Logo.png';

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
}) {
  const [description, setDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.currentTarget);

    const reportData = {
      category: formData.get("category"),
      title: formData.get("title"),
      location: formData.get("location"),
      description: formData.get("description"),
      photo: selectedFile,
      whatsapp: formData.get("whatsapp"),
    };

    try {
      setLoading(true);
      await onSubmit?.(reportData);
    } catch (err) {
      setError(err.message || "Gagal mengirim laporan.");
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    if (preview) URL.revokeObjectURL(preview);
    setDescription("");
    setSelectedFile(null);
    setPreview(null);
    setError("");
    onClose?.();
  };

  return (
    <div className="w-full min-h-screen bg-[#edf4ef]">

      {/* NAVBAR */}
      <header className="w-full bg-white shadow-sm relative z-30">
        <div className="max-w-[1500px] mx-auto px-6 lg:px-14 h-[76px] flex items-center justify-between">

          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Logo SapaDesa"
              className="w-12 h-12 object-contain"
            />

          <div className="flex flex-col">
            <span className="text-[#164b3c] font-extrabold text-xl">
              SapaDesa
            </span>
            <span className="text-gray-400 text-xs font-semibold tracking-wide">
              PORTAL LAYANAN WARGA
            </span>
          </div>
        </div>

          <nav className="hidden md:flex items-center gap-12 text-[#525b58] font-medium">
            <button onClick={handleBack} className="hover:text-[#164b3c]">
              Beranda
            </button>
            <a href="#laporan" className="hover:text-[#164b3c]">
              Lacak Status
            </a>
            <a href="#cara-kerja" className="hover:text-[#164b3c]">
              Cara Kerja
            </a>
            <a href="#tentang" className="hover:text-[#164b3c]">
              Tentang
            </a>
          </nav>

          <div className="flex items-center gap-5">
            <button className="hidden sm:block text-sm font-semibold text-[#164b3c]">
              Masuk
            </button>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="bg-[#164b3c] hover:bg-[#0f382b] text-white px-6 py-3 rounded-xl text-sm font-semibold transition"
            >
              Buat Laporan
            </button>
          </div>

        </div>
      </header>

    
      {/* HERO / BANNER */}
      <section className="relative w-full h-[460px] sm:h-[490px] lg:h-[500px] overflow-hidden rounded-[36px]">

        {/* BACKGROUND PEMANDANGAN */}
        <div className="absolute inset-0 [&>svg]:w-full [&>svg]:h-full">
          <VillageLandscape />
        </div>

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#153e30]/80 via-[#153e30]/40 to-transparent" />

        {/* HERO TEXT */}
        <div className="relative z-10 px-6 sm:px-10 lg:px-14 pt-16 sm:pt-20">

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white max-w-2xl leading-tight">
            Formulir Aspirasi & Pengaduan Warga
          </h1>

          <p className="mt-4 text-sm sm:text-base text-white/90 max-w-xl leading-relaxed">
            Sampaikan laporan atau aspirasi Anda secara lengkap agar perangkat
            desa dapat menindaklanjuti dengan tepat dan cepat.
          </p>

        </div>
      </section>

      {/* MAIN CONTENT */}
      <div
        id="laporan"
        className="relative w-full max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 pb-12 -mt-24 z-20"
      >

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_270px] gap-4">

          {/* FORMULIR UTAMA */}
          <div className="bg-white rounded-2xl shadow-xl p-5 sm:p-8 lg:p-9">

            <div className="border-b border-slate-100 pb-5 mb-7">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#164b3c]">
                Detail Laporan
              </h2>

              <p className="text-sm text-slate-400 mt-2">
                Isi informasi laporan dengan jelas dan benar
              </p>
            </div>

            <form onSubmit={handleSubmit}>

             
        {/* KATEGORI DAN JUDUL */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          {/* KATEGORI LAPORAN */}
          <div>
            <label className="block text-sm font-semibold text-[#24463b] mb-2">
              Kategori Laporan <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <select
                name="category"
                required
                defaultValue=""
                className="w-full h-12 pl-4 pr-12 appearance-none rounded-lg border border-slate-300 bg-[#edf4ee] text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#39785b]"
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

              <span className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-700">
                ⌄
              </span>
            </div>
          </div>

          {/* JUDUL LAPORAN */}
          <div>
            <label className="block text-sm font-semibold text-[#24463b] mb-2">
              Judul Laporan <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              name="title"
              required
              maxLength={100}
              placeholder="Contoh: Jalan berlubang di Dusun 02"
              className="w-full h-12 px-4 rounded-lg border border-slate-300 bg-[#edf4ee] text-sm focus:outline-none focus:ring-2 focus:ring-[#39785b]"
            />
          </div>

        </div>


              {/* LOKASI */}
              <div className="mt-6">
                <label className="block text-sm font-semibold text-[#24463b] mb-2">
                  Lokasi Kejadian <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  name="location"
                  required
                  placeholder="Tuliskan alamat atau titik lokasi kejadian"
                  className="w-full h-12 px-4 rounded-lg border border-slate-300 bg-[#edf4ee] text-sm focus:outline-none focus:ring-2 focus:ring-[#39785b]"
                />
              </div>

              {/* DESKRIPSI */}
              <div className="mt-6">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-semibold text-[#24463b]">
                    Deskripsi Laporan <span className="text-red-500">*</span>
                  </label>

                  <span className="text-xs text-slate-400">
                    {description.length}/1000
                  </span>
                </div>

                <textarea
                  name="description"
                  required
                  minLength={10}
                  maxLength={1000}
                  rows={5}
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="Jelaskan kondisi, waktu kejadian, dan informasi penting lainnya..."
                  className="w-full resize-y min-h-[130px] px-4 py-3 rounded-lg border border-slate-300 bg-[#edf4ee] text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#39785b]"
                />
              </div>

              {/* FOTO DAN WHATSAPP */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6">

                {/* FOTO */}
                <div>
                  <label className="block text-sm font-semibold text-[#24463b] mb-2">
                    Foto Bukti <span className="text-slate-400 font-normal">(Opsional)</span>
                  </label>

                  <label className="flex items-center gap-4 min-h-[105px] px-4 py-4 rounded-lg border border-slate-300 bg-[#edf4ee] cursor-pointer hover:bg-[#e3eee5] transition">

                    {preview ? (
                      <img
                        src={preview}
                        alt="Preview foto"
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center text-xl shrink-0">
                        ↑
                      </div>
                    )}

                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-700 truncate">
                        {selectedFile ? selectedFile.name : "Unggah satu gambar"}
                      </p>

                      <p className="text-xs text-slate-400 mt-1">
                        JPG atau PNG, maks. 5 MB
                      </p>
                    </div>

                    <input
                      type="file"
                      accept="image/jpeg,image/png"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                </div>

                
              {/* WHATSAPP */}
              <div>
                <label className="block text-sm font-semibold text-[#24463b] mb-2">
                  Nomor WhatsApp <span className="text-slate-400 font-normal">(Opsional)</span>
                </label>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2">
                    <svg
                      width="30"
                      height="30"
                      viewBox="0 0 30 30"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M16.25 10C17.2446 10 18.1984 10.3951 18.9017 11.0983C19.6049 11.8016 20 12.7554 20 13.75C20 14.0815 20.1317 14.3995 20.3661 14.6339C20.6005 14.8683 20.9185 15 21.25 15C21.5815 15 21.8995 14.8683 22.1339 14.6339C22.3683 14.3995 22.5 14.0815 22.5 13.75C22.5 12.0924 21.8415 10.5027 20.6694 9.33058C19.4973 8.15848 17.9076 7.5 16.25 7.5C15.9185 7.5 15.6005 7.6317 15.3661 7.86612C15.1317 8.10054 15 8.41848 15 8.75C15 9.08152 15.1317 9.39946 15.3661 9.63388C15.6005 9.8683 15.9185 10 16.25 10Z"
                        fill="#1B4D3E"
                      />
                      <path
                        d="M19.2 4.4C21.4278 4.4 23.5644 5.285 25.1397 6.8603C26.715 8.43561 27.6 10.5722 27.6 12.8C27.6 13.1183 27.7264 13.4235 27.9515 13.6485C28.1765 13.8736 28.4817 14 28.8 14C29.1183 14 29.4235 13.8736 29.6485 13.6485C29.8736 13.4235 30 13.1183 30 12.8C30 9.93566 28.8621 7.18864 26.8368 5.16325C24.8114 3.13785 22.0643 2 19.2 2C18.8817 2 18.5765 2.12643 18.3515 2.35147C18.1264 2.57652 18 2.88174 18 3.2C18 3.51826 18.1264 3.82348 18.3515 4.04853C18.5765 4.27357 18.8817 4.4 19.2 4.4ZM29.7 18.692C29.634 18.4994 29.5201 18.3267 29.3689 18.1902C29.2178 18.0538 29.0344 17.958 28.836 17.912L21.636 16.268C21.4406 16.2237 21.2371 16.229 21.0443 16.2835C20.8515 16.338 20.6753 16.4399 20.532 16.58C20.364 16.736 20.352 16.748 19.572 18.236C16.9832 17.0443 14.9091 14.9616 13.728 12.368C15.252 11.6 15.264 11.6 15.42 11.42C15.5601 11.2767 15.662 11.1005 15.7165 10.9077C15.771 10.7149 15.7763 10.5114 15.732 10.316L14.088 3.2C14.042 3.00164 13.9462 2.81825 13.8098 2.66709C13.6733 2.51594 13.5006 2.402 13.308 2.336C13.0273 2.23738 12.7381 2.16507 12.444 2.12C12.1406 2.05013 11.8312 2.00994 11.52 2C10.056 2 8.65197 2.58157 7.61677 3.61677C6.58157 4.65197 6 6.05601 6 7.52C6.00635 12.4193 7.95538 17.116 11.4197 20.5803C14.884 24.0446 19.5807 25.9937 24.48 26C25.2049 26 25.9227 25.8572 26.5924 25.5798C27.2621 25.3024 27.8707 24.8958 28.3832 24.3832C28.8958 23.8707 29.3024 23.2621 29.5798 22.5924C29.8572 21.9227 30 21.2049 30 20.48C29.9992 20.1746 29.9752 19.8697 29.928 19.568C29.8778 19.2699 29.8015 18.9768 29.7 18.692ZM24.48 23.6C20.2163 23.5968 16.1281 21.9017 13.1132 18.8868C10.0983 15.8719 8.40318 11.7837 8.4 7.52C8.40316 6.6935 8.73289 5.90175 9.31732 5.31732C9.90175 4.73289 10.6935 4.40316 11.52 4.4H11.916L13.2 9.968L12.552 10.304C11.52 10.844 10.704 11.276 11.136 12.212C11.8395 14.2035 12.9777 16.0133 14.4681 17.5099C15.9584 19.0064 17.7635 20.1522 19.752 20.864C20.76 21.272 21.156 20.516 21.696 19.472L22.044 18.812L27.6 20.084V20.48C27.5968 21.3065 27.2671 22.0983 26.6827 22.6827C26.0983 23.2671 25.3065 23.5968 24.48 23.6Z"
                        fill="#1B4D3E"
                      />
                    </svg>
                  </span>

                  <input
                    type="tel"
                    name="whatsapp"
                    placeholder="812 3456 7890"
                    className="w-full h-12 pl-14 pr-4 rounded-lg border border-slate-300 bg-[#edf4ee] text-sm focus:outline-none focus:ring-2 focus:ring-[#39785b]"
                  />
                </div>

                <p className="text-xs text-slate-400 mt-2">
                  Untuk menerima pembaruan status laporan.
                </p>
              </div>

              </div>

              {/* ERROR */}
              {error && (
                <p className="mt-4 text-sm text-red-600" role="alert">
                  {error}
                </p>
              )}

              
          {/* TOMBOL */}
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 border-t border-slate-100 mt-8 pt-6">

            <button
              type="button"
              onClick={handleBack}
              disabled={loading}
              className="px-7 py-3 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition"
            >
              Batal
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-7 py-3 rounded-lg bg-[#f8b45f] hover:bg-[#f2a748] text-[#49351f] text-sm font-bold shadow-md transition disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? (
                "Mengirim..."
              ) : (
                <>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12.5996 0.599976L7.93294 12.6L5.26628 7.93331L0.599609 5.26664L12.5996 0.599976Z"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      stroke="#0C231C"
                    />
                  </svg>

                  Kirim Pengaduan
                </>
              )}
            </button>

          </div>
            </form>
          </div>

          {/* PANEL INFORMASI */}
          <aside className="flex flex-col gap-4">

            <div className="bg-white rounded-2xl shadow-lg p-6">

              <div className="w-10 h-10 rounded-full border-[3px] border-[#f3bd79] text-[#f3bd79] flex items-center justify-center text-2xl font-bold mb-4">
                i
              </div>

              <h3 className="text-xl font-bold text-[#164b3c] mb-5">
                Sebelum mengirim
              </h3>

              <div className="space-y-4 text-sm text-slate-500">
                {[
                  "Pastikan informasi yang diberikan benar.",
                  "Gunakan bahasa yang jelas dan sopan.",
                  "Simpan nomor tiket untuk melacak status.",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="shrink-0 w-5 h-5 rounded-full bg-[#e0f2e8] text-[#39865d] flex items-center justify-center text-xs">
                      ✓
                    </span>

                    <p className="leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>

            </div>

            <div className="bg-gradient-to-br from-[#176344] to-[#0d3e2d] rounded-2xl shadow-lg p-6 text-white">

              <h3 className="text-sm font-bold tracking-widest text-[#f6d27c] mb-3">
                ♧ PRIVASI TERJAGA
              </h3>

              <p className="text-sm text-white/85 leading-relaxed">
                Data Anda hanya digunakan untuk keperluan tindak lanjut laporan
                oleh perangkat desa.
              </p>

              <div className="mt-5 h-px bg-white/20" />

              <p className="text-xs text-white/60 mt-3">
                SapaDesa - Portal Layanan Warga
              </p>

            </div>

          </aside>

        </div>
      </div>
    </div>
  );
}
