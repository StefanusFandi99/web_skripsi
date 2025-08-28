// components/SidebarBendahara.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Menu, X, ChevronDown, ChevronUp } from 'lucide-react';

const SidebarBendahara = () => {
  const navigate = useNavigate();
  const [dropdown, setDropdown] = useState({ pemasukanPengeluaran: false });
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = (menu) => {
    setDropdown((prev) => ({ ...prev, [menu]: !prev[menu] }));
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <>
      {/* Tombol menu hanya muncul di mobile */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 bg-yellow-500 p-2 rounded-md text-white"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed lg:static top-0 left-0 h-full lg:h-auto w-64 bg-yellow-500 p-6 flex flex-col justify-between font-[Poppins] transform transition-transform duration-300 z-40
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div>
          <h1 className="text-xl font-bold text-white mb-8">
            GSPDI Filadelfia Suro
          </h1>
          <nav className="space-y-3">
            <Link
              to="/bendahara/dashboard"
              className="block text-white hover:text-gray-100"
              onClick={() => setIsOpen(false)}
            >
              Dashboard
            </Link>

            {/* Pemasukan / Pengeluaran */}
            <div>
              <button
                onClick={() => toggleDropdown('pemasukanPengeluaran')}
                className="flex justify-between items-center text-white w-full hover:text-gray-100"
              >
                <span>Pemasukan / Pengeluaran</span>
                {dropdown.pemasukanPengeluaran ? (
                  <ChevronUp size={18} />
                ) : (
                  <ChevronDown size={18} />
                )}
              </button>
              {dropdown.pemasukanPengeluaran && (
                <div className="ml-4 space-y-2 mt-1">
                  <Link
                    to="/bendahara/tambah-pemasukan-pengeluaran"
                    className="block text-sm text-white hover:text-gray-100"
                    onClick={() => setIsOpen(false)}
                  >
                    Tambah
                  </Link>
                  <Link
                    to="/bendahara/riwayat-keuangan"
                    className="block text-sm text-white hover:text-gray-100"
                    onClick={() => setIsOpen(false)}
                  >
                    Riwayat Keuangan
                  </Link>
                  <Link
                    to="/bendahara/cetak-laporan"
                    className="block text-sm text-white hover:text-gray-100"
                    onClick={() => setIsOpen(false)}
                  >
                    Cetak Laporan
                  </Link>
                </div>
              )}
            </div>
          </nav>
        </div>

        <button
          onClick={handleLogout}
          className="text-white hover:text-gray-100 mt-6"
        >
          Logout
        </button>
      </div>
    </>
  );
};

export default SidebarBendahara;
