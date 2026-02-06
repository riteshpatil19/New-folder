import { Navigate } from "react-router-dom"
import { auth } from "../firebase"

const ProtectedRoute = ({ children, adminOnly }) => {
  const user = auth.currentUser

  if (!user) return <Navigate to="/login" />

  if (adminOnly && !user?.email?.includes("admin")) {
    return <Navigate to="/unauthorized" />
  }

  return children
}

export default ProtectedRoute
