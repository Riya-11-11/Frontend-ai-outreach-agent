import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const activities = [
  {
    title: "Quick intro — Reachly AI",
    email: "sarah@acme.io",
    status: "sent",
    time: "2h",
  },
  {
    title: "Follow up on demo",
    email: "mike@northwind.com",
    status: "scheduled",
    time: "9:00",
  },
  {
    title: "Partnership opportunity",
    email: "team@lumen.co",
    status: "failed",
    time: "",
  },
  {
    title: "Checking in",
    email: "hello@fable.dev",
    status: "sent",
    time: "3d",
  },
];
const Dashboard = () => {
  const getStatusColor = (status) => {
    if (status === "sent") return "text-green-600";
    if (status === "scheduled") return "text-yellow-600";
    return "text-red-500";
  };

  const getTimeLabel = (item) => {
    if (item.status === "sent") return `${item.time} ago`;
    if (item.status === "scheduled") return `Tomorrow ${item.time}`;
    if (item.status === "failed") return `Yesterday`;
    return "";
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <div className="p-8 overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Welcome back, Alex 👋
              </h1>
              <p className="text-gray-500 text-sm">
                Here's what's happening with your outreach today.
              </p>
            </div>

            <button className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800">
              + New Email
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {[
              ["Emails Sent", "1,248"],
              ["Scheduled", "34"],
              ["Delivered", "1,182"],
              ["Drafts", "8"],
            ].map(([label, value], i) => (
              <div key={i} className="bg-white p-4 rounded-xl shadow">
                <p className="text-gray-500 text-sm">{label}</p>
                <h2 className="text-xl font-bold">{value}</h2>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white p-5 rounded-xl shadow space-y-4">
              <h2 className="font-semibold text-lg mb-2">Recent Activity</h2>

              {activities.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center border-b pb-3"
                >
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm text-gray-500">To: {item.email}</p>
                  </div>

                  <div className="text-right">
                    <p
                      className={`text-sm font-medium ${getStatusColor(item.status)}`}
                    >
                      {item.status}
                    </p>
                    <p className="text-xs text-gray-400">
                      {getTimeLabel(item)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1 bg-white p-5 rounded-xl shadow">
              <h2 className="font-semibold mb-3">Get Started</h2>

              <p className="text-sm text-gray-500 mb-4">
                Complete these steps to send your first AI outreach.
              </p>

              <ul className="space-y-2 text-sm">
                <li className="text-green-600">✔ Create your account</li>
                <li>Connect Gmail (SMTP)</li>
                <li>Write your first email</li>
                <li>Schedule the send</li>
              </ul>

              <button className="mt-5 w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-800">
                Connect Gmail
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
