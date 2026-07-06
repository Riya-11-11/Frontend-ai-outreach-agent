import React, { useState } from "react";
import { FiX, FiMail, FiLock } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";

export default function AuthModal({ isOpen, onClose }) {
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
    setSuccess("");

    // ---------------- LOGIN (UI ONLY) ----------------
    if (tab === "login") {
      if (!formData.email || !formData.password) {
        setError("Please fill in all fields.");
        return;
      }

      setSuccess("Login UI submitted (no backend connected).");
      resetForm();
      return;
    }

    // ---------------- SIGNUP (UI ONLY) ----------------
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

      setSuccess("Signup UI submitted (no backend connected).");
      resetForm();
      return;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">

        {/* HEADER */}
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

        {/* TABS */}
        <div className="px-6">
          <div className="flex rounded-full bg-gray-100 p-1">
            <button
              onClick={() => {
                setTab("login");
                setError("");
                setSuccess("");
              }}
              className={`w-1/2 rounded-full py-2 font-semibold ${
                tab === "login" ? "bg-white shadow" : "text-gray-500"
              }`}
            >
              Login
            </button>

            <button
              onClick={() => {
                setTab("signup");
                setError("");
                setSuccess("");
              }}
              className={`w-1/2 rounded-full py-2 font-semibold ${
                tab === "signup" ? "bg-white shadow" : "text-gray-500"
              }`}
            >
              Sign Up
            </button>
          </div>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-5 p-6">

          {/* ERROR */}
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* SUCCESS */}
          {success && (
            <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-600">
              {success}
            </div>
          )}

          {/* NAME */}
          {tab === "signup" && (
            <div>
              <label className="font-medium">Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                className="mt-2 w-full rounded-xl border p-3 outline-none"
              />
            </div>
          )}

          {/* EMAIL */}
          <div>
            <label className="font-medium">Email</label>
            <div className="mt-2 flex items-center rounded-xl border px-3">
              <FiMail className="text-gray-400" />
              <input
                type="email"
                name="email"
                placeholder="you@company.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 outline-none"
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <label className="font-medium">Password</label>
            <div className="mt-2 flex items-center rounded-xl border px-3">
              <FiLock className="text-gray-400" />
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="w-full p-3 outline-none"
              />
            </div>
          </div>

          {/* CONFIRM PASSWORD */}
          {tab === "signup" && (
            <div>
              <label className="font-medium">Confirm Password</label>
              <div className="mt-2 flex items-center rounded-xl border px-3">
                <FiLock className="text-gray-400" />
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full p-3 outline-none"
                />
              </div>
            </div>
          )}

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="w-full rounded-xl bg-gray-900 py-3 font-semibold text-white hover:bg-black"
          >
            {tab === "login" ? "Log in" : "Create Account"}
          </button>

          {/* OR LINE */}
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-gray-300"></div>
            <span className="text-sm text-gray-500">OR</span>
            <div className="h-px flex-1 bg-gray-300"></div>
          </div>

          {/* GOOGLE BUTTON */}
          <button
            type="button"
            className="flex w-full items-center justify-center gap-3 rounded-xl border py-3"
          >
            <FcGoogle size={22} />
            Continue with Google
          </button>
        </form>
      </div>
    </div>
  );
}







































// import React, { useState } from "react";
// import { FiX, FiMail, FiLock } from "react-icons/fi";
// import { FcGoogle } from "react-icons/fc";
// import { useNavigate } from "react-router-dom";

// export default function AuthModal({ isOpen, onClose }) {
//   const [tab, setTab] = useState("login");
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setError(""); // Clear error message on input change
//     setSuccess(""); // Clear success message on input change

//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const resetForm = () => {
//     setFormData({
//       name: "",
//       email: "",
//       password: "",
//       confirmPassword: "",
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setSuccess("");

//     // ---------------- LOGIN ----------------
//     if (tab === "login") {
//       if (!formData.email || !formData.password) {
//         setError("Please fill in all fields.");
//         return;
//       }

//       setLoading(true);

//       try {
//         const response = await fetch("http://127.0.0.1:8000/api/auth/login", {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             email: formData.email,
//             password: formData.password,
//           }),
//         });

//         const data = await response.json();

//         if (!response.ok) {
//           setError(data.detail || "Invalid email or password.");
//           setLoading(false); // optional clarity
//           return;
//         }

//         localStorage.setItem("token", data.access_token);
//         localStorage.setItem("userEmail", formData.email);

//         resetForm();
//         onClose();
//         navigate("/dashboard");
//       } catch (err) {
//         setError("Something went wrong. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     }

//     // ---------------- SIGNUP ----------------
//     else {
//       if (
//         !formData.name ||
//         !formData.email ||
//         !formData.password ||
//         !formData.confirmPassword
//       ) {
//         setError("Please fill in all fields.");
//         return;
//       }

//       if (formData.password !== formData.confirmPassword) {
//         setError("Passwords do not match.");
//         return;
//       }

//       setLoading(true);

