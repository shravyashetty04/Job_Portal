import { Outlet } from "react-router-dom";
import PlatformNavbar from "./PlatformNavbar";

export default function PlatformLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PlatformNavbar />
      <div className="flex-1">
        <Outlet />
      </div>
    </div>
  );
}
