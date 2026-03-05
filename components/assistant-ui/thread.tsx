import React from "react";
import {
  ComposerAttachments,
  UserMessageAttachments,
} from "@/components/assistant-ui/attachment";
import { MarkdownText } from "@/components/assistant-ui/markdown-text";
import { ToolFallback } from "@/components/assistant-ui/tool-fallback";
import { TooltipIconButton } from "@/components/assistant-ui/tooltip-icon-button";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ModelContext } from "@/app/assistant";
import {
  ActionBarMorePrimitive,
  ActionBarPrimitive,
  AuiIf,
  BranchPickerPrimitive,
  ComposerPrimitive,
  ErrorPrimitive,
  MessagePrimitive,
  SuggestionPrimitive,
  ThreadPrimitive,
} from "@assistant-ui/react";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CopyIcon,
  DownloadIcon,
  MoreHorizontalIcon,
  PencilIcon,
  RefreshCwIcon,
  SquareIcon,
  Settings,
  Sparkles,
  GraduationCap,
  BookOpen,
  Code2,
  BrainCircuit,
  X,
  MessageSquarePlus,
  Clock,
  Linkedin,
} from "lucide-react";
import type { FC } from "react";

// ──────────────────────────────────────
// Toast context for "Copied!" notifications
// ──────────────────────────────────────
const ToastContext = React.createContext<{
  showToast: (msg: string) => void;
}>({ showToast: () => {} });

const ToastProvider: FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toast, setToast] = React.useState<string | null>(null);

  const showToast = React.useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-100 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-foreground text-background text-sm font-medium shadow-lg">
            <CheckIcon size={14} />
            {toast}
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
};

// ──────────────────────────────────────
// Time-based greeting helper
// ──────────────────────────────────────
function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

// ──────────────────────────────────────
// Scroll-to-top floating button
// ──────────────────────────────────────
const ThreadScrollToTop: FC = () => {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const vp = document.querySelector(".aui-thread-viewport");
    if (!vp) return;
    const onScroll = () => setVisible(vp.scrollTop > 300);
    vp.addEventListener("scroll", onScroll, { passive: true });
    return () => vp.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() =>
        document
          .querySelector(".aui-thread-viewport")
          ?.scrollTo({ top: 0, behavior: "smooth" })
      }
      className="fixed top-20 right-6 z-40 p-2.5 rounded-full bg-background/90 backdrop-blur border border-border/60 shadow-md text-muted-foreground hover:text-foreground transition-all duration-200 hover:shadow-lg"
      aria-label="Scroll to top"
    >
      <ArrowUpIcon size={16} />
    </button>
  );
};

