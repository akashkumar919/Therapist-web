



import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi"; // Hamburger & close icons

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Name */}
        <h1 className="text-xl font-semibold text-teal-600">
          Dr. Maya Reynolds
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-gray-700">
          <li>
            <a href="#home" className="hover:text-teal-600 transition-colors">
              Home
            </a>
          </li>
          <li>
            <a href="#services" className="hover:text-teal-600 transition-colors">
              Services
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-teal-600 transition-colors">
              About
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-teal-600 transition-colors">
              Contact
            </a>
          </li>
        </ul>

        {/* Mobile Hamburger Icon */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <HiX className="w-6 h-6 text-gray-700" />
            ) : (
              <HiMenu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <ul className="flex flex-col gap-4 px-6 py-4 text-gray-700">
            <li>
              <a
                href="#home"
                className="hover:text-teal-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#services"
                className="hover:text-teal-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="hover:text-teal-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-teal-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
