import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useAuth } from "./auth";
import { Topbar } from "./components/Topbar";
import { Garage } from "./pages/Garage";
import { GarageCarDetail } from "./pages/GarageCarDetail";
import { GarageAddService } from "./pages/GarageAddService";
import { GarageServiceDetail } from "./pages/GarageServiceDetail";
import { Home } from "./pages/Home";
import { Household } from "./pages/Household";
import { HouseholdDetail } from "./pages/HouseholdDetail";
import { Login } from "./pages/Login";
import { Mechanics } from "./pages/Mechanics";
import { Profile } from "./pages/Profile";

export function App() {
  const location = useLocation();
  const { signedIn, ready } = useAuth();
  const home = location.pathname === "/";
  const login = location.pathname === "/login";
  const path = location.pathname;
  const appPanel =
    path === "/garage" ||
    path.startsWith("/garage/") ||
    path === "/household" ||
    path.startsWith("/household/") ||
    path === "/profile" ||
    (path === "/mechanics" && ready && signedIn);

  return (
    <div
      className={`app-shell${home ? " home-shell" : ""}${login ? " login-shell" : ""}${appPanel ? " garage-app-shell" : ""}`}
    >
      {!login && !appPanel ? <Topbar overlay={home} /> : null}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/garage" element={<Garage />} />
        <Route path="/garage/:carId" element={<GarageCarDetail />} />
        <Route path="/garage/:carId/services/new" element={<GarageAddService />} />
        <Route
          path="/garage/:carId/services/:serviceId"
          element={<GarageServiceDetail />}
        />
        <Route path="/household" element={<Household />} />
        <Route path="/household/:householdId" element={<HouseholdDetail />} />
        <Route path="/mechanics" element={<Mechanics />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
