import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-5xl mx-auto px-4 py-4 flex justify-center gap-8 md:gap-16">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `text-lg font-semibold transition duration-300 ${
              isActive ? 'text-pink-600 underline' : 'text-gray-700 hover:text-pink-500'
            }`
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/pastes"
          className={({ isActive }) =>
            `text-lg font-semibold transition duration-300 ${
              isActive ? 'text-pink-600 underline' : 'text-gray-700 hover:text-pink-500'
            }`
          }
        >
          Pastes
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
