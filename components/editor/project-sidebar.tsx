"use client";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, X } from "lucide-react";

interface ProjectSidebarProps {
  isOpen: boolean;
}

export function ProjectSidebar({ isOpen }: ProjectSidebarProps) {
  return (
    <div
      className={`fixed top-12 left-0 h-[calc(100%-3rem)] w-64 bg-gray-900 border-r border-gray-700 transform transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      style={{ zIndex: 1000 }} // Ensure it floats above other content
    >
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        <h2 className="text-lg font-semibold text-white">Projects</h2>
        <Button variant="ghost" size="icon" aria-label="Close sidebar">
          <X className="h-5 w-5" />
        </Button>
      </div>
      <div className="p-4">
        <Tabs defaultValue="my-projects" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="my-projects">My Projects</TabsTrigger>
            <TabsTrigger value="shared">Shared</TabsTrigger>
          </TabsList>
          <TabsContent value="my-projects" className="pt-4">
            <div className="text-center text-gray-500">
              No projects yet.
            </div>
          </TabsContent>
          <TabsContent value="shared" className="pt-4">
            <div className="text-center text-gray-500">
              No shared projects.
            </div>
          </TabsContent>
        </Tabs>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <Button className="w-full">
          <Plus className="mr-2 h-4 w-4" /> New Project
        </Button>
      </div>
    </div>
  );
}