import { ReactNode } from "react";
import DashboardSidebar from "./dashboard-sidebar";
import { ClientProviders } from "@/components/providers/ClientProviders";
// import AuthSessionProvider from "@/components/providers/session-providers";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <ClientProviders>
      <div className="bg-gray-50">
        <div className="flex h-screen w-11/12 mx-auto ">
          {/* Sidebar */}
          <DashboardSidebar />
          {/* Main content */}
          <main className="flex-1 overflow-y-auto  no-scrollbar">
            {/* Page content */}
            <div className="p-6">{children}</div>
          </main>
        </div>
      </div>
    </ClientProviders>
  );
}
