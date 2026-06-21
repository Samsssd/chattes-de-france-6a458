"use client";

import { Loader2 } from "lucide-react";

export function LoadingState({ message = "Chargement..." }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="relative mb-6">
        <div className="absolute inset-0 rounded-full bg-rose/20 blur-xl" />
        <Loader2 className="relative h-10 w-10 animate-spin text-coral" />
      </div>
      <p className="text-sm font-medium text-ink/70">{message}</p>
    </div>
  );
}
