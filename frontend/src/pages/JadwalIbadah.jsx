import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CardJadwal from "../components/CardJadwal";
import { useEffect, useState } from "react";
import axios from "axios";

const JadwalIbadah = () => {
  const [jadwalList, setJadwalList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJadwal = async () => {
      try {
        const token = localStorage.getItem("token"); // 🔑 Ambil token
        if (!token) {
          console.error("Token tidak ditemukan, silakan login dulu.");
          setLoading(false);
          return;
        }

        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/jadwal`,
          {
            headers: {
              Authorization: `Bearer ${token}`, // 🔑 Kirim token
            },
          }
        );
        setJadwalList(res.data);
      } catch (error) {
        if (error.response?.status === 401) {
          console.error("Unauthorized: Token tidak valid atau belum login.");
        } else if (error.response?.status === 403) {
          console.error("Forbidden: Role user tidak punya akses.");
        } else {
          console.error("Gagal mengambil jadwal ibadah:", error);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchJadwal();
  }, []);

  const formatTanggal = (dateString) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <>
      <Navbar />
      <section className="bg-gradient-to-br from-amber-200/90 to-blue-200/80 mt-30 rounded-3xl py-10 px-6 max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold pt-1 mb-10 text-center text-yellow-600">
          Jadwal Ibadah GSPDI Filadelfia Suro
        </h1>

        {loading ? (
          <p className="text-center text-gray-600">Memuat jadwal ibadah...</p>
        ) : jadwalList.length === 0 ? (
          <p className="text-center text-gray-600">
            Belum ada jadwal ibadah tersedia.
          </p>
        ) : (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {jadwalList.map(({ id, judul, tanggal, deskripsi, image }) => (
              <CardJadwal
                key={id}
                id={id}
                judul={`${judul} - ${formatTanggal(tanggal)}`}
                image={image || "/default-image.jpg"}
                deskripsi={
                  deskripsi.length > 100
                    ? deskripsi.slice(0, 100) + "..."
                    : deskripsi
                }
              />
            ))}
          </div>
        )}
      </section>
      <Footer />
    </>
  );
};

export default JadwalIbadah;
