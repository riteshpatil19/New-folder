import React, { useEffect, useState } from "react"
import { Trophy, Award, User, Crown } from "lucide-react"

const Bord = () => {
  const [leaderboardData, setLeaderboardData] = useState([])

  useEffect(() => {
    fetch("http://localhost:5000/api/users/leaderboard")
      .then((res) => res.json())
      .then((data) => {
        // add level calculation
        const withLevels = data.map((u) => ({
          ...u,
          level: Math.floor(u.points / 100) + 1
        }))
        setLeaderboardData(withLevels)
      })
      .catch((err) => console.error("Leaderboard fetch error:", err))
  }, [])

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <Trophy className="text-green-600" />
        Leaderboard
      </h1>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold">Rank</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">User</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Points</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Level</th>
            </tr>
          </thead>

          <tbody>
            {leaderboardData.map((user, index) => (
              <tr
                key={user._id}
                className="border-t hover:bg-gray-50 transition"
              >
                <td className="px-4 py-3">
                  {index < 3 ? (
                    <Crown
                      className={`h-5 w-5 ${
                        index === 0
                          ? "text-yellow-400"
                          : index === 1
                          ? "text-gray-400"
                          : "text-yellow-600"
                      }`}
                    />
                  ) : (
                    index + 1
                  )}
                </td>

                <td className="px-4 py-3 flex items-center gap-2">
                  <User className="h-5 w-5 text-gray-500" />
                  <span className="font-medium">{user.name}</span>
                </td>

                <td className="px-4 py-3 flex items-center gap-2">
                  <Award className="h-4 w-4 text-green-600" />
                  {user.points}
                </td>

                <td className="px-4 py-3">
                  <span className="px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm">
                    Level {user.level}
                  </span>
                </td>
              </tr>
            ))}

            {leaderboardData.length === 0 && (
              <tr>
                <td colSpan="4" className="px-4 py-6 text-center text-gray-500">
                  No leaderboard data yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Bord
