import { Button } from "@/components/ui/button"; // <-- FIX 1: Use '@/components' alias

export default function Home() {
  return (
    <div className="flex h-screen w-screen items-center justify-center space-x-4">
      <div className="text-4xl font-bold">ghost AI</div>
      {/* FIX 2: Use the imported component to silence the warning */}
      <Button>Start Chat</Button>
    </div>
  );
}

