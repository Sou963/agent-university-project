import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import MobileNavigation from "./MobileNavigation";

export default function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const openSidebar = () => setSidebarOpen(true);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="flex h-[100dvh] overflow-hidden bg-bg">
      <Sidebar open={sidebarOpen} onClose={closeSidebar} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header onMenu={openSidebar} />
        <main className="min-h-0 flex-1 overflow-hidden">
          <Outlet context={{ onMenu: openSidebar }} />
        </main>
      </div>
      <MobileNavigation />
    </div>
  );
}