//       try {
//         const response = await fetch("http://127.0.0.1:8000/api/auth/signup", {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             name: formData.name,
//             email: formData.email,
//             password: formData.password,
//           }),
//         });

//         const data = await response.json();

//         if (!response.ok) {
//           setError(data.detail || "Sign up failed. Please try again.");
//           return;
//         }

//         setSuccess("Account created successfully! Please log in.");
//         resetForm();

//         setTimeout(() => {
//           setTab("login");
//           setSuccess("");
//         }, 2000);
//       } catch (err) {
//         setError("Something went wrong. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     }
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
//       <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">
//         {/* HEADER */}
//         <div className="flex items-start justify-between p-6 pb-2">
//           <div>
//             <h2 className="text-3xl font-bold">Welcome to MailFlow AI</h2>

//             <p className="mt-2 text-gray-500">
//               Sign in to start generating outreach emails.
//             </p>
//           </div>

//           <button onClick={onClose}>
//             <FiX size={22} />
//           </button>
//         </div>

//         {/* TABS */}
//         <div className="px-6">
//           <div className="flex rounded-full bg-gray-100 p-1">
//             <button
//               onClick={() => {
//                 setTab("login");
//                 setSuccess("");
//                 setError("");
//               }}
//               className={`w-1/2 rounded-full py-2 font-semibold transition ${
//                 tab === "login" ? "bg-white shadow" : "text-gray-500"
//               }`}
//             >
//               Login
//             </button>

//             <button
//               onClick={() => {
//                 setTab("signup");
//                 setSuccess("");
//                 setError("");
//               }}
//               className={`w-1/2 rounded-full py-2 font-semibold transition ${
//                 tab === "signup" ? "bg-white shadow" : "text-gray-500"
//               }`}
//             >
//               Sign Up
//             </button>
//           </div>
//         </div>

//         {/* FORM */}
//         <form onSubmit={handleSubmit} className="space-y-5 p-6">
//           {/* ERROR AND SUCCESS MESSAGES */}
//           {error && (
//             <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
//               {error}
//             </div>
//           )}

//           {success && (
//             <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-600">
//               {success}
//             </div>
//           )}

//           {/* NAME (SIGNUP ONLY) */}
//           {tab === "signup" && (
//             <div>
//               <label className="font-medium">Full Name</label>

//               <input
//                 type="text"
//                 placeholder="John Doe"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 className="mt-2 w-full rounded-xl border p-3 outline-none focus:ring-2 focus:ring-gray-900"
//               />
//             </div>
//           )}

//           {/* EMAIL for both signup and login */}
//           <div>
//             <label className="font-medium">Email</label>
//             <div className="mt-2 flex items-center rounded-xl border px-3">
//               <FiMail className="text-gray-400" />

//               <input
//                 type="email"
//                 placeholder="you@company.com"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 className="w-full p-3 outline-none"
//               />
//             </div>
//           </div>

//           {/* PASSWORD for both signup and login */}
//           <div>
//             <label className="font-medium">Password</label>

//             <div className="mt-2 flex items-center rounded-xl border px-3">
//               <FiLock className="text-gray-400" />

//               <input
//                 type="password"
//                 placeholder="••••••••"
//                 name="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 className="w-full p-3 outline-none"
//               />
//             </div>
//           </div>

//           {/* CONFIRM PASSWORD (SIGNUP ONLY) */}
//           {tab === "signup" && (
//             <div>
//               <label className="font-medium">Confirm Password</label>

//               <div className="mt-2 flex items-center rounded-xl border px-3">
//                 <FiLock className="text-gray-400" />

//                 <input
//                   type="password"
//                   placeholder="••••••••"
//                   name="confirmPassword"
//                   value={formData.confirmPassword}
//                   onChange={handleChange}
//                   className="w-full p-3 outline-none"
//                 />
//               </div>
//             </div>
//           )}

//           {/* LOGIN OPTIONS */}
//           {tab === "login" && (
//             <div className="flex items-center justify-between text-sm">
//               <label className="flex items-center gap-2">
//                 <input type="checkbox" />
//                 Remember me
//               </label>

//               <button type="button" className="text-gray-600 hover:text-black">
//                 Forgot password?
//               </button>
//             </div>
//           )}

//           {/* SUBMIT BUTTON */}
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full rounded-xl bg-gray-900 py-3 font-semibold text-white hover:bg-black disabled:opacity-60"
//           >
//             {loading
//               ? "Please wait..."
//               : tab === "login"
//                 ? "Log in"
//                 : "Create Account"}
//           </button>

//           <div className="flex items-center gap-3">
//             <div className="h-px flex-1 bg-gray-300"></div>
//             <span className="text-sm text-gray-500">OR</span>
//             <div className="h-px flex-1 bg-gray-300"></div>
//           </div>

//           {/* GOOGLE BUTTON */}
//           <button
//             type="button"
//             className="flex w-full items-center justify-center gap-3 rounded-xl border py-3 hover:bg-gray-50"
//           >
//             <FcGoogle size={22} />
//             Continue with Google
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }
