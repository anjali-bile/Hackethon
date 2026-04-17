import parade from "../assets/parade.jpg";

export default function Parade() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white">

      {/* HEADER */}
      <div className="text-center py-10">
        <h1 className="text-5xl font-bold text-orange-400">
          Republic Day Parade 🇮🇳
        </h1>
        <p className="text-green-400 mt-2">
          National Pride • Unity • Strength
        </p>
      </div>

      {/* IMAGE GRID STYLE (DIFFERENT LOOK) */}
      <div className="grid md:grid-cols-2 gap-6 px-10">

        <img
          src={parade}
          className="rounded-2xl h-[300px] w-full object-cover hover:scale-105 transition"
        />

        <div className="flex flex-col justify-center">
          <h2 className="text-2xl font-bold text-white">
            Parade Highlights
          </h2>

          <ul className="mt-4 text-gray-300 space-y-2">
            <li>✔ Military March Past</li>
            <li>✔ Advanced Weapon Display</li>
            <li>✔ Cultural Performances</li>
            <li>✔ Air Force Flypast</li>
          </ul>
        </div>

      </div>

      {/* INFO CARDS */}
      <div className="grid md:grid-cols-3 gap-6 p-10 mt-10">

        <div className="bg-black/60 p-6 rounded-xl border border-white/10">
          <h2 className="text-orange-400 font-bold">Power</h2>
          <p className="text-gray-300 mt-2">
            Displays military strength of India.
          </p>
        </div>

        <div className="bg-black/60 p-6 rounded-xl border border-white/10">
          <h2 className="text-green-400 font-bold">Unity</h2>
          <p className="text-gray-300 mt-2">
            Soldiers from all forces come together.
          </p>
        </div>

        <div className="bg-black/60 p-6 rounded-xl border border-white/10">
          <h2 className="text-orange-400 font-bold">Pride</h2>
          <p className="text-gray-300 mt-2">
            Represents the honor of the nation.
          </p>
        </div>

      </div>

    </div>
  );
}