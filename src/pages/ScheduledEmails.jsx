import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function ScheduledEmails() {
  const emails = [
    {
      recipient: "sarah@acme.io",
      subject: "Quick intro — helping Acme personalize outreach",
      schedule: "Tomorrow, 9:00 AM",
    },
    {
      recipient: "mike@northwind.com",
      subject: "Follow up on demo",
      schedule: "Wed, Jul 8 · 10:00 AM",
    },
    {
      recipient: "team@lumen.co",
      subject: "Partnership opportunity",
      schedule: "Mon, Jul 13 · 8:30 AM",
    },
    {
      recipient: "hello@fable.dev",
      subject: "Loved your recent launch",
      schedule: "Fri, Jul 17 · 2:00 PM",
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50">

      <Sidebar />

      <div className="flex-1 flex flex-col">

        <Navbar />
        <div className="p-8 overflow-y-auto">

          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Scheduled Emails
              </h1>
              <p className="text-gray-500 mt-1">
                Emails queued and ready to send.
              </p>
            </div>

            <button className="bg-gray-900 text-white px-5 py-2 rounded-xl hover:bg-gray-800 transition">
              + New Email
            </button>
          </div>

          <div className="bg-white border rounded-2xl shadow-sm overflow-hidden">

            <div className="grid grid-cols-4 bg-gray-50 text-gray-600 text-sm font-medium px-6 py-4">
              <div>RECIPIENT</div>
              <div>SUBJECT</div>
              <div>SCHEDULED FOR</div>
              <div className="text-right">ACTIONS</div>
            </div>

            {emails.map((email, i) => (
              <div
                key={i}
                className="grid grid-cols-4 items-center px-6 py-5 border-t text-sm"
              >
                <div className="text-gray-900 font-medium">
                  {email.recipient}
                </div>

                <div className="text-gray-700">
                  {email.subject}
                </div>

                <div className="text-gray-600">
                  {email.schedule}
                </div>

                <div className="flex justify-end gap-3">
                  <button className="text-gray-500 hover:text-gray-900">
                    ✏️
                  </button>
                  <button className="text-red-500 hover:text-red-600">
                    🗑️
                  </button>
                </div>
              </div>
            ))}

          </div>
        </div>

      </div>
    </div>
  );
}