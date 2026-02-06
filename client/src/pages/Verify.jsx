import React, { useEffect, useState } from "react"
import { getToken } from "../utils/getToken"

const Verify = () => {
  const [waste, setWaste] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchWaste = async () => {
    try {
      const token = await getToken()

      const res = await fetch("http://localhost:5000/api/waste/pending", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await res.json()
      setWaste(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchWaste()
  }, [])

  const updateStatus = async (id, action) => {
    const token = await getToken()

    await fetch(`http://localhost:5000/api/waste/${action}/${id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    setWaste(waste.filter(item => item._id !== id))
  }

  if (loading) return <p>Loading...</p>

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold">Verify Waste</h2>

      {waste.length === 0 && <p>No pending waste</p>}

      {waste.map(item => (
        <div key={item._id} className="border p-4 mt-4 rounded">
          <p className="font-semibold">{item.type}</p>
          <p className="text-sm">{item.userName}</p>

          <div className="mt-2 space-x-2">
            <button
              onClick={() => updateStatus(item._id, "approve")}
              className="bg-green-600 text-white px-3 py-1 rounded"
            >
              Approve
            </button>

            <button
              onClick={() => updateStatus(item._id, "reject")}
              className="bg-red-600 text-white px-3 py-1 rounded"
            >
              Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Verify
