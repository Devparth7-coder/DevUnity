import * as React from "react";
import { cn } from "../lib/cn";

export interface TabsProps {
  tabs: Array<{
    id: string;
    label: string;
  }>;
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
}

export function Tabs({ tabs, activeTab, onChange, className }: TabsProps) {
  return (
    <div className={cn("inline-flex rounded-lg border border-white/10 bg-white/5 p-1", className)}>
      {tabs.map((tab) => (
        <button
          className={cn(
            "h-8 rounded-md px-3 text-sm font-medium text-slate-400 transition",
            activeTab === tab.id && "bg-white/10 text-white shadow-sm",
          )}
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
