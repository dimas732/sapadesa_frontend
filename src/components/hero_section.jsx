export default function HeroSection({ onCreateReport, onCheckStatus }) {
  return (
    <section id="beranda" className="w-full pt-5 pb-2 px-4 sm:px-6">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#2d5a4c] shadow-md min-h-[430px] sm:min-h-[470px] flex items-center justify-center text-center">
        {/* Ilustrasi Lanskap Desa & Perbukitan (bisa diganti <img src={heroImg} ... /> dari assets/) */}
        <svg
          viewBox="0 0 1200 560"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full object-cover"
          aria-hidden="true"
        >
          {/* Langit hangat */}
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d9cbb8" />
              <stop offset="55%" stopColor="#b9cbb2" />
              <stop offset="100%" stopColor="#7da389" />
            </linearGradient>
            <linearGradient id="hillBack" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7fa382" />
              <stop offset="100%" stopColor="#588062" />
            </linearGradient>
            <linearGradient id="hillFront" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4f7c58" />
              <stop offset="100%" stopColor="#2c4f38" />
            </linearGradient>
          </defs>

          <rect width="1200" height="560" fill="url(#skyGrad)" />

          {/* Gunung & perbukitan kejauhan */}
          <path
            d="M0 250 Q 220 140 460 235 T 920 210 T 1200 245 L 1200 560 L 0 560 Z"
            fill="url(#hillBack)"
            opacity="0.85"
          />
          <path
            d="M0 315 Q 300 220 620 310 T 1200 285 L 1200 560 L 0 560 Z"
            fill="url(#hillFront)"
          />

          {/* Siluet pepohonan & rumah kecil desa */}
          <g fill="#23412d" opacity="0.75">
            <circle cx="130" cy="310" r="34" />
            <rect x="126" y="310" width="8" height="36" />
            <circle cx="1040" cy="295" r="42" />
            <rect x="1036" y="295" width="8" height="42" />
            <circle cx="1110" cy="315" r="28" />
            <rect x="1107" y="315" width="6" height="32" />
          </g>

          {/* Rumah kecil di lereng */}
          <g transform="translate(260, 355)">
            <rect x="0" y="14" width="34" height="20" rx="2" fill="#efe4d2" />
            <polygon points="-4,14 17,0 38,14" fill="#c96a4b" />
          </g>
          <g transform="translate(880, 345)">
            <rect x="0" y="12" width="30" height="18" rx="2" fill="#efe4d2" />
            <polygon points="-3,12 15,0 33,12" fill="#c96a4b" />
          </g>

          {/* Overlay gelap lembut agar teks kontras & mudah dibaca */}
          <rect width="1200" height="560" fill="#0f241b" opacity="0.42" />
        </svg>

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
              {/* <span>✈</span> */}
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