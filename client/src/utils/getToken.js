import { auth } from "../firebase"

export const getToken = async () => {
  const user = auth.currentUser
  if (!user) throw new Error("User not logged in")
  return await user.getIdToken()
}
