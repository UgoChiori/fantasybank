"use client";

import React, { useState } from "react";
// import Link from "next/link";
import {
  HomeIcon,
  UserIcon,
  Cog6ToothIcon,
  ChartBarIcon,
  XMarkIcon,
  Bars3Icon,
} from "@heroicons/react/24/outline";
import SidebarItem from "./SidebarItem";

interface SidebarLink {
  name: string;
  href: string;
  icon: React.ElementType;
}

const links: SidebarLink[] = [
  { name: "Dashboard", href: "/dashboard", icon: HomeIcon },
  { name: "Users", href: "/users", icon: UserIcon },
  { name: "Analytics", href: "/analytics", icon: ChartBarIcon },
  { name: "Settings", href: "/settings", icon: Cog6ToothIcon },
];

const Sidebar: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      {/* MOBILE TOGGLE */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-md bg-gray-200 shadow"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? (
          <XMarkIcon className="h-6 w-6 text-green-900" />
        ) : (
          <Bars3Icon className="h-6 w-6 text-green-900" />
        )}
      </button>

      {/* SIDEBAR */}
      <aside
        className={`fixed md:static top-0 left-0 h-screen bg-gray-200 border-r border-gray-100 shadow-sm transition-all duration-300 z-40
        ${collapsed ? "w-0 md:w-64 overflow-hidden" : "w-64"}`}
      >
        <div className="flex flex-col h-full">
          
          {/* LOGO AREA */}
          <div className="h-20 flex items-center px-6 border-b border-gray-100">
            <h1 className="text-green-900 font-bold text-lg">
              Fantasy Bank
            </h1>
          </div>

          {/* LINKS */}
    <nav className="flex-1 px-4 py-6 space-y-2">
  {links.map((link) => {
    const Icon = link.icon;

    return (
      <SidebarItem
        key={link.name}
        href={link.href}
        label={link.name}
        icon={Icon}
        collapsed={collapsed}
      />
    );
  })}
</nav>

          {/* FOOTER AREA */}
          <div className="p-4 border-t border-gray-100 text-sm text-gray-600">
            © 2026 Fantasy Bank
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;