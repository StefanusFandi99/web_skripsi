import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import SidebarSekretaris from '../components/SidebarSekretaris';

// =======================
// LIST JADWAL IBADAH
// =======================
const ListJadwalIbadah = () => {
  const [jadwal, setJadwal] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJadwal = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/jadwal`, {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true
        });

        let data = [];
        if (response.data.jadwal) {
          data = response.data.jadwal;
        } else if (Array.isArray(response.data)) {
          data = response.data;
        } else if (response.data.data) {
          data = response.data.data;
        }
        setJadwal(data);
      } catch (error) {
        console.error('Error fetching jadwal:', error);
        Swal.fire('Gagal!', 'Tidak dapat mengambil data jadwal.', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchJadwal();
  }, []);

  const handleDelete = async (id) => {
    Swal.fire({
      title: 'Apakah Anda yakin?',
      text: "Data jadwal ibadah ini akan dihapus permanen!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Ya, hapus!',
      cancelButtonText: 'Batal'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const token = localStorage.getItem('token');
          await axios.delete(`${import.meta.env.VITE_API_URL}/api/jadwal/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
            withCredentials: true
          });

          setJadwal(prev => prev.filter(item => item.id !== id));

          Swal.fire('Terhapus!', 'Jadwal ibadah berhasil dihapus.', 'success');
        } catch (error) {
          console.error('Error deleting jadwal:', error);
          Swal.fire('Gagal!', 'Terjadi kesalahan saat menghapus jadwal.', 'error');
        }
      }
    });
  };

  return (
    <div className="min-h-screen flex bg-gray-900 text-white">
      <SidebarSekretaris />
      <div className="ml-15 w-4/5 p-8">
        <h2 className="text-3xl font-bold mb-6 text-yellow-400">List Jadwal Ibadah</h2>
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
                  <th className="p-3">Deskripsi</th>
                  <th className="p-3">Gambar</th>
                  <th className="p-3">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {jadwal.length > 0 ? (
                  jadwal.map((item, index) => (
                    <tr key={item.id} className="border-t">
                      <td className="p-3 text-center">{index + 1}</td>
                      <td className="p-3">{item.judul}</td>
                      <td className="p-3">{new Date(item.tanggal).toLocaleDateString()}</td>
                      <td className="p-3">{item.deskripsi}</td>
                      <td className="p-3 text-center">
                        {item.image ? (
                          <img
                            src={`${import.meta.env.VITE_API_URL}/${item.image}`}
                            alt="Gambar Jadwal"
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
                          onClick={() => navigate(`/jadwal/edit/${item.id}`)}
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
                      Tidak ada jadwal ibadah
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ListJadwalIbadah;
