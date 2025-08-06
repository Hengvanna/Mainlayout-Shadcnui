import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "../Layout/AppSidebar.jsx";
import Header from "../Layout/Header/Header.jsx";
import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <SidebarProvider>
      <div className="flex h-screen overflow-hidden">
        <AppSidebar />
        <div className="flex flex-col flex-1 w-screen">
          <Header />
          <main className="flex-1 overflow-y-auto p-4 bg-white">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
