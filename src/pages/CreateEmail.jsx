import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useTheme } from "../context/ThemeContext";

import { FiCalendar, FiSend, FiMessageSquare, FiCopy } from "react-icons/fi";

import { HiSparkles } from "react-icons/hi2";

export default function EmailBuilder() {
  const { darkMode } = useTheme();

  const selectFields = [
    {
      name: "purpose",
      label: "Purpose",
      options: ["Cold Outreach", "Networking", "Sales"],
    },

    {
      name: "tone",
      label: "Tone",
      options: ["Professional", "Friendly", "Formal"],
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
    localStorage.setItem(
      "draft",
      JSON.stringify({
        formData,
      }),
    );

    alert("Draft Saved");
  };

  // COPY EMAIL

  const copyEmail = () => {
    navigator.clipboard.writeText(generatedEmail);

    alert("Email Copied");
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
                  <select
                    key={field.name}
                    value={formData[field.name]}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    className={`p-3 rounded-xl border outline-none transition ${
                      darkMode
                        ? "bg-[#090B12] border-gray-700 text-white"
                        : "bg-white border-gray-200"
                    }`}
                  >
                    {field.options.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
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
                  className={`px-4 py-2 rounded-xl border flex gap-2 items-center ${
                    darkMode
                      ? "border-gray-700 hover:bg-gray-800"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <FiMessageSquare />
                  Save Draft
                </button>

                <div className="flex gap-3">
                  <button
                    className={`px-4 py-2 rounded-xl border flex gap-2 items-center ${
                      darkMode
                        ? "border-gray-700 hover:bg-gray-800"
                        : "hover:bg-gray-100"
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
    </div>
  );
}
