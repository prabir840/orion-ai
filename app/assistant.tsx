"use client";

import React from "react";
import { AssistantRuntimeProvider } from "@assistant-ui/react";
import {
  useChatRuntime,
  AssistantChatTransport,
} from "@assistant-ui/react-ai-sdk";
import { lastAssistantMessageIsCompleteWithToolCalls } from "ai";
import { Thread } from "@/components/assistant-ui/thread";

export const ModelContext = React.createContext<{
  selectedModel: string;
  setSelectedModel: (model: string) => void;
}>({
  selectedModel: "google",
  setSelectedModel: () => {},
});

export const Assistant = () => {
  const [selectedModel, setSelectedModel] = React.useState("google");

  const runtime = useChatRuntime({
    sendAutomaticallyWhen: lastAssistantMessageIsCompleteWithToolCalls,
    transport: new AssistantChatTransport({
      api: "/api/chat",
      body: (params: any) => ({
        messages: params?.messages || [],
        model: selectedModel,
      }),
    }),
  });

  return (
    <ModelContext.Provider value={{ selectedModel, setSelectedModel }}>
      <AssistantRuntimeProvider runtime={runtime}>
        <div className="h-dvh">
          <Thread />
        </div>
      </AssistantRuntimeProvider>
    </ModelContext.Provider>
  );
};
