// components/dashboard/sidebar.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Calendar,
  Bed,
  Package,
  PlusCircle,
  Pill,
  ClipboardList,
  Library,
  Stethoscope,
  Activity,
  FileText,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Home,
  AlertCircle,
  Bell,
  Search,
  DollarSign,
  Clock,
  ChartColumn,
  LucideLuggage,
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

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuth();
  const pathname = usePathname();

  if (!user) return null;

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      toast.error("Logout failed", {
        description: "Please try again",
      });
    }
  };

  return (
    <div
      className={`flex flex-col h-screen bg-white border-r border-gray-200 transition-all duration-300 ${collapsed ? "w-20" : "w-64"}`}
    >
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <Image
            src={"/images/logo.png"}
            height={5000}
            width={5000}
            alt="logo"
            className="w-40.5 h-8 object-contain self-center"
          />
          {!collapsed && (
            <Image
              src={"/images/logo1.png"}
              height={5000}
              width={5000}
              alt="logo"
              className="w-16 h-8 object-contain self-center"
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
                    className={`flex items-center gap-3 px-6 py-3 mx-2 rounded-lg transition-colors duration-200 ${
                      isActive
                        ? "bg-blue-50 text-pri-main font-medium"
                        : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <div
                      className={`${isActive ? "text-blue-600" : "text-gray-400"}`}
                    >
                      {link.icon}
                    </div>
                    {!collapsed && (
                      <span className="text-sm font-medium">{link.name}</span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}

        {!collapsed && (
          <div className="border-t border-gray-200 pt-10">
            <div className="bg-blue-50 p-3 mx-3 rounded border border-blue-200">
              <h2 className="font-semibold">Need Help?</h2>
              <p className="text-xs text-gray-600">
                Contact HR support for assistance
              </p>
              <Button className="bg-white text-pri-main shadow-none mt-1 mb-3 font-normal w-full">
                Contact Support
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Collapse Button */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={() => setCollapsed(!collapsed)}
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

      {/* Logout Button */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={handleLogout}
          className="flex items-center justify-center gap-3 w-full p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
        >
          <LogOut className="w-5 h-5" />
          {!collapsed && <span className="text-sm font-medium">Logout</span>}
        </button>
      </div>
    </div>
  );
}
