import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate  = useNavigate();
  const userRaw   = sessionStorage.getItem("agri_user");
  const user      = userRaw ? JSON.parse(userRaw) : null;

  function logout() {
    sessionStorage.removeItem("agri_user");
    navigate("/");
  }

  return (
    <header className="h-16 bg-green-800 text-white flex items-center justify-between px-6 shadow-md z-50 shrink-0">
      <Link to="/dashboard" className="flex items-center gap-2 font-bold text-lg">
        <span className="text-2xl">🌾</span>
        <span className="hidden sm:block">Smart Agriculture Portal</span>
      </Link>
      <div className="flex items-center gap-4">
        {user && (
          <div className="hidden md:flex items-center gap-2 text-sm">
            <span className="font-semibold">{user.name.split(" ")[0]}</span>
            <span className="bg-green-600 text-xs px-2 py-0.5 rounded-full">{user.role}</span>
          </div>
        )}
        <button
          onClick={logout}
          className="bg-green-600 hover:bg-green-500 active:bg-green-400 text-white text-sm px-4 py-1.5 rounded-lg transition-colors"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
