import React from "react";
import { useState } from "react";
import { FiX, FiMail, FiLock } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";

export default function AuthModal({ isOpen, onClose }) {
  const [tab, setTab] = useState("login");
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setError(""); // Clear error message on input change
    setSuccess(""); // Clear success message on input change

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (tab === "login") {
      if (!formData.email || !formData.password) {
        setError("Please fill in all fields.");
        return;
      }

      try {
        // Perform login logic here
        setLoading(true);

        const response = await fetch("http://127.0.0.1:8000/api/auth/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password,
          }),
        });
        const data = await response.json();

        if (!response.ok) {
          setError(data.detail || "Invalid email or password.");
          setLoading(false);
          return;
        }

        //JWT token save
        localStorage.setItem("token", data.access_token || data.token);
        localStorage.setItem("userEmail", formData.email);
        //close the modal
        onClose();

        navigate("/dashboard");
      } catch (err) {
        setError("Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    } else {
      // Sign up logic here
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

      try {
        setLoading(true);

        const response = await fetch("http://127.0.0.1:8000/api/auth/signup", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            password: formData.password,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          setError(data.detail || "Sign up failed. Please try again.");
          setLoading(false);
          return;
        }

        setTab("login");

        setFormData({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
        });

        setSuccess("Sign up successful! Please log in.");

        setTimeout(() => {
          setTab("login");
        }, 800);
      } catch (err) {
        setError("Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">
        {/* Header */}

        <div className="flex items-start justify-between p-6 pb-2">
          <div>
            <h2 className="text-3xl font-bold">Welcome to MailFlow AI</h2>

            <p className="mt-2 text-gray-500">
              Sign in to start generating outreach emails.
            </p>
          </div>

          <button onClick={onClose}>
            <FiX size={22} />
          </button>
        </div>

        {/* Tabs */}

        <div className="px-6">
          <div className="flex rounded-full bg-gray-100 p-1">
            <button
              onClick={() => setTab("login")}
              className={`w-1/2 rounded-full py-2 font-semibold transition ${
                tab === "login" ? "bg-white shadow" : "text-gray-500"
              }`}
            >
              Login
            </button>

            <button
              onClick={() => setTab("signup")}
              className={`w-1/2 rounded-full py-2 font-semibold transition ${
                tab === "signup" ? "bg-white shadow" : "text-gray-500"
              }`}
            >
              Sign Up
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-600">
              {success}
            </div>
          )}

          {/* signup tab open */}
          {tab === "signup" && (
            <div>
              <label className="font-medium">Full Name</label>

              <input
                type="text"
                placeholder="John Doe"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="mt-2 w-full rounded-xl border p-3 outline-none focus:ring-2 focus:ring-gray-900"
              />
            </div>
          )}

          {/* both email or signup tab open */}

          <div>
            <label className="font-medium">Email</label>

            <div className="mt-2 flex items-center rounded-xl border px-3">
              <FiMail className="text-gray-400" />

              <input
                type="email"
                placeholder="you@company.com"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="font-medium">Password</label>

            <div className="mt-2 flex items-center rounded-xl border px-3">
              <FiLock className="text-gray-400" />

              <input
                type="password"
                placeholder="••••••••"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full p-3 outline-none"
              />
            </div>
          </div>
          {/* confirm password -- signup tab */}
          {tab === "signup" && (
            <div>
              <label className="font-medium">Confirm Password</label>

              <div className="mt-2 flex items-center rounded-xl border px-3">
                <FiLock className="text-gray-400" />

                <input
                  type="password"
                  placeholder="••••••••"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full p-3 outline-none"
                />
              </div>
            </div>
          )}

          {/* login tab */}
          {tab === "login" && (
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Remember me
              </label>

              <button type="button" className="text-gray-600 hover:text-black">
                Forgot password?
              </button>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gray-900 py-3 font-semibold text-white hover:bg-black disabled:opacity-60"
          >
            {loading
              ? "Please wait..."
              : tab === "login"
                ? "Log in"
                : "Create Account"}
          </button>

          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-gray-300"></div>

            <span className="text-sm text-gray-500">OR</span>

            <div className="h-px flex-1 bg-gray-300"></div>
          </div>

          <button
            type="button"
            className="flex w-full items-center justify-center gap-3 rounded-xl border py-3 hover:bg-gray-50"
          >
            <FcGoogle size={22} />
            Continue with Google
          </button>
        </form>
      </div>
    </div>
  );
}
