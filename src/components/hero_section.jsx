import heroBg from '/assets/bg_hero.jpg';

export default function HeroSection({ onCreateReport, onCheckStatus }) {
  return (
    <section id="beranda" className="w-full pt-5 pb-2 px-4 sm:px-6">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#2d5a4c] shadow-md min-h-[430px] sm:min-h-[470px] flex items-center justify-center text-center">
        {/* Background Gambar Sendiri */}
        <img
          src={heroBg}
          alt="Ilustrasi Desa SapaDesa"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Overlay gelap tipis agar tulisan putih & aksen oranye tetap kontras dan mudah dibaca */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0f241b]/45 via-[#0f241b]/40 to-[#0f241b]/60"
          aria-hidden="true"
        />

        {/* Konten Hero */}
        <div className="relative z-10 mx-auto max-w-3xl px-5 py-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#e9f7ee]/95 px-3.5 py-1 text-xs font-semibold text-[#1b4d3e] shadow-sm mb-5">
            <span className="h-2 w-2 rounded-full bg-[#22a05b]" />
            Layanan Transparansi &amp; Pengaduan Resmi Desa
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.15] drop-shadow-sm">
            Sampaikan Aspirasi,
            <br />
            Wujudkan Desa{' '}
            <span className="text-[#f7a45c] underline decoration-[#f7a45c]/70 decoration-4 underline-offset-8">
              Transparan
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-slate-100/95 leading-relaxed">
            Wadah resmi pengaduan dan saran warga desa. Sampaikan kendala fasilitas atau usulan
            pembangunan secara aman, cepat, dan terukur.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onCreateReport}
              className="inline-flex items-center gap-2 rounded-lg bg-[#f39649] px-5 py-3 text-sm font-semibold text-white shadow-md hover:bg-[#e28437] transition-colors cursor-pointer"
            >
              Buat Laporan Sekarang
            </button>

            <button
              type="button"
              onClick={onCheckStatus}
              className="inline-flex items-center justify-center rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#173c32] shadow-md hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Cek Status Laporan
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}