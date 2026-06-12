import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fab } from "@fortawesome/free-brands-svg-icons";

library.add(fab);
export default function Footer() {
  return (
    <footer className="bg-linear-to-b from-black to-slate-400 text-white py-12 border-t-4 border-black relative">
      <div className="absolute top-0 left-0 w-full h-3 bg-[#00FF75]"></div>
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8 mt-4">
        <div className="flex items-center tracking-tighter">
          <span className="text-2xl font-black uppercase mr-2">Bagus Fakhry</span>
          <span className="text-2xl font-black uppercase bg-yellow-400 text-black px-2 py-1 border-2 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]">Azzam</span>
        </div>
        <div className="flex items-center gap-4">
            <a
            href=""
            target="_blank"
            rel="noopener noreferrer"
            className="bg-warna-g1 p-3 border-2 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] 
            hover:scale-110 hover:rotate-6 hover:translate-x-1 hover:translate-y-1 
            hover:shadow-none transition-all duration-200 text-white">
                <FontAwesomeIcon icon="fa-brands fa-linkedin-in" />
            </a>
            <a
            href=""
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#3B82F6] p-3 border-2 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] 
            hover:scale-110 hover:rotate-6 hover:translate-x-1 hover:translate-y-1 
            hover:shadow-none transition-all duration-200 text-white">
                <FontAwesomeIcon icon="fa-brands fa-instagram" />
            </a>
            <a
            href=""
            target="_blank"
            rel="noopener noreferrer"
            className="bg-warnabiru-gelap p-3 border-2 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] 
            hover:scale-110 hover:rotate-6 hover:translate-x-1 hover:translate-y-1 
            hover:shadow-none transition-all duration-200 text-white">
                <FontAwesomeIcon icon="fa-brands fa-whatsapp" />
            </a>
            <a
            href=""
            target="_blank"
            rel="noopener noreferrer"
            className="bg-warna-hijau p-3 border-2 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] 
            hover:scale-110 hover:rotate-6 hover:translate-x-1 hover:translate-y-1 
            hover:shadow-none transition-all duration-200 text-white">
                <FontAwesomeIcon icon="fa-brands fa-tiktok" />
            </a>
        </div>
        <div className="text-xs md:text-sm font-black uppercase tracking-widest text-center md:text-right">©2026 Bagus Fakhry Azzam</div>
      </div>
    </footer>
  );
}
