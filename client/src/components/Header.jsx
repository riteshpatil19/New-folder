import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  Menu,
  Leaf,
  Bell,
  Coins,
  LogIn,
  LogOut,
  Search,
  User
} from "lucide-react"
import AuthModal from "./auth/AuthModal"

export default function Header({ onMenuClick }) {
  const navigate = useNavigate()

  const [loggedIn, setLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  )
  const [showLogin, setShowLogin] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)

  // ✅ LOGIN SUCCESS CALLBACK
  const loginSuccess = () => {
    setLoggedIn(true)
    setShowLogin(false)
    localStorage.setItem("isLoggedIn", "true")
    localStorage.setItem("loginTime", Date.now().toString())
  }

  // ✅ LOGOUT FUNCTION
  const logout = () => {
    localStorage.clear()
    setLoggedIn(false)
    setShowProfileMenu(false)
    navigate("/")
  }

  // ✅ AUTO LOGOUT ON TOKEN EXPIRY (7 DAYS)
  useEffect(() => {
    const token = localStorage.getItem("token")
    const loginTime = localStorage.getItem("loginTime")

    if (!token || !loginTime) return

    const MAX_SESSION = 7 * 24 * 60 * 60 * 1000 // 7 days
    const now = Date.now()

    if (now - Number(loginTime) > MAX_SESSION) {
      logout()
    }
  }, [])

  return (
    <>
      <header className="bg-white border-b px-4 py-3 h-16">
        <div className="flex items-center justify-between gap-4">

          {/* LEFT */}
          <div className="flex items-center gap-3">
            <Menu className="h-6 w-6 cursor-pointer" onClick={onMenuClick} />
            <Link to="/" className="flex items-center gap-2">
              <Leaf className="h-6 w-6 text-green-600" />
              <span className="font-bold">Zero-Waste</span>
            </Link>
          </div>

          {/* SEARCH */}
          <div className="flex-1 max-w-xl hidden md:block">
            <div className="relative">
              <input
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2 border rounded-full text-sm"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-4 relative">

            {/* SHOW ONLY AFTER LOGIN */}
            {loggedIn && (
              <>
                <Bell className="h-5 w-5 cursor-pointer" />

                <div className="flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full">
                  <Coins className="h-4 w-4 text-green-600" />
                  <span className="text-sm">0.00</span>
                </div>
              </>
            )}

            {!loggedIn ? (
              <button
                onClick={() => setShowLogin(true)}
                className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
              >
                Login <LogIn size={16} />
              </button>
            ) : (
              <>
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="bg-gray-100 p-2 rounded-full"
                >
                  <User size={18} />
                </button>

                {showProfileMenu && (
                  <div className="absolute right-0 top-12 bg-white border rounded-lg shadow-md w-32">
                    <button
                      onClick={logout}
                      className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center gap-2"
                    >
                      <LogOut size={14} className="text-red-500" />
                      Logout
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </header>

      {/* LOGIN MODAL */}
      {showLogin && (
        <AuthModal
          onClose={() => setShowLogin(false)}
          onSuccess={loginSuccess}
        />
      )}
    </>
  )
}
