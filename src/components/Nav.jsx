import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Nav = ({ setSelectedSite, selectedSite }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleBack = () => {
    setSelectedSite(null); // ✅ Always goes back to SiteSelector
  };

  return (
    <nav className="bg-[#1E1B18] text-[#EFE6DD] fixed w-full top-0 left-0 z-50 shadow-md nav-font">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">

          {/* ✅ Left Side (Back + Logo) */}
          <div className="flex items-center space-x-3">
            {selectedSite && ( // ✅ Show only when site is selected
              <button
                onClick={handleBack}
                className="bg-gray-700 text-white px-3 py-2 rounded-lg hover:bg-gray-800 transition"
              >
                ⬅ Back
              </button>
            )}
            <img src="/logo.png" alt="Logo" className="h-10 w-auto" />
          </div>

          {/* ✅ Right Side (Menu Links + Mobile Toggle) */}
          <div className="flex items-center space-x-6">
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="hover:text-[#D4AF37] transition">Home</a>
              <a href="#about" className="hover:text-[#D4AF37] transition">About</a>
              <a href="#services" className="hover:text-[#D4AF37] transition">Services</a>
              <a href="#contact" className="hover:text-[#D4AF37] transition">Contact</a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="focus:outline-none"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#1E1B18] px-4 pt-2 pb-4 space-y-2">
          <a href="#home" className="block hover:text-[#D4AF37] transition" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#about" className="block hover:text-[#D4AF37] transition" onClick={() => setIsOpen(false)}>About</a>
          <a href="#services" className="block hover:text-[#D4AF37] transition" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#contact" className="block hover:text-[#D4AF37] transition" onClick={() => setIsOpen(false)}>Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Nav;
