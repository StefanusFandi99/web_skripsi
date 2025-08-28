import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import SidebarBendahara from '../components/SidebarBendahara';

const DashboardBendahara = () => {
  const [summary, setSummary] = useState({
    totalKas: 0,
    totalMasuk: 0,
    totalKeluar: 0,
  });

  const [riwayat, setRiwayat] = useState([]);
  const [activeTab, setActiveTab] = useState('PEMASUKAN');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');

      // Ambil summary bulanan dari backend
      const responseSummary = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/keuangan/summary/bulanan`,
        { headers: { Authorization: `Bearer ${token}` }, withCredentials: true }
      );
      setSummary({
        totalKas: responseSummary.data.totalKas,
        totalMasuk: responseSummary.data.totalMasuk,
        totalKeluar: responseSummary.data.totalKeluar,
      });

      // Ambil semua riwayat transaksi
      const responseRiwayat = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/keuangan`,
        { headers: { Authorization: `Bearer ${token}` }, withCredentials: true }
      );
      setRiwayat(responseRiwayat.data);
    } catch (error) {
      console.error('Gagal memuat data keuangan:', error);
      toast.error('Gagal memuat data keuangan.');
    }
  };

  const filteredData = riwayat.filter((item) => item.jenis === activeTab);

  return (
    <div className="min-h-screen flex font-[Poppins] bg-gray-100 text-gray-900">
      {/* Sidebar */}
      <SidebarBendahara />

      {/* Konten Utama */}
      <div className="w-4/5 p-10">
        <h2 className="text-3xl font-bold mb-8 text-yellow-600">Dashboard Bendahara</h2>

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          <div className="bg-white shadow rounded-xl p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-600">Total Kas Gereja</h3>
            <p className="text-2xl font-bold text-yellow-600">
              Rp {summary.totalKas.toLocaleString('id-ID')}
            </p>
          </div>
          <div className="bg-white shadow rounded-xl p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-600">Total Pemasukan Bulan Ini</h3>
            <p className="text-2xl font-bold text-green-600">
              Rp {summary.totalMasuk.toLocaleString('id-ID')}
            </p>
          </div>
          <div className="bg-white shadow rounded-xl p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-600">Total Pengeluaran Bulan Ini</h3>
            <p className="text-2xl font-bold text-red-600">
              Rp {summary.totalKeluar.toLocaleString('id-ID')}
            </p>
          </div>
        </div>

        {/* Tabs untuk riwayat */}
        <div className="mb-6 flex space-x-4">
          {['PEMASUKAN', 'PENGELUARAN'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded font-semibold ${
                activeTab === tab ? 'bg-yellow-500 text-white' : 'bg-gray-200 hover:bg-gray-300'
              }`}
            >
              {tab.charAt(0) + tab.slice(1).toLowerCase()}
            </button>
          ))}
        </div>

        {/* Riwayat transaksi */}
        {filteredData.length === 0 ? (
          <p className="text-gray-500">Belum ada data {activeTab.toLowerCase()}.</p>
        ) : (
          <div className="bg-white shadow rounded-xl p-6 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-yellow-500 text-white">
                  <th className="p-3 text-left">No</th>
                  <th className="p-3 text-left">Tanggal</th>
                  <th className="p-3 text-left">Keterangan</th>
                  <th className="p-3 text-right">Nominal</th>
                  <th className="p-3 text-center">Jenis</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((item, index) => (
                  <tr key={item.id} className="border-b hover:bg-gray-100">
                    <td className="p-3">{index + 1}</td>
                    <td className="p-3">{new Date(item.tanggal).toLocaleDateString('id-ID')}</td>
                    <td className="p-3">{item.keterangan}</td>
                    <td className="p-3 text-right">Rp {item.jumlah.toLocaleString('id-ID')}</td>
                    <td
                      className={`p-3 text-center font-semibold ${
                        item.jenis === 'PEMASUKAN' ? 'text-green-600' : 'text-red-500'
                      }`}
                    >
                      {item.jenis}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardBendahara;
