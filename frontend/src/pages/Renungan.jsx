import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CardRenungan from "../components/CardRenungan";
import { useEffect, useState } from "react";
import axios from "axios";
import styled from "styled-components";

const SkeletonCard = () => (
  <div className="w-64 h-64 rounded-lg bg-gray-200 animate-pulse" />
);

const Renungan = () => {
  const [renunganList, setRenunganList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRenungan = async () => {
      try {
        const token = localStorage.getItem("token"); // 🔑 Ambil token dari localStorage
        if (!token) {
          console.error("Token tidak ditemukan, silakan login dulu.");
          setLoading(false);
          return;
        }

        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/renungan`,
          {
            headers: {
              Authorization: `Bearer ${token}`, // 🔑 Kirim token ke backend
            },
          }
        );

        const dataWithFormattedDate = res.data.map((item) => ({
          ...item,
          tanggalFormatted: new Date(item.tanggal).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
          }),
        }));
        setRenunganList(dataWithFormattedDate);
      } catch (error) {
        if (error.response?.status === 401) {
          console.error("Unauthorized: Token tidak valid atau belum login.");
        } else if (error.response?.status === 403) {
          console.error("Forbidden: Role user tidak punya akses.");
        } else {
          console.error("Gagal mengambil renungan:", error);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchRenungan();
  }, []);

  return (
    <>
      <Navbar />
      <Wrapper>
        <div className="bg-gradient-to-br from-amber-200/90 to-blue-200/80 mt-10 rounded-3xl pt-30 pb-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center ">
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-10 text-black">
            Renungan GSPDI Filadelfia Suro
          </h1>

          {loading ? (
            <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-items-center">
              {Array.from({ length: 8 }).map((_, idx) => (
                <SkeletonCard key={idx} />
              ))}
            </div>
          ) : renunganList.length === 0 ? (
            <p className="text-gray-600">Belum ada renungan tersedia.</p>
          ) : (
            <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-items-center">
              {renunganList.map(
                ({ id, judul, img, isi, tanggalFormatted }) => (
                  <CardRenungan
                    key={id}
                    id={id}
                    name={judul}
                    img={img}
                    desc={isi.length > 100 ? isi.slice(0, 100) + "..." : isi}
                    tanggal={tanggalFormatted}
                  />
                )
              )}
            </div>
          )}
        </div>
      </Wrapper>
      <Footer />
    </>
  );
};

const Wrapper = styled.section`
  padding-top: 80px;
  width: 100%;
  min-height: 840px;
  @media (max-width: 960px) {
    flex-direction: column;
  }
`;

export default Renungan;
