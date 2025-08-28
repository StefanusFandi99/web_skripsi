import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const DetailJadwal = () => {
  const { id } = useParams();
  const [jadwal, setJadwal] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJadwal = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/jadwal/${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
            withCredentials: true,
          }
        );

        console.log("Respon backend:", res.data);
        setJadwal(res.data.jadwal || res.data);
      } catch (err) {
        console.error("Gagal mengambil jadwal:", err);
        setError("Gagal mengambil data jadwal.");
      }
    };

    fetchJadwal();
  }, [id]);

  if (error) {
    return <div className="text-center text-red-500 mt-10">{error}</div>;
  }

  if (!jadwal) {
    return <div className="text-center text-gray-700 mt-10">Loading...</div>;
  }

  const formatTanggal = (dateString) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="bg-gray-100 min-h-screen font-serif">
      <Navbar />
      <br />

      <section className="mt-20 max-w-3xl mx-auto bg-white p-8 mb-10 rounded-md shadow-md text-center">
        {/* Judul */}
        <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-2">
          {jadwal.judul}
        </h1>

        {/* Tanggal */}
        <div className="text-sm text-gray-600 mb-6">
          Tanggal: {formatTanggal(jadwal.tanggal)}
        </div>

        {/* Gambar */}
        {jadwal.image && (
          <img
            src={`${import.meta.env.VITE_API_URL}/${jadwal.image}`}
            alt={jadwal.judul}
            className="w-full max-w-md mx-auto h-auto max-h-[400px] rounded-md object-cover mb-6"
          />
        )}

        {/* Deskripsi */}
        <p className="text-justify leading-relaxed indent-8">{jadwal.deskripsi}</p>
      </section>

      <Footer />
    </div>
  );
};

export default DetailJadwal;
