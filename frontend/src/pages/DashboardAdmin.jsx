import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import styled from "styled-components";

const DashboardAdmin = () => {
  const navigate = useNavigate();

  const [statsSekretaris, setStatsSekretaris] = useState({
    totalJadwal: 0,
    totalJemaat: 0,
    totalRenungan: 0,
  });

  const [statsBendahara, setStatsBendahara] = useState({
    totalPemasukan: 0,
    totalPengeluaran: 0,
    totalKas: 0,
  });

  useEffect(() => {
    const token = localStorage.getItem("token");

    const fetchData = async () => {
      try {
        // Ambil data statistik sekretaris
        const resSekretaris = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/admin/stats-sekretaris`,
          { headers: { Authorization: `Bearer ${token}` },withCredentials:true }
        );
        setStatsSekretaris(resSekretaris.data);

        // Ambil data statistik bendahara
        const resBendahara = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/admin/stats-bendahara`,
          { headers: { Authorization: `Bearer ${token}` },withCredentials:true }
        );
        setStatsBendahara(resBendahara.data);
      } catch (err) {
        console.error("Gagal memuat statistik:", err);
      }
    };

    fetchData();
  }, []);
  return (
    <div className="min-h-screen  p-6 bg-yellow-400">
      <h1 className="text-3xl font-bold text-center">
        Admin Dashboard
      </h1>
      <p className=" font-bold mb-6 text-center">GSPDI Filadelfia Suro</p>

      {/* Statistik Sekretaris */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <h2 className="text-xl font-semibold mb-4">Statistik Sekretaris</h2>
        <div className="grid grid-cols-3 gap-4">
          <StatCard title="Total Jadwal" value={statsSekretaris.totalJadwal} />
          <StatCard title="Total Jemaat" value={statsSekretaris.totalJemaat} />
          <StatCard
            title="Total Renungan"
            value={statsSekretaris.totalRenungan}
          />
        </div>
      </div>

      {/* Statistik Bendahara */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <h2 className="text-xl font-semibold mb-4">Statistik Bendahara</h2>
        <div className="grid grid-cols-3 gap-4">
          <StatCard title="Total Pemasukan" value={`Rp ${statsBendahara.totalPemasukan}`} />
          <StatCard title="Total Pengeluaran" value={`Rp ${statsBendahara.totalPengeluaran}`} />
          <StatCard title="Total Kas" value={`Rp ${statsBendahara.totalKas}`} />
        </div>
      </div>

      {/* Tombol Navigasi */}
      <div className="flex justify-center gap-6 mt-6">
        <button
          onClick={() => navigate("/sekretaris")}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg shadow"
        >
          Halaman Sekretaris
        </button>
        <button
          onClick={() => navigate("/bendahara")}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg shadow"
        >
          Halaman Bendahara
        </button>
      </div>
    </div>
  );
};

const StatCard = ({ title, value }) => (
  <div className="bg-gray-50 rounded-lg p-4 text-center shadow-sm">
    <h3 className="text-lg font-medium">{title}</h3>
    <p className="text-2xl font-bold">{value}</p>
  </div>
);
const Wrapper = styled.section`
  padding-top: 80px;
  width: 100%;
  min-height: 840px;
  @media (max-width: 960px) {
    flex-direction: column;
  }
`;
const LeftSide = styled.div`
  width: 50%;
  height: 100%;
  @media (max-width: 960px) {
    width: 100%;
    order: 2;
    margin: 50px 0;
    text-align: center;
  }
`;
export default DashboardAdmin;
