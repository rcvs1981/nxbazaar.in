"use client";

import React, { useState, ReactNode } from "react";
import Navbar from "@/components/backoffice/Navbar";
import Sidebar from "@/components/backoffice/Sidebar";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  // Sidebar visibility state
  const [showSidebar, setShowSidebar] = useState<boolean>(false);

  return (
    <div className="flex">
      {/* Sidebar with type-safe props */}
      <Sidebar showSidebar={showSidebar} setShowSidebar={setShowSidebar} />

      <div className="flex-grow bg-slate-100 min-h-screen lg:ml-64 ml-0">
        {/* Navbar with type-safe props */}
        <Navbar showSidebar={showSidebar} setShowSidebar={setShowSidebar} />

        <main className="p-8 bg-slate-100 dark:bg-slate-900 text-slate-50 min-h-screen mt-20">
          {children}
        </main>
      </div>
    </div>
  );
}
