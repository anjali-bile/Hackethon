import training from "../assets/training.jpg";

export default function Training() {
  return (
    <div className="p-10">

      <h1 className="text-4xl text-orange-400 font-bold">
        Army Training 💪
      </h1>

      <img src={training} className="mt-6 rounded-xl w-full h-[400px] object-cover" />

      <p className="mt-6 text-gray-300 leading-7">
        Training in the Indian Army is one of the toughest in the world.
        It includes physical fitness, weapon handling, survival skills, and teamwork.
      </p>

      <ul className="mt-6 space-y-3 text-gray-300">
        <li>✔ Physical Fitness Training</li>
        <li>✔ Combat Training</li>
        <li>✔ Weapon Handling</li>
        <li>✔ Mountain & Jungle Warfare</li>
      </ul>

    </div>
  );
}