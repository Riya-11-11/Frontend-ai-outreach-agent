import React from "react";

const Navbar = () => {
  return (
    <div className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8">

      {/* Search */}

      <input
        type="text"
        placeholder="Search..."
        className="w-[500px] h-12 border border-gray-300 rounded-xl px-5 outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Right */}

      <div className="flex items-center gap-6">

        <button className="text-2xl">
          🔔
        </button>

        <button className="text-2xl">
          🌙
        </button>

        <div className="w-12 h-12 rounded-full bg-gray-900 text-white flex justify-center items-center font-bold">
          R
        </div>

      </div>

    </div>
  );
};

export default Navbar;