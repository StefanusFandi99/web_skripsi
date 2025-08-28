import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import SidebarSekretaris from "../components/SidebarSekretaris";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const EditJemaat = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [namaLengkap, setNamaLengkap] = useState("");
  const [alamat, setAlamat] = useState("");
  const [tanggalLahir, setTanggalLahir] = useState("");
  const [nomorHp, setNomorHp] = useState("");
  const [statusKeanggotaan, setStatusKeanggotaan] = useState(true); // boolean
  const [img, setImg] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);

  // Ambil data jemaat berdasarkan ID
  useEffect(() => {
    const fetchJemaat = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return toast.error("Token tidak ditemukan.");

        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/jemaat/${id}`,
          { headers: { Authorization: `Bearer ${token}` }, withCredentials: true }
        );

        const data = response.data;
        setNamaLengkap(data.namaLengkap);
        setAlamat(data.alamat);
        setTanggalLahir(new Date(data.tanggalLahir).toISOString().split("T")[0]);
        setNomorHp(data.nomorHp);
        setStatusKeanggotaan(data.statusKeanggotaan === true); // pastikan boolean
        setPreview(data.img ? `${import.meta.env.VITE_API_URL}/${data.img.startsWith('/') ? data.img.slice(1) : data.img}` : null);
      } catch (error) {
        console.error("Error fetching jemaat:", error);
        toast.error("Gagal memuat data jemaat.");
      } finally {
        setLoading(false);
      }
    };

    fetchJemaat();
  }, [id]);

  const handleImageChange = (e) => {
    if (e.target.files.length > 0) {
      setImg(e.target.files[0]);
      setPreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Token tidak ditemukan.");
        return;
      }

      const formData = new FormData();
      formData.append("namaLengkap", namaLengkap);
      formData.append("alamat", alamat);
      formData.append("tanggalLahir", tanggalLahir);
      formData.append("nomorHp", nomorHp);
      formData.append("statusKeanggotaan", statusKeanggotaan); // boolean
      if (img) formData.append("img", img);

      await axios.put(
        `${import.meta.env.VITE_API_URL}/api/jemaat/${id}`,
        formData,
        { headers: { Authorization: `Bearer ${token}` }, withCredentials: true }
      );

      toast.success("Jemaat berhasil diupdate!");
      navigate("/jemaat/list");
    } catch (error) {
      console.error(
        "Error updating jemaat:",
        error.response ? error.response.data : error.message
      );
      toast.error("Gagal mengupdate jemaat.");
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        <h2 className="text-2xl font-bold text-yellow-400">Loading data jemaat...</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-gray-900 text-white">
      <SidebarSekretaris />

      <div className="ml-15 w-4/5 p-8">
        <h2 className="text-3xl font-bold mb-6 text-yellow-400">Edit Jemaat</h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-white p-6 rounded-lg text-black"
        >
          <div>
            <label className="block text-sm font-semibold mb-1">Nama Lengkap</label>
            <input
              type="text"
              value={namaLengkap}
              onChange={(e) => setNamaLengkap(e.target.value)}
              className="w-full px-4 py-2 border rounded"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Alamat</label>
            <textarea
              value={alamat}
              onChange={(e) => setAlamat(e.target.value)}
              className="w-full px-4 py-2 border rounded"
              rows={4}
              required
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Tanggal Lahir</label>
            <input
              type="date"
              value={tanggalLahir}
              onChange={(e) => setTanggalLahir(e.target.value)}
              className="w-full px-4 py-2 border rounded"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Nomor HP</label>
            <input
              type="text"
              value={nomorHp}
              onChange={(e) => setNomorHp(e.target.value)}
              className="w-full px-4 py-2 border rounded"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Status Keanggotaan</label>
            <select
              value={statusKeanggotaan ? "Aktif" : "Tidak Aktif"}
              onChange={(e) => setStatusKeanggotaan(e.target.value === "Aktif")}
              className="w-full px-4 py-2 border rounded"
            >
              <option value="Aktif">Aktif</option>
              <option value="Tidak Aktif">Tidak Aktif</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Foto Jemaat</label>
            {preview && (
              <div className="mb-2">
                <img
                  src={preview}
                  alt="Preview"
                  className="w-32 h-32 object-cover"
                />
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              className="w-full px-4 py-2 border rounded"
              onChange={handleImageChange}
            />
          </div>

          <button
            type="submit"
            className="px-6 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
          >
            Update Jemaat
          </button>
        </form>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default EditJemaat;
