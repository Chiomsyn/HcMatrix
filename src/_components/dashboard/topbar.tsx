"use client";

import { Bell, HelpCircle, Menu } from "lucide-react";
import Image from "next/image";
import { Button } from "../ui/button";

interface TopbarProps {
  isMobile: boolean;
  onMenuClick: () => void;
}

export default function Topbar({ isMobile, onMenuClick }: TopbarProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-4 md:px-6 py-3">
      <div className="flex items-center justify-between">
        {/* Left section - Menu button for mobile */}
        <div className="flex items-center">
          {isMobile && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onMenuClick}
              className="mr-2"
            >
              <Menu className="h-5 w-5" />
            </Button>
          )}
        </div>

        {/* Right section - Icons and Profile */}
        <div className="flex items-center gap-2 md:gap-4">
          {/* Help */}
          <button
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            aria-label="Help"
          >
            <HelpCircle className="w-5 h-5" />
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200 relative"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-2 w-2 h-2 bg-red-500 rounded-full" />
            </button>
          </div>

          {/* Profile Image */}
          <div className="flex items-center gap-2">
            <Image
              src={"/images/profile-img.svg"}
              height={32}
              width={32}
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover"
            />
            {!isMobile && (
              <div className="hidden md:block text-sm">
                <p className="font-medium text-gray-700">John Doe</p>
                <p className="text-xs text-gray-500">Administrator</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
