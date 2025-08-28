import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import SidebarSekretaris from '../components/SidebarSekretaris';

// =======================
// LIST RENUNGAN
// =======================
const ListRenungan = () => {
  const [renungan, setRenungan] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRenungan = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/renungan`, {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true
        });
        setRenungan(response.data);
      } catch (error) {
        console.error('Error fetching renungan:', error);
        toast.error('Gagal memuat data renungan.');
      } finally {
        setLoading(false);
      }
    };

    fetchRenungan();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Apakah Anda yakin ingin menghapus renungan ini?')) return;

    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/renungan/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true
      });
      setRenungan(prev => prev.filter(item => item.id !== id));
      toast.success('Renungan berhasil dihapus!');
    } catch (error) {
      console.error('Error deleting renungan:', error);
      toast.error('Gagal menghapus renungan.');
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-900 text-white">
      <SidebarSekretaris />
      <div className="ml-15 w-4/5 p-8">
        <h2 className="text-3xl font-bold mb-6 text-yellow-400">List Renungan</h2>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full bg-white text-black border rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-3">No</th>
                  <th className="p-3">Judul</th>
                  <th className="p-3">Tanggal</th>
                  <th className="p-3">Isi</th>
                  <th className="p-3">Gambar</th>
                  <th className="p-3">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {renungan.length > 0 ? (
                  renungan.map((item, index) => (
                    <tr key={item.id} className="border-t">
                      <td className="p-3 text-center">{index + 1}</td>
                      <td className="p-3">{item.judul}</td>
                      <td className="p-3">{new Date(item.tanggal).toLocaleDateString()}</td>
                      <td className="p-3">{item.isi}</td>
                      <td className="p-3 text-center">
                        {item.img ? (
                          <img
                            src={`${import.meta.env.VITE_API_URL}/${item.img}`}
                            alt="Gambar Renungan"
                            className="w-20 h-20 object-cover mx-auto"
                          />
                        ) : (
                          'No Image'
                        )}
                      </td>
                      <td className="flex flex-col justify-center space-y-2 ml-4 p-3">
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                        >
                          Hapus
                        </button>
                        <button
                          onClick={() => navigate(`/renungan/edit/${item.id}`)}
                          className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="p-4 text-center">
                      Tidak ada renungan
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Toast Container */}
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
    </div>
  );
};

// =======================
// EDIT RENUNGAN
// =======================
const EditRenungan = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [judul, setJudul] = useState('');
  const [tanggal, setTanggal] = useState('');
  const [isi, setIsi] = useState('');
  const [img, setImg] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRenungan = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/renungan`, {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true
        });
        const data = response.data.find(r => r.id === parseInt(id));
        setJudul(data.judul);
        setTanggal(new Date(data.tanggal).toISOString().substring(0, 10));
        setIsi(data.isi);
        setPreview(data.img);
      } catch (error) {
        console.error('Error fetching renungan:', error);
        toast.error('Gagal memuat data renungan.');
      } finally {
        setLoading(false);
      }
    };
    fetchRenungan();
  }, [id]);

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
      if (img) formData.append('img', img);

      await axios.put(`${import.meta.env.VITE_API_URL}/api/renungan/${id}`, formData, {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true
      });

      toast.success('Renungan berhasil diupdate!');
      setTimeout(() => navigate('/renungan/list'), 1000);
    } catch (error) {
      console.error('Error updating renungan:', error.response?.data || error.message);
      toast.error('Gagal mengupdate Renungan.');
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-900 text-white">
      <SidebarSekretaris />
      <div className="w-4/5 p-8">
        {loading ? (
          <h2 className="text-2xl font-bold mb-4">Loading Data Renungan...</h2>
        ) : (
          <>
            <h2 className="text-3xl font-bold mb-6 text-yellow-400">Edit Renungan</h2>
            <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg text-black">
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
                <label className="block text-sm font-semibold mb-1">Isi Renungan</label>
                <textarea
                  value={isi}
                  onChange={(e) => setIsi(e.target.value)}
                  className="w-full px-4 py-2 border rounded"
                  required
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Gambar</label>
                {preview && (
                  <div className="mb-2">
                    <img
                      src={preview.startsWith('http') ? preview : `${import.meta.env.VITE_API_URL}/${preview}`}
                      alt="Current"
                      className="w-32 h-32 object-cover"
                    />
                  </div>
                )}
                <input
                  type="file"
                  className="w-full px-4 py-2 border rounded"
                  onChange={(e) => {
                    if (e.target.files.length > 0) {
                      setImg(e.target.files[0]);
                      setPreview(URL.createObjectURL(e.target.files[0]));
                    }
                  }}
                />
              </div>
              <button type="submit" className="px-6 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600">
                Update Renungan
              </button>
            </form>
          </>
        )}
      </div>

      {/* Toast Container */}
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
    </div>
  );
};

export default ListRenungan;
export { EditRenungan };
