import React, { useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import { FiRefreshCw, FiMail, FiCheckCircle, FiXCircle } from "react-icons/fi";

import { useTheme } from "../context/ThemeContext";

const initialEmails = [
  {
    id: 1,
    recipient: "sarah@acme.io",
    subject: "Quick intro — Reachly AI",
    status: "Sent",
    time: "Today, 9:02 AM",
  },
  {
    id: 2,
    recipient: "mike@northwind.com",
    subject: "Follow up on demo",
    status: "Sent",
    time: "Yesterday, 10:01 AM",
  },
  {
    id: 3,
    recipient: "team@lumen.co",
    subject: "Partnership opportunity",
    status: "Failed",
    time: "Yesterday, 8:30 AM",
  },
  {
    id: 4,
    recipient: "hello@fable.dev",
    subject: "Checking in",
    status: "Sent",
    time: "Jun 28, 2:15 PM",
  },
  {
    id: 5,
    recipient: "invalid@address",
    subject: "Loved your recent post",
    status: "Failed",
    time: "Jun 27, 11:00 AM",
  },
  {
    id: 6,
    recipient: "jamie@basecamp.co",
    subject: "Quick question about hiring",
    status: "Sent",
    time: "Jun 25, 9:00 AM",
  },
];

const SentEmails = () => {
  const { darkMode } = useTheme();

  const [emails, setEmails] = useState(initialEmails);

  const [tab, setTab] = useState("All");

  const filteredEmails =
    tab === "All" ? emails : emails.filter((item) => item.status === tab);

  const sentCount = emails.filter((item) => item.status === "Sent").length;

  const failedCount = emails.filter((item) => item.status === "Failed").length;

  const refreshEmails = () => {
    const updatedEmails = emails.map((item) => ({
      ...item,

      time: "Just now",
    }));

    setEmails(updatedEmails);
  };

  const getStatusStyle = (status) => {
    return status === "Sent"
      ? darkMode
        ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
        : "bg-emerald-50 text-emerald-700 border-emerald-200"
      : darkMode
        ? "bg-red-500/20 text-red-300 border-red-500/30"
        : "bg-red-50 text-red-600 border-red-200";
  };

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
            <div className="flex justify-between items-start mb-8">
              <div className="flex items-center gap-3">
                <div
                  className={`p-3 rounded-xl ${
                    darkMode
                      ? "bg-blue-500/20 text-blue-300"
                      : "bg-blue-100 text-blue-600"
                  }`}
                >
                  <FiMail size={24} />
                </div>

                <div>
                  <h1 className="text-3xl font-bold">Sent Emails</h1>

                  <p className="text-gray-500 text-sm mt-1">
                    Track delivered emails and monitor failed attempts.
                  </p>
                </div>
              </div>

              <button
                onClick={refreshEmails}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border transition ${
                  darkMode
                    ? "bg-[#11141D] border-gray-700 text-gray-300 hover:bg-gray-800"
                    : "bg-white border-gray-200 text-gray-700 hover:bg-gray-100"
                }`}
              >
                <FiRefreshCw size={16} />
                Refresh
              </button>
            </div>

            <div className="grid grid-cols-3 gap-5 mb-8">
              <div
                className={`border rounded-2xl p-5 shadow-sm ${
                  darkMode ? "bg-[#11141D] border-gray-800" : "bg-white"
                }`}
              >
                <p className="text-sm text-gray-500">Total Emails</p>

                <h2 className="text-3xl font-bold mt-2">{emails.length}</h2>
              </div>

              <div
                className={`border rounded-2xl p-5 shadow-sm ${
                  darkMode ? "bg-[#11141D] border-gray-800" : "bg-white"
                }`}
              >
                <div className="flex justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Successfully Sent</p>

                    <h2 className="text-3xl font-bold mt-2 text-emerald-500">
                      {sentCount}
                    </h2>
                  </div>

                  <FiCheckCircle size={28} className="text-emerald-500" />
                </div>
              </div>

              <div
                className={`border rounded-2xl p-5 shadow-sm ${
                  darkMode ? "bg-[#11141D] border-gray-800" : "bg-white"
                }`}
              >
                <div className="flex justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Failed</p>

                    <h2 className="text-3xl font-bold mt-2 text-red-500">
                      {failedCount}
                    </h2>
                  </div>

                  <FiXCircle size={28} className="text-red-500" />
                </div>
              </div>
            </div>

            <div className="flex gap-2 mb-5">
              {["All", "Sent", "Failed"].map((item) => (
                <button
                  key={item}
                  onClick={() => setTab(item)}
                  className={`px-5 py-2 rounded-xl text-sm font-medium transition ${
                    tab === item
                      ? darkMode
                        ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white"
                        : "bg-gray-900 text-white"
                      : darkMode
                        ? "text-gray-400 hover:text-white"
                        : "text-gray-500 hover:text-gray-900"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div
              className={`rounded-2xl border overflow-hidden shadow-xl ${
                darkMode
                  ? "bg-[#11141D] border-gray-800"
                  : "bg-white border-gray-200"
              }`}
            >
              <div
                className={`grid grid-cols-4 px-6 py-4 border-b text-xs font-semibold uppercase text-gray-500 ${
                  darkMode ? "bg-[#151923] border-gray-800" : "bg-gray-50"
                }`}
              >
                <div>Recipient</div>
                <div>Subject</div>
                <div>Status</div>
                <div>Time</div>
              </div>

              {filteredEmails.length > 0 ? (
                filteredEmails.map((email) => (
                  <div
                    key={email.id}
                    className={`grid grid-cols-4 px-6 py-5 items-center border-b transition ${
                      darkMode
                        ? "border-gray-800 hover:bg-[#151923]"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    <div className="font-medium">{email.recipient}</div>

                    <div className="text-gray-500">{email.subject}</div>

                    <div>
                      <span
                        className={`px-3 py-1 rounded-full border text-xs font-medium ${getStatusStyle(email.status)}`}
                      >
                        {email.status}
                      </span>
                    </div>

                    <div className="text-gray-500 text-sm">{email.time}</div>
                  </div>
                ))
              ) : (
                <div className="p-10 text-center text-gray-500">
                  No emails found
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SentEmails;
