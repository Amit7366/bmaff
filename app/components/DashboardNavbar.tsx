"use client";

import { useState } from "react";
import { ChevronDown, Search, Bell, Mail, Settings, PlusCircle, Monitor } from "lucide-react";
import ThemeToggle from "./theme-toggle";
import Image from "next/image";

export default function DashboardNavbar() {
  const [openStore, setOpenStore] = useState(false);

  return (
    <nav className="
      w-full flex items-center justify-between gap-4 
      px-4 md:px-6 py-2 
      bg-white dark:bg-gray-900 
      border-b border-gray-200 dark:border-gray-700
    ">
      {/* LEFT SECTION */}
      <div className="flex items-center gap-4 flex-1">
        
        

      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-3">
        {/* Language */}
        <button className="
          hidden md:flex items-center justify-center
          bg-gray-100 dark:bg-gray-800
          w-10 h-10 rounded-xl border border-gray-200 dark:border-gray-700
        ">
          🇺🇸
        </button>

        {/* Message */}
        <button className="
          relative flex items-center justify-center
          bg-gray-100 dark:bg-gray-800
          w-10 h-10 rounded-xl border border-gray-200 dark:border-gray-700
        ">
          <Mail size={18} />
        </button>

        {/* Notification */}
        <button className="
          relative flex items-center justify-center
          bg-gray-100 dark:bg-gray-800
          w-10 h-10 rounded-xl border border-gray-200 dark:border-gray-700
        ">
          <Bell size={18} />
          <span className="
            absolute top-1 right-1 
            w-3 h-3 bg-red-500 rounded-full border border-white
          "></span>
        </button>

        {/* Settings */}
        <button className="
          hidden md:flex items-center justify-center
          bg-gray-100 dark:bg-gray-800
          w-10 h-10 rounded-xl border border-gray-200 dark:border-gray-700
        ">
          <Settings size={18} />
        </button>

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* User Profile */}
        <button className="flex items-center">
          <Image
            src="https://dreamspos.dreamstechnologies.com/html/template/assets/img/profiles/avator1.jpg"
            width={36}
            height={36}
            alt="user profile"
            className="rounded-xl object-cover"
          />
        </button>
      </div>
    </nav>
  );
}
