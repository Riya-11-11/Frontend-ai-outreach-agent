import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useTheme } from "../context/ThemeContext";

import {
  FiCalendar,
  FiSend,
  FiMessageSquare,
  FiCopy,
  FiCheckCircle,
  FiX,
} from "react-icons/fi";

import { HiSparkles } from "react-icons/hi2";

export default function createEmail() {
  const { darkMode } = useTheme();

  const selectFields = [
    {
      name: "purpose",
      label: "Purpose",
      options: [
        "Cold Outreach",
        "Networking",
        "Follow-Up",
        "Job-Application",
        "Partnership",
        "Thank You",
      ],
    },

    {
      name: "tone",
      label: "Tone",
      options: ["Professional", "Friendly", "Formal", "Casual", "Persuasive"],
    },

    {
      name: "length",
      label: "Length",
      options: ["Short", "Medium", "Long"],
    },
  ];

  const inputFields = [
    {
      name: "sender",
      placeholder: "Sender Name",
    },
    {
      name: "recipient",
      placeholder: "Recipient Name",
    },
    {
      name: "email",
      placeholder: "Email",
    },
    {
      name: "company",
      placeholder: "Company",
    },
  ];

  const [formData, setFormData] = useState({
    purpose: "Cold Outreach",
    tone: "Professional",
    length: "Medium",
    sender: "Google User",
    recipient: "",
    email: "sarah@acme.co",
    company: "Acme Inc.",
    context: "",
  });

  const [loading, setLoading] = useState(false);

  const [generatedEmail, setGeneratedEmail] = useState("");
  const [draftSaved, setDraftSaved] = useState(false);

  const [notification, setNotification] = useState("");

  const [scheduleData, setScheduleData] = useState({
    date: "",
    time: "",
  });

  const [showScheduleModal, setShowScheduleModal] = useState(false);

  // HANDLE INPUT CHANGE
  const handleChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // GENERATE EMAIL
  const handleGenerate = async () => {
    setLoading(true);

    try {
      const emailContent = `
Hi ${formData.recipient || "there"},
I hope you're doing well.
I came across ${formData.company} and wanted to connect.
${formData.context || "I would love to explore possible collaboration opportunities with you."}
Looking forward to hearing from you.
Best Regards,
${formData.sender}
`;

      setGeneratedEmail(emailContent);
    } finally {
      setLoading(false);
    }
  };

  // SAVE DRAFT
  const saveDraft = () => {
    const drafts = JSON.parse(localStorage.getItem("drafts")) || [];

    const newDraft = {
      id: Date.now(),
      formData,
      generatedEmail,
      createdAt: new Date().toLocaleString(),
    };

    drafts.unshift(newDraft);

    localStorage.setItem("drafts", JSON.stringify(drafts));

    setDraftSaved(true);

    setNotification("Draft saved successfully");

    setTimeout(() => {
      setDraftSaved(false);
      setNotification("");
    }, 3000);
  };


  //SCHEDULE
  const scheduleEmail = () => {
    const scheduledEmails =
      JSON.parse(localStorage.getItem("scheduledEmails")) || [];

    const scheduledEmail = {
      id: Date.now(),
      name: formData.recipient,
      email: formData.email,
      subject: `${formData.purpose} Email`,
      preview: generatedEmail.slice(0, 40) || "Email preview...",
      date: new Date(scheduleData.date).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      time: scheduleData.time,
      status: "Scheduled",
      formData,
      generatedEmail,
    };

    scheduledEmails.unshift(scheduledEmail);

    localStorage.setItem("scheduledEmails", JSON.stringify(scheduledEmails));

    setNotification("Email scheduled successfully");

    setTimeout(() => {
      setNotification("");
    }, 3000);
  };

  // COPY EMAIL
  const copyEmail = () => {
    navigator.clipboard.writeText(generatedEmail);

    setNotification("Email copied");

    setTimeout(() => {
      setNotification("");
    }, 2000);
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

        <main className="flex-1 overflow-y-auto p-6">
          {notification && (
            <div
              className={`mb-5 px-5 py-3 rounded-xl w-fit flex items-center gap-2 ${
                darkMode
                  ? "bg-green-500/20 text-green-300"
                  : "bg-green-100 text-green-700"
              }`}
            >
              <FiCheckCircle />
              {notification}
            </div>
          )}
          <div
            className={`h-full flex rounded-3xl overflow-hidden shadow-2xl border backdrop-blur-xl ${
              darkMode
                ? "bg-[#11141D] border-gray-800"
                : "bg-white/70 border-gray-200"
            }`}
          >
            {/* LEFT SECTION */}
            <div
              className={`w-1/2 p-10 overflow-y-auto ${
                darkMode ? "bg-[#11141D]" : "bg-white/70"
              }`}
            >
              <h1
                className={`text-4xl font-extrabold ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                AI Email Builder
              </h1>

              <p
                className={`mt-2 mb-8 ${
                  darkMode ? "text-gray-400" : "text-gray-500"
                }`}
              >
                Create personalized emails with AI in seconds.
              </p>

              {/* SELECT FIELDS */}
              <div className="grid grid-cols-3 gap-4">
                {selectFields.map((field) => (
                  <div key={field.name} className="flex flex-col gap-2">
                    <label
                      className={`text-sm font-medium ${
                        darkMode ? "text-gray-300" : "text-gray-700"
                      }`}
                    >
                      {field.label}
                    </label>

                    <select
                      value={formData[field.name]}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      className={`p-3.5 rounded-xl border outline-none transition-all duration-300 cursor-pointer appearance-none shadow-sm ${
                        darkMode
                          ? `
              bg-[#090B12]
              border-gray-700
              text-white
              hover:border-indigo-500
              focus:border-indigo-500
              focus:ring-2
              focus:ring-indigo-500/30
            `
                          : `
              bg-white
              border-gray-200
              text-gray-900
              hover:border-gray-400
              focus:border-gray-900
              focus:ring-2
              focus:ring-gray-900/10
            `
                      }`}
                    >
                      {field.options.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>

              {/* INPUT FIELDS */}

              <div className="grid grid-cols-2 gap-4 mt-6">
                {inputFields.map((field) => (
                  <input
                    key={field.name}
                    value={formData[field.name]}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    placeholder={field.placeholder}
                    className={`p-3 rounded-xl border outline-none transition ${
                      darkMode
                        ? "bg-[#090B12] border-gray-700 text-white placeholder:text-gray-500"
                        : "bg-white border-gray-200"
                    }`}
                  />
                ))}
              </div>

              <textarea
                rows={6}
                value={formData.context}
                onChange={(e) => handleChange("context", e.target.value)}
                placeholder="Write context for AI..."
                className={`w-full mt-6 p-4 rounded-xl border outline-none ${
                  darkMode
                    ? "bg-[#090B12] border-gray-700 text-white placeholder:text-gray-500"
                    : "bg-white border-gray-200"
                }`}
              />

              <button
                onClick={handleGenerate}
                disabled={loading}
                className={`mt-6 w-full py-4 rounded-xl flex items-center justify-center gap-2 text-white transition hover:scale-[1.02] shadow-lg ${
                  darkMode
                    ? "bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 shadow-purple-500/30"
                    : "bg-gray-900 hover:bg-black"
                }`}
              >
                <HiSparkles />

                {loading ? "Generating..." : "Generate Email"}
              </button>
            </div>

            {/* RIGHT SECTION */}
            <div
              className={`w-1/2 flex flex-col ${
                darkMode ? "bg-[#090B12]" : "bg-gray-50"
              }`}
            >
              {/* HEADER */}
              <div
                className={`border-b px-8 py-5 flex justify-between items-center ${
                  darkMode ? "border-gray-800 bg-[#11141D]" : "bg-white"
                }`}
              >
                <div>
                  <h2 className="text-xl font-bold">Email Preview</h2>

                  <p className="text-gray-500 text-sm">AI generated draft</p>
                </div>

                <button
                  className={`px-4 py-2 rounded-xl border ${
                    darkMode
                      ? "border-gray-700 hover:bg-gray-800"
                      : "border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  Regenerate
                </button>
              </div>

              {/* EMAIL PREVIEW */}

              <div className="flex-1 p-8 overflow-y-auto">
                <div
                  className={`rounded-2xl shadow-lg p-6 space-y-5 border ${
                    darkMode
                      ? "bg-[#11141D] border-gray-800"
                      : "bg-white border-gray-200"
                  }`}
                >
                  {generatedEmail ? (
                    <>
                      <div className="flex justify-end">
                        <button
                          onClick={copyEmail}
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${
                            darkMode
                              ? "border-gray-700 hover:bg-gray-800"
                              : "border-gray-200 hover:bg-gray-100"
                          }`}
                        >
                          <FiCopy />
                          Copy
                        </button>
                      </div>

                      <p className="whitespace-pre-line">{generatedEmail}</p>
                    </>
                  ) : (
                    <>
                      <p>Hi {formData.recipient || "Sarah"},</p>

                      <p
                        className={
                          darkMode
                            ? "text-gray-300 leading-relaxed"
                            : "text-gray-700 leading-relaxed"
                        }
                      >
                        I hope you're doing well. I came across{" "}
                        {formData.company} and was really impressed with your
                        work.
                      </p>

                      <p
                        className={
                          darkMode
                            ? "text-gray-300 leading-relaxed"
                            : "text-gray-700 leading-relaxed"
                        }
                      >
                        {formData.context ||
                          "I'd love to connect and explore possible collaboration opportunities."}
                      </p>

                      <p>Looking forward to hearing from you.</p>

                      <p className="font-semibold pt-3">
                        Best regards,
                        <br />
                        {formData.sender}
                      </p>
                    </>
                  )}
                </div>
              </div>

              {/* FOOTER */}

              <div
                className={`border-t px-8 py-5 flex justify-between ${
                  darkMode ? "bg-[#11141D] border-gray-800" : "bg-white"
                }`}
              >
                <button
                  onClick={saveDraft}
                  className={`px-4 py-2 rounded-xl border flex items-center gap-2 ${
                    darkMode
                      ? "border-gray-700 hover:bg-gray-800"
                      : "hover:bg-gray-100"
                  }`}
                >
                  {draftSaved ? (
                    <>
                      <FiCheckCircle />
                      Draft Saved
                    </>
                  ) : (
                    <>
                      <FiMessageSquare />
                      Save Draft
                    </>
                  )}
                </button>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowScheduleModal(true)}
                    className={`px-4 py-2 rounded-xl border flex items-center gap-2 transition ${
                      darkMode
                        ? "border-gray-700 hover:bg-gray-800 text-white"
                        : "border-gray-200 hover:bg-gray-100"
                    }`}
                  >
                    <FiCalendar />
                    Schedule
                  </button>

                  <button
                    className={`px-4 py-2 rounded-xl text-white flex gap-2 items-center ${
                      darkMode
                        ? "bg-gradient-to-r from-indigo-500 to-purple-600"
                        : "bg-gray-900"
                    }`}
                  >
                    <FiSend />
                    Send
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* SCHEDULE MODAL */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div
            className={`w-[420px] rounded-3xl p-6 ${
              darkMode ? "bg-[#11141D] text-white" : "bg-white text-gray-900"
            }`}
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">Schedule Email</h2>

              <button onClick={() => setShowScheduleModal(false)}>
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
                      ? "bg-[#090B12] border-gray-700 text-white"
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
                      ? "bg-[#090B12] border-gray-700 text-white"
                      : "bg-white border-gray-200"
                  }`}
                />
              </div>
            </div>

            <button
              onClick={() => {
                if (!scheduleData.date || !scheduleData.time) {
                  setNotification("Please select date and time");
                  return;
                }

                scheduleEmail();

                setShowScheduleModal(false);
              }}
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
