import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { DashboardHeader } from "./DashboardHeader";
import { DemoNotice } from "../../shared/ui/DemoNotice";
import { MobileNavigation } from "./MobileNavigation";

export function DashboardLayout() {
  return (
    <div className="dashboard">
      <Sidebar />
      <div className="dashboard-main">
        <DashboardHeader />
        <main className="panel-content">
          <DemoNotice />
          <Outlet />
        </main>
      </div>
      <MobileNavigation />
    </div>
  );
}
