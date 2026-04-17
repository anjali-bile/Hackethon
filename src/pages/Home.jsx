import Navbar from "../components/Navbar";
import ImageCard from "../components/ImageCard";
import { useNavigate } from "react-router-dom";

import soldier from "../assets/soldier.jpg";
import parade from "../assets/parade.jpg";
import training from "../assets/training.jpg";

export default function Home() {

  const navigate = useNavigate(); // ✅ FIX

  return (
    <div className="min-h-screen bg-black text-white">

      {/* NAVBAR */}
      <Navbar />

      {/* 🔥 HERO SECTION */}
      <div className="h-[70vh] flex flex-col justify-center items-center text-center px-6 bg-gradient-to-b from-black via-gray-900 to-black">

        <h1 className="text-5xl md:text-6xl font-bold text-orange-400 animate-pulse">
          INDIAN ARMY PORTAL 🪖
        </h1>

        <p className="text-green-400 mt-4 text-lg">
          Discipline • Honour • Courage • Sacrifice
        </p>

        <p className="text-gray-300 mt-6 max-w-2xl">
          Welcome to the Indian Army inspired portal.
          Explore soldiers, training programs, and national parade highlights
          through an interactive and modern UI experience.
        </p>

        {/* ✅ FIXED BUTTON */}
        <button
          onClick={() => navigate("/dashboard")}
          className="mt-6 px-6 py-3 bg-green-600 hover:bg-green-700 rounded-xl transition transform hover:scale-105 shadow-lg"
        >
          🚀 Explore Now
        </button>

      </div>

      {/* 🖼️ CARDS SECTION */}
      <div className="grid md:grid-cols-3 gap-6 p-10">

        <ImageCard
          img={soldier}
          title="Soldier Life"
          path="/soldier"
        />

        <ImageCard
          img={training}
          title="Training"
          path="/training"
        />

        <ImageCard
          img={parade}
          title="Parade"
          path="/parade"
        />

      </div>

      {/* 💡 EXTRA SECTION (MAKES IT LOOK REAL) */}
      <div className="bg-gray-900 p-10 text-center">

        <h2 className="text-2xl text-orange-400 font-bold">
          Why This Portal?
        </h2>

        <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
          This platform is designed to showcase the discipline, strength,
          and dedication of the Indian Army through a modern and interactive UI.
          It demonstrates real-world frontend development skills using React.
        </p>

      </div>

    </div>
  );
}