import React, { useState } from "react";
import { FiX, FiMail, FiLock } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { useTheme } from "../context/ThemeContext";

export default function AuthModal({ isOpen, onClose }) {
  const { darkMode } = useTheme();

  const [tab, setTab] = useState("login");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setError("");
    setSuccess("");

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess();

    if (tab === "login") {
      if (!formData.email || !formData.password) {
        setError("Please fill in all fields.");
        return;
      }

      setSuccess("Login submitted");
      resetForm();
      return;
    }

    if (tab === "signup") {
      if (
        !formData.name ||
        !formData.email ||
        !formData.password ||
        !formData.confirmPassword
      ) {
        setError("Please fill in all fields.");
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match.");
        return;
      }

      setSuccess("Signup submitted");
      resetForm();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      <div
        className={`w-full max-w-md rounded-2xl shadow-2xl transition ${
          darkMode ? "bg-[#11141D] text-white" : "bg-white text-gray-900"
        }`}
      >
        {/* HEADER */}

        <div className="flex items-start justify-between p-6 pb-2">
          <div>
            <h2 className="text-3xl font-bold">Welcome to MailFlow AI</h2>

            <p
              className={`mt-2 ${darkMode ? "text-gray-400" : "text-gray-500"}`}
            >
              Sign in to start generating outreach emails.
            </p>
          </div>

          <button onClick={onClose}>
            <FiX size={22} />
          </button>
        </div>

        {/* TABS */}

        <div className="px-6">
          <div
            className={`flex rounded-full p-1 ${
              darkMode ? "bg-[#090B12]" : "bg-gray-100"
            }`}
          >
            <button
              onClick={() => setTab("login")}
              className={`w-1/2 rounded-full py-2 font-semibold transition ${
                tab === "login"
                  ? darkMode
                    ? "bg-[#11141D] shadow text-white"
                    : "bg-white shadow"
                  : darkMode
                    ? "text-gray-400"
                    : "text-gray-500"
              }`}
            >
              Login
            </button>

            <button
              onClick={() => setTab("signup")}
              className={`w-1/2 rounded-full py-2 font-semibold transition ${
                tab === "signup"
                  ? darkMode
                    ? "bg-[#11141D] shadow text-white"
                    : "bg-white shadow"
                  : darkMode
                    ? "text-gray-400"
                    : "text-gray-500"
              }`}
            >
              Sign Up
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {error && (
            <div className="rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-lg border border-green-400/30 bg-green-500/10 px-4 py-3 text-sm text-green-400">
              {success}
            </div>
          )}

          {tab === "signup" && (
            <InputBox
              label="Full Name"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              darkMode={darkMode}
            />
          )}

          <InputBox
            label="Email"
            name="email"
            placeholder="you@company.com"
            icon={<FiMail />}
            value={formData.email}
            onChange={handleChange}
            darkMode={darkMode}
          />

          <InputBox
            label="Password"
            name="password"
            placeholder="••••••••"
            type="password"
            icon={<FiLock />}
            value={formData.password}
            onChange={handleChange}
            darkMode={darkMode}
          />

          {tab === "signup" && (
            <InputBox
              label="Confirm Password"
              name="confirmPassword"
              placeholder="••••••••"
              type="password"
              icon={<FiLock />}
              value={formData.confirmPassword}
              onChange={handleChange}
              darkMode={darkMode}
            />
          )}

          <button
            type="submit"
            className={`w-full rounded-xl py-3 font-semibold text-white transition hover:scale-[1.02] ${
              darkMode
                ? "bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500"
                : "bg-gray-900 hover:bg-black"
            }`}
          >
            {tab === "login" ? "Log in" : "Create Account"}
          </button>

          <div className="flex items-center gap-3">
            <div
              className={`h-px flex-1 ${
                darkMode ? "bg-gray-700" : "bg-gray-300"
              }`}
            />

            <span className="text-sm text-gray-500">OR</span>

            <div
              className={`h-px flex-1 ${
                darkMode ? "bg-gray-700" : "bg-gray-300"
              }`}
            />
          </div>

          <button
            type="button"
            className={`flex w-full items-center justify-center gap-3 rounded-xl border py-3 transition ${
              darkMode
                ? "border-gray-700 hover:bg-gray-800"
                : "border-gray-300 hover:bg-gray-50"
            }`}
          >
            <FcGoogle size={22} />
            Continue with Google
          </button>
        </form>
      </div>
    </div>
  );
}

function InputBox({
  label,
  name,
  placeholder,
  icon,
  type = "text",
  value,
  onChange,
  darkMode,
}) {
  return (
    <div>
      <label className="font-medium">{label}</label>

      <div
        className={`mt-2 flex items-center rounded-xl border px-3 transition ${
          darkMode ? "bg-[#090B12] border-gray-700" : "bg-white border-gray-300"
        }`}
      >
        {icon && <span className="text-gray-400">{icon}</span>}

        <input
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`w-full p-3 outline-none bg-transparent ${
            darkMode ? "text-white placeholder:text-gray-500" : "text-gray-900"
          }`}
        />
      </div>
    </div>
  );
}
