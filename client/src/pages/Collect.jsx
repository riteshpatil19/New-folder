import React, { useEffect, useState } from "react"
import { MapPin, Calendar, CheckCircle } from "lucide-react"

const Collect = () => {
  const [reports, setReports] = useState([])
  const token = localStorage.getItem("token")

  useEffect(() => {
    if (!token) return

    fetch("http://localhost:5000/api/reports/my", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then((res) => res.json())
      .then((data) => {
        setReports(data)
      })
      .catch((err) => console.error("Fetch error:", err))
  }, [])

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* PAGE TITLE */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Collected Waste
        </h1>
        <p className="text-gray-500 text-sm">
          List of collected waste
        </p>
      </div>

      {/* WASTE LIST */}
      <div className="space-y-4">
        {reports.map((item) => (
          <div
            key={item._id}
            className="bg-white border rounded-xl p-5 shadow-sm hover:shadow-md transition"
          >
            {/* TOP */}
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-2 text-gray-800 font-medium">
                <MapPin className="h-5 w-5 text-green-600" />
                {item.location}
              </div>

              <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                <CheckCircle className="h-4 w-4" />
                {item.status}
              </span>
            </div>

            {/* DETAILS */}
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calendar className="h-4 w-4 text-gray-500" />
              {new Date(item.createdAt).toLocaleDateString()}
            </div>
          </div>
        ))}

        {reports.length === 0 && (
          <div className="text-center text-gray-500">
            No collected waste found
          </div>
        )}
      </div>
    </div>
  )
}

export default Collect
