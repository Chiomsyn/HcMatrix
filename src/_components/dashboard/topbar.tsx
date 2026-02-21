import { Bell, HelpCircle } from "lucide-react";
import Image from "next/image";

export default function Topbar() {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex w-full flex-col">
        <div className="flex self-end gap-4">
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
              <span className="absolute top-1 right-2 w-2 h-2 bg-red-500 text-white text-xs rounded-full flex items-center justify-center" />
            </button>
          </div>

          {/* Profile Image */}
          <Image
            src={"/images/profile-img.svg"}
            height={5000}
            width={5000}
            alt="logo"
            className="w-8 h-8 object-contain self-center"
          />
        </div>
      </div>
    </header>
  );
}
