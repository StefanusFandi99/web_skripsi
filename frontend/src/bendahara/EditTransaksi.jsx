import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const EditTransaksi = () => {
  const { id } = useParams(); // Ambil ID dari URL
  const navigate = useNavigate();

  const [tanggal, setTanggal] = useState('');
  const [keterangan, setKeterangan] = useState('');
  const [jumlah, setJumlah] = useState('');
  const [jenis, setJenis] = useState('');

  useEffect(() => {
    const fetchTransaksi = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/keuangan/${id}`, {
          headers: { Authorization: `Bearer ${token}` },withCredentials:true
        });

        const { tanggal, keterangan, jumlah, jenis } = response.data;
        setTanggal(tanggal.slice(0, 10)); // Format date (yyyy-mm-dd)
        setKeterangan(keterangan);
        setJumlah(jumlah);
        setJenis(jenis);
      } catch (error) {
        console.error('Gagal memuat transaksi:', error);
        toast.error('Gagal memuat data transaksi.');
      }
    };

    fetchTransaksi();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `${import.meta.env.VITE_API_URL}/api/keuangan/${id}`,
        {
          tanggal,
          keterangan,
          jumlah: parseFloat(jumlah),
          jenis,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },withCredentials:true
        }
      );

      toast.success('Transaksi berhasil diperbarui.');
      navigate('/bendahara/riwayat-keuangan');
    } catch (error) {
      console.error('Gagal update transaksi:', error);
      toast.error('Gagal memperbarui transaksi.');
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-start bg-gray-900 text-white py-10">
      <div className="w-full max-w-xl bg-white rounded-lg shadow-md p-8 text-black">
        <h2 className="text-2xl font-bold mb-6 text-yellow-600">Edit Transaksi Keuangan</h2>
        <form onSubmit={handleUpdate} className="space-y-5">
          <div>
            <label className="block text-sm font-medium">Tanggal</label>
            <input
              type="date"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="w-full mt-1 px-4 py-2 border rounded"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Keterangan</label>
            <input
              type="text"
              value={keterangan}
              onChange={(e) => setKeterangan(e.target.value)}
              className="w-full mt-1 px-4 py-2 border rounded"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Nominal</label>
            <input
              type="number"
              value={jumlah}
              onChange={(e) => setJumlah(e.target.value)}
              className="w-full mt-1 px-4 py-2 border rounded"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Jenis Transaksi</label>
            <select
              value={jenis}
              onChange={(e) => setJenis(e.target.value)}
              className="w-full mt-1 px-4 py-2 border rounded"
              required
            >
              <option value="PEMASUKAN">Pemasukan</option>
              <option value="PENGELUARAN">Pengeluaran</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-2 px-4 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded"
          >
            Update Transaksi
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditTransaksi;
