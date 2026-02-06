
import { useState } from "react"
import { Routes, Route } from "react-router-dom"

import Header from "./components/Header"
import Sidebar from "./components/Sidebar"
import ProtectedRoute from "./components/ProtectedRoute"

import Home from "./pages/Home"
import Collect from "./pages/Collect"
import Bord from "./pages/Bord"
import Messages from "./pages/Messages"
import Report from "./pages/Report"
import Rewards from "./pages/Rewards"
import Settings from "./pages/Settings"
import Verify from "./pages/Verify"

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [showImpact, setShowImpact] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

      <Sidebar open={sidebarOpen} onHomeClick={() => setShowImpact(true)} />

      <main
        className={`mt-16 p-6 transition-all duration-300 ${
          sidebarOpen ? "ml-64" : "ml-0"
        }`}
      >
        <Routes>
          {/* PUBLIC */}
          <Route path="/" element={<Home showImpact={showImpact} />} />

          {/* USER */}
          <Route
            path="/collect"
            element={
              <ProtectedRoute role="user">
                <Collect />
              </ProtectedRoute>
            }
          />

          <Route
            path="/report"
            element={
              <ProtectedRoute role="user">
                <Report />
              </ProtectedRoute>
            }
          />

          <Route
            path="/rewards"
            element={
              <ProtectedRoute role="user">
                <Rewards />
              </ProtectedRoute>
            }
          />

          {/* COMMON */}
          <Route
            path="/leaderboard"
            element={
              <ProtectedRoute>
                <Bord />
              </ProtectedRoute>
            }
          />

          <Route
            path="/messages"
            element={
              <ProtectedRoute>
                <Messages />
              </ProtectedRoute>
            }
          />

          {/* ADMIN */}
          <Route
            path="/verify"
            element={
              <ProtectedRoute role="admin">
                <Verify />
              </ProtectedRoute>
            }
          />

          <Route
            path="/settings"
            element={
              <ProtectedRoute role="admin">
                <Settings />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </div>
  )
}
