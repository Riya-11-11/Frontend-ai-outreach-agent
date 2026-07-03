import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  // form state (user input store करने के लिए)
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  // error state (UI messages show करने के लिए)
  const [errors, setErrors] = useState({});

  // input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // validation function (format check करता है)
  const validate = () => {
    let newErrors = {};

    if (!form.email.includes("@")) {
      newErrors.email = "Enter a valid email";
    }

    if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // submit handler
  const handleSubmit = (e) => {
    e.preventDefault();

    //validation check
    if (!validate()) return;

    //take localStorage from user 
    const savedUser = localStorage.getItem("user");

    // step 3: agar user exist nahi karta
    if (!savedUser) {
      setErrors({
        general: "No user found. Please sign up first.",
      });
      return;
    }

    const userData = JSON.parse(savedUser);

    // step 4: credentials match check
    if (userData.email === form.email && userData.password === form.password) {
      // success login
      localStorage.setItem("isLoggedIn", "true");
      navigate("/dashboard");
    } else {
      // wrong credentials
      setErrors({
        general: "Invalid email or password",
      });
      return;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Welcome Back 👋
        </h1>

        <p className="text-center text-gray-500 mb-8">Login to your account</p>
        {errors.general && (
          <p className="text-red-500 text-sm text-center mb-3">
            {errors.general}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>

            <input
              type="email"
              required
              placeholder="Enter your email"
              name="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.email && (
              <p className="text-red-500 text-sm text-center">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              required
              placeholder="Enter your password"
              name="password"
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.password && (
              <p className="text-red-500 text-sm text-center">
                {errors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Login
          </button>
        </form>

        <p className="text-center text-gray-600 mt-6">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-blue-600 font-semibold hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
