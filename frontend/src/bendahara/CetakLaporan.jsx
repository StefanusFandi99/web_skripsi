import React, { useEffect, useState } from 'react';
import axios from 'axios';
import SidebarBendahara from '../components/SidebarBendahara';

const CetakLaporan = () => {
  const [transaksi, setTransaksi] = useState([]);
  const [summary, setSummary] = useState({});
  const [bulan, setBulan] = useState(new Date().getMonth() + 1);
  const [tahun, setTahun] = useState(new Date().getFullYear());

  useEffect(() => {
    fetchData();
  }, [bulan, tahun]);

  const fetchData = async () => {
    const token = localStorage.getItem('token');
    try {
      const transaksiRes = await axios.get(`${import.meta.env.VITE_API_URL}/api/keuangan/laporan?bulan=${bulan}&tahun=${tahun}`, {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true
      });

      const summaryRes = await axios.get(`${import.meta.env.VITE_API_URL}/api/keuangan/summary/bulanan?bulan=${bulan}&tahun=${tahun}`, {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true
      });

      setTransaksi(transaksiRes.data);
      setSummary(summaryRes.data);
    } catch (err) {
      console.error('Gagal memuat data laporan', err);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-100 text-black font-[Poppins] print:block">
      {/* Sidebar - hanya tampil di layar, sembunyikan saat cetak */}
      <div className="no-print w-1/5 bg-yellow-500 text-white print:hidden">
        <SidebarBendahara />
      </div>

      {/* Konten Utama */}
      <div className="w-full md:w-4/5 p-8 print:w-full print:p-0 print:text-black">

        {/* Kop Surat - hanya tampil saat print */}
<div className="hidden print:flex items-center justify-between border-b-4 border-black pb-4 mb-6">
   <div className="ml-4">
    <img
      src="/gspdi.svg"   // ganti dengan path logo kamu
      alt="Logo Gereja"
      className="w-20 h-20 object-contain"
    />
  </div>
  <div className="text-center flex-1">
    <h2 className="text-lg font-bold">GEREJA SIDANG PENTAKOSTA DI INDONESIA</h2>
    <h3 className="text-md font-semibold">FILADELFIA SURO</h3>
    <p className="text-sm">Jl. Siliwangi 19 Suro, Kalibagor - Banyumas 53191</p>
  </div>
</div>


        {/* Judul */}
        <h1 className="text-3xl font-bold text-yellow-600 mb-6 text-center print:text-black">
          Laporan Keuangan Gereja
        </h1>

        {/* Filter Bulan & Tahun - disembunyikan saat cetak */}
        <div className="mb-4 flex gap-4 print:hidden">
          <select value={bulan} onChange={(e) => setBulan(Number(e.target.value))} className="p-2 border rounded">
            {[...Array(12)].map((_, i) => (
              <option key={i} value={i + 1}>{new Date(0, i).toLocaleString('id-ID', { month: 'long' })}</option>
            ))}
          </select>
          <select value={tahun} onChange={(e) => setTahun(Number(e.target.value))} className="p-2 border rounded">
            {[2024, 2025, 2026].map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>

        {/* Ringkasan */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 print:grid-cols-3">
          <div className="bg-white shadow rounded-xl p-4 text-center print:shadow-none print:bg-transparent print:p-2">
            <h3 className="text-sm font-medium text-gray-600 print:text-black">Pemasukan</h3>
            <p className="text-xl font-bold text-green-600 print:text-black">Rp {summary.totalMasuk?.toLocaleString('id-ID')}</p>
          </div>
          <div className="bg-white shadow rounded-xl p-4 text-center print:shadow-none print:bg-transparent print:p-2">
            <h3 className="text-sm font-medium text-gray-600 print:text-black">Pengeluaran</h3>
            <p className="text-xl font-bold text-red-500 print:text-black">Rp {summary.totalKeluar?.toLocaleString('id-ID')}</p>
          </div>
          <div className="bg-white shadow rounded-xl p-4 text-center print:shadow-none print:bg-transparent print:p-2">
            <h3 className="text-sm font-medium text-gray-600 print:text-black">Saldo Kas</h3>
            <p className="text-xl font-bold text-yellow-600 print:text-black">Rp {summary.totalKas?.toLocaleString('id-ID')}</p>
          </div>
        </div>

        {/* Tabel Transaksi */}
        <div className="bg-white rounded-lg shadow p-4 print:shadow-none print:bg-transparent print:p-0">
          <table className="w-full text-sm border print:border-collapse">
            <thead className="bg-yellow-500 text-white print:bg-gray-200 print:text-black">
              <tr>
                <th className="p-2 text-left border">Tanggal</th>
                <th className="p-2 text-left border">Keterangan</th>
                <th className="p-2 text-center border">Jenis</th>
                <th className="p-2 text-right border">Jumlah</th>
              </tr>
            </thead>
            <tbody>
              {transaksi.map((t) => (
                <tr key={t.id} className="border-b hover:bg-gray-50 print:hover:bg-transparent">
                  <td className="p-2 border">{new Date(t.tanggal).toLocaleDateString()}</td>
                  <td className="p-2 border">{t.keterangan}</td>
                  <td className="p-2 text-center border">{t.jenis}</td>
                  <td className="p-2 text-right border">Rp {t.jumlah.toLocaleString('id-ID')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Tanda Tangan */}
        <div className="mt-16 flex justify-end pr-10 print:mt-20">
          <div className="text-center">
            <p className="mb-16">Purwokerto, ......................</p>
            <p>Bendahara Gereja</p>
          </div>
        </div>

        {/* Tombol Cetak */}
        <div className="mt-6 text-right print:hidden">
          <button
            onClick={() => window.print()}
            className="px-4 py-2 bg-yellow-500 text-white font-semibold rounded hover:bg-yellow-600"
          >
            Cetak Laporan
          </button>
        </div>
      </div>
    </div>
  );
};

export default CetakLaporan;
