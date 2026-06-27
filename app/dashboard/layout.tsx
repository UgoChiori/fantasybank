import React from "react";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex font-sans border border-black ">
      <nav className="w-[300px] h-screen bg-green-900 ">
        <h1>FantasyBank</h1>
      </nav>

      {children}
    </div>
  );
}
