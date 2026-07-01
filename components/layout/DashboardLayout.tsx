// "use client";

import React from "react";
import Sidebar from "./Sidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
  topbar?: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  topbar,
}) => {
  return (
    <div className="flex h-screen w-full bg-gray-200 overflow-hidden">

      <Sidebar />

   
      <div className="flex flex-1 flex-col overflow-hidden">
   
        {topbar && (
          <header className="h-16 flex items-center justify-between px-6 border-b border-gray-100 bg-gray-200">
            {topbar}
          </header>
        )}

     
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;