import React from "react"
import {
  Coins,
  ArrowUpRight,
  ArrowDownRight,
  Gift,
  AlertCircle
} from "lucide-react"

const balance = 420

const transactions = [
  {
    id: 1,
    type: "earned",
    amount: 50,
    description: "Waste reported",
    date: "2026-02-01"
  },
  {
    id: 2,
    type: "earned",
    amount: 80,
    description: "Waste collected",
    date: "2026-02-02"
  },
  {
    id: 3,
    type: "redeemed",
    amount: 100,
    description: "Gift voucher redeemed",
    date: "2026-02-03"
  }
]

const rewards = [
  {
    id: 1,
    name: "Amazon Gift Card",
    cost: 200,
    description: "₹200 Amazon voucher",
    info: "Delivered via email"
  },
  {
    id: 2,
    name: "Plant Sapling",
    cost: 100,
    description: "Eco-friendly plant",
    info: "Collect from office"
  }
]

const Rewards = () => {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Rewards</h1>

      {/* BALANCE CARD */}
      <div className="bg-white rounded-xl shadow p-6 mb-8 border-l-4 border-green-500">
        <div className="flex items-center gap-4">
          <Coins className="h-12 w-12 text-green-600" />
          <div>
            <p className="text-gray-500">Available Points</p>
            <h2 className="text-4xl font-bold text-green-600">{balance}</h2>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* TRANSACTIONS */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Recent Transactions</h2>
          <div className="bg-white rounded-xl shadow divide-y">
            {transactions.map(tx => (
              <div key={tx.id} className="p-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  {tx.type === "earned" ? (
                    <ArrowUpRight className="text-green-500" />
                  ) : (
                    <ArrowDownRight className="text-red-500" />
                  )}
                  <div>
                    <p className="font-medium">{tx.description}</p>
                    <p className="text-sm text-gray-500">{tx.date}</p>
                  </div>
                </div>
                <span
                  className={`font-semibold ${
                    tx.type === "earned"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {tx.type === "earned" ? "+" : "-"}
                  {tx.amount}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* AVAILABLE REWARDS */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Available Rewards</h2>

          {rewards.length ? (
            <div className="space-y-4">
              {rewards.map(reward => (
                <div
                  key={reward.id}
                  className="bg-white p-4 rounded-xl shadow"
                >
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-semibold">{reward.name}</h3>
                    <span className="text-green-600 font-bold">
                      {reward.cost} pts
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {reward.description}
                  </p>
                  <p className="text-xs text-gray-500 mb-3">
                    {reward.info}
                  </p>

                  <button
                    disabled={balance < reward.cost}
                    className="w-full bg-green-600 text-white py-2 rounded-lg disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    <Gift size={16} />
                    Redeem
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
              <div className="flex items-center gap-2">
                <AlertCircle className="text-yellow-500" />
                <p>No rewards available</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Rewards
