// "use client";

import React from "react";
import Link from "next/link";

interface SidebarItemProps {
  href: string;
  label: string;
  icon: React.ElementType;
  active?: boolean;
  collapsed?: boolean;
  onClick?: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({
  href,
  label,
  icon: Icon,
  active = false,
  collapsed = false,
  onClick,
}) => {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`
        flex items-center gap-3 px-4 py-3 rounded-md transition
        ${
          active
            ? "bg-green-100 text-green-900 font-medium"
            : "text-green-900 hover:bg-green-100"
        }
      `}
    >
      <Icon className="h-5 w-5 shrink-0" />

      {/* Hide text when collapsed */}
      {!collapsed && <span>{label}</span>}
    </Link>
  );
};

export default SidebarItem;