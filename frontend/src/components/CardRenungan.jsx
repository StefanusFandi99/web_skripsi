import { Link } from "react-router-dom";

export default function CardRenungan({ id, name, img, desc, tanggal }) {
  return (
    <div className="flex flex-col bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden w-full items-center text-center p-6">
      {/* Gambar di atas, center */}
      <img
        src={`${import.meta.env.VITE_API_URL}/${img}`}
        alt={name}
        className="w-40 h-40 rounded-2xl object-cover mb-4"
      />

      {/* Tanggal */}
      {tanggal && (
        <p className="text-xs text-gray-500 mb-1">{tanggal}</p>
      )}

      {/* Judul */}
      <h2 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
        {name}
      </h2>

      {/* Deskripsi */}
      <p className="text-sm text-gray-600 line-clamp-3 mb-4">{desc}</p>

      {/* Tombol */}
      <Link
        to={`/renungan/${id}`}
        className="inline-block w-full bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors duration-300"
      >
        Baca Selengkapnya
      </Link>
    </div>
  );
}
