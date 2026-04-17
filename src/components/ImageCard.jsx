import { useNavigate } from "react-router-dom";

export default function ImageCard({ img, title, path }) {

  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(path)}
      className="cursor-pointer hover:scale-105 transition"
    >
      <img src={img} className="rounded-xl h-60 w-full object-cover" />
      <h2 className="text-center mt-2">{title}</h2>
    </div>
  );
}