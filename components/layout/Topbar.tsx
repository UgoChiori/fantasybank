"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { MagnifyingGlassIcon, BellIcon } from "@heroicons/react/24/outline";

interface TopbarProps {
  title?: string;
  showSearch?: boolean;
  actions?: React.ReactNode;
}

const Topbar: React.FC<TopbarProps> = ({
  title = "Dashboard",
  showSearch = true,
  actions,
}) => {
  return (
    <div className="flex w-full items-center justify-between gap-4">
      
      {/* LEFT: Title */}
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold text-green-900">
          {title}
        </h1>
      </div>

      {/* CENTER: Search */}
      {showSearch && (
        <div className="hidden md:flex flex-1 max-w-md">
          <div className="flex w-full items-center gap-2 rounded-md border border-gray-200 bg-gray-100 px-3 py-2">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
        </div>
      )}

      {/* RIGHT: Actions */}
      <div className="flex items-center gap-4">
        
        {/* Notifications */}
        <Button className="relative rounded-md p-2 hover:bg-gray-100 transition">
          <BellIcon className="h-6 w-6 text-green-900" />
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500" />
        </Button>

        {/* Custom actions (user menu, buttons, etc.) */}
        {actions}
      </div>
    </div>
  );
};

export default Topbar;