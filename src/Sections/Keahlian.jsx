import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fab } from "@fortawesome/free-brands-svg-icons";

library.add(fab);
const skills = [
  {
    name: "React",
    icon: "fa-brands fa-react",
  },
  {
    name: "HTML",
    icon: "fa-brands fa-html5",
  },
  {
    name: "CSS",
    icon: "fa-brands fa-css3",
  },
  {
    name: "JavaScript",
    icon: "fa-brands fa-js",
  },
  {
    name: "NodeJS",
    icon: "fa-brands fa-node-js",
  },
  {
    name: "Tailwind",
    icon: "fa-brands fa-tailwind-css",
  },
];
export default function Keahlian() {
  return (
    <section id="keahlian" className="py-20 bg-linear-to-r from-warna-g3 to-warna-g4 border-b-4 border-black">
      <div className="container mx-auto px-4 mb-12 flex justify-center">
        <h2 className="text-xl md:text-4xl font-bricolageSB bg-[#00FF75] text-black px-8 py-3 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] uppercase"><span className="font-galgovf bg-linear-to-r from-warnabiru-gelap to-warna-pink bg-clip-text text-transparent">スキル</span> / Keahlian</h2>
      </div>
      <div className="relative w-full px-10 md:px-32 overflow-hidden">
        <div className="flex w-max animate-marquee hover:paused py-4">
          {[...skills, ...skills, ...skills, ...skills].map((skill, index) => (
            <div
              key={index}
              className={`mx-6 w-28 h-28 md:w-36 md:h-36 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center justify-center gap-3 transition-all hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] ${index % 2 == 0 ? "bg-linear-to-r from-warna-g5 to-white" : "bg-linear-to-r from-blue-300 to-white"}`}
            >
              <div className="flex items-center justify-center">
                <FontAwesomeIcon icon={skill.icon} className="text-3xl md:text-6xl" />
              </div>
              <span className="font-delagothic text-[10px] md:text-xs uppercase tracking-tighter">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
