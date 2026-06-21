"use client";

import { Cat } from "lucide-react";

export function EmptyState({
  title,
  message,
  icon: Icon = Cat,
}: {
  title: string;
  message: string;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-rose/20 to-blush">
        <Icon className="h-10 w-10 text-coral" />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-wine">{title}</h3>
      <p className="max-w-xs text-sm leading-relaxed text-ink/60">{message}</p>
    </div>
  );
}
