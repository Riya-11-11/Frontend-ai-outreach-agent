import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  FiSearch,
  FiEye,
  FiEdit,
  FiTrash2,
  FiFileText,
  FiCalendar,
  FiX,
  FiCheckCircle,
} from "react-icons/fi";

import { useTheme } from "../context/ThemeContext";

export default function Drafts() {
  const { darkMode } = useTheme();

  const navigate = useNavigate();

  const [drafts, setDrafts] = useState(
    JSON.parse(localStorage.getItem("drafts")) || [],
  );

  const [search, setSearch] = useState("");

  const [selectedDraft, setSelectedDraft] = useState(null);

  const [notification, setNotification] = useState("");

  // EDIT DRAFT

  const editDraft = (draft) => {
    localStorage.setItem("selectedDraft", JSON.stringify(draft));

    navigate("/edit-email");
  };

  // DELETE DRAFT

  const deleteDraft = (id) => {
    const updatedDrafts = drafts.filter((draft) => draft.id !== id);

    setDrafts(updatedDrafts);

    localStorage.setItem("drafts", JSON.stringify(updatedDrafts));

    setNotification("Draft deleted successfully");

    setTimeout(() => {
      setNotification("");
    }, 3000);
  };

  // SEARCH

  const filteredDrafts = drafts.filter((draft) => {
    const data = draft.formData || {};

    return (
      data.recipient?.toLowerCase().includes(search.toLowerCase()) ||
      data.company?.toLowerCase().includes(search.toLowerCase()) ||
      data.purpose?.toLowerCase().includes(search.toLowerCase())
    );
  });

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

        <main className="flex-1 overflow-y-auto p-8">
          {/* NOTIFICATION */}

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

          {/* HEADER */}

          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-extrabold flex items-center gap-3">
                <FiFileText />
                Drafts
              </h1>

              <p className="mt-2 text-gray-500">Your saved AI email drafts</p>
            </div>

            <div
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${
                darkMode
                  ? "bg-[#11141D] border-gray-700"
                  : "bg-white border-gray-200"
              }`}
            >
              <FiSearch className="text-gray-400" />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search drafts..."
                className={`bg-transparent outline-none ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              />
            </div>
          </div>

          {filteredDrafts.length === 0 && (
            <div
              className={`rounded-3xl p-12 text-center border shadow-xl ${
                darkMode
                  ? "bg-[#11141D] border-gray-800"
                  : "bg-white border-gray-200"
              }`}
            >
              <FiFileText size={55} className="mx-auto mb-5 text-gray-400" />

              <h2 className="text-2xl font-bold">No Draft Found</h2>

              <p className="mt-3 text-gray-500">
                Create and save emails to see them here.
              </p>
            </div>
          )}

          <div className="space-y-6">
            {filteredDrafts.map((draft) => {
              const data = draft.formData || {};

              return (
                <div
                  key={draft.id}
                  className={`rounded-3xl p-6 shadow-xl border transition ${
                    darkMode
                      ? "bg-[#11141D] border-gray-800 hover:bg-[#151923]"
                      : "bg-white border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex justify-between">
                    <div>
                      <h2 className="text-xl font-bold">
                        {data.recipient || "No Recipient"}
                      </h2>

                      <p className="text-gray-500">{data.email}</p>
                    </div>

                    <div className="flex items-center gap-2 text-gray-500">
                      <FiCalendar />

                      {draft.createdAt}
                    </div>
                  </div>

                  <div className="mt-6 grid md:grid-cols-3 gap-5">
                    <div>
                      <p className="text-sm text-gray-500">Purpose</p>

                      <p className="font-medium">{data.purpose}</p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">Tone</p>

                      <p className="font-medium">{data.tone}</p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">Length</p>

                      <p className="font-medium">{data.length}</p>
                    </div>
                  </div>

                  <div
                    className={`mt-6 p-5 rounded-2xl ${
                      darkMode ? "bg-[#090B12]" : "bg-gray-100"
                    }`}
                  >
                    <p className="line-clamp-4 whitespace-pre-line">
                      {draft.generatedEmail || "No email generated"}
                    </p>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={() => editDraft(draft)}
                      className={`px-5 py-3 rounded-xl text-white flex items-center gap-2 ${
                        darkMode
                          ? "bg-gradient-to-r from-indigo-500 to-purple-600"
                          : "bg-gray-900"
                      }`}
                    >
                      <FiEdit />
                      Edit
                    </button>

                    <button
                      onClick={() => setSelectedDraft(draft)}
                      className={`px-5 py-3 rounded-xl border flex items-center gap-2 ${
                        darkMode
                          ? "border-gray-700 hover:bg-gray-800"
                          : "border-gray-200 hover:bg-gray-100"
                      }`}
                    >
                      <FiEye />
                      View
                    </button>

                    <button
                      onClick={() => deleteDraft(draft.id)}
                      className="px-5 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white flex items-center gap-2"
                    >
                      <FiTrash2 />
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      </div>

      {/* VIEW MODAL */}

      {selectedDraft && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div
            className={`w-[600px] rounded-3xl p-6 shadow-2xl ${
              darkMode ? "bg-[#11141D] text-white" : "bg-white text-gray-900"
            }`}
          >
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-2xl font-bold">Email Preview</h2>

              <button onClick={() => setSelectedDraft(null)}>
                <FiX size={25} />
              </button>
            </div>

            <p className="whitespace-pre-line">
              {selectedDraft.generatedEmail || "No email content"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
