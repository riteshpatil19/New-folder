import { useState } from "react"
import LoginForm from "./LoginForm"
import SignupForm from "./SignupForm"

export default function AuthModal({ onClose, onSuccess }) {
  const [tab, setTab] = useState("login")

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-96 space-y-4">

        {/* TABS */}
        <div className="flex border rounded-lg overflow-hidden">
          <button
            onClick={() => setTab("login")}
            className={`flex-1 py-2 ${
              tab === "login" ? "bg-green-600 text-white" : "bg-gray-100"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setTab("signup")}
            className={`flex-1 py-2 ${
              tab === "signup" ? "bg-green-600 text-white" : "bg-gray-100"
            }`}
          >
            Sign Up
          </button>
        </div>

        {tab === "login" ? (
          <LoginForm onSuccess={onSuccess} />
        ) : (
          <SignupForm onSuccess={() => setTab("login")} />
        )}

        <button onClick={onClose} className="w-full border py-2 rounded">
          Close
        </button>
      </div>
    </div>
  )
}
