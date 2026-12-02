const FOOTER_LINKS = [
  { label: 'Kebijakan Privasi', href: '#kebijakan-privasi' },
  { label: 'Syarat & Ketentuan', href: '#syarat-ketentuan' },
  { label: 'Bantuan', href: '#bantuan' },
];

const CURRENT_YEAR = new Date().getFullYear();

export default function FooterSection() {
  return (
    <footer className="w-full bg-white border-t border-slate-100">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 py-5 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#eaf5ee] text-[10px] font-bold text-[#1b4d3e]">
            SD
          </span>
          <span>© 2026 SapaDesa. Hak Cipta Dilindungi.</span>
        </div>

        <div className="flex items-center gap-6">
          <a href="#tentang" className="hover:text-[#173c32] transition-colors">
            Kebijakan Privasi
          </a>
          <a href="#cara-kerja" className="hover:text-[#173c32] transition-colors">
            Syarat &amp; Ketentuan
          </a>
          <a href="#lacak-status" className="hover:text-[#173c32] transition-colors">
            Bantuan
          </a>
        </div>
      </div>
    </footer>
  );
}