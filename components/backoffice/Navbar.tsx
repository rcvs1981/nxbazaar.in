"use client";
import React from "react";
import { AlignJustify, Bell, X } from "lucide-react";
import Link from "next/link";
import { ThemeSwitcherBtn } from "../ThemeSwitcherBtn";
import UserAvatar from "./UserAvatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface NavbarProps {
  showSidebar: boolean;
  setShowSidebar: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Navbar({ showSidebar, setShowSidebar }: NavbarProps) {
  return (
    <div className="flex items-center justify-between bg-white dark:bg-slate-800 text-slate-50 h-20 py-8 fixed top-0 w-full px-8 z-50 sm:pr-[20rem]">
      <Link href="/dashboard" className="sm:hidden">Limi</Link>
      <button
        onClick={() => setShowSidebar(!showSidebar)}
        className="text-lime-700 dark:text-lime-500"
      >
        <AlignJustify />
      </button>
      <div className="flex space-x-3">
        <ThemeSwitcherBtn />
        <DropdownMenu>
          <DropdownMenuTrigger>
            <button className="relative p-3 text-sm text-white bg-transparent rounded-lg">
              <Bell className="text-lime-700 dark:text-lime-500" />
              <div className="absolute w-6 h-6 text-xs font-bold text-white bg-red-500 rounded-full -top-0 end-6 dark:border-gray-900">20</div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="py-2 px-4 pr-8">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {[1, 2, 3].map((_, index) => (
              <React.Fragment key={index}>
                <DropdownMenuItem>
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gray-300 rounded-full" />
                    <div className="flex flex-col space-y-1">
                      <p>Notification {index + 1}</p>
                      <p className="text-xs text-gray-500">Dec 12 2021 - 12:40PM</p>
                    </div>
                    <button><X /></button>
                  </div>
                </DropdownMenuItem>
                {index < 2 && <DropdownMenuSeparator />}
              </React.Fragment>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <UserAvatar />
      </div>
    </div>
  );
}
