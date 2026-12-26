import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Topbar } from "./components/Topbar";
import { Garage } from "./pages/Garage";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { Profile } from "./pages/Profile";

export function App() {
  const location = useLocation();
  const home = location.pathname === "/";

  return (
    <div className={`app-shell${home ? " home-shell" : ""}`}>
      <Topbar overlay={home} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/garage" element={<Garage />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
