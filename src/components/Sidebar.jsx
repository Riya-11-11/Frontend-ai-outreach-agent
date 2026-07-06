import React from "react";
import {
  FiGrid,
  FiMail,
  FiClock,
  FiSend,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";

const Sidebar = () => {
  return (
    <div className="w-72 h-screen bg-gradient-to-b from-white via-gray-50 to-white border-r border-gray-200 flex flex-col">

      {/* BRAND */}
      <div className="px-8 py-7 border-b border-gray-200 bg-white/60 backdrop-blur">
        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900">
          Mailflow <span className="text-gray-500">AI</span>
        </h2>
        <p className="text-xs text-gray-400 mt-1">
          Smart email automation
        </p>
      </div>

      {/* NAV */}
      <div className="flex-1 px-5 py-6 space-y-2">

        <NavItem icon={<FiGrid />} label="Dashboard" active />
        <NavItem icon={<FiMail />} label="Create Email" />
        <NavItem icon={<FiClock />} label="Scheduled Emails" />
        <NavItem icon={<FiSend />} label="Sent Emails" />
        <NavItem icon={<FiSettings />} label="Settings" />

      </div>

      {/* FOOTER */}
      <div className="p-5 border-t border-gray-200 bg-white/60 backdrop-blur">

        <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition font-medium">
          <FiLogOut />
          Logout
        </button>

      </div>

    </div>
  );
};

export default Sidebar;

/* ---------- NAV ITEM ---------- */

function NavItem({ icon, label, active }) {
  return (
    <button
      className={`w-full flex items-center gap-3 px-5 py-3 rounded-xl text-sm font-medium transition
        ${
          active
            ? "bg-gray-900 text-white shadow-md scale-[1.02]"
            : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
        }`}
    >
      <span className="text-lg">{icon}</span>
      {label}

      {active && (
        <span className="ml-auto w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
      )}
    </button>
  );
}