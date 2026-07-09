import React, { useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import { FiTrash2, FiRotateCcw, FiSearch } from "react-icons/fi";

import { useTheme } from "../context/ThemeContext";

const deletedEmailsData = [
  {
    recipient: "john@startup.com",
    subject: "Product update announcement",
    deletedAt: "Today, 11:20 AM",
    size: "12 KB",
  },
  {
    recipient: "marketing@company.com",
    subject: "Monthly newsletter",
    deletedAt: "Yesterday, 4:30 PM",
    size: "18 KB",
  },
  {
    recipient: "alex@design.io",
    subject: "Design collaboration",
    deletedAt: "Jun 30, 1:15 PM",
    size: "9 KB",
  },
  {
    recipient: "support@testmail.com",
    subject: "Support request",
    deletedAt: "Jun 25, 9:40 AM",
    size: "7 KB",
  },
];

const DeletedEmails = () => {
  const { darkMode } = useTheme();

  const [search, setSearch] = useState("");

  const filteredEmails = deletedEmailsData.filter(
    (email) =>
      email.recipient.toLowerCase().includes(search.toLowerCase()) ||
      email.subject.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div
      className={`flex h-screen transition-all duration-500 ${
        darkMode
          ? "bg-[#090B12] text-white"
          : "bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-900"
      }`}
    >
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <div className="p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {/* HEADER */}

            <div className="flex justify-between items-start mb-8">
              <div className="flex items-center gap-3">
                <div
                  className={`p-3 rounded-xl ${
                    darkMode
                      ? "bg-red-500/20 text-red-300"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  <FiTrash2 size={24} />
                </div>

                <div>
                  <h1 className="text-3xl font-bold">Deleted Emails</h1>

                  <p className="text-sm text-gray-500 mt-1">
                    Manage emails that were moved to trash.
                  </p>
                </div>
              </div>

              <div
                className={`px-5 py-3 rounded-xl border ${
                  darkMode
                    ? "bg-[#11141D] border-gray-800"
                    : "bg-white border-gray-200"
                }`}
              >
                <p className="text-sm text-gray-500">Trash Items</p>

                <h2 className="text-2xl font-bold">
                  {deletedEmailsData.length}
                </h2>
              </div>
            </div>

            {/* SEARCH */}

            <div className="mb-6">
              <div
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border max-w-md ${
                  darkMode
                    ? "bg-[#11141D] border-gray-800"
                    : "bg-white border-gray-200"
                }`}
              >
                <FiSearch className="text-gray-400" />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search deleted emails..."
                  className={`bg-transparent outline-none w-full text-sm ${
                    darkMode
                      ? "text-white placeholder-gray-500"
                      : "text-gray-800"
                  }`}
                />
              </div>
            </div>

            {/* TABLE */}

            <div
              className={`rounded-2xl border overflow-hidden shadow-xl ${
                darkMode
                  ? "bg-[#11141D] border-gray-800"
                  : "bg-white border-gray-200"
              }`}
            >
              <div
                className={`grid grid-cols-5 px-6 py-4 border-b text-xs font-semibold uppercase text-gray-500 ${
                  darkMode ? "bg-[#151923] border-gray-800" : "bg-gray-50"
                }`}
              >
                <div>Recipient</div>

                <div>Subject</div>

                <div>Deleted At</div>

                <div>Size</div>

                <div>Actions</div>
              </div>

              {filteredEmails.length > 0 ? (
                filteredEmails.map((email, index) => (
                  <div
                    key={index}
                    className={`grid grid-cols-5 px-6 py-5 items-center border-b transition ${
                      darkMode
                        ? "border-gray-800 hover:bg-[#151923]"
                        : "border-gray-100 hover:bg-gray-50"
                    }`}
                  >
                    <div className="font-medium">{email.recipient}</div>

                    <div className="text-gray-500">{email.subject}</div>

                    <div className="text-gray-500 text-sm">
                      {email.deletedAt}
                    </div>

                    <div className="text-gray-500">{email.size}</div>

                    <div className="flex gap-3">
                      <button
                        className={`p-2 rounded-lg transition ${
                          darkMode
                            ? "bg-blue-500/20 text-blue-300 hover:bg-blue-500/30"
                            : "bg-blue-50 text-blue-600 hover:bg-blue-100"
                        }`}
                        title="Restore"
                      >
                        <FiRotateCcw size={17} />
                      </button>

                      <button
                        className={`p-2 rounded-lg transition ${
                          darkMode
                            ? "bg-red-500/20 text-red-300 hover:bg-red-500/30"
                            : "bg-red-50 text-red-600 hover:bg-red-100"
                        }`}
                        title="Delete permanently"
                      >
                        <FiTrash2 size={17} />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-10 text-center text-gray-500">
                  No deleted emails found
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeletedEmails;
