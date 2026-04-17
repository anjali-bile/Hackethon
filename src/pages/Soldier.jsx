import soldier from "../assets/soldier.jpg";

export default function Soldier() {
  return (
    <div className="min-h-screen bg-black text-white">

      {/* HERO SECTION */}
      <div className="relative h-[60vh]">
        <img
          src={soldier}
          className="w-full h-full object-cover opacity-70"
        />

        <div className="absolute inset-0 flex flex-col justify-center items-center text-center">
          <h1 className="text-5xl font-bold text-green-400">
            Soldier Life 🪖
          </h1>
          <p className="text-orange-400 mt-2">
            Courage • Sacrifice • Duty
          </p>
        </div>
      </div>

      {/* STORY SECTION */}
      <div className="p-10 max-w-4xl mx-auto">

        <h2 className="text-2xl font-bold text-white mb-4">
          Life of an Indian Soldier
        </h2>

        <p className="text-gray-300 leading-7">
          A soldier’s life is filled with discipline, responsibility, and courage.
          They serve in extreme weather conditions like snow-covered mountains,
          deserts, and dense forests to protect the nation.
        </p>

        <p className="text-gray-300 mt-4 leading-7">
          Every soldier undergoes intense physical and mental training to stay
          prepared for any situation. Their dedication ensures the safety of millions.
        </p>

        {/* HIGHLIGHT BOX */}
        <div className="mt-8 bg-green-900/20 p-6 rounded-xl border border-green-500">
          <h3 className="text-green-400 font-bold">Core Values</h3>
          <p className="text-gray-300 mt-2">
            Discipline • Loyalty • Bravery • Sacrifice
          </p>
        </div>

      </div>
    </div>
  );
}