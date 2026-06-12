import AOS from 'aos';
import 'aos/dist/aos.css';
AOS.init();
export default function About(){
    return (
        <section id="tentang" className="min-h-screen bg-[#F3F3F3] py-20 px-6 border-b-4 border-black">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-center mb-16" data-aos="fade-down" data-aos-delay="200">
                    <h2 className="text-xl md:text-5xl font-galgovf bg-warnabiru-terang text-white px-8 py-4 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] uppercase tracking-tighter"><span className="bg-linear-to-r from-warna-g4 to-warna-g5 bg-clip-text text-transparent">私について</span> <span className="font-bricolageSB">/ Tentang Saya</span></h2>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-12">
                    <div className="relative group">
                        <div className="absolute -bottom-4 -right-4 w-full h-full bg-yellow-400 border-4 border-black z-0"></div>
                        <div className="relative bg-white border-4 border-black p-3 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] z-10 -rotate-2 group-hover:rotate-0 transition-transform duration-300" data-aos="flip-left" data-aos-delay="500">
                            <img src="/pict2.jpg" alt="Bagus Fakhry Azzam" className="w-64 h-64 md:w-80 md:h-80 object-cover border-2 border-black"/>
                        </div>
                    </div>

                    <div className="flex-1 space-y-6">
                        <h3 className="text-xl md:text-3xl font-delagothic leading-tight">
                            <span className="bg-linear-to-b from-blue-700 to-blue-200 bg-clip-text text-transparent">BAGUS FAKHRY AZZAM</span> , 
                            <div className="text-xl md:text-3xl font-delagothic leading-tight">
                                <span className="bg-[#00FF75] px-2 ml-2 border-2 border-black">TEKNIK INFORMATIKA</span>
                            </div>
                        </h3>
                        <div className="border-l-8 border-[#FF007A] pl-6 py-2">
                            <p className="text-lg font-unboundedSB leading-relaxed text-gray-800 text-justify">こんにちは 👋🏻, saya Bagus Fakhri Azzam. Saya memiliki minat besar di bidang Web Development dan senang mengubah ide menjadi aplikasi yang dapat digunakan secara nyata. Saya menikmati proses belajar teknologi baru, memecahkan masalah, dan terus mengembangkan kemampuan dalam membangun website maupun aplikasi web yang lebih baik.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-white border-4 border-black p-4 flex items-center gap-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" data-aos="fade-right" data-aos-offset="0" data-aos-delay="500">
                                <div className="text-[#FF007A] text-2xl">📍</div>
                                <div>
                                    <p className="font-delagothic text-sm uppercase">Lokasi</p>
                                    <p className="font-bold text-gray-600">Bekasi, Jawa Barat</p>
                                </div>
                            </div>
                            <div className="bg-white border-4 border-black p-4 flex items-center gap-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" data-aos="fade-left" data-aos-offset="0" data-aos-delay="500">
                                <div className="text-blue-500 text-2xl">✉️</div>
                                <div>
                                    <p className="font-delagothic text-sm uppercase">Email</p>
                                    <p className="font-bold text-gray-600">bagusfakhriazzam@gmail.com</p>
                                </div>
                            </div>
                        </div>
                        <a href=""></a>
                    </div>
                </div>
            </div>
        </section>
    )
}