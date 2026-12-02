const SUMMARY_ROWS = [
  {
    label: 'Laporan Diterima',
    value: '142 Tiket',
    valueColor: 'text-[#173c32]',
    barBg: 'bg-slate-100',
  },
  {
    label: 'Selesai Ditindaklanjuti',
    value: '128 Tiket',
    valueColor: 'text-[#1e8e55]',
    barBg: 'bg-[#eefaf3]',
  },
  {
    label: 'Proses Evaluasi',
    value: '14 Tiket',
    valueColor: 'text-[#e67e2e]',
    barBg: 'bg-[#fff7ef]',
  },
];

export default function AboutSection() {
  return (
    <section id="tentang" className="w-full bg-[#f4faf6] pb-16 pt-2 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Kolom Kiri */}
        <div className="lg:col-span-6">
          <div className="text-[11px] font-bold tracking-[0.18em] text-[#269358] uppercase">
            Tentang Platform
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#173c32] leading-snug">
            Komitmen Kami untuk Pelayanan Desa yang Lebih Baik
          </h2>
          <p className="mt-3.5 text-sm text-slate-600 leading-relaxed">
            SapaDesa hadir sebagai jembatan komunikasi langsung antara warga masyarakat dan perangkat
            pemerintah desa. Kami percaya bahwa transparansi dan partisipasi aktif warga adalah
            kunci utama kemajuan desa.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-6 border-t border-slate-200/80 pt-5 max-w-md">
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#173c32]">100%</div>
              <div className="mt-0.5 text-xs text-slate-500">Tercatat &amp; Terlacak</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#e67e2e]">&lt; 24 Jam</div>
              <div className="mt-0.5 text-xs text-slate-500">Respon Verifikasi Desa</div>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Kartu Ringkasan */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl bg-white p-5 sm:p-6 shadow-md border border-slate-100">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 mb-4">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
              <span className="text-xs font-medium text-slate-400">sapadesa.id</span>
            </div>

            <div className="space-y-3">
              {SUMMARY_ROWS.map((row) => (
                <div
                  key={row.label}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 ${row.barBg}`}
                >
                  <span className="text-xs sm:text-sm font-medium text-slate-700">
                    {row.label}
                  </span>
                  <span className={`text-xs sm:text-sm font-bold ${row.valueColor}`}>
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}