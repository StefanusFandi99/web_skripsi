import React, { useState } from "react"
import { BiMenuAltRight, BiX } from "react-icons/bi";
import { motion } from "framer-motion";
import { fadeIn } from "../utils/motion";
import { Link, useLocation } from "react-router-dom";
import logo from '../assets/logo.png'

const Navbar = () => {
  const [isMenuOpen, setisMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/sejarah", label: "Tentang Kami" },
    { href: "/renungan", label: "Renungan" },
    { href: "/jadwal ibadah", label: "Jadwal Ibadah" },
    { href: "/kontak", label: "Kontak" },
  ];

  return (
    <motion.nav
      variants={fadeIn('down', 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="fixed top-0 left-0 right-0 bg-white/50 backdrop-blur-sm z-50 border-b border-gray-100 shadow-sm">
      
      <div className="w-full container mx-auto flex justify-between items-center px-6 sm:px-6 lg:px-8 md:h-20 h-16">
        {/* Logo */}
        <div className="flex items-center gap-0 cursor-pointer">
          <img src={logo} alt="GSPDI Filadelfia Suro" className="h-10 w-10 object-cover"/>
        </div>

        {/* Mobile Menu icon */}
        <button className="md:hidden p-2" onClick={() => setisMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <BiX className="size-6" /> : <BiMenuAltRight className="size-6" />}
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-10">
          {navLinks.map((link, index) => (
            <Link
              key={index}
              to={link.href}
              className={`text-sm font-medium relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-amber-500 after:transition-all ${
                location.pathname === link.href
                  ? "font-extrabold text-amber-600 after:w-full"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile View */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4">
          <div className="flex flex-col items-center gap-4 py-3 px-4">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                to={link.href}
                onClick={() => setisMenuOpen(false)}
                className={`text-sm font-medium ${
                  location.pathname === link.href
                    ? "font-extrabold text-amber-600"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </motion.nav>
  );
};

export default Navbar;
