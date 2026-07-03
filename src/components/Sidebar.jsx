import React from "react";

const Sidebar = () => {
  return (
    <div className="w-72 h-screen bg-white border-r border-gray-200 flex flex-col">


      <div className="px-8 py-7 border-b border-gray-200">
        <h2 className="text-3xl font-bold text-gray-900">
          AI <span className="text-gray-600">Outreach</span>
        </h2>
      </div>

      <div className="flex-1 px-5 py-6 space-y-2">

        <button className="w-full text-left px-5 py-4 rounded-xl bg-gray-900 text-white font-medium">
          Dashboard
        </button>

        <button className="w-full text-left px-5 py-4 rounded-xl hover:bg-gray-100">
          Create Email
        </button>

        <button className="w-full text-left px-5 py-4 rounded-xl hover:bg-gray-100">
          Scheduled Emails
        </button>

        <button className="w-full text-left px-5 py-4 rounded-xl hover:bg-gray-100">
          Sent Emails
        </button>



        <button className="w-full text-left px-5 py-4 rounded-xl hover:bg-gray-100">
          Settings
        </button>

      </div>

      <div className="p-5 border-t border-gray-200">
        <button className="w-full py-3 rounded-xl bg-gray-900 text-white hover:bg-black">
          Logout
        </button>
      </div>

    </div>
  );
};

export default Sidebar;