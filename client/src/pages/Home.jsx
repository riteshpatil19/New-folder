import { Recycle, MapPin, Coins, Leaf } from "lucide-react"

export default function Home({ showImpact }) {
  return (
    <div className="space-y-10">

      {/* ALWAYS SHOW MESSAGE */}
      <section className="bg-white p-8 rounded-xl shadow-sm">
        <h1 className="text-3xl font-bold mb-4">
          Swachh Bharat Mission 🇮🇳
        </h1>
        <p className="text-gray-600 text-lg max-w-3xl">
          Zero2Hero aims to make India cleaner by encouraging citizens
          to report and collect waste responsibly.
        </p>
      </section>

      {/* SHOW ONLY AFTER HOME CLICK */}
      {showImpact && (
        <section className="bg-white p-8 rounded-xl shadow-sm">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Our Impact
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ImpactCard icon={Recycle} value="350 kg" label="Waste Collected" />
            <ImpactCard icon={MapPin} value="4" label="Reports Submitted" />
            <ImpactCard icon={Coins} value="0" label="Tokens Earned" />
            <ImpactCard icon={Leaf} value="175 kg" label="CO₂ Offset" />
          </div>
        </section>
      )}
    </div>
  )
}

function ImpactCard({ icon: Icon, value, label }) {
  return (
    <div className="bg-gray-50 border rounded-xl p-6 hover:shadow-md transition">
      <Icon className="h-8 w-8 text-green-600 mb-4" />
      <h3 className="text-2xl font-bold">{value}</h3>
      <p className="text-gray-600">{label}</p>
    </div>
  )
}
