import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function CreateEmail() {
  const [form, setForm] = useState({
    purpose: "Cold Outreach",
    tone: "Professional",
    length: "Short",
    senderName: "Alex Kim",
    recipientName: "Sarah Johnson",
    recipientEmail: "sarah@acme.io",
    context: "",
  });

  const tones = ["Professional", "Friendly", "Persuasive", "Formal", "Casual"];
  const purposes = ["Cold Outreach", "Follow-up", "Product Pitch", "Networking"];
  const lengths = ["Short", "Medium", "Long"];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
     <div className="flex h-screen bg-gray-50">

    <Sidebar />

    <div className="flex-1 flex flex-col">

        <Navbar />
         <div className="p-8">

            <div className="min-h-screen bg-gray-50 text-gray-900 flex">
      
      <div className="flex-1 p-8">

        <h2 className="text-2xl font-bold mb-2">Create Email</h2>
        <p className="text-gray-500 mb-6">
          Generate smart AI outreach emails in seconds
        </p>

        <div className="grid grid-cols-3 gap-6">

          <div className="col-span-2 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">

            <div className="grid grid-cols-2 gap-4">

              <div>
                <label className="text-sm text-gray-500">Purpose</label>
                <select
                  name="purpose"
                  value={form.purpose}
                  onChange={handleChange}
                  className="w-full mt-2 p-3 bg-gray-50 border border-gray-200 rounded-xl"
                >
                  {purposes.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-500">Tone</label>
                <select
                  name="tone"
                  value={form.tone}
                  onChange={handleChange}
                  className="w-full mt-2 p-3 bg-gray-50 border border-gray-200 rounded-xl"
                >
                  {tones.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-500">Email Length</label>
                <select
                  name="length"
                  value={form.length}
                  onChange={handleChange}
                  className="w-full mt-2 p-3 bg-gray-50 border border-gray-200 rounded-xl"
                >
                  {lengths.map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-500">Sender Name</label>
                <input
                  name="senderName"
                  value={form.senderName}
                  onChange={handleChange}
                  className="w-full mt-2 p-3 bg-gray-50 border border-gray-200 rounded-xl"
                />
              </div>

              <div>
                <label className="text-sm text-gray-500">Recipient Name</label>
                <input
                  name="recipientName"
                  value={form.recipientName}
                  onChange={handleChange}
                  className="w-full mt-2 p-3 bg-gray-50 border border-gray-200 rounded-xl"
                />
              </div>

              <div>
                <label className="text-sm text-gray-500">Recipient Email</label>
                <input
                  name="recipientEmail"
                  value={form.recipientEmail}
                  onChange={handleChange}
                  className="w-full mt-2 p-3 bg-gray-50 border border-gray-200 rounded-xl"
                />
              </div>

            </div>

            <div className="mt-4">
              <label className="text-sm text-gray-500">Context</label>
              <textarea
                name="context"
                value={form.context}
                onChange={handleChange}
                rows="4"
                placeholder="Add company, product, or message context..."
                className="w-full mt-2 p-3 bg-gray-50 border border-gray-200 rounded-xl"
              />
            </div>

            <button className="mt-6 w-full bg-gray-900 text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition">
              Generate Email ✨
            </button>

          </div>


          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-3">AI Preview</h3>

            <div className="text-sm text-gray-500 space-y-3">
              <p>• Subject line generated automatically</p>
              <p>• Personalized greeting included</p>
              <p>• Email written in selected tone</p>
              <p>• Optimized call-to-action</p>
            </div>

            <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-500">
              AI will generate email after you click “Generate Email”
            </div>
          </div>

        </div>
      </div>
    </div>

        </div>

    </div>

</div>
  );
}