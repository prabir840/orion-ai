"use client";

import React from "react";
import { Sun, Moon, Sparkles } from "lucide-react";
import { useTheme } from "@/app/theme-provider";

type ThemeOption = "light" | "dark" | "minimal";

const themeOptions: {
  value: ThemeOption;
  label: string;
  icon: typeof Sun;
  activeColor: string;
  activeBg: string;
  description: string;
}[] = [
  {
    value: "light",
    label: "Light",
    icon: Sun,
    activeColor: "text-amber-500",
    activeBg: "bg-amber-500/10",
    description: "Bright & clean",
  },
  {
    value: "dark",
    label: "Dark",
    icon: Moon,
    activeColor: "text-indigo-400",
    activeBg: "bg-indigo-500/10",
    description: "Easy on the eyes",
  },
  {
    value: "minimal",
    label: "Minimal",
    icon: Sparkles,
    activeColor: "text-cyan-400",
    activeBg: "bg-cyan-500/10",
    description: "Soft & subtle",
  },
];

export const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = React.useState(false);

  const currentTheme = themeOptions.find((t) => t.value === theme)!;
  const CurrentIcon = currentTheme.icon;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-sm transition-all duration-300 border border-transparent hover:border-border/50 hover:shadow-sm ${
          isOpen
            ? `${currentTheme.activeBg} ${currentTheme.activeColor}`
            : "text-muted-foreground hover:text-foreground hover:bg-muted"
        }`}
        aria-label="Theme selector"
      >
        <CurrentIcon
          size={16}
          className={`transition-all duration-300 ${isOpen ? currentTheme.activeColor : ""}`}
        />
        <span className="text-xs font-medium hidden sm:inline">{currentTheme.label}</span>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-52 bg-background border border-border/60 rounded-xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 p-1.5">
            <p className="text-[10px] font-medium text-muted-foreground/60 uppercase tracking-wider px-2.5 py-1.5">
              Theme
            </p>
            {themeOptions.map((option) => {
              const Icon = option.icon;
              const isActive = theme === option.value;
              return (
                <button
                  key={option.value}
                  onClick={() => {
                    setTheme(option.value);
                    setIsOpen(false);
                  }}
                  className={`w-full px-2.5 py-2.5 flex items-center gap-3 rounded-lg transition-all duration-200 text-sm group ${
                    isActive
                      ? `${option.activeBg} font-medium`
                      : "hover:bg-muted/60 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <div
                    className={`p-1.5 rounded-md transition-all duration-200 ${
                      isActive ? option.activeBg : "bg-muted/50 group-hover:bg-muted"
                    }`}
                  >
                    <Icon
                      size={14}
                      className={`transition-colors duration-200 ${
                        isActive ? option.activeColor : "text-muted-foreground group-hover:text-foreground"
                      }`}
                    />
                  </div>
                  <div className="flex flex-col items-start">
                    <span className={isActive ? "text-foreground" : ""}>{option.label}</span>
                    <span className="text-[10px] text-muted-foreground/70 leading-tight">{option.description}</span>
                  </div>
                  {isActive && (
                    <div className={`ml-auto h-2 w-2 rounded-full ${option.activeColor.replace("text-", "bg-")}`} />
                  )}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};
