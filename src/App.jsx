import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";

import Home from "./pages/Home";
import Soldier from "./pages/Soldier";
import Parade from "./pages/Parade";
import Training from "./pages/Training";

export default function App() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />
      <Route path="/soldier" element={<Soldier />} />
      <Route path="/parade" element={<Parade />} />
      <Route path="/training" element={<Training />} />
      
<Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}