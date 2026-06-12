import TypeIt from "typeit-react";
import "animate.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fab } from "@fortawesome/free-brands-svg-icons";

library.add(fab);

export default function Home() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center bg-warna-hijau pt-20 overflow-hidden">
      <div className="relative z-10 text-center animate-myswing origin-top">
        <div className="absolute -top-40 left-1/4 w-0.5 h-30 lg:h-40 bg-black"></div>
        <div className="absolute -top-40 right-1/4 w-0.5 h-30 lg:h-40 bg-black"></div>
        <p className="text-xl font-bricolageSB uppercase mb-2 tracking-widest">こんにちは 👋🏻, saya</p>
        <div className="relative mb-4">
          <h1 className="text-xl md:text-7xl font-unboundedSB bg-white px-8 py-4 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] -rotate-2 inline-block uppercase">
            Bagus{" "}
            <span className="md:inline-block animate__animated animate__pulse animate__infinite animate__slow text-black md:text-8xl md:bg-linear-to-r md:from-warna-g2 md:to-warna-hijau md:bg-clip-text md:text-transparent">Fakhry</span>{" "}
            Azzam
          </h1>
        </div>
        <div className="flex justify-center items-start -mt-2">
          <h2 className="text-sm md:text-3xl font-delagothic bg-warna-g3 text-white px-6 py-2 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-20">Fullstack Developer & Sofware Engineer</h2>
          <div className="w-16 h-12 bg-warna-kuning border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] -ml-2 mt-4 hidden md:block"></div>
        </div>
        <div className="mt-8 h-10 flex items-center justify-center">
          <p className="text-sm md:text-lg font-bricolageReg italic bg-black text-white px-4 py-2 border-2 border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] min-w-62.5 uppercase">
            <TypeIt
              options={{ loop: true, speed: 100 }}
              getBeforeInit={(instance) => {
                instance
                  .type("Tidak ada kata terlambat untuk belajar.")
                  .pause(1000)
                  .delete(39)
                  .pause(300)
                  .type("Setiap malam adalah kesempatan baru untuk")
                  .pause(1000)
                  .delete(42)
                  .pause(300)
                  .type("menjadi versi terbaik dari diri sendiri!")
                  .pause(1200);

                // Remember to return it!
                return instance;
              }}
            />
          </p>
        </div>
      </div>
      <div className="mt-12 flex flex-wrap justify-center gap-4 px-4">
        <a
          href="https://wa.me/628990011976"
          className="bg-warnabiru-terang text-white font-unboundedSB px-6 py-3 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all flex items-center gap-2 uppercase"
        >
          Hubungi Via WhatsApp
        </a>
        <div className="flex gap-4">
          <a href="" className="bg-[#8B5CF6] p-3 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all text-white text-xl">
            <FontAwesomeIcon icon="fa-brands fa-facebook-f" />
          </a>
          <a href="" className="bg-[#FF007A] p-3 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all text-white text-xl">
            <FontAwesomeIcon icon="fa-brands fa-instagram" />
          </a>
        </div>
      </div>
      <button className="absolute bottom-10 animate__animated animate__bounce animate__infinite animate__slow bg-warna-g2 p-2 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-pointer hover:bg-white transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>
    </section>
  );
}
