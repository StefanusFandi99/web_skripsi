import React, { useState } from "react";
import axios from "axios";
import SidebarSekretaris from "../components/SidebarSekretaris";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const TambahJemaat = () => {
  const [namaLengkap, setNamaLengkap] = useState("");
  const [alamat, setAlamat] = useState("");
  const [tanggalLahir, setTanggalLahir] = useState("");
  const [nomorHp, setNomorHp] = useState("");
  const [statusKeanggotaan, setStatusKeanggotaan] = useState("Aktif");
  const [img, setImg] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Token tidak ditemukan, silakan login kembali.");
        return;
      }

      // Gunakan FormData untuk file upload
      const formData = new FormData();
      formData.append("namaLengkap", namaLengkap);
      formData.append("alamat", alamat);
      formData.append("tanggalLahir", tanggalLahir);
      formData.append("nomorHp", nomorHp);
      formData.append("statusKeanggotaan", statusKeanggotaan);
      if (img) formData.append("img", img);

      // Jangan set Content-Type, biarkan axios otomatis men-set boundary
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/jemaat`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        }
      );

      toast.success(" Jemaat berhasil ditambahkan!");
      // Reset form
      setNamaLengkap("");
      setAlamat("");
      setTanggalLahir("");
      setNomorHp("");
      setStatusKeanggotaan("Aktif");
      setImg(null);
      e.target.reset();

      console.log("Response:", response.data);
    } catch (error) {
      console.error(
        "Error:",
        error.response ? error.response.data : error.message
      );

      if (error.response?.data?.error === "User sudah memiliki data jemaat") {
        toast.warning("User sudah memiliki data jemaat!");
      } else {
        toast.error("❌ Gagal menambahkan jemaat. Server error!");
      }
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-900 text-white">
      <SidebarSekretaris />

      <div className="ml-15 w-4/5 p-8">
        <h2 className="text-3xl font-bold mb-6 text-yellow-400">
          Tambah Jemaat
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-white p-6 rounded-lg shadow-md text-black"
        >
          <div>
            <label className="block text-sm font-semibold mb-1">
              Nama Lengkap
            </label>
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
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">
              Tanggal Lahir
            </label>
            <input
              type="date"
              value={tanggalLahir}
              onChange={(e) => setTanggalLahir(e.target.value)}
              className="w-full px-4 py-2 border rounded"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">
              Nomor HP
            </label>
            <input
              type="text"
              value={nomorHp}
              onChange={(e) => setNomorHp(e.target.value)}
              className="w-full px-4 py-2 border rounded"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">
              Status Keanggotaan
            </label>
            <select
              value={statusKeanggotaan}
              onChange={(e) => setStatusKeanggotaan(e.target.value)}
              className="w-full px-4 py-2 border rounded"
            >
              <option value="Aktif">Aktif</option>
              <option value="Tidak Aktif">Tidak Aktif</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">
              Foto Jemaat
            </label>
            <input
              type="file"
              accept="image/*"
              className="w-full px-4 py-2 border rounded"
              onChange={(e) => {
                if (e.target.files.length > 0) {
                  setImg(e.target.files[0]);
                }
              }}
            />
          </div>

          <button
            type="submit"
            className="px-6 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
          >
            Tambah Jemaat
          </button>
        </form>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default TambahJemaat;
