import React from "react";
import { FiSearch, FiBell, FiMoon } from "react-icons/fi";

const Navbar = () => {
  return (
    <div className="h-20 px-8 flex items-center justify-between bg-white/70 backdrop-blur border-b border-gray-200">

      {/* SEARCH */}
      <div className="relative w-[520px]">

        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

        <input
          type="text"
          placeholder="Search emails, templates, campaigns..."
          className="w-full h-12 pl-11 pr-4 rounded-xl border border-gray-200 bg-white shadow-sm
          outline-none focus:ring-2 focus:ring-gray-400 transition"
        />

      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-5">

        {/* NOTIFICATION */}
        <button className="relative p-3 rounded-xl bg-white shadow-sm hover:shadow-md transition">
          <FiBell className="text-lg text-gray-700" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
        </button>

        {/* DARK MODE */}
        <button className="p-3 rounded-xl bg-white shadow-sm hover:shadow-md transition">
          <FiMoon className="text-lg text-gray-700" />
        </button>

        {/* PROFILE */}
        <div className="flex items-center gap-3 pl-3 pr-4 py-2 rounded-xl bg-white shadow-sm hover:shadow-md transition cursor-pointer">

          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-900 to-gray-600 text-white flex items-center justify-center font-bold">
            R
          </div>

          <div className="text-sm leading-tight">
            <p className="font-semibold text-gray-800">Riya</p>
            <p className="text-gray-400 text-xs">Pro User</p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Navbar;