import React from "react";
import { cn } from "@/lib/utils";

export const ProxNLogo: React.FC<{ className?: string }> = ({ className }) => (
  <div
    className={cn(
      "flex items-center justify-center rounded-full bg-gradient-to-br from-[#1a1a2e] to-[#050505] shadow-lg border-2 border-[#22223b] backdrop-blur-md",
      className,
      "w-16 h-16"
    )}
  >
    <span className="text-2xl font-extrabold tracking-widest text-[#7f5af0] select-none">Orion</span>
  </div>
);
