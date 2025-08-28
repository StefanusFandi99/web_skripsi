import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import SidebarSekretaris from '../components/SidebarSekretaris';
import { toast } from 'react-toastify';

const EditJadwalIbadah = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [judul, setJudul] = useState('');
  const [tanggal, setTanggal] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJadwal = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Silakan login terlebih dahulu.');
        return navigate('/login');
      }

      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/jadwal/${id}`, {
          headers: { Authorization: `Bearer ${token}` },withCredentials:true
        });

        const data = res.data;
        setJudul(data.judul);
        setTanggal(new Date(data.tanggal).toISOString().split('T')[0]);
        setDeskripsi(data.deskripsi);
        setPreview(`${import.meta.env.VITE_API_URL}/${data.image}`);
      } catch (err) {
        console.error(err);
        toast.error('Gagal memuat data jadwal');
        navigate('/jadwal/list'); // Redirect jika gagal
      } finally {
        setLoading(false);
      }
    };

    fetchJadwal();
  }, [id, navigate]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    try {
      const formData = new FormData();
      formData.append('judul', judul);
      formData.append('tanggal', tanggal);
      formData.append('deskripsi', deskripsi);
      if (image) formData.append('image', image);

      await axios.put(`${import.meta.env.VITE_API_URL}/api/jadwal/${id}`, formData, {
        headers: { Authorization: `Bearer ${token}` },withCredentials:true
      });

      toast.success('✅ Jadwal Ibadah berhasil diperbarui!');
      navigate('/jadwal/list');
    } catch (err) {
      console.error(err);
      toast.error('❌ Gagal memperbarui Jadwal Ibadah');
    }
  };

  if (loading) {
    return <div className="p-8 text-white">Memuat data...</div>;
  }

  return (
    <div className="min-h-screen flex bg-gray-900 text-white">
      <SidebarSekretaris />

      <div className="ml-15 w-4/5 p-8">
        <h2 className="text-3xl font-bold mb-6 text-yellow-400">Edit Jadwal Ibadah</h2>

        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-md text-black">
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
            <label className="block text-sm font-semibold mb-1">Deskripsi</label>
            <textarea
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
              className="w-full px-4 py-2 border rounded"
              required
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Gambar</label>
            {preview && (
              <div className="mb-2">
                <img src={preview} alt="Preview" className="w-32 h-32 object-cover" />
              </div>
            )}
            <input
              type="file"
              className="w-full px-4 py-2 border rounded"
              onChange={handleImageChange}
            />
          </div>

          <button type="submit" className="px-6 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600">
            Simpan Perubahan
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditJadwalIbadah;
