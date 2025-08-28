import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import img1 from "../assets/gspdi.png";

const Sejarah = () => {
  return (
    <>
      <Navbar />
      <div className="bg-gradient-to-br from-amber-200/90 to-blue-200/80  min-h-screen flex flex-col">
        <main className="flex-1 max-w-5xl mx-auto px-6 py-10 space-y-12 mt-20">
          {/* Sejarah */}
          <section className="text-center">
            <div className="flex justify-center mb-6">
              <img
                src={img1}
                alt="GSPDI Filadelfia Suro"
                className="w-48 h-auto object-cover rounded-xl shadow-lg"
              />
            </div>
            <h2 className="text-2xl font-bold mb-4 text-blue-900">
              Sejarah Gereja
            </h2>
            <p className="text-justify leading-relaxed text-gray-700">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Veritatis cum omnis facere accusamus doloremque optio incidunt distinctio obcaecati. Consequatur impedit quibusdam, soluta officia reprehenderit voluptatum nulla error? Magni, vel ut!
            </p>
          </section>

          {/* Visi */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-blue-900 text-center">
              Visi
            </h2>
            <p className="text-center text-gray-700 leading-relaxed">
             Bertumbuh dan mengembang tanpa batas - Mikha 7 : 11-12
            </p>
          </section>

          {/* Misi */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-blue-900 text-center">
              Misi
            </h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 leading-relaxed">
              <li>Memberitakan Injil kepada semua orang tanpa terkecuali.</li>
              <li>Membangun persekutuan yang saling mengasihi dan menguatkan iman.</li>
              <li>Mengajar dan memuridkan jemaat dalam kebenaran Firman Tuhan.</li>
              <li>Melaksanakan pelayanan sosial dan diakonia bagi yang membutuhkan.</li>
              <li>Mendorong jemaat untuk aktif dalam pelayanan dan kesaksian.</li>
            </ul>
          </section>

          {/* Pokok Doa */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-blue-900 text-center">
              Beban Doa
            </h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 leading-relaxed">
              <li>Transformasi Indonesai.</li>
              <li>Kesejahteraan Kabupaten Banyumas</li>
              <li>Kesejahteraan Desa Suro</li>
              <li>Pertumbuhan dan Pengembangan Gereja Lokal</li>
              <li>Jemaat yang bertumbuh dewasa</li>
              <li>Pembangunan dan Sarana</li>
              <li>Kesejahteraan Jemaat</li>
            </ul>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Sejarah;
