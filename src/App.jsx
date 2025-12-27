import DataImage from "./data";
import { listTools, listProyek } from "./data";

function App() {
  return (
    <>
      {/* Hero */}
      <div className="hero grid grid-cols-1  md:grid-cols-2 pt-10 items-center gap-6 xl:gap-0">
        <div className="animate__animated animate__fadeInUp animate__delay-3s">
          <div className="flex items-center gap-3 mb-6 bg-zinc-800 w-fit p-4 rounded-2xl">
            <img src={DataImage.HeroImage} alt="Hero Image" className="w-10 rounded-md" loading="lazy" />
            <q>
              Kerapian kode menunjukkan pola pikir, <br />
              kedisiplinan, dan profesionalisme seorang programmer.😄{" "}
            </q>
          </div>
          <h1 className="text-5xl/tight font-bold mb-6">Hi, Saya Sajid Izzulhaq</h1>
          <p className="text-base/loose mb-6 opacity-50 text-justify">
            Saya mempunyai ketertarikan dalam bidang Programming, terutama dibagian pembuatan Aplikasi berbasis Website, dan untuk pengalaman saya di bidang ini sudah berlangsung selama 4 tahun.
          </p>
          <div className="flex items-center gap-2 sm:gap-4">
            <a href="#" className="bg-violet-700 rounded-2xl hover:bg-violet-600 p-4 transition-all">
              Dowload CV
              <i className="ri-folder-download-line ri-lg ml-2"></i>
            </a>
            <a href="#" className="border-2 p-4 rounded-2xl border-amber-200 bg-zinc-700 hover:bg-zinc-600 transition-all">
              Lihat Proyek
              <i className="ri-arrow-down-s-fill ri-lg ml-2"></i>
            </a>
          </div>
        </div>
        <img src={DataImage.HeroImage} alt="Hero Image" className="w-[500px] m-auto md:ml-auto md:m-0 animate__animated animate__fadeInUp animate__delay-4s" loading="lazy" />
      </div>
      {/* Hero */}

      {/* Tentang */}
      <div className="tentang mt-48 py-10" id="tentang">
        <div className="xl:w-2/3 lg:w-3/4 w-full text-justify mx-auto p-7 bg-zinc-700 rounded-lg" data-aos="fade-up" data-aos-duration="2000">
          <img src={DataImage.HeroImage} alt="Hero Image" className="w-12 rounded-2xl block sm:hidden mb-10" loading="lazy" />
          <p className="text-base/loose mb-10">
            Hao!, perkenalkan saya Muhammad Sajid Izzulhaq. Saya adalah seorang Web Developer Junior yang memiliki ketertarikan dan pengalaman dalam pengembangan aplikasi berbasis web. Saya telah mempelajari berbagai teknologi web dan
            terbiasa membangun aplikasi dengan struktur yang rapi serta fungsionalitas yang berjalan sesuai alur kerja (workflow). Dalam setiap proyek, saya berusaha memastikan aplikasi yang saya buat tidak hanya berfungsi dengan baik,
            tetapi juga optimal, efisien, dan nyaman digunakan oleh pengguna.
          </p>
          <div className="flex items-center justify-between">
            <img src={DataImage.HeroImage} alt="Hero Image" className="w-12 rounded-2xl sm:block hidden" loading="lazy" />
            <div className="flex items-center gap-6">
              <div>
                <h1 className="text-4xl mb-1">
                  45 <span className="text-amber-200">+</span>
                </h1>
                <p>Proyek Selesai</p>
              </div>
              <div>
                <h1 className="text-4xl mb-1">
                  4 <span className="text-amber-200">+</span>
                </h1>
                <p>Tahun Pengalaman</p>
              </div>
            </div>
          </div>
        </div>

        {/* tools */}
        <div className="tools mt-32">
          <h1 className="text-4xl/snug font-bold mb-4" data-aos="fade-up" data-aos-duration="1000">
            Tools yang dipakai
          </h1>
          <p className="xl:w-2/5 lg:w-2/4 md:w-2/3 sm:w-3/4 w-full text-base/loose opacity-50" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">
            Berikut ini, beberapa tools yang saya pakai dalam pembuatan aplikasi berbasis web
          </p>
          <div className="tools-box mt-14 grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-4">
            {listTools.map((tool) => (
              <div className="group flex items-center gap-2 p-3 border border-zinc-600 rounded-md hover:bg-zinc-800" key={tool.id} data-aos="fade-up" data-aos-duration="1000" data-aos-delay={tool.dad}>
                <img src={tool.gambar} alt="Tools Image" className="w-14 bg-zinc-800 p-1 group-hover:bg-zinc-900" loading="lazy" />
                <div>
                  <h4 className="font-bold">{tool.nama}</h4>
                  <p className="opacity-50">{tool.ket}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Tentang */}

      {/* Proyek */}
      <div className="proyek mt-32 py-10" id="proyek">
        <h1 className="text-center text-4xl font-bold mb-2" data-aos="fade-up" data-aos-duration="1000">
          Proyek
        </h1>
        <p className="text-center opacity-50 text-base/loose" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">
          Berikut ini beberapa proyek yang telah saya buat
        </p>
        <div className="proyek-box mt-14 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
          {listProyek.map((proyek) => (
            <div key={proyek.id} className="p-4 bg-zinc-800 rounded-md" data-aos="fade-up" data-aos-duration="1000" data-aos-delay={proyek.dad}>
              <img src={proyek.gambar} alt="Proyek Image" loading="lazy" />
              <div>
                <h1 className="text-2xl font-bold my-4">{proyek.nama}</h1>
                <p className="text-base/loose mb-4">{proyek.desk}</p>
                <div className="flex flex-wrap gap-2">
                  {proyek.tools.map((tool, index) => (
                    <p className="py-1 px-3 border border-zinc-500 bg-zinc-600 rounded-md font-semibold" key={index}>
                      {" "}
                      {tool}
                    </p>
                  ))}
                </div>
                <div className="mt-8 text-center">
                  <a href="#" className="bg-zinc-700 p-3 rounded-lg block border border-amber-200 hover:bg-zinc-600">
                    Lihat Website
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Proyek */}

      {/* Kontak */}
      <div className="kontak mt-32 sm:p-10 p-0" id="kontak">
        <h1 className="text-4xl mb-2 font-bold text-center" data-aos="fade-up" data-aos-duration="1000">
          Kontak
        </h1>
        <p className="text-base/loose text-center mb-10 opacity-50" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">
          Mari terhubung dengan saya.
        </p>
        <form action="https://formsubmit.co/neemonzy@gmail.com" method="POST" className="bg-zinc-800 p-10 sm:w-fit w-full mx-auto rounded-md" autoComplete="off" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="500">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Nama Lengkap</label>
              <input type="text" name="nama" placeholder="Masukkan Nama Anda..." className="border border-zinc-500 p-2 rounded-md focus:border-amber-200 focus:outline-none" required />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Email</label>
              <input type="email" name="email" placeholder="Masukkan Email Anda..." className="border border-zinc-500 p-2 rounded-md focus:border-amber-200 focus:outline-none" required />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-semibold" htmlFor="pesan">
                Pesan
              </label>
              <textarea name="pesan" id="pesan" cols="45" rows="7" placeholder="Masukkan Pesan Anda..." className="border border-zinc-500 p-2 rounded-md focus:border-amber-200 focus:outline-none" required></textarea>
            </div>
            <div className="text-center">
              <button type="submit" className="border-2 p-4 rounded-lg w-full cursor-pointer border-amber-200 bg-zinc-700 hover:bg-zinc-600 transition-all">
                Kirim Pesan!
              </button>
            </div>
          </div>
        </form>
      </div>
      {/* Kontak */}
    </>
  );
}

export default App;
