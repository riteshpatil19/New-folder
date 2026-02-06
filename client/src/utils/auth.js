export const isTokenExpired = () => {
  const loginTime = localStorage.getItem("loginTime")
  if (!loginTime) return true

  const maxTime = 7 * 24 * 60 * 60 * 1000 // 7 days
  return Date.now() - loginTime > maxTime
}

export const logout = () => {
  localStorage.clear()
  window.location.href = "/"
}
