import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

//dummy data for sent emails
const emailsData = [
  {
    recipient: "sarah@acme.io",
    subject: "Quick intro — Reachly AI",
    status: "Sent",
    time: "Today, 9:02 AM",
  },
  {
    recipient: "mike@northwind.com",
    subject: "Follow up on demo",
    status: "Sent",
    time: "Yesterday, 10:01 AM",
  },
  {
    recipient: "team@lumen.co",
    subject: "Partnership opportunity",
    status: "Failed",
    time: "Yesterday, 8:30 AM",
  },
  {
    recipient: "hello@fable.dev",
    subject: "Checking in",
    status: "Sent",
    time: "Jun 28, 2:15 PM",
  },
  {
    recipient: "invalid@address",
    subject: "Loved your recent post",
    status: "Failed",
    time: "Jun 27, 11:00 AM",
  },
  {
    recipient: "jamie@basecamp.co",
    subject: "Quick question about hiring",
    status: "Sent",
    time: "Jun 25, 9:00 AM",
  },
];

const SentEmails = () => {
  const [tab, setTab] = useState("All");

  const filteredEmails =
    tab === "All"
      ? emailsData
      : emailsData.filter((item) => item.status === tab);

  const getStatusStyle = (status) => {
    if (status === "Sent")
      return "bg-green-100 text-green-700 border-green-200";
    if (status === "Failed") return "bg-red-100 text-red-600 border-red-200";
    return "";
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <div className="p-8 overflow-y-auto">
          <div className="p-8 bg-gray-50 min-h-screen">
  
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Sent Emails
                </h1>
                <p className="text-gray-500 text-sm mt-1">
                  See what's been delivered and what needs attention.
                </p>
              </div>

              <button className="flex items-center gap-2 px-4 py-2 border rounded-lg bg-white hover:bg-gray-100">
                🔄 Refresh
              </button>
            </div>

            <div className="flex items-center justify-between mb-6">
              <div className="flex gap-2 bg-gray-100 p-1 rounded-lg w-fit">
                {["All", "Sent", "Failed"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`px-4 py-1 rounded-md text-sm transition ${
                      tab === t ? "bg-white shadow text-black" : "text-gray-500"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow border overflow-hidden">

              <div className="grid grid-cols-4 text-xs font-semibold text-gray-500 uppercase p-4 border-b">
                <div>Recipient</div>
                <div>Subject</div>
                <div>Status</div>
                <div>Time</div>
              </div>

              {filteredEmails.map((email, index) => (
                <div
                  key={index}
                  className="grid grid-cols-4 p-4 items-center hover:bg-gray-50 border-b last:border-none"
                >
                  <div className="font-medium text-gray-900">
                    {email.recipient}
                  </div>

                  <div className="text-gray-700">{email.subject}</div>

                  <div>
                    <span
                      className={`px-3 py-1 text-xs rounded-full border ${getStatusStyle(
                        email.status,
                      )}`}
                    >
                      {email.status}
                    </span>
                  </div>

                  <div className="text-gray-500 text-sm">{email.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SentEmails;
