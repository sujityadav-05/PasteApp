import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="bg-gray-900 border-b border-gray-800">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo / Title */}
        <h2 className="text-xl font-semibold tracking-wide">
          Paste<span className="text-blue-500">Saver</span>
        </h2>

        {/* Nav Links */}
        <div className="flex gap-4">

          <NavLink
            to="/"
            className={({ isActive }) =>
              `px-4 py-2 rounded-lg text-sm font-medium transition 
              ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/pastes"
            className={({ isActive }) =>
              `px-4 py-2 rounded-lg text-sm font-medium transition 
              ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white"
              }`
            }
          >
            Pastes
          </NavLink>

        </div>
      </div>
    </div>
  )
}

export default Navbar
