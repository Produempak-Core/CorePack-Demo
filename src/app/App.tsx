import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "../pages/HomePage";
import NotFoundPage from "../pages/NotFoundPage";
import ScreenPage from "../pages/ScreenPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home-institucional" replace />} />
      <Route path="/mapa" element={<HomePage />} />
      <Route path="/index.html" element={<Navigate to="/" replace />} />
      <Route path="/:route" element={<ScreenPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
