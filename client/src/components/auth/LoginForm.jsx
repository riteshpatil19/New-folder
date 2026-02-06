import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"

const API = "http://localhost:5000/api/auth"

export default function LoginForm({ onSuccess }) {
  const [role, setRole] = useState("user")
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const login = async () => {
    setError("")

    if (!username || !password) {
      setError("Username and password required")
      return
    }

    try {
      setLoading(true)

      const res = await fetch(`${API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          password,
          role // ✅ role validation
        })
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.message || "Login failed")
        return
      }

      // ✅ STORE AUTH DATA (IMPORTANT)
      localStorage.setItem("token", data.token)
      localStorage.setItem("role", data.role)
      localStorage.setItem("userEmail", data.email)
      localStorage.setItem("loginTime", Date.now().toString()) // ✅ for auto logout
      localStorage.setItem("isLoggedIn", "true")

      onSuccess()
    } catch (err) {
      setError("Server error during login")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-bold">Login</h2>

      {/* ROLE */}
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="w-full border px-3 py-2 rounded"
      >
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>

      <input
        placeholder="Username"
        className="w-full border px-3 py-2 rounded"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          className="w-full border px-3 py-2 rounded pr-10"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-2 top-2 text-gray-500"
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        onClick={login}
        disabled={loading}
        className="w-full bg-green-600 text-white py-2 rounded"
      >
        {loading ? "Logging in..." : "Login"}
      </button>
    </div>
  )
}
