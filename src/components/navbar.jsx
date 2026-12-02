import { useState } from 'react';
import logoSapadesa from '/assets/Logo.png';

const NAV_ITEMS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Lacak Status', href: '#lacak-status' },
  { label: 'Cara Kerja', href: '#cara-kerja' },
  { label: 'Tentang', href: '#tentang' },
];

export default function Navbar({ onOpenLogin, onOpenReport }) {
  return (
    <header className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur border-b border-slate-100">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 h-16">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2.5">
          <img src={logoSapadesa} alt="Logo SapaDesa" className="h-8 w-8 sm:h-9 sm:w-9" />
          <div className="leading-tight">
            <div className="text-sm font-bold text-[#173c32]">SapaDesa</div>
            <div className="text-[10px] font-medium tracking-wider text-slate-400 uppercase">
              Portal Layanan Warga
            </div>
          </div>
        </a>

        {/* Menu Navigasi */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
          <a href="#beranda" className="hover:text-[#173c32] transition-colors">
            Beranda
          </a>
          <a href="#lacak-status" className="hover:text-[#173c32] transition-colors">
            Lacak Status
          </a>
          <a href="#cara-kerja" className="hover:text-[#173c32] transition-colors">
            Cara Kerja
          </a>
          <a href="#tentang" className="hover:text-[#173c32] transition-colors">
            Tentang
          </a>
        </nav>

        {/* Aksi Kanan */}
        <div className="flex items-center gap-4">
          {/* <button
            type="button"
            onClick={onOpenLogin}
            className="text-sm font-medium text-slate-600 hover:text-[#173c32] transition-colors cursor-pointer"
          >
            Masuk
          </button> */}
          <button
            type="button"
            onClick={onOpenReport}
            className="rounded-lg bg-[#1b4d3e] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#153d31] transition-colors cursor-pointer"
          >
            Buat Laporan
          </button>
        </div>
      </div>
    </header>
  );
}