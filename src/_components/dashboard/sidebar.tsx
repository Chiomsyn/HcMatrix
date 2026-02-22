"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Calendar,
  DollarSign,
  Clock,
  ChartColumn,
  LucideLuggage,
  FileText,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { toast } from "sonner";
import Image from "next/image";
import { Button } from "../ui/button";

const navigation = [
  {
    links: [
      {
        name: "Dashboard",
        route: "/dashboard",
        icon: <LayoutDashboard className="w-5 h-5" />,
      },
      {
        name: "Employees",
        route: "/employees",
        icon: <Users className="w-5 h-5" />,
      },
      {
        name: "Time & Attendance",
        route: "/time-attendance",
        icon: <Clock className="w-5 h-5" />,
      },
      {
        name: "Recruitment",
        route: "/recruitment",
        icon: <LucideLuggage className="w-5 h-5" />,
      },
      {
        name: "Payroll",
        route: "/payroll",
        icon: <DollarSign className="w-5 h-5" />,
      },
      {
        name: "Calendar",
        route: "/calendar",
        icon: <Calendar className="w-5 h-5" />,
      },
      {
        name: "Reports",
        route: "/reports",
        icon: <ChartColumn className="w-5 h-5" />,
      },
      {
        name: "Documents",
        route: "/documents",
        icon: <FileText className="w-5 h-5" />,
      },
      {
        name: "Settings",
        route: "/settings",
        icon: <Settings className="w-5 h-5" />,
      },
    ],
  },
];

interface SidebarProps {
  collapsed: boolean;
  onCollapse: (collapsed: boolean) => void;
  isMobile: boolean;
  onMobileClose?: () => void;
}

export default function Sidebar({
  collapsed,
  onCollapse,
  isMobile,
  onMobileClose,
}: SidebarProps) {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  if (!user) return null;

  const handleLogout = async () => {
    try {
      await logout();
      if (isMobile && onMobileClose) {
        onMobileClose();
      }
    } catch (error) {
      toast.error("Logout failed", {
        description: "Please try again",
      });
    }
  };

  const handleLinkClick = () => {
    if (isMobile && onMobileClose) {
      onMobileClose();
    }
  };

  return (
    <div
      className={`flex flex-col h-screen bg-white border-r border-gray-200 transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Header with Logo and Close button for mobile */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {(!collapsed || isMobile) && (
            <Image
              src={"/images/logo.png"}
              height={40}
              width={120}
              alt="logo"
              className="h-8 w-auto object-contain"
            />
          )}
          {collapsed && !isMobile && (
            <Image
              src={"/images/logo1.png"}
              height={40}
              width={60}
              alt="logo"
              className="h-8 w-auto object-contain"
            />
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-4">
        {navigation.map((section, idx) => (
          <div key={idx} className="mb-6">
            <div className="space-y-1">
              {section.links.map((link: any) => {
                const isActive =
                  pathname === link.route ||
                  pathname.startsWith(link.route + "/");
                return (
                  <Link
                    key={link.name}
                    href={link.route}
                    onClick={handleLinkClick}
                    className={`flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition-colors duration-200 ${
                      isActive
                        ? "bg-blue-50 text-blue-600 font-medium"
                        : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <div
                      className={`${isActive ? "text-blue-600" : "text-gray-400"}`}
                    >
                      {link.icon}
                    </div>
                    {(!collapsed || isMobile) && (
                      <span className="text-sm font-medium">{link.name}</span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}

        {/* Help Section - Only show when not collapsed or on mobile */}
        {(!collapsed || isMobile) && (
          <div className="border-t border-gray-200 pt-6 mt-4">
            <div className="bg-blue-50 p-4 mx-3 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-sm">Need Help?</h3>
              <p className="text-xs text-gray-600 mt-1">
                Contact HR support for assistance
              </p>
              <Button
                className="bg-white text-blue-600 shadow-none mt-3 font-normal w-full hover:bg-gray-50"
                size="sm"
              >
                Contact Support
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Desktop Collapse Button - Hidden on mobile */}
      {!isMobile && (
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={() => onCollapse(!collapsed)}
            className="flex items-center justify-center w-full p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors duration-200"
          >
            {collapsed ? (
              <ChevronRight className="w-5 h-5" />
            ) : (
              <>
                <ChevronLeft className="w-5 h-5 mr-2" />
                <span className="text-sm">Collapse</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Logout Button */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={handleLogout}
          className={`flex items-center ${collapsed && !isMobile ? "justify-center" : "justify-center gap-3"} w-full p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200`}
        >
          <LogOut className="w-5 h-5" />
          {(!collapsed || isMobile) && (
            <span className="text-sm font-medium">Logout</span>
          )}
        </button>
      </div>
    </div>
  );
}
