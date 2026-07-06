import {
  FiBell,
  FiPlus,
  FiSend,
  FiTrash2,
  FiClock,
} from "react-icons/fi";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function App() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">

      <Sidebar />

      <div className="flex-1 flex flex-col">

        <Navbar />

        <main className="flex-1 p-8 overflow-y-auto">

          {/* HEADER */}
          <div className="flex items-start justify-between mb-8">

            <div>
              <p className="text-sm text-gray-500">Good Afternoon 👋</p>

              <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 mt-1">
                User{" "}
                <span className="text-green-500 text-sm font-medium">
                  ● Online
                </span>
              </h1>

              <p className="text-gray-500 mt-2">
                Your AI outreach workspace is ready.
              </p>
            </div>

            <div className="flex items-center gap-3">

              <button className="px-4 py-2 bg-white/70 backdrop-blur border rounded-xl text-sm shadow-sm hover:shadow-md transition">
                Last synced 2 min ago
              </button>

              <button className="relative p-3 bg-white rounded-xl shadow hover:shadow-md transition">
                <FiBell className="text-lg" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              <button className="flex items-center gap-2 bg-gradient-to-r from-gray-900 to-gray-700 text-white px-5 py-2.5 rounded-xl hover:scale-[1.03] transition shadow-md">
                <FiPlus />
                Create Email
              </button>

            </div>

          </div>

          {/* TOP CARDS */}
          <div className="grid grid-cols-3 gap-5">

            <Card title="New Email" desc="Generate AI-powered outreach instantly" />
            <Card title="Scheduled" desc="Emails waiting to be sent" />
            <Card title="Sent Emails" desc="Delivered successfully" />

          </div>

          {/* STATS */}
          <div className="grid grid-cols-4 gap-5 mt-6">

            <StatCard title="Emails Generated" value="4" change="+12% this week" color="green" />
            <StatCard title="Emails Sent" value="2" change="+8% this week" color="green" />
            <StatCard title="Scheduled" value="1" change="+3 today" color="blue" />
            <StatCard title="Deleted" value="1" change="-2% today" color="red" />

          </div>

          {/* BOTTOM SECTION */}
          <div className="grid grid-cols-2 gap-6 mt-8">

            {/* RECENT ACTIVITY */}
            <div className="bg-white/80 backdrop-blur rounded-3xl shadow-lg border p-6">

              <h2 className="font-bold text-lg mb-5">Recent Activity</h2>

              <Activity title="Partnership opportunity with A..." status="Scheduled" icon={<FiClock />} type="scheduled" />
              <Activity title="Following up on our conversation" status="Sent" icon={<FiSend />} type="sent" />
              <Activity title="Quick intro from MailFlow" status="Sent" icon={<FiSend />} type="sent" />
              <Activity title="Removed outreach" status="Deleted" icon={<FiTrash2 />} type="deleted" />

            </div>

            {/* UPCOMING */}
            <div className="bg-white/80 backdrop-blur rounded-3xl shadow-lg border p-6">

              <h2 className="font-bold text-lg mb-5">
                Upcoming Scheduled Emails
              </h2>

              <div className="text-xs text-gray-400 flex justify-between border-b pb-2">
                <span>Recipient</span>
                <span>Subject</span>
                <span>Date</span>
                <span>Status</span>
              </div>

              <div className="flex justify-between text-sm mt-4 py-3 hover:bg-gray-50 rounded-xl px-2 transition">

                <span>Sarah Chen</span>
                <span>Partnership opportunity...</span>
                <span>5 Jul, 22:01</span>
                <span className="text-yellow-600 font-medium bg-yellow-50 px-2 py-1 rounded-full text-xs">
                  Scheduled
                </span>

              </div>

            </div>

          </div>

        </main>
      </div>
    </div>
  );
}

/* ---------- COMPONENTS ---------- */

function Card({ title, desc }) {
  return (
    <div className="bg-white/80 backdrop-blur border p-6 rounded-3xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300">
      <h3 className="font-semibold text-gray-900">{title}</h3>
      <p className="text-sm text-gray-500 mt-2">{desc}</p>
    </div>
  );
}

function StatCard({ title, value, change, color }) {
  const colors = {
    green: "text-green-500 bg-green-50",
    red: "text-red-500 bg-red-50",
    blue: "text-blue-500 bg-blue-50",
  };

  return (
    <div className="bg-white/80 backdrop-blur border p-5 rounded-3xl shadow-sm hover:shadow-md transition">
      <p className="text-sm text-gray-500">{title}</p>
      <h2 className="text-3xl font-bold mt-2">{value}</h2>

      <p className={`text-xs mt-3 inline-block px-2 py-1 rounded-full ${colors[color]}`}>
        {change}
      </p>
    </div>
  );
}

function Activity({ title, status, icon, type }) {
  const statusColor = {
    sent: "bg-green-50 text-green-600",
    scheduled: "bg-yellow-50 text-yellow-600",
    deleted: "bg-red-50 text-red-600",
  };

  return (
    <div className="flex items-center justify-between py-3 border-b last:border-none hover:bg-gray-50 px-2 rounded-xl transition">

      <div className="flex items-center gap-3 text-sm text-gray-700">
        <span className="text-gray-500">{icon}</span>
        {title}
      </div>

      <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusColor[type]}`}>
        {status}
      </span>

    </div>
  );
}