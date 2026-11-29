import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import users from "../data/users.json";

export default function Login() {
  const [tab, setTab]           = useState("login");       
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [name, setName]         = useState("");
  const [error, setError]       = useState("");
  const navigate                = useNavigate();

  function handleLogin(e) {
    e.preventDefault();
    setError("");
    const user = users.find(
      (u) => u.email === email.trim() && u.password === password
    );
    if (!user) {
      setError("Invalid email or password.");
      return;
    }
    sessionStorage.setItem("agri_user", JSON.stringify(user));
    navigate("/dashboard");
  }

  function handleRegister(e) {
    e.preventDefault();
    setError("");
    if (!name.trim() || !email.trim() || password.length < 4) {
      setError("Fill all fields. Password must be at least 4 characters.");
      return;
    }
    // In this static version, just log the user in as a guest
    const guestUser = { id: Date.now(), name: name.trim(), email: email.trim(), role: "Farmer" };
    sessionStorage.setItem("agri_user", JSON.stringify(guestUser));
    navigate("/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-900 via-green-700 to-lime-500 p-4">
      {/* Decorative background */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-10 text-[140px] flex flex-wrap overflow-hidden pointer-events-none select-none"
      >
        {"🌾🌱🌿".repeat(50)}
      </div>

      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="bg-green-700 px-8 py-7 text-white text-center">
          <div className="text-5xl mb-2">🌾</div>
          <h1 className="text-2xl font-bold tracking-tight">Smart Agriculture Portal</h1>
          <p className="text-green-200 text-sm mt-1">Maharashtra Farmer Information System</p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          {["login", "register"].map((t) => (
            <button
              key={t}
              onClick={() => { setTab(t); setError(""); }}
              className={`flex-1 py-3 text-sm font-semibold capitalize transition-colors ${
                tab === t
                  ? "border-b-2 border-green-600 text-green-700"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {t === "login" ? "Sign In" : "Register"}
            </button>
          ))}
        </div>

        {/* Form */}
        <form
          onSubmit={tab === "login" ? handleLogin : handleRegister}
          className="px-8 py-6 space-y-4"
        >
          {tab === "register" && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="farmer@agri.com"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-semibold py-3 rounded-xl transition-colors mt-1"
          >
            {tab === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>

        {/* Demo credentials hint */}
        {tab === "login" && (
          <div className="mx-8 mb-5 p-3 bg-green-50 border border-green-200 rounded-xl text-xs text-green-800">
            <strong>Demo accounts:</strong><br />
            divya@agri.com / divya123<br />
            farmer@agri.com / farmer123
          </div>
        )}

      </div>
    </div>
  );
}
