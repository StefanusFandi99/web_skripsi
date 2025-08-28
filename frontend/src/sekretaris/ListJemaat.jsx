import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import SidebarSekretaris from '../components/SidebarSekretaris';
import Swal from 'sweetalert2';

const ListJemaat = () => {
  const [jemaatList, setJemaatList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null); 
  const navigate = useNavigate();

  useEffect(() => {
    fetchJemaat();
  }, []);

  const fetchJemaat = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/jemaat`, {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true
      });

      const data = response.data.map(j => ({
        ...j,
        statusKeanggotaan: j.statusKeanggotaan === true
      }));

      setJemaatList(data);
    } catch (error) {
      console.error('Error fetching jemaat:', error);
      Swal.fire('Gagal!', 'Tidak dapat memuat data jemaat.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (jemaatId) => {
    Swal.fire({
      title: 'Apakah Anda yakin?',
      text: 'Data jemaat ini akan dihapus permanen!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Ya, hapus!',
      cancelButtonText: 'Batal'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          setDeletingId(jemaatId);
          const token = localStorage.getItem('token');
          await axios.delete(`${import.meta.env.VITE_API_URL}/api/jemaat/${jemaatId}`, {
            headers: { Authorization: `Bearer ${token}` },
            withCredentials: true
          });

          Swal.fire('Terhapus!', 'Data jemaat berhasil dihapus.', 'success');
          fetchJemaat();
        } catch (error) {
          console.error('Error menghapus jemaat:', error);
          Swal.fire('Gagal!', 'Terjadi kesalahan saat menghapus jemaat.', 'error');
        } finally {
          setDeletingId(null);
        }
      }
    });
  };

  return (
    <div className="min-h-screen flex bg-gray-900 text-white">
      <SidebarSekretaris />
      <div className="ml-15 w-4/5 p-8 overflow-auto">
        <h2 className="text-3xl font-bold mb-6 text-yellow-400">Daftar Jemaat</h2>
        {loading ? (
          <p>Loading...</p>
        ) : jemaatList.length === 0 ? (
          <p className="text-center text-gray-300">Tidak ada data jemaat</p>
        ) : (
          <div className="space-y-4">
            {jemaatList.map((jemaat, index) => (
              <div
                key={jemaat.id}
                className="flex items-start bg-white text-black rounded-lg p-4 shadow-md"
              >
                <div className="w-8 text-center font-semibold text-lg text-gray-800">
                  {index + 1}
                </div>

                {jemaat.img ? (
                  <img
                    src={`${import.meta.env.VITE_API_URL}/${jemaat.img}`}
                    alt={jemaat.namaLengkap || 'Jemaat'}
                    className="w-16 h-16 rounded-full object-cover mx-4"
                  />
                ) : (
                  <div className="w-16 h-16 flex items-center justify-center bg-gray-300 text-gray-700 rounded-full mx-4">
                    No Image
                  </div>
                )}

                <div className="flex-1 space-y-1">
                  <p className="font-bold text-lg">{jemaat.namaLengkap}</p>
                  <p>No HP: {jemaat.nomorHp}</p>
                  <p>Alamat: {jemaat.alamat}</p>
                  <p>
                    Tanggal Lahir:{' '}
                    {jemaat.tanggalLahir
                      ? new Date(jemaat.tanggalLahir).toLocaleDateString('id-ID')
                      : '-'}
                  </p>
                  <p>
                    Status Keanggotaan:{' '}
                    {jemaat.statusKeanggotaan ? 'Aktif' : 'Tidak Aktif'}
                  </p>
                </div>

                <div className="flex flex-col justify-center space-y-2 ml-4">
                  <button
                    onClick={() => navigate(`/jemaat/edit/${jemaat.id}`)}
                    className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(jemaat.id)}
                    disabled={deletingId === jemaat.id}
                    className={`px-3 py-1 rounded text-white ${
                      deletingId === jemaat.id
                        ? 'bg-red-400 cursor-not-allowed'
                        : 'bg-red-600 hover:bg-red-700'
                    }`}
                  >
                    {deletingId === jemaat.id ? 'Menghapus...' : 'Hapus'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ListJemaat;