// ──────────────────────────────────────
// Message timestamp
// ──────────────────────────────────────
const MessageTimestamp: FC = () => {
  const [time] = React.useState(() => new Date());
  return (
    <span className="text-[10px] text-muted-foreground/50 flex items-center gap-1 select-none">
      <Clock size={10} />
      {time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
    </span>
  );
};

const MODEL_OPTIONS = [
  {
    value: "google",
    label: "Nova",
    description: "Google Gemini 2.5 Flash — fast & versatile",
    icon: "🚀",
  },
  {
    value: "groq",
    label: "Phonicx",
    description: "Groq LLaMA 3.3 70B — lightning fast",
    icon: "⚡",
  },
  {
    value: "cohere",
    label: "Nexus",
    description: "Cohere Command A — strong reasoning",
    icon: "🧠",
  },
] as const;

export const Thread: FC = () => {
  const [settingsOpen, setSettingsOpen] = React.useState(false);
  const { selectedModel, setSelectedModel } = React.useContext(ModelContext);

  const currentModelLabel =
    MODEL_OPTIONS.find((m) => m.value === selectedModel)?.label ?? "Nova";

  return (
    <ToastProvider>
    <div className="relative w-full h-full overflow-hidden bg-page">
      <ThreadScrollToTop />
      <ThreadPrimitive.Root
        className="aui-root aui-thread-root @container flex h-full flex-col items-center justify-center transition-smooth"
        style={{
          ["--thread-max-width" as string]: "48rem",
        }}
      >
        <ThreadPrimitive.Viewport
          turnAnchor="top"
          className="aui-thread-viewport relative flex flex-1 flex-col items-center justify-center overflow-x-auto overflow-y-auto scroll-smooth px-4 w-full"
        >
          <AuiIf condition={(s) => s.thread.isEmpty}>
            <ThreadHero />
          </AuiIf>

          <ThreadPrimitive.Messages
            components={{
              UserMessage,
              EditComposer,
              AssistantMessage,
            }}
          />

          <ThreadPrimitive.ViewportFooter className="aui-thread-viewport-footer sticky bottom-0 mx-auto mt-auto flex w-full max-w-3xl flex-col gap-2 overflow-visible rounded-t-2xl px-4 py-3 transition-smooth bg-page/80 backdrop-blur-md">
            <ThreadScrollToBottom />
            <Composer modelValue={selectedModel} onModelChange={setSelectedModel} />
            {/* Active model indicator pill */}
            <div className="flex items-center justify-center gap-2 pb-0.5">
              <button
                onClick={() => setSettingsOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium border border-border/60 text-muted-foreground hover:text-foreground hover:border-border bg-background/60 backdrop-blur-sm transition-all duration-200 hover:shadow-sm"
              >
                <Sparkles size={12} className="text-cyan-500" />
                {currentModelLabel}
                <span className="text-muted-foreground/50">|</span>
                <Settings size={11} />
              </button>
            </div>
            {/* Keyboard shortcut hints */}
            <div className="flex items-center justify-center gap-3 pb-1 text-[10px] text-muted-foreground/40 select-none">
              <span><kbd className="px-1 py-0.5 rounded border border-border/40 bg-muted/30 text-[9px] font-mono">Enter</kbd> to send</span>
              <span><kbd className="px-1 py-0.5 rounded border border-border/40 bg-muted/30 text-[9px] font-mono">Shift+Enter</kbd> new line</span>
            </div>
          </ThreadPrimitive.ViewportFooter>
        </ThreadPrimitive.Viewport>
      </ThreadPrimitive.Root>

      {/* Settings Modal */}
      {settingsOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-200"
          onClick={() => setSettingsOpen(false)}
        >
          <div
            className="rounded-2xl p-6 w-88 shadow-2xl bg-background border border-border/60 animate-in zoom-in-95 slide-in-from-bottom-4 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-base font-semibold text-foreground">Settings</h2>
                <p className="text-xs text-muted-foreground mt-0.5">Choose your AI model</p>
              </div>
              <button
                onClick={() => setSettingsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-muted transition-colors"
              >
                <X size={16} className="text-muted-foreground" />
              </button>
            </div>

            {/* Model Radio Cards */}
            <div className="flex flex-col gap-2">
              {MODEL_OPTIONS.map((model) => (
                <button
                  key={model.value}
                  onClick={() => setSelectedModel(model.value)}
                  className={cn(
                    "flex items-start gap-3 w-full px-3.5 py-3 rounded-xl border text-left transition-all duration-200",
                    selectedModel === model.value
                      ? "border-cyan-500/50 bg-cyan-500/5 shadow-sm shadow-cyan-500/10"
                      : "border-border/60 hover:border-border hover:bg-muted/50"
                  )}
                >
                  <span className="text-xl mt-0.5">{model.icon}</span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-foreground">{model.label}</span>
                      {selectedModel === model.value && (
                        <span className="inline-flex items-center justify-center h-4 w-4 rounded-full bg-cyan-500 text-white">
                          <CheckIcon size={10} />
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-0.5 leading-snug">{model.description}</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-border/40">
              <p className="text-[10px] text-muted-foreground/70 text-center">
                Models may produce different results. Switch anytime.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
    </ToastProvider>
  );
};

const ThreadScrollToBottom: FC = () => {
  return (
    <ThreadPrimitive.ScrollToBottom asChild>
      <TooltipIconButton
        tooltip="Scroll to bottom"
        variant="outline"
        className="aui-thread-scroll-to-bottom absolute -top-12 z-10 self-center rounded-full p-4 disabled:invisible dark:bg-background dark:hover:bg-accent"
      >
        <ArrowDownIcon />
      </TooltipIconButton>
    </ThreadPrimitive.ScrollToBottom>
  );
};


// Hero/Empty State with Orion logo and suggested prompts
const HERO_SUGGESTIONS = [
  {
    icon: GraduationCap,
    title: "Campus Life",
    prompt: "Tell me about campus facilities and student life at SVU",
    color: "text-indigo-500",
    bg: "bg-indigo-500/10",
  },
  {
    icon: BookOpen,
    title: "Academics",
    prompt: "What courses and departments are available at SVU?",
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
  },
  {
    icon: Code2,
    title: "DSA Practice",
    prompt: "Ask me a tricky DSA interview question and quiz me",
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
  {
    icon: BrainCircuit,
    title: "Placements",
    prompt: "What are the placement stats and top recruiters at SVU?",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
];

const ThreadHero: FC = () => {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full max-w-3xl mx-auto px-4 py-8">
      {/* Logo */}
      <div className="relative mb-6">
        <div className="absolute inset-0 rounded-full bg-linear-to-r from-indigo-500/20 via-cyan-400/20 to-purple-500/20 blur-2xl scale-150" />
        <img
          src="/logo.svg"
          alt="Orion Logo"
          className="w-20 h-20 rounded-2xl object-cover shadow-lg border border-border/50 relative z-10"
          draggable="false"
        />
      </div>

      <p className="text-sm text-muted-foreground font-medium mb-1">{getGreeting()} 👋</p>
      <h1 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-2 tracking-tight">
        Welcome to <span className="bg-linear-to-r from-indigo-500 to-cyan-400 bg-clip-text text-transparent">Orion</span>
      </h1>
      <p className="text-sm md:text-base text-center text-muted-foreground mb-8 max-w-lg leading-relaxed">
        Your AI assistant for Swami Vivekananda University — ask about academics, campus life, placements, or practice interview questions.
      </p>

      {/* Suggestion Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-xl">
        {HERO_SUGGESTIONS.map((item) => (
          <ThreadPrimitive.Suggestion key={item.title} prompt={item.prompt} method="replace" autoSend
            className="group flex items-start gap-3 w-full px-4 py-3.5 rounded-xl border border-border/50 bg-background hover:bg-muted/50 hover:border-border hover:shadow-sm transition-all duration-200 text-left cursor-pointer"
          >
            <div className={cn("shrink-0 p-2 rounded-lg", item.bg)}>
              <item.icon size={18} className={item.color} />
            </div>
            <div className="min-w-0">
              <span className="text-sm font-medium text-foreground block">{item.title}</span>
              <span className="text-xs text-muted-foreground line-clamp-2 mt-0.5">{item.prompt}</span>
            </div>
          </ThreadPrimitive.Suggestion>
        ))}
      </div>

      {/* Credit */}
      <p className="mt-8 text-[11px] text-muted-foreground/40 flex items-center gap-1.5 select-none">
        Built with <span className="text-red-400">♥</span> by Prabir & Nikita
      </p>
    </div>
  );
};

const ThreadSuggestions: FC = () => {
  return (
    <div className="aui-thread-welcome-suggestions grid w-full @md:grid-cols-2 gap-2 pb-4">
      <ThreadPrimitive.Suggestions
        components={{
          Suggestion: ThreadSuggestionItem,
        }}
      />
    </div>
  );
};

const ThreadSuggestionItem: FC = () => {
  return (
    <div className="aui-thread-welcome-suggestion-display fade-in slide-in-from-bottom-2 @md:nth-[n+3]:block nth-[n+3]:hidden animate-in fill-mode-both duration-200">
      <SuggestionPrimitive.Trigger send asChild>
        <Button
          variant="ghost"
          className="aui-thread-welcome-suggestion h-auto w-full @md:flex-col flex-wrap items-start justify-start gap-1 rounded-2xl border px-4 py-3 text-left text-sm transition-colors hover:bg-muted"
        >
          <span className="aui-thread-welcome-suggestion-text-1 font-medium">
            <SuggestionPrimitive.Title />
          </span>
          <span className="aui-thread-welcome-suggestion-text-2 text-muted-foreground">
            <SuggestionPrimitive.Description />
          </span>
        </Button>
      </SuggestionPrimitive.Trigger>
    </div>
  );
};

const Composer: FC<{ modelValue: string; onModelChange: (model: string) => void }> = ({ modelValue, onModelChange }) => {
  const [charCount, setCharCount] = React.useState(0);
  return (
    <ComposerPrimitive.Root className="aui-composer-root relative flex w-full flex-col">
      <ComposerPrimitive.AttachmentDropzone className="aui-composer-attachment-dropzone flex w-full flex-col rounded-2xl border border-border/60 bg-background shadow-sm px-4 py-2.5 outline-none transition-all duration-200 hover:shadow-md focus-within:shadow-md focus-within:border-border focus-within:ring-2 focus-within:ring-cyan-400/20">
        <ComposerAttachments />
        <ComposerPrimitive.Input
          placeholder="Ask me anything about SVU..."
          className="aui-composer-input w-full resize-none bg-transparent px-0 py-1 text-sm outline-none placeholder:text-muted-foreground/60 focus-visible:ring-0 font-medium text-foreground max-h-28 min-h-10"
          rows={1}
          autoFocus
          aria-label="Message input"
          onInput={(e) => setCharCount((e.target as HTMLTextAreaElement).value.length)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) setTimeout(() => setCharCount(0), 100); }}
        />
        <div className="flex items-center justify-between">
          <span className={cn("text-[10px] tabular-nums text-muted-foreground/50 transition-opacity", charCount > 0 ? "opacity-100" : "opacity-0")}>
            {charCount} chars
          </span>
          <ComposerAction />
        </div>
      </ComposerPrimitive.AttachmentDropzone>
    </ComposerPrimitive.Root>
  );
};

const ComposerAction: FC = () => {
  return (
    <div className="aui-composer-action-wrapper relative mx-0 mt-1 flex items-center justify-end gap-2">
      <AuiIf condition={(s) => !s.thread.isRunning}>
        <ComposerPrimitive.Send asChild>
          <TooltipIconButton
            tooltip="Send message"
            side="bottom"
            type="submit"
            variant="default"
            size="icon"
            className="aui-composer-send size-8 rounded-full bg-linear-to-r from-indigo-500 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 text-white shadow-sm transition-all duration-200 hover:shadow-md hover:scale-105"
            aria-label="Send message"
          >
            <ArrowUpIcon className="aui-composer-send-icon size-4" />
          </TooltipIconButton>
        </ComposerPrimitive.Send>
      </AuiIf>
      <AuiIf condition={(s) => s.thread.isRunning}>
        <ComposerPrimitive.Cancel asChild>
          <Button
            type="button"
            variant="default"
            size="icon"
            className="aui-composer-cancel size-8 rounded-full bg-red-500 hover:bg-red-600 text-white transition-all duration-200 hover:scale-105"
            aria-label="Stop generating"
          >
            <SquareIcon className="aui-composer-cancel-icon size-3 fill-current" />
          </Button>
        </ComposerPrimitive.Cancel>
      </AuiIf>
    </div>
  );
};

const MessageError: FC = () => {
  return (
    <MessagePrimitive.Error>
      <ErrorPrimitive.Root className="aui-message-error-root mt-3 rounded-xl bg-red-500/10 px-4 py-3 text-red-600 dark:text-red-400 text-sm border border-red-500/20">
        <ErrorPrimitive.Message className="aui-message-error-message line-clamp-2 font-medium" />
      </ErrorPrimitive.Root>
    </MessagePrimitive.Error>
  );
};

const AssistantMessage: FC = () => {
  return (
    <MessagePrimitive.Root
      className="aui-assistant-message-root fade-in slide-in-from-bottom-1 relative mx-auto w-full max-w-(--thread-max-width) animate-in py-3 duration-150"
      data-role="assistant"
    >
      <div className="flex items-start gap-3 px-2">
        {/* Avatar */}
        <div className="shrink-0 mt-1">
          <div className="h-7 w-7 rounded-lg bg-linear-to-br from-indigo-500 to-cyan-400 flex items-center justify-center shadow-sm">
            <Sparkles size={14} className="text-white" />
          </div>
        </div>
        {/* Content */}
        <div className="aui-assistant-message-content wrap-break-word min-w-0 flex-1 text-foreground leading-relaxed text-[14px]">
          <MessagePrimitive.Parts
            components={{
              Text: MarkdownText,
              tools: { Fallback: ToolFallback },
            }}
          />
          <MessageError />
        </div>
      </div>

      <div className="aui-assistant-message-footer mt-2 ml-12 flex items-center gap-2">
        <MessageTimestamp />
        <BranchPicker />
        <AssistantActionBar />
      </div>
    </MessagePrimitive.Root>
  );
};

const AssistantActionBar: FC = () => {
  const { showToast } = React.useContext(ToastContext);
  return (
    <ActionBarPrimitive.Root
      hideWhenRunning
      autohide="not-last"
      autohideFloat="single-branch"
      className="aui-assistant-action-bar-root -ml-1 flex gap-1 text-muted-foreground data-floating:bg-background data-floating:rounded-lg data-floating:p-1 data-floating:shadow-md data-floating:border data-floating:border-border/50"
    >
      <ActionBarPrimitive.Copy asChild>
        <TooltipIconButton tooltip="Copy" className="text-muted-foreground hover:text-foreground transition-colors duration-150" onClick={() => showToast("Copied to clipboard")}>
          <AuiIf condition={(s) => s.message.isCopied}>
            <CheckIcon className="text-emerald-500" />
          </AuiIf>
          <AuiIf condition={(s) => !s.message.isCopied}>
            <CopyIcon />
          </AuiIf>
        </TooltipIconButton>
      </ActionBarPrimitive.Copy>
      <ActionBarPrimitive.Reload asChild>
        <TooltipIconButton tooltip="Refresh" className="text-muted-foreground hover:text-foreground transition-colors duration-150">
          <RefreshCwIcon />
        </TooltipIconButton>
      </ActionBarPrimitive.Reload>
      <ActionBarMorePrimitive.Root>
        <ActionBarMorePrimitive.Trigger asChild>
          <TooltipIconButton
            tooltip="More"
            className="text-muted-foreground hover:text-foreground transition-colors duration-150 data-[state=open]:bg-muted"
          >
            <MoreHorizontalIcon />
          </TooltipIconButton>
        </ActionBarMorePrimitive.Trigger>
        <ActionBarMorePrimitive.Content
          side="bottom"
          align="start"
          className="aui-action-bar-more-content z-50 min-w-32 overflow-hidden rounded-lg bg-background shadow-lg border border-border/60"
        >
          <ActionBarPrimitive.ExportMarkdown asChild>
            <ActionBarMorePrimitive.Item className="aui-action-bar-more-item flex cursor-pointer select-none items-center gap-2 rounded-lg px-3 py-2 text-sm outline-none transition-colors hover:bg-muted text-foreground">
              <DownloadIcon className="size-4 text-muted-foreground" />
              Export as Markdown
            </ActionBarMorePrimitive.Item>
          </ActionBarPrimitive.ExportMarkdown>
        </ActionBarMorePrimitive.Content>
      </ActionBarMorePrimitive.Root>
    </ActionBarPrimitive.Root>
  );
};

const UserMessage: FC = () => {
  return (
    <MessagePrimitive.Root
      className="aui-user-message-root fade-in slide-in-from-bottom-1 mx-auto grid w-full max-w-(--thread-max-width) animate-in auto-rows-auto grid-cols-[minmax(72px,1fr)_auto] content-start gap-y-2 px-2 py-3 duration-150 [&:where(>*)]:col-start-2"
      data-role="user"
    >
      <UserMessageAttachments />

      <div className="aui-user-message-content-wrapper relative col-start-2 min-w-0">
        <div className="aui-user-message-content wrap-break-word rounded-2xl bg-primary text-primary-foreground px-4 py-3 font-medium shadow-sm text-[14px]">
          <MessagePrimitive.Parts />
        </div>
        <div className="aui-user-action-bar-wrapper absolute top-1/2 left-0 -translate-x-full -translate-y-1/2 pr-2">
          <UserActionBar />
        </div>
      </div>

      <div className="col-start-2 flex justify-end mt-0.5">
        <MessageTimestamp />
      </div>
      <BranchPicker className="aui-user-branch-picker col-span-full col-start-1 row-start-3 -mr-1 justify-end" />
    </MessagePrimitive.Root>
  );
};

const UserActionBar: FC = () => {
  return (
    <ActionBarPrimitive.Root
      hideWhenRunning
      autohide="not-last"
      className="aui-user-action-bar-root flex flex-col items-end"
    >
      <ActionBarPrimitive.Edit asChild>
        <TooltipIconButton tooltip="Edit" className="aui-user-action-edit p-4 text-muted-foreground hover:text-foreground transition-colors duration-150">
          <PencilIcon />
        </TooltipIconButton>
      </ActionBarPrimitive.Edit>
    </ActionBarPrimitive.Root>
  );
};

const EditComposer: FC = () => {
  return (
    <MessagePrimitive.Root className="aui-edit-composer-wrapper mx-auto flex w-full max-w-(--thread-max-width) flex-col px-4 py-3">
      <ComposerPrimitive.Root className="aui-edit-composer-root ml-auto flex w-full max-w-[85%] flex-col rounded-xl border border-border/60 bg-background p-3">
        <ComposerPrimitive.Input
          className="aui-edit-composer-input w-full resize-none outline-none text-foreground text-sm placeholder:text-muted-foreground font-medium min-h-12 max-h-28 px-0 py-0"
          autoFocus
        />
        <div className="aui-edit-composer-footer mx-0 mt-2 flex items-center gap-2 self-end">
          <ComposerPrimitive.Cancel asChild>
            <Button variant="ghost" size="sm" className="rounded-lg text-muted-foreground hover:text-foreground">
              Cancel
            </Button>
          </ComposerPrimitive.Cancel>
          <ComposerPrimitive.Send asChild>
            <Button size="sm" className="rounded-lg bg-linear-to-r from-indigo-500 to-cyan-500 text-white hover:from-indigo-600 hover:to-cyan-600 shadow-sm">
              Update
            </Button>
          </ComposerPrimitive.Send>
        </div>
      </ComposerPrimitive.Root>
    </MessagePrimitive.Root>
  );
};

const BranchPicker: FC<BranchPickerPrimitive.Root.Props> = ({
  className,
  ...rest
}) => {
  return (
    <BranchPickerPrimitive.Root
      hideWhenSingleBranch
      className={cn(
        "aui-branch-picker-root mr-2 -ml-2 inline-flex items-center text-muted-foreground text-xs gap-2 transition-smooth",
        className,
      )}
      {...rest}
    >
      <BranchPickerPrimitive.Previous asChild>
        <TooltipIconButton tooltip="Previous" className="hover:text-foreground transition-colors">
          <ChevronLeftIcon className="text-muted-foreground" />
        </TooltipIconButton>
      </BranchPickerPrimitive.Previous>
      <span className="aui-branch-picker-state font-medium text-xs px-2 py-1 rounded-md bg-muted/50">
        <BranchPickerPrimitive.Number /> / <BranchPickerPrimitive.Count />
      </span>
      <BranchPickerPrimitive.Next asChild>
        <TooltipIconButton tooltip="Next" className="hover:text-foreground transition-colors">
          <ChevronRightIcon className="text-muted-foreground" />
        </TooltipIconButton>
      </BranchPickerPrimitive.Next>
    </BranchPickerPrimitive.Root>
  );
};
