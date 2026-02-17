import { Outlet } from "react-router-dom";
import AppNavbar from "./AppNavbar";

const AppShell = () => {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppNavbar />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
};

export default AppShell;
