"use client";

import { MessageSquarePlus } from "lucide-react";

export function NewChatButton() {
  return (
    <button
      onClick={() => window.location.reload()}
      className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-200"
      aria-label="New chat"
      title="New chat"
    >
      <MessageSquarePlus size={18} />
    </button>
  );
}
