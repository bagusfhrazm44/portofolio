const isMobile = window.innerWidth < 768;
export default function Kontak(){
    return (
        <section id="kontak" className="py-20 bg-[#00FF75] border-b-4 border-black overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="space-y-8" data-aos="fade-right" data-aos-offset="0">
                        <h3 className="text-2xl font-delagothic uppercase italic"><span>連絡先</span> / Informasi Kontak</h3>
                        <div className="flex items-center gap-6 bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                            <div className="bg-[#FF007A] p-4 border-4 border-black text-white">
                                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 384 512" height="32" width="32" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z"></path>
                                </svg>
                            </div>
                            <div>
                                <p className="font-unboundedBold text-sm uppercase">Lokasi</p>
                                <p className="font-unboundedReg md:text-lg">Cibarusah, Bekasi, Indonesia</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-6 bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                            <div className="bg-[#3B82F6] p-4 border-4 border-black text-white">
                                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="32" width="32" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z"></path>
                                </svg>
                            </div>
                            <div>
                                <p className="font-unboundedBold text-sm uppercase">Email</p>
                                <p className="font-unboundedReg md:text-lg break-all">bagusfakhriazzam@gmail.com</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-6 bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                            <div className="bg-yellow-400 p-4 border-4 border-black text-white">
                                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="32" width="32" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z"></path>
                                </svg>
                            </div>
                            <div>
                                <p className="font-unboundedBold text-sm uppercase">Telepon</p>
                                <p className="font-unboundedReg md:text-lg">+62 8990011976</p>
                            </div>
                        </div>
                    </div>
                    <div className="" data-aos="fade-left" data-aos-offset={isMobile ? -100 : 0}>
                        <h3 className="text-2xl font-delagothic uppercase italic mb-8"><span>メッセージを送る</span> / Kirim Pesan</h3>
                        <form className="space-y-4">
                            <div className="bg-white border-4 border-black p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                                <label className="block font-unboundedSB text-[10px] uppercase mb-1">Nama Anda</label>
                                <input required type="text" name="" className="w-full font-bold outline-none bg-transparent" />
                            </div>
                            <div className="bg-white border-4 border-black p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                                <label className="block font-unboundedSB text-[10px] uppercase mb-1">Email</label>
                                <input required type="text" name="" className="w-full font-bold outline-none bg-transparent" />
                            </div>
                            <div className="bg-white border-4 border-black p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                                <label className="block font-unboundedSB text-[10px] uppercase mb-1">Subject</label>
                                <input required type="text" name="" className="w-full font-bold outline-none bg-transparent" />
                            </div>
                            <div className="bg-white border-4 border-black p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                                <label className="block font-unboundedSB text-[10px] uppercase mb-1">Pesan</label>
                                <textarea name="" rows="4" required className="w-full font-bold outline-none bg-transparent resize-none"></textarea>
                            </div>
                            <button type="submit" className="w-full bg-black text-white font-unboundedBold py-5 uppercase flex items-center justify-center gap-3 border-4 border-black shadow-[6px_6px_0px_0px_rgba(255,255,255,0.5)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all group disabled:opacity-50">
                                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" height="20" width="20" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M476 3.2L12.5 270.6c-18.1 10.4-15.8 35.6 2.2 43.2L121 358.4l287.3-253.2c5.5-4.9 13.3 2.6 8.6 8.3L176 407v80.5c0 23.6 28.5 32.9 42.5 15.8L282 426l124.6 52.2c14.2 6 30.4-2.9 33-18.2l72-432C515 7.8 493.3-6.8 476 3.2z"></path>
                                </svg>
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}