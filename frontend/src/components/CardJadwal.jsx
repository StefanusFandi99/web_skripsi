import { Link } from "react-router-dom";

export default function CardJadwal({ id, judul, image, deskripsi }) {
  return (
    <div className="w-64 rounded-lg overflow-hidden shadow-lg bg-white">
      {image && (
        <img
          src={`${import.meta.env.VITE_API_URL}/${image}`}
          alt={judul}
          className="w-full h-40 object-cover"
        />
      )}

      <div className="p-4 space-y-2">
        <h2 className="text-lg font-semibold truncate text-black">{judul}</h2>
        <p className="text-sm text-gray-600 line-clamp-2">
          {deskripsi.length > 100 ? deskripsi.slice(0, 100) + "..." : deskripsi}
        </p>

        <Link
          to={`/jadwal/${id}`}
          className="inline-block mt-2 bg-yellow-600 hover:bg-yellow-700 text-white text-sm px-3 py-1 rounded"
        >
          Detail
        </Link>
      </div>
    </div>
  );
}
