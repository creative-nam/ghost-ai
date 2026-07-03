"use client";

import React, { useState } from "react";
import { EditorNavbar } from "@/components/editor/editor-navbar";
import { ProjectSidebar } from "@/components/editor/project-sidebar";

export function EditorLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex flex-col h-screen">
      <EditorNavbar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <ProjectSidebar isOpen={isSidebarOpen} />
      <main className="flex flex-1 overflow-hidden pt-12">
        {children}
      </main>
    </div>
  );
}
