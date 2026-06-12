import { useState } from "react";
import 'animate.css';
export default function Navigasi() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b-4 border-black">
      <div className="gap-15 lg:max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl md:text-2xl font-delagothic uppercase tracking-tighter flex items-center gap-1">
          <span className="bg-linear-to-r from-warna-g1 to-warna-g3 bg-clip-text text-transparent">Bagus Fakhry</span>
          <span className="bg-warna-pink text-white px-2 py-0.5 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] lg:inline-block animate__animated animate__rubberBand animate__slow">Azzam</span>
        </h1>
        <nav className="hidden lg:flex gap-8 font-delagothic text-sm uppercase items-center">
          <a href="#home" className="hover:underline decoration-4 underline-offset-4 transition-all">
            Beranda
          </a>
          <a href="#tentang" className="hover:underline decoration-4 underline-offset-4 transition-all">
            Tentang
          </a>
          <a href="#keahlian" className="hover:underline decoration-4 underline-offset-4 transition-all">
            Keahlian
          </a>
          <a href="#kontak" className="hover:underline decoration-4 underline-offset-4 transition-all">
            Kontak
          </a>
        </nav>

        {/* button */}
        <div className="lg:hidden flex items-center">
          <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 border-4 border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-0.5 active:translate-y-0.5 transition-all">
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox={menuOpen ? "0 0 352 512" : "0 0 448 512"} height="28" width="28" xmlns="http://www.w3.org/2000/svg">
              {
                menuOpen ? (
                  <path d="M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z"></path>
                ) : (
                  <path d="M16 132h416c8.837 0 16-7.163 16-16V76c0-8.837-7.163-16-16-16H16C7.163 60 0 67.163 0 76v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16z"></path>
                )
              }
              
            </svg>
          </button>
        </div>
        <div className={`lg:hidden fixed inset-0 top-21 bg-white border-t-4 border-black transition-transform duration-300 ease-in-out ${menuOpen ? "translate-x-0" : "translate-x-full"}`}>
          <nav className="flex flex-col items-center justify-center h-[calc(100vh-76px)] gap-8 font-black text-2xl uppercase">
            <a href="#home" className="hover:text-purple-600 transition-colors" onClick={() => setMenuOpen(!menuOpen)}>
              Beranda
            </a>
            <a href="#tentang" className="hover:text-purple-600 transition-colors" onClick={() => setMenuOpen(!menuOpen)}>
              Tentang
            </a>
            <a href="#keahlian" className="hover:text-purple-600 transition-colors" onClick={() => setMenuOpen(!menuOpen)}>
              Keahlian
            </a>
            <a href="#kontak" className="hover:text-purple-600 transition-colors" onClick={() => setMenuOpen(!menuOpen)}>
              Kontak
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}