import { Link, useLocation, useNavigate } from "react-router-dom"
import { useEffect } from "react"
import {
  Home as HomeIcon,
  Recycle,
  Trophy,
  MessageSquare,
  FileText,
  Gift,
  ShieldCheck,
  Settings
} from "lucide-react"

export default function Sidebar({ open, onHomeClick }) {
  const location = useLocation()
  const navigate = useNavigate()

  const token = localStorage.getItem("token")
  const role = localStorage.getItem("role") 
  const loginTime = localStorage.getItem("loginTime")

  useEffect(() => {
    if (!token || !loginTime) return

    const MAX_SESSION = 7 * 24 * 60 * 60 * 1000 // 7 days
    const expired = Date.now() - Number(loginTime) > MAX_SESSION

    if (expired) {
      localStorage.clear()
      navigate("/")
    }
  }, [token, loginTime, navigate])

  if (!token) return null

  const menu = [
    { name: "Home", path: "/", icon: HomeIcon, onClick: onHomeClick },
    { name: "Collect Waste", path: "/collect", icon: Recycle },
    { name: "Leaderboard", path: "/leaderboard", icon: Trophy },
    { name: "Messages", path: "/messages", icon: MessageSquare },
    { name: "Report Waste", path: "/report", icon: FileText },
    { name: "Rewards", path: "/rewards", icon: Gift },

    { name: "Verify", path: "/verify", icon: ShieldCheck, adminOnly: true },
    { name: "Settings", path: "/settings", icon: Settings, adminOnly: true }
  ]

  const filteredMenu =
    role === "admin"
      ? menu
      : menu.filter(item => !item.adminOnly)

  return (
    <aside
      className={`fixed top-16 left-0 w-64 h-[calc(100vh-4rem)] bg-white border-r
      transition-transform duration-300
      ${open ? "translate-x-0" : "-translate-x-full"}`}
    >
      <nav className="px-4 py-6 space-y-1">
        {filteredMenu.map((item) => {
          const Icon = item.icon
          const active = location.pathname === item.path

          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={item.onClick}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg
                ${
                  active
                    ? "bg-green-100 text-green-800"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
            >
              <Icon size={18} />
              <span className="font-medium">{item.name}</span>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}

