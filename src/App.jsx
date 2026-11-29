import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login      from "./pages/Login";
import Dashboard  from "./pages/Dashboard";
import Prediction from "./pages/Prediction";
import MapPage    from "./pages/MapPage";
import Search     from "./pages/Search";
import Navbar     from "./components/Navbar";
import Sidebar    from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";

function PortalLayout({ children }) {
  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto bg-green-50 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={
          <ProtectedRoute>
            <PortalLayout><Dashboard /></PortalLayout>
          </ProtectedRoute>
        } />

        <Route path="/prediction" element={
          <ProtectedRoute>
            <PortalLayout><Prediction /></PortalLayout>
          </ProtectedRoute>
        } />

        <Route path="/map" element={
          <ProtectedRoute>
            <PortalLayout><MapPage /></PortalLayout>
          </ProtectedRoute>
        } />

        <Route path="/search" element={
          <ProtectedRoute>
            <PortalLayout><Search /></PortalLayout>
          </ProtectedRoute>
        } />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
