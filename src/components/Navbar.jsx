import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-xl md:text-2xl cursor-pointer font-bold text-black">
          <Link to="/" className="hover:opacity-80 transition">
            Vaka Teja Vardhan 
          </Link>
        </h1>

        {/* Desktop Menu (UNCHANGED) */}
        <ul className="hidden md:flex gap-8 font-medium">
          <Link to="/" className="hover:text-green-600">Home</Link>
          <Link to="/about" className="hover:text-green-600">About</Link>
          <Link to="/skills" className="hover:text-green-600">Skills</Link>
          <Link to="/projects" className="hover:text-green-600">Projects</Link>
          <Link to="/contact" className="hover:text-green-600">Contact</Link>
        </ul>

        {/* Desktop Hire Me Button (UNCHANGED) */}
        <div className="hidden md:block">
          <Link to="/contact">
            <button className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-500 transition">
              Hire Me
            </button>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden text-2xl cursor-pointer">
          {isOpen ? (
            <FaTimes onClick={() => setIsOpen(false)} />
          ) : (
            <FaBars onClick={() => setIsOpen(true)} />
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md px-6 py-6 space-y-5 text-center font-medium">
          <Link to="/" onClick={() => setIsOpen(false)} className="block hover:text-green-600">Home</Link>
          <Link to="/about" onClick={() => setIsOpen(false)} className="block hover:text-green-600">About</Link>
          <Link to="/skills" onClick={() => setIsOpen(false)} className="block hover:text-green-600">Skills</Link>
          <Link to="/projects" onClick={() => setIsOpen(false)} className="block hover:text-green-600">Projects</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="block hover:text-green-600">Contact</Link>
          <Link to="/recommendations" onClick={() => setIsOpen(false)} className="block hover:text-green-600">Recommendations</Link>

          <Link to="/contact" onClick={() => setIsOpen(false)}>
            <button className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-500 transition w-full mt-4">
              Hire Me
            </button>
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;