import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown, ChevronUp, Menu, X } from "lucide-react";

const SidebarSekretaris = () => {
  const navigate = useNavigate();
  const [dropdown, setDropdown] = useState({
    jadwalIbadah: false,
    renungan: false,
    dataJemaat: false,
  });
  const [isOpen, setIsOpen] = useState(false); // toggle sidebar mobile

  const toggleDropdown = (menu) => {
    setDropdown((prevState) => ({
      ...prevState,
      [menu]: !prevState[menu],
    }));
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      {/* Tombol menu untuk mobile */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 bg-yellow-500 p-2 rounded-md text-white"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed lg:static top-0 left-0 h-full lg:h-auto w-64 bg-yellow-500 p-6 flex flex-col justify-between font-poppins shadow-md transform transition-transform duration-300 z-40
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div>
          <h1 className="text-xl font-bold text-white mb-8 tracking-wide">
            <Link to="/sekretaris/dashboard" onClick={() => setIsOpen(false)}>
              Dashboard Sekretaris
            </Link>
          </h1>

          <nav className="space-y-4">
            {/* Jadwal Ibadah */}
            <div>
              <button
                onClick={() => toggleDropdown("jadwalIbadah")}
                className="flex justify-between items-center w-full text-white font-medium hover:text-gray-800 transition duration-150"
              >
                Jadwal Ibadah
                {dropdown.jadwalIbadah ? (
                  <ChevronUp size={18} />
                ) : (
                  <ChevronDown size={18} />
                )}
              </button>
              {dropdown.jadwalIbadah && (
                <div className="ml-4 mt-2 space-y-2 text-sm text-white">
                  <Link
                    to="/jadwal/tambah"
                    className="block hover:text-gray-800"
                    onClick={() => setIsOpen(false)}
                  >
                    Tambah Jadwal
                  </Link>
                  <Link
                    to="/jadwal/list"
                    className="block hover:text-gray-800"
                    onClick={() => setIsOpen(false)}
                  >
                    List Jadwal
                  </Link>
                </div>
              )}
            </div>

            {/* Renungan */}
            <div>
              <button
                onClick={() => toggleDropdown("renungan")}
                className="flex justify-between items-center w-full text-white font-medium hover:text-gray-800 transition duration-150"
              >
                Renungan
                {dropdown.renungan ? (
                  <ChevronUp size={18} />
                ) : (
                  <ChevronDown size={18} />
                )}
              </button>
              {dropdown.renungan && (
                <div className="ml-4 mt-2 space-y-2 text-sm text-white">
                  <Link
                    to="/renungan/tambah"
                    className="block hover:text-gray-800"
                    onClick={() => setIsOpen(false)}
                  >
                    Tambah Renungan
                  </Link>
                  <Link
                    to="/renungan/list"
                    className="block hover:text-gray-800"
                    onClick={() => setIsOpen(false)}
                  >
                    List Renungan
                  </Link>
                </div>
              )}
            </div>

            {/* Data Jemaat */}
            <div>
              <button
                onClick={() => toggleDropdown("dataJemaat")}
                className="flex justify-between items-center w-full text-white font-medium hover:text-gray-800 transition duration-150"
              >
                Data Jemaat
                {dropdown.dataJemaat ? (
                  <ChevronUp size={18} />
                ) : (
                  <ChevronDown size={18} />
                )}
              </button>
              {dropdown.dataJemaat && (
                <div className="ml-4 mt-2 space-y-2 text-sm text-white">
                  <Link
                    to="/jemaat/tambah"
                    className="block hover:text-gray-800"
                    onClick={() => setIsOpen(false)}
                  >
                    Tambah Data
                  </Link>
                  <Link
                    to="/jemaat/list"
                    className="block hover:text-gray-800"
                    onClick={() => setIsOpen(false)}
                  >
                    List Data
                  </Link>
                </div>
              )}
            </div>
          </nav>
        </div>

        <button
          onClick={handleLogout}
          className="text-white font-medium hover:text-gray-800 transition duration-150 mt-6"
        >
          Logout
        </button>
      </div>
    </>
  );
};

export default SidebarSekretaris;
