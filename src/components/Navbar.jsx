import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-white shadow-md h-20 fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="text-4xl font-bold text-blue-900">Learnify</div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center">
          <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium">Home</Link>
          <Link to="/about" className="text-gray-700 hover:text-blue-900 font-medium">About Us</Link>
          <Link to="/courses" className="text-gray-700 hover:text-blue-900 font-medium">Courses</Link>
          <Link to="/contact" className="text-gray-700 hover:text-blue-900 font-medium">Contact Us</Link>
          <div className="text-sm text-gray-500 text-right">
            <div className="font-bold text-black">Talk with us?</div>
            <div className="text-blue-900 font-bold">+92 3777338383</div>
          </div>
          <Link to = "/enroll">
          <button className="bg-blue-800 cursor-pointer text-white px-4 py-2 rounded-full hover:bg-blue-900 transition">
            Enroll Now
          </button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={toggleMenu}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-4 pb-4">
          <Link to="/" className="block py-2 text-gray-700 hover:text-blue-900">Home</Link>
          <Link to="/about" className="block py-2 text-gray-700 hover:text-blue-900">About Us</Link>
          <Link to="/courses" className="block py-2 text-gray-700 hover:text-blue-900">Courses</Link>
          <Link to="/contact" className="block py-2 text-gray-700 hover:text-blue-900">Contact Us</Link>
          <div className="py-2 text-sm">
            <div className="text-gray-600 font-semibold">Talk with us?</div>
            <div className="text-blue-600 font-bold">+92 3777338383</div>
          </div>
          <Link to = "/enroll">
          <button className="w-full mt-2  bg-blue-800 text-white px-4 py-2 rounded-full hover:bg-blue-900 transition">
            Enroll Now
          </button>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
