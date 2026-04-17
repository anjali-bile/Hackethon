import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="fixed w-full flex justify-between p-4 bg-black/60 backdrop-blur-md z-50">

      <h1 className="text-orange-400 font-bold">
        🪖 Army Premium UI
      </h1>

      <div className="space-x-5">
        <Link to="/">Home</Link>
      </div>

    </div>
  );
}