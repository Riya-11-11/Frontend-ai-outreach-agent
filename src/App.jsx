import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Homepage from "./pages/Homepage.jsx";
// import Login from "./pages/Login.jsx";
// import Signup from "./pages/Signup.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import CreateEmail from "./pages/CreateEmail.jsx";
import ScheduledEmails from "./pages/ScheduledEmails.jsx";
import SentEmails from "./pages/SentEmails.jsx";
import DeletedEmails from "./pages/DeletedEmails.jsx";
import Drafts from "./pages/Drafts.jsx";
import EditEmail from "./pages/EditEmail.jsx"
import Settings from "./pages/Settings.jsx";

import AuthModal from "./pages/AuthModal";

const App = () => {
  const [open, setOpen] = useState(false);

  return (
    <BrowserRouter>
      {/* GLOBAL AUTH MODAL */}
      <AuthModal isOpen={open} onClose={() => setOpen(false)} />

      <Routes>
        <Route path="/" element={<Homepage setAuthOpen={setOpen} />} />

        {/* <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} /> */}

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-email" element={<CreateEmail />} />
        <Route path="/scheduled-emails" element={<ScheduledEmails />} />
        <Route path="/sent-emails" element={<SentEmails />} />
        <Route path="/deleted-emails" element={<DeletedEmails />} />
        <Route path="/drafts" element={<Drafts />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/edit-email" element={<EditEmail />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
