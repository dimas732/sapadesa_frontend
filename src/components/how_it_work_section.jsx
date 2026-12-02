const STEPS = [
  {
    number: '01',
    title: 'Tulis Laporan',
    description:
      'Isi formulir pengaduan dengan jelas mencakup kategori, deskripsi masalah, lokasi, serta lampiran foto jika ada.',
    cardBg: 'bg-[#f4fbf7] border-[#d9efe2]',
    badgeColor: 'text-[#249658]',
  },
  {
    number: '02',
    title: 'Verifikasi Desa',
    description:
      'Perangkat desa menerima notifikasi, memverifikasi keabsahan laporan, dan menugaskan tim terkait untuk tindakan penanganan.',
    cardBg: 'bg-[#f3f8fd] border-[#d8e8f8]',
    badgeColor: 'text-[#3b7fd9]',
  },
  {
    number: '03',
    title: 'Pantau & Selesai',
    description:
      'Gunakan nomor tiket untuk memantau pembaruan status dan membaca tanggapan resmi secara transparan hingga laporan tuntas.',
    cardBg: 'bg-[#fff7f0] border-[#f8dec7]',
    badgeColor: 'text-[#e67e2e]',
  },
];

export default function HowItWorksSection() {
  return (
    <section id="cara-kerja" className="w-full bg-[#f4faf6] py-16 px-4 sm:px-6 mt-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <div className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] text-[#269358] uppercase">
            <span className="h-px w-6 bg-[#9fd4b8]" />
            Alur Kerja Sederhana
            <span className="h-px w-6 bg-[#9fd4b8]" />
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#173c32]">
            Bagaimana SapaDesa Bekerja?
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className={`rounded-2xl border p-6 sm:p-7 shadow-xs transition-transform hover:-translate-y-0.5 ${step.cardBg}`}
            >
              <div className={`text-sm font-extrabold tracking-wider ${step.badgeColor}`}>
                {step.number}
              </div>
              <h3 className="mt-3 text-lg font-bold text-[#173c32]">{step.title}</h3>
              <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}