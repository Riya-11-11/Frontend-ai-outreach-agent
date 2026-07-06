"use client";
import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FiMail,
  FiMoon,
  FiArrowRight,
  FiCalendar,
  FiSend,
  FiBriefcase,
} from "react-icons/fi";

export default function Home({ setAuthOpen }) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white text-gray-900">

      {/* NAVBAR */}
      <nav className="border-b bg-white/70 backdrop-blur">
        <div className="max-w-7xl mx-auto h-16 px-8 flex items-center justify-between">

          <div className="flex items-center gap-3 font-bold text-lg">
            <div className="w-9 h-9 rounded-xl bg-gray-900 text-white flex items-center justify-center shadow-md">
              <FiMail size={16} />
            </div>
            MailFlow AI
          </div>

          <div className="flex items-center gap-5">

            <button className="p-2 rounded-lg hover:bg-gray-100 transition">
              <FiMoon size={18} />
            </button>

            <button
              onClick={() => setAuthOpen(true)}
              className="bg-gray-900 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:scale-105 transition shadow-md"
            >
              Create Email
            </button>

          </div>

        </div>
      </nav>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-8 py-28 grid lg:grid-cols-2 gap-20 items-center">

        {/* LEFT */}
        <div>

          <div className="inline-flex items-center gap-2 border px-4 py-2 rounded-full text-sm text-gray-600 bg-white shadow-sm">
            ✨ AI-powered outreach engine
          </div>

          <h1 className="text-6xl font-extrabold leading-[1.1] mt-6">
            Generate <br />
            <span className="text-gray-500">personalized AI</span> <br />
            outreach emails <br />
            in seconds.
          </h1>

          <p className="mt-8 text-gray-600 text-lg leading-8 max-w-xl">
            Create, preview, send and schedule professional AI-generated emails
            with a clean, focused and distraction-free workflow.
          </p>

          <div className="mt-10 flex gap-5">

            <button
              onClick={() => setAuthOpen(true)}
              className="bg-gray-900 text-white px-7 py-4 rounded-xl flex items-center gap-2 hover:scale-105 transition shadow-lg"
            >
              Create Email
              <FiArrowRight />
            </button>

            <button
              onClick={() =>
                document.getElementById("features")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="border px-7 py-4 rounded-xl hover:bg-gray-100 transition"
            >
              See how it works
            </button>

          </div>

        </div>

        {/* RIGHT EMAIL CARD */}
        <div className="relative">

          {/* glow background */}
          <div className="absolute -inset-6 bg-gradient-to-tr from-gray-200 to-white blur-3xl opacity-60 rounded-3xl"></div>

          <div className="relative bg-white rounded-3xl border shadow-2xl overflow-hidden">

            <div className="border-b px-6 py-4 flex justify-between bg-gray-50">

              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                <div className="w-3 h-3 rounded-full bg-gray-300"></div>
              </div>

              <span className="text-sm text-gray-500">AI Draft</span>

            </div>

            <div className="p-7 space-y-4 text-sm">

              <div className="flex">
                <span className="w-20 text-gray-500">To</span>
                <span>sarah@acme.co</span>
              </div>

              <div className="flex">
                <span className="w-20 text-gray-500">Subject</span>
                <span>Partnership opportunity with Acme</span>
              </div>

              <hr />

              <p className="font-medium">Hi Sarah,</p>

              <p className="text-gray-600 leading-7">
                I've been following Acme's work on developer tooling and love how
                you're approaching workflow automation. I'd love to explore a
                partnership around AI-driven outreach...
              </p>

              <div className="space-y-2 pt-4">
                <div className="h-2 bg-gray-200 rounded-full"></div>
                <div className="h-2 bg-gray-200 rounded-full w-4/5"></div>
                <div className="h-2 bg-gray-200 rounded-full w-3/5"></div>
              </div>

            </div>

            <div className="border-t px-6 py-5 flex justify-between items-center bg-white">

              <div className="flex gap-3">
                <button className="bg-gray-900 text-white px-5 py-2 rounded-xl hover:scale-105 transition">
                  Send now
                </button>

                <button className="border px-5 py-2 rounded-xl hover:bg-gray-100 transition">
                  Schedule
                </button>
              </div>

              <span className="text-gray-400 text-sm">
                ✨ Generated with AI
              </span>

            </div>

          </div>
        </div>

      </section>

      {/* FEATURES */}
      <section id="features" className="max-w-7xl mx-auto px-8 py-20">

        <div className="grid md:grid-cols-3 gap-8">

          <FeatureCard
            icon={<FiBriefcase />}
            title="AI Email Generation"
            desc="Generate personalized outreach emails tailored to tone, intent and audience."
          />

          <FeatureCard
            icon={<FiSend />}
            title="Instant Send"
            desc="Review and send AI-generated drafts instantly without friction."
          />

          <FeatureCard
            icon={<FiCalendar />}
            title="Schedule Emails"
            desc="Schedule emails for optimal time with timezone-aware delivery."
          />

        </div>

      </section>

      {/* CTA */}
      <section className="py-28 text-center border-t bg-white">

        <h2 className="text-5xl font-extrabold">
          Built for modern outreach.
        </h2>

        <p className="text-gray-600 mt-8 max-w-3xl mx-auto text-lg leading-8">
          A focused AI workspace for founders, marketers and operators who want
          to write better emails faster — without CRM complexity.
        </p>

      </section>

      {/* FOOTER */}
      <footer className="border-t py-10 bg-white">

        <div className="max-w-7xl mx-auto px-8 flex justify-between text-sm">

          <div className="flex items-center gap-2 font-semibold">
            <FiMail />
            MailFlow AI
          </div>

          <p className="text-gray-500">
            © 2026 MailFlow AI
          </p>

        </div>

      </footer>

    </div>
  );
}

/* FEATURE CARD */
function FeatureCard({ icon, title, desc }) {
  return (
    <div className="p-8 rounded-3xl border bg-white shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300">

      <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-lg">
        {icon}
      </div>

      <h3 className="font-bold mt-6 text-lg">{title}</h3>

      <p className="text-gray-600 mt-3 leading-7 text-sm">{desc}</p>

    </div>
  );
}