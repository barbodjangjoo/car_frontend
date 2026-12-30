import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { RouteEffects } from "./RouteEffects";

import { DashboardLayout } from "../layouts/dashboard/DashboardLayout";

import { NotFoundPage } from "./NotFoundPage";

const HomePage = lazy(() =>
  import("../features/home/HomePage").then((module) => ({ default: module.HomePage })),
);
const LoginPage = lazy(() =>
  import("../features/auth/LoginPage").then((module) => ({ default: module.LoginPage })),
);
const GaragePage = lazy(() =>
  import("../features/garage/GaragePage").then((module) => ({
    default: module.GaragePage,
  })),
);
const AddCarPage = lazy(() =>
  import("../features/garage/AddCarPage").then((module) => ({
    default: module.AddCarPage,
  })),
);
const CarDetailPage = lazy(() =>
  import("../features/garage/CarDetailPage").then((module) => ({
    default: module.CarDetailPage,
  })),
);
const EditCarPage = lazy(() =>
  import("../features/garage/EditCarPage").then((module) => ({
    default: module.EditCarPage,
  })),
);
const AddServicePage = lazy(() =>
  import("../features/services/AddServicePage").then((module) => ({
    default: module.AddServicePage,
  })),
);
const ServiceDetailPage = lazy(() =>
  import("../features/services/ServiceDetailPage").then((module) => ({
    default: module.ServiceDetailPage,
  })),
);
const ServicesPage = lazy(() =>
  import("../features/services/ServicesPage").then((module) => ({
    default: module.ServicesPage,
  })),
);
const HouseholdsPage = lazy(() =>
  import("../features/households/HouseholdsPage").then((module) => ({
    default: module.HouseholdsPage,
  })),
);
const HouseholdDetailPage = lazy(() =>
  import("../features/households/HouseholdDetailPage").then((module) => ({
    default: module.HouseholdDetailPage,
  })),
);
const InvitePage = lazy(() =>
  import("../features/households/InvitePage").then((module) => ({
    default: module.InvitePage,
  })),
);
const CatalogPage = lazy(() =>
  import("../features/catalog/CatalogPage").then((module) => ({
    default: module.CatalogPage,
  })),
);
const ProfilePage = lazy(() =>
  import("../features/profile/ProfilePage").then((module) => ({
    default: module.ProfilePage,
  })),
);
const InstallPage = lazy(() =>
  import("../features/install/InstallPage").then((module) => ({
    default: module.InstallPage,
  })),
);
const NotificationsPage = lazy(() =>
  import("../features/notifications/NotificationsPage").then((module) => ({
    default: module.NotificationsPage,
  })),
);

export function App() {
  return (
    <>
      <RouteEffects />
      <Suspense
        fallback={
          <div className="route-loading" role="status">
            در حال آماده‌سازی صفحه…
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route element={<DashboardLayout />}>
            <Route path="/garage" element={<GaragePage />} />
            <Route path="/garage/new" element={<AddCarPage />} />
            <Route path="/garage/:carId" element={<CarDetailPage />} />
            <Route path="/garage/:carId/edit" element={<EditCarPage />} />
            <Route path="/garage/:carId/services/new" element={<AddServicePage />} />
            <Route
              path="/garage/:carId/services/:serviceId"
              element={<ServiceDetailPage />}
            />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/household" element={<HouseholdsPage />} />
            <Route path="/household/:householdId" element={<HouseholdDetailPage />} />
            <Route path="/households/join/:token" element={<InvitePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/install" element={<InstallPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  );
}
