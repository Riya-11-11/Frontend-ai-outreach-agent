import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import CreateEmail from "./pages/CreateEmail.jsx";
import ScheduledEmails from "./pages/ScheduledEmails.jsx";
import SentEmails from "./pages/SentEmails.jsx";
import Settings from "./pages/Settings.jsx";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
         <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-email" element={<CreateEmail />} />
        <Route path="/scheduled-emails" element={<ScheduledEmails />} />
        <Route path="/sent-emails" element={<SentEmails />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
