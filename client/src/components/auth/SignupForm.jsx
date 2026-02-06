import { useState, useEffect } from "react"
import { Eye, EyeOff } from "lucide-react"

const API = "http://localhost:5000/api/auth"

export default function SignupForm({ onSuccess }) {
  const [step, setStep] = useState(1)

  const [email, setEmail] = useState("")
  const [otp, setOtp] = useState("")
  const [role, setRole] = useState("user")
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const [timer, setTimer] = useState(0)

  /* ================= TIMER ================= */
  useEffect(() => {
    if (timer <= 0) return
    const interval = setInterval(() => {
      setTimer(prev => prev - 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [timer])

  /* ================= SEND OTP ================= */
  const sendOtp = async () => {
    setError("")
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email")
      return
    }

    try {
      setLoading(true)
      const res = await fetch(`${API}/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      })

      const data = await res.json()

      if (!res.ok) {
        if (res.status === 429) {
          setError(data.message)
        } else {
          setError(data.message || "Failed to send OTP")
        }
        return
      }

      setStep(2)
      setTimer(60)
    } catch {
      setError("Server error while sending OTP")
    } finally {
      setLoading(false)
    }
  }

  /* ================= VERIFY OTP ================= */
  const verifyOtp = async () => {
    setError("")
    if (!otp) {
      setError("OTP is required")
      return
    }

    try {
      setLoading(true)
      const res = await fetch(`${API}/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp })
      })

      const data = await res.json()
      if (!res.ok) {
        setError(data.message || "Invalid OTP")
        return
      }

      setStep(3)
    } catch {
      setError("Server error during OTP verification")
    } finally {
      setLoading(false)
    }
  }

  /* ================= REGISTER ================= */
  const register = async () => {
    setError("")
    if (!username || password.length < 6) {
      setError("Username required & password must be at least 6 characters")
      return
    }

    try {
      setLoading(true)
      const res = await fetch(`${API}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          username,
          password,
          role
        })
      })

      const data = await res.json()
      if (!res.ok) {
        setError(data.message || "Registration failed")
        return
      }

      // reset
      setStep(1)
      setEmail("")
      setOtp("")
      setUsername("")
      setPassword("")
      setRole("user")
      setTimer(0)

      onSuccess()
    } catch {
      setError("Server error during registration")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-bold">Sign Up</h2>

      {/* STEP 1 */}
      {step === 1 && (
        <>
          <input
            type="email"
            placeholder="Email"
            className="w-full border px-3 py-2 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button
            onClick={sendOtp}
            disabled={loading || timer > 0}
            className="w-full bg-green-600 text-white py-2 rounded disabled:bg-gray-400"
          >
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>

          {timer > 0 && (
            <p className="text-sm text-gray-500 text-center">
              Please wait {timer}s before resending OTP
            </p>
          )}
        </>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <>
          <input
            placeholder="Enter OTP"
            className="w-full border px-3 py-2 rounded"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />

          <button
            onClick={verifyOtp}
            disabled={loading}
            className="w-full bg-green-600 text-white py-2 rounded"
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>

          <button
            onClick={sendOtp}
            disabled={timer > 0}
            className="w-full text-sm text-green-600 disabled:text-gray-400"
          >
            {timer > 0 ? `Resend OTP in ${timer}s` : "Resend OTP"}
          </button>
        </>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <>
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

          <button
            onClick={register}
            disabled={loading}
            className="w-full bg-green-600 text-white py-2 rounded"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </>
      )}

      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  )
}
