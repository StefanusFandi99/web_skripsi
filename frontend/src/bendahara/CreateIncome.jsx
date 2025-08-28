import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import SidebarBendahara from '../components/SidebarBendahara';

const CreateIncome = () => {
  const [tanggal, setTanggal] = useState('');
  const [keterangan, setKeterangan] = useState('');
  const [nominal, setNominal] = useState('');
  const [jenis, setJenis] = useState('PEMASUKAN'); // Default PEMASUKAN

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Token tidak ditemukan. Silakan login ulang.');
        return;
      }

      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/keuangan`,
        {
          tanggal,
          keterangan,
          jumlah: parseFloat(nominal), // ✅ Pastikan jumlah berupa number
          jenis,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials:true
        }
      );

      toast.success('Transaksi berhasil ditambahkan!');
      // Reset form
      setTanggal('');
      setKeterangan('');
      setNominal('');
      setJenis('PEMASUKAN');
    } catch (error) {
      console.error('Error:', error);
      toast.error('Gagal menambahkan transaksi.');
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-100 text-gray-900">
      {/* Sidebar */}
      <SidebarBendahara />

      {/* Form Content */}
      <div className="w-4/5 p-10">
        <div className="max-w-xl bg-white rounded-lg shadow-md p-8 mx-auto">
          <h2 className="text-2xl font-bold mb-6 text-yellow-600">Tambah Transaksi Keuangan</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium">Tanggal</label>
              <input
                type="date"
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
                className="w-full mt-1 px-4 py-2 border rounded focus:ring-2 focus:ring-yellow-400"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Keterangan</label>
              <input
                type="text"
                value={keterangan}
                onChange={(e) => setKeterangan(e.target.value)}
                className="w-full mt-1 px-4 py-2 border rounded focus:ring-2 focus:ring-yellow-400"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Nominal (Rp)</label>
              <input
                type="number"
                min="0"
                value={nominal}
                onChange={(e) => setNominal(e.target.value)}
                className="w-full mt-1 px-4 py-2 border rounded focus:ring-2 focus:ring-yellow-400"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Jenis Transaksi</label>
              <select
                value={jenis}
                onChange={(e) => setJenis(e.target.value)}
                className="w-full mt-1 px-4 py-2 border rounded focus:ring-2 focus:ring-yellow-400"
                required
              >
                <option value="PEMASUKAN">Pemasukan</option>
                <option value="PENGELUARAN">Pengeluaran</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full py-2 px-4 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded shadow"
            >
              Tambah Transaksi
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateIncome;
