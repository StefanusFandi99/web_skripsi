import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const DetailRenungan = () => {
  const { id } = useParams();
  const [renungan, setRenungan] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRenungan = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/renungan/${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
            withCredentials: true,
          }
        );

        console.log("Respon backend:", res.data);
        setRenungan(res.data.renungan || res.data);
      } catch (err) {
        console.error("Gagal mengambil renungan:", err);
        setError("Gagal mengambil data renungan.");
      }
    };

    fetchRenungan();
  }, [id]);

  if (error) {
    return <div className="text-center text-red-500 mt-10">{error}</div>;
  }

  if (!renungan) {
    return <div className="text-center text-gray-700 mt-10">Loading...</div>;
  }

  const tanggalFormatted = new Date(renungan.tanggal).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="bg-gray-100 min-h-screen font-serif">
      
      <div>
      <Navbar />
        </div>

      <section className="max-w-5xl mx-auto bg-white p-8 rounded-md shadow-md mt-20">
        {/* Judul */}
        <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-2 text-center">
          {renungan.judul}
        </h1>

        {/* Tanggal */}
        <div className="text-center text-sm text-gray-600 mb-6">
          Tanggal: {tanggalFormatted}
        </div>

        {/* Grid: gambar + isi renungan */}
        <div className="grid md:grid-cols-3 gap-6">
          {renungan.image && (
            <div className="md:col-span-1">
              <img
                src={`${import.meta.env.VITE_API_URL}/${renungan.image}`}
                alt={renungan.judul}
                className="w-full h-auto max-h-[400px] rounded-md object-cover"
              />
              <p className="text-xs text-center text-gray-500 mt-2">
                {renungan.judul}
              </p>
            </div>
          )}

          {/* Isi renungan */}
          <div className="md:col-span-2 text-justify space-y-4 leading-relaxed whitespace-pre-line">
            <p className="indent-8">{renungan.isi || renungan.deskripsi}</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DetailRenungan;
