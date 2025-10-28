import React from 'react';

export default function Navbar() {
  return (
    <nav className="bg-amber-900 text-white py-4 px-6 flex justify-between items-center fixed top-0 w-full z-50 shadow">
      <h1 className="text-xl font-bold tracking-wide">MyProfile</h1>

     <ul className="hidden md:flex space-x-8 text-sm font-medium">
  <li><a href="#about" className="hover:text-gray-300 transition">About</a></li>
  <li><a href="#skills" className="hover:text-gray-300 transition">Skills</a></li>
  <li><a href="#portfolio" className="hover:text-gray-300 transition">Portofolio</a></li>
  <li><a href="#contact" className="hover:text-gray-300 transition">Contact</a></li>
</ul>

      <button className="md:hidden bg-gray-700 p-2 rounded-lg hover:bg-gray-600 transition">
        ☰
      </button>
    </nav>
  );
}
