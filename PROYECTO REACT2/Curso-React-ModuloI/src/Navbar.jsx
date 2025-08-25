import React, { useState } from "react";

const Navbar = () => {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <nav className="bg-indigo-600 text-white p-4 flex items-center justify-between">
      {/* Logo */}
      <div className="text-xl font-bold">Mi App</div>

      {/* Menú en pantallas grandes */}
      <ul className="hidden sm:flex gap-x-6">
        <li>
          <a href="#inicio" className="hover:underline hover:text-gray-200">
            Inicio
          </a>
        </li>
        <li>
          <a href="#servicios" className="hover:underline hover:text-gray-200">
            Servicios
          </a>
        </li>
        <li>
          <a href="#contacto" className="hover:underline hover:text-gray-200">
            Contacto
          </a>
        </li>
      </ul>

      {/* Botón menú móvil */}
      <button
        className="sm:hidden text-2xl focus:outline-none"
        onClick={() => setMenuAbierto(!menuAbierto)}
      >
        {menuAbierto ? "✕" : "☰"}
      </button>

      {/* Menú móvil desplegable */}
      {menuAbierto && (
        <ul className="absolute top-16 left-0 w-full bg-indigo-600 text-white flex flex-col items-center gap-y-4 p-4 sm:hidden shadow-lg">
          <li>
            <a
              href="#inicio"
              className="hover:underline hover:text-gray-200"
              onClick={() => setMenuAbierto(false)}
            >
              Inicio
            </a>
          </li>
          <li>
            <a
              href="#servicios"
              className="hover:underline hover:text-gray-200"
              onClick={() => setMenuAbierto(false)}
            >
              Servicios
            </a>
          </li>
          <li>
            <a
              href="#contacto"
              className="hover:underline hover:text-gray-200"
              onClick={() => setMenuAbierto(false)}
            >
              Contacto
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;