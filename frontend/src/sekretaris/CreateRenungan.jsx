import React, { useState } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import SidebarSekretaris from '../components/SidebarSekretaris';

const TambahRenungan = () => {
  const [judul, setJudul] = useState('');
  const [tanggal, setTanggal] = useState('');
  const [isi, setIsi] = useState('');
  const [img, setImg] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Token tidak ditemukan, silakan login kembali.');
        return;
      }

      const formData = new FormData();
      formData.append('judul', judul);
      formData.append('tanggal', tanggal);
      formData.append('isi', isi);
      if (img) {
        formData.append('img', img);
      }

      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/renungan`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        }
      );

      toast.success('Renungan berhasil ditambahkan!');

      setJudul('');
      setTanggal('');
      setIsi('');
      setImg(null);
    } catch (error) {
      console.error(error);
      toast.error('Gagal menambahkan renungan.');
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-900 text-white">
      <SidebarSekretaris />

      <div className="ml-15 w-4/5 p-8">
        <h2 className="text-3xl font-bold mb-6 text-yellow-400">Tambah Renungan</h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-white p-6 rounded-lg shadow-md text-black"
        >
          <div>
            <label className="block text-sm font-semibold mb-1">Judul</label>
            <input
              type="text"
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              className="w-full px-4 py-2 border rounded"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Tanggal</label>
            <input
              type="date"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="w-full px-4 py-2 border rounded"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Isi</label>
            <textarea
              value={isi}
              onChange={(e) => setIsi(e.target.value)}
              className="w-full px-4 py-2 border rounded"
              rows={5}
              required
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Gambar Renungan</label>
            <input
              type="file"
              className="w-full px-4 py-2 border rounded"
              onChange={(e) => {
                if (e.target.files.length > 0) setImg(e.target.files[0]);
              }}
              required
            />
          </div>

          <button
            type="submit"
            className="px-6 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
          >
            Tambah Renungan
          </button>
        </form>
      </div>

      {/* Toast container */}
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
    </div>
  );
};

export default TambahRenungan;
