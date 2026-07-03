import { Button } from "@/components/ui/button";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

export function EditorNavbar({
  isSidebarOpen,
  toggleSidebar,
}: {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
}) {
  return (
    <nav className="fixed top-0 left-0 right-0 h-12 flex items-center justify-between px-4 bg-gray-800 border-b border-gray-700 z-[1010]">
      <div className="flex items-center">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={toggleSidebar}
          aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
        >
          {isSidebarOpen ? <PanelLeftClose className="h-5 w-5" /> : <PanelLeftOpen className="h-5 w-5" />}
        </Button>
      </div>
      <div className="flex-1 text-center text-white">
        {/* Center section - empty for now */}
      </div>
      <div className="flex items-center">
        {/* Right section - empty for now */}
      </div>
    </nav>
  );
}