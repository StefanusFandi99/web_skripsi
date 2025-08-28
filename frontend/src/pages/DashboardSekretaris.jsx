import React, { useEffect, useState } from 'react';
import axios from 'axios';
import SidebarSekretaris from '../components/SidebarSekretaris';

const DashboardSekretaris = () => {
  const [totalJadwal, setTotalJadwal] = useState(0);
  const [totalRenungan, setTotalRenungan] = useState(0);
  const [totalJemaat, setTotalJemaat] = useState(0);
  const [recentJemaat, setRecentJemaat] = useState([]);

  useEffect(() => {
    const API_URL = import.meta.env.VITE_API_URL;
    const token = localStorage.getItem('token');

    const fetchCountsAndRecent = async () => {
      try {
        const [jadwalRes, renunganRes, jemaatRes] = await Promise.all([
          axios.get(`${import.meta.env.VITE_API_URL}/api/jadwal`, {
            headers: { Authorization: `Bearer ${token}` }, withCredentials:true
          }),
          axios.get(`${import.meta.env.VITE_API_URL}/api/renungan`, {
            headers: { Authorization: `Bearer ${token}` }, withCredentials:true
          }),
          axios.get(`${import.meta.env.VITE_API_URL}/api/jemaat`, {
            headers: { Authorization: `Bearer ${token}` }, withCredentials:true
          }),
        ]);

        setTotalJadwal(jadwalRes.data.length);
        setTotalRenungan(renunganRes.data.length);
        setTotalJemaat(jemaatRes.data.length);

        // Ambil 5 jemaat terbaru berdasarkan createdAt
        const sorted = jemaatRes.data
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
          .slice(0, 5);

        setRecentJemaat(sorted);
      } catch (error) {
        console.error('Gagal mengambil data:', error);
      }
    };

    fetchCountsAndRecent();
  }, []);

  return (
    <div className="FlexSpace Center min-h-screen flex bg-gray-900 text-white">
    {/* Sidebar */}
    <SidebarSekretaris />
  
    {/* Main Content */}
    <div className="ml-20 flex-1 p-10">
      <h2 className="text-3xl font-bold mb-10">
        GSPDI FILADELFIA SURO
      </h2>
  
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-yellow-500 p-6 rounded-lg text-center shadow-lg">
          <h3 className="text-xl font-bold">Total Jadwal Ibadah</h3>
          <p className="text-4xl font-bold mt-2">{totalJadwal}</p>
        </div>
        <div className="bg-yellow-500 p-6 rounded-lg text-center shadow-lg">
          <h3 className="text-xl font-bold">Total Renungan</h3>
          <p className="text-4xl font-bold mt-2">{totalRenungan}</p>
        </div>
        <div className="bg-yellow-500 p-6 rounded-lg text-center shadow-lg">
          <h3 className="text-xl font-bold">Total Jemaat</h3>
          <p className="text-4xl font-bold mt-2">{totalJemaat}</p>
        </div>
      </div>
  
      {/* Data Jemaat Terbaru */}
      <div className="bg-white text-black rounded-lg p-6 shadow-lg">
        <h3 className="text-xl font-bold mb-6">Data Jemaat Terbaru</h3>
  
        {recentJemaat.length === 0 ? (
          <p className="text-center text-gray-500">
            Tidak ada data jemaat terbaru.
          </p>
        ) : (
          <div className="space-y-4">
            {recentJemaat.map((jemaat, index) => (
              <div
                key={jemaat.id}
                className="flex items-start bg-gray-100 rounded-lg p-4 shadow-sm"
              >
                {/* Nomor */}
                <div className="w-8 text-center font-semibold text-lg text-gray-800">
                  {index + 1}
                </div>
  
                {/* Foto */}
                <img
                  src={`${import.meta.env.VITE_API_URL}/${jemaat.img}`}
                  alt={jemaat.namaLengkap}
                  className="w-16 h-16 rounded-full object-cover mx-4"
                />
  
                {/* Detail */}
                <div className="space-y-1">
                  <p className="font-bold text-lg">{jemaat.namaLengkap}</p>
                  <p>No HP: {jemaat.nomorHp}</p>
                  <p>Alamat: {jemaat.alamat}</p>
                  <p>
                    Tanggal Lahir:{' '}
                    {new Date(jemaat.createdAt).toLocaleDateString('id-ID')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  </div>
  
  );
};

export default DashboardSekretaris;
