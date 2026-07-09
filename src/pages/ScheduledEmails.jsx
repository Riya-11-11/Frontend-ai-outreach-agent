import { useState } from "react";

import { FiSearch, FiEye, FiCalendar, FiTrash2, FiX } from "react-icons/fi";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useTheme } from "../context/ThemeContext";

export default function ScheduledEmails() {
  const { darkMode } = useTheme();

  const [tab, setTab] = useState("scheduled");
  const [search, setSearch] = useState("");

  const [selectedEmail, setSelectedEmail] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [showSchedule, setShowSchedule] = useState(false);

  const [scheduleData, setScheduleData] = useState({
    date: "",
    time: "",
  });

  const [emailList, setEmailList] = useState([
    {
      id: 1,
      name: "Sarah Chen",
      email: "sarah@acme.co",
      subject: "Partnership opportunity with Acme",
      preview: "Hi Sarah, ...",
      date: "5 Jul 2026",
      time: "22:01",
      status: "Scheduled",
    },

    {
      id: 2,
      name: "John Smith",
      email: "john@gmail.com",
      subject: "Meeting follow up",
      preview: "Hello John, thanks for connecting...",
      date: "2 Jul 2026",
      time: "15:30",
      status: "Sent",
    },

    {
      id: 3,
      name: "Emma Watson",
      email: "emma@test.com",
      subject: "Project discussion",
      preview: "Hi Emma, let's discuss project...",
      date: "1 Jul 2026",
      time: "10:00",
      status: "Deleted",
    },
  ]);

  const tabs = [
    {
      value: "scheduled",
      label: "Scheduled",
      count: emailList.filter((mail) => mail.status === "Scheduled").length,
    },

    {
      value: "sent",
      label: "Sent",
      count: emailList.filter((mail) => mail.status === "Sent").length,
    },

    {
      value: "deleted",
      label: "Deleted",
      count: emailList.filter((mail) => mail.status === "Deleted").length,
    },
  ];

  const filteredEmails = emailList.filter((mail) => {
    const tabMatch =
      tab === "scheduled"
        ? mail.status === "Scheduled"
        : tab === "sent"
          ? mail.status === "Sent"
          : mail.status === "Deleted";

    const searchMatch =
      mail.name.toLowerCase().includes(search.toLowerCase()) ||
      mail.email.toLowerCase().includes(search.toLowerCase()) ||
      mail.subject.toLowerCase().includes(search.toLowerCase());

    return tabMatch && searchMatch;
  });

  const handleDelete = (id) => {
    setEmailList((prev) =>
      prev.map((mail) =>
        mail.id === id ? { ...mail, status: "Deleted" } : mail,
      ),
    );
  };

  const handleReschedule = () => {
    if (!selectedEmail || !scheduleData.date || !scheduleData.time) return;

    setEmailList((prev) =>
      prev.map((mail) =>
        mail.id === selectedEmail.id
          ? {
              ...mail,

              date: new Date(scheduleData.date).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
              }),

              time: scheduleData.time,

              status: "Scheduled",
            }
          : mail,
      ),
    );

    setShowSchedule(false);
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

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />

        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-start">
              <div>
                <h1
                  className={`text-4xl font-bold ${
                    darkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  Scheduled Emails
                </h1>

                <p
                  className={`mt-2 ${
                    darkMode ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  Emails queued to be sent later.
                </p>
              </div>

              <p className="text-gray-400 mt-3">
                {filteredEmails.length} email
              </p>
            </div>

            <div className="flex justify-between items-center mt-8">
              <div
                className={`rounded-full border p-1 flex ${
                  darkMode
                    ? "bg-[#11141D] border-gray-800"
                    : "bg-white border-gray-200"
                }`}
              >
                {tabs.map((item) => (
                  <button
                    key={item.value}
                    onClick={() => setTab(item.value)}
                    className={`px-5 py-2 rounded-full text-sm font-medium transition ${
                      tab === item.value
                        ? darkMode
                          ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white"
                          : "bg-gray-900 text-white"
                        : darkMode
                          ? "text-gray-400"
                          : "text-gray-500"
                    }`}
                  >
                    {item.label}

                    <span
                      className={`ml-2 px-2 rounded-full ${
                        darkMode ? "bg-white/20" : "bg-gray-100"
                      }`}
                    >
                      {item.count}
                    </span>
                  </button>
                ))}
              </div>

              <div className="relative">
                <FiSearch className="absolute left-4 top-4 text-gray-400" />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by name, email or subject..."
                  className={`w-96 pl-11 pr-5 py-3 rounded-2xl border outline-none ${
                    darkMode
                      ? "bg-[#11141D] border-gray-700 text-white placeholder:text-gray-500"
                      : "bg-white border-gray-200"
                  }`}
                />
              </div>
            </div>
            <div
              className={`mt-8 rounded-3xl border shadow-xl overflow-hidden ${
                darkMode
                  ? "bg-[#11141D] border-gray-800"
                  : "bg-white border-gray-200"
              }`}
            >
              <table className="w-full">
                <thead
                  className={`border-b ${
                    darkMode ? "bg-[#151923] border-gray-800" : "bg-gray-50"
                  }`}
                >
                  <tr>
                    {[
                      "RECIPIENT",
                      "SUBJECT",
                      "SCHEDULED",
                      "STATUS",
                      "ACTIONS",
                    ].map((head) => (
                      <th
                        key={head}
                        className="text-left text-xs tracking-wider text-gray-500 px-6 py-5"
                      >
                        {head}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {filteredEmails.map((mail) => (
                    <tr
                      key={mail.id}
                      className={`border-b transition ${
                        darkMode
                          ? "border-gray-800 hover:bg-[#151923]"
                          : "hover:bg-gray-50"
                      }`}
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-4">
                          <div
                            className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold ${
                              darkMode
                                ? "bg-cyan-500/20 text-cyan-300"
                                : "bg-cyan-100 text-cyan-700"
                            }`}
                          >
                            {mail.name
                              .split(" ")
                              .map((word) => word[0])
                              .join("")}
                          </div>

                          <div>
                            <h3 className="font-semibold">{mail.name}</h3>

                            <p className="text-sm text-gray-500">
                              {mail.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-5">
                        <h3 className="font-medium">{mail.subject}</h3>

                        <p className="text-sm text-gray-500 mt-1">
                          {mail.preview}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <h3 className="font-medium">{mail.date}</h3>

                        <p className="text-sm text-gray-500">{mail.time}</p>
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ${
                            mail.status === "Deleted"
                              ? "bg-red-100 text-red-600"
                              : mail.status === "Sent"
                                ? "bg-green-100 text-green-600"
                                : darkMode
                                  ? "bg-orange-500/20 text-orange-300"
                                  : "bg-orange-100 text-orange-600"
                          }`}
                        >
                          <span className="w-2 h-2 rounded-full bg-current"></span>

                          {mail.status}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex justify-end gap-4">
                          <button
                            onClick={() => {
                              setSelectedEmail(mail);

                              setShowModal(true);
                            }}
                            className={`w-9 h-9 rounded-lg border flex items-center justify-center ${
                              darkMode
                                ? "border-gray-700 hover:bg-gray-800"
                                : "hover:bg-gray-100"
                            }`}
                          >
                            <FiEye />
                          </button>

                          <button
                            onClick={() => {
                              setSelectedEmail(mail);

                              setScheduleData({
                                date: "",
                                time: "",
                              });

                              setShowSchedule(true);
                            }}
                            className={`w-9 h-9 rounded-lg border flex items-center justify-center ${
                              darkMode
                                ? "border-gray-700 hover:bg-gray-800"
                                : "hover:bg-gray-100"
                            }`}
                          >
                            <FiCalendar />
                          </button>

                          <button
                            onClick={() => handleDelete(mail.id)}
                            className={`w-9 h-9 rounded-lg border text-red-500 flex items-center justify-center ${
                              darkMode
                                ? "border-gray-700 hover:bg-red-500/10"
                                : "hover:bg-red-50"
                            }`}
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* VIEW MODAL */}

      {showModal && selectedEmail && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div
            className={`w-[450px] rounded-3xl p-6 ${
              darkMode ? "bg-[#11141D] text-white" : "bg-white text-gray-900"
            }`}
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">Email Preview</h2>

              <button onClick={() => setShowModal(false)}>
                <FiX size={22} />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <p className="text-sm text-gray-500">Recipient</p>

                <p className="font-medium">{selectedEmail.name}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Email</p>

                <p className="font-medium">{selectedEmail.email}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Subject</p>

                <p className="font-medium">{selectedEmail.subject}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Message</p>

                <p>{selectedEmail.preview}</p>
              </div>
            </div>

            <button
              onClick={() => setShowModal(false)}
              className={`mt-6 w-full py-3 rounded-xl text-white font-medium ${
                darkMode
                  ? "bg-gradient-to-r from-indigo-500 to-purple-600"
                  : "bg-gray-900"
              }`}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* RESCHEDULE MODAL */}

      {showSchedule && selectedEmail && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div
            className={`w-[420px] rounded-3xl p-6 ${
              darkMode ? "bg-[#11141D] text-white" : "bg-white text-gray-900"
            }`}
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">Reschedule Email</h2>

              <button onClick={() => setShowSchedule(false)}>
                <FiX size={22} />
              </button>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <label className="text-sm text-gray-500">Select Date</label>

                <input
                  type="date"
                  value={scheduleData.date}
                  onChange={(e) =>
                    setScheduleData({
                      ...scheduleData,
                      date: e.target.value,
                    })
                  }
                  className={`mt-2 w-full px-4 py-3 rounded-xl border outline-none ${
                    darkMode
                      ? "bg-[#090B12] border-gray-700"
                      : "bg-white border-gray-200"
                  }`}
                />
              </div>

              <div>
                <label className="text-sm text-gray-500">Select Time</label>

                <input
                  type="time"
                  value={scheduleData.time}
                  onChange={(e) =>
                    setScheduleData({
                      ...scheduleData,
                      time: e.target.value,
                    })
                  }
                  className={`mt-2 w-full px-4 py-3 rounded-xl border outline-none ${
                    darkMode
                      ? "bg-[#090B12] border-gray-700"
                      : "bg-white border-gray-200"
                  }`}
                />
              </div>
            </div>

            <button
              onClick={handleReschedule}
              className={`mt-6 w-full py-3 rounded-xl text-white font-medium ${
                darkMode
                  ? "bg-gradient-to-r from-indigo-500 to-purple-600"
                  : "bg-gray-900"
              }`}
            >
              Schedule
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
