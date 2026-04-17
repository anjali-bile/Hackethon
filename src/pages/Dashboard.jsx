import { useState } from "react";

export default function Dashboard() {

  const [xp] = useState(1200);

  const rank = xp > 1000 ? "Captain" : "Soldier";

  return (
    <div className="min-h-screen bg-black text-white p-6">

      {/* HEADER */}
      <h1 className="text-4xl font-bold text-orange-400 text-center">
        🪖 Army Control Dashboard
      </h1>

      {/* PROFILE */}
      <div className="mt-8 bg-gray-900 p-6 rounded-xl flex justify-between items-center">

        <div>
          <h2 className="text-xl text-green-400">Rank: {rank}</h2>
          <p className="text-gray-400">XP: {xp}</p>
        </div>

        <div className="text-right">
          <p className="text-gray-400">Status</p>
          <p className="text-green-400">Active</p>
        </div>

      </div>

      {/* XP PROGRESS */}
      <div className="mt-6">
        <p className="mb-2 text-gray-400">Progress</p>
        <div className="w-full bg-gray-800 rounded-full h-4">
          <div
            className="bg-green-500 h-4 rounded-full"
            style={{ width: `${xp / 15}%` }}
          ></div>
        </div>
      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-6 mt-8">

        <div className="bg-gray-900 p-6 rounded-xl text-center">
          <h2 className="text-2xl text-green-400">24</h2>
          <p className="text-gray-400">Missions Completed</p>
        </div>

        <div className="bg-gray-900 p-6 rounded-xl text-center">
          <h2 className="text-2xl text-orange-400">5</h2>
          <p className="text-gray-400">Active Missions</p>
        </div>

        <div className="bg-gray-900 p-6 rounded-xl text-center">
          <h2 className="text-2xl text-green-400">89%</h2>
          <p className="text-gray-400">Training Level</p>
        </div>

      </div>

      {/* MISSIONS */}
      <div className="mt-10">

        <h2 className="text-2xl text-orange-400 mb-4">
          🎯 Active Missions
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-gray-900 p-6 rounded-xl">
            <h3 className="text-green-400 font-bold">
              Border Security
            </h3>
            <p className="text-gray-400 mt-2">
              Monitor and secure border area.
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl">
            <h3 className="text-green-400 font-bold">
              Rescue Operation
            </h3>
            <p className="text-gray-400 mt-2">
              Provide emergency rescue support.
            </p>
          </div>

        </div>

      </div>

      {/* NAVIGATION CARDS */}
      <div className="mt-10 grid md:grid-cols-4 gap-6 text-center">

        <div className="bg-gray-900 p-6 rounded-xl hover:bg-gray-800 transition cursor-pointer">
          🪖 Soldiers
        </div>

        <div className="bg-gray-900 p-6 rounded-xl hover:bg-gray-800 transition cursor-pointer">
          💪 Training
        </div>

        <div className="bg-gray-900 p-6 rounded-xl hover:bg-gray-800 transition cursor-pointer">
          🎖️ Parade
        </div>

        <div className="bg-gray-900 p-6 rounded-xl hover:bg-gray-800 transition cursor-pointer">
          📊 Stats
        </div>

      </div>

    </div>
  );
}