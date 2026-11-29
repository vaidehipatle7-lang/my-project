import React from "react";
import { NavLink } from "react-router-dom";

const nav = [
  { to: "/dashboard",  label: "Dashboard",       icon: "📊" },
  { to: "/prediction", label: "Yield Prediction", icon: "🔮" },
  { to: "/map",        label: "Map View",         icon: "🗺️" },
  { to: "/search",     label: "District Search",  icon: "🔍" },
];

export default function Sidebar() {
  return (
    <aside className="w-56 bg-green-900 text-white flex flex-col shrink-0">
      <nav className="flex-1 py-6">
        <ul className="space-y-1 px-3">
          {nav.map(({ to, label, icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-green-600 text-white"
                      : "text-green-300 hover:bg-green-700 hover:text-white"
                  }`
                }
              >
                <span className="text-lg">{icon}</span>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-4 text-xs text-green-500 border-t border-green-700">
        Dept. of CSE · 3rd Year
      </div>
    </aside>
  );
}
