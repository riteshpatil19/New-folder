import React, { useState, useEffect } from "react"
import { MapPin, Upload } from "lucide-react"

const Report = () => {
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)

  const [location, setLocation] = useState("")
  const [status, setStatus] = useState("idle") 
  const [message, setMessage] = useState("")
  const [reports, setReports] = useState([])

  const token = localStorage.getItem("token")

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (!file) return

    setImage(file)
    setPreview(URL.createObjectURL(file))
    setStatus("idle")
    setMessage("")
  }

  const verifyWaste = () => {
    if (!image) return
    setStatus("verifying")
    setMessage("Verifying waste...")

    setTimeout(() => {
      setStatus("success")
    }, 1500)
  }

  useEffect(() => {
    if (image) verifyWaste()
  }, [image])


  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => resolve(reader.result)
      reader.onerror = reject
    })

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (status !== "success" || !location || !image) {
      setMessage("Upload image & enter location")
      return
    }

    try {
      const base64Image = await toBase64(image)

      const res = await fetch("http://localhost:5000/api/reports", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          location,
          image: base64Image,
          status: "collected" 
        })
      })

      if (!res.ok) throw new Error("Failed")

      const saved = await res.json()

      setReports((prev) => [
        {
          id: saved._id,
          location: saved.location,
          status: "Collected",
          date: new Date(saved.createdAt).toLocaleDateString()
        },
        ...prev
      ])

      setMessage("Waste collected successfully ✅")

      setImage(null)
      setPreview(null)
      setLocation("")
      setStatus("idle")
    } catch (err) {
      setMessage("Failed to submit report ❌")
    }
  }

  useEffect(() => {
    if (!token) return

    fetch("http://localhost:5000/api/reports/my", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then((res) => res.json())
      .then((data) => {
        setReports(
          data.map((r) => ({
            id: r._id,
            location: r.location,
            status: r.status,
            date: new Date(r.createdAt).toLocaleDateString()
          }))
        )
      })
  }, [])


 

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* FORM */}
      <div className="bg-white p-6 rounded-xl shadow mb-10">
        <h2 className="text-2xl font-bold mb-4">Report Waste</h2>

        <label className="block mb-3 font-medium">Upload Image</label>
        <label className="flex items-center justify-center border-2 border-dashed p-6 rounded-lg cursor-pointer">
          <Upload className="h-5 w-5 mr-2" />
          Click to upload
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />
        </label>

        {preview && (
          <img src={preview} alt="preview" className="mt-4 rounded max-h-48" />
        )}

        <div className="mt-4">
          <label className="block mb-1 font-medium">Location</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <input
              className="w-full pl-10 py-2 border rounded"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
         
        </div>

        <button
          onClick={handleSubmit}
          className="mt-6 w-full bg-green-600 text-white py-2 rounded"
        >
          Submit Report
        </button>

        {message && (
          <p className="text-center text-green-600 mt-3">{message}</p>
        )}
      </div>

      <h3 className="text-xl font-semibold mb-3">Collected Waste</h3>

      <div className="bg-white rounded shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Location</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Date</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => (
              <tr key={r.id} className="border-t">
                <td className="p-3">{r.location}</td>
                <td className="p-3 capitalize">{r.status}</td>
                <td className="p-3">{r.date}</td>
              </tr>
            ))}
            {reports.length === 0 && (
              <tr>
                <td colSpan="3" className="p-4 text-center text-gray-500">
                  No reports yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Report
