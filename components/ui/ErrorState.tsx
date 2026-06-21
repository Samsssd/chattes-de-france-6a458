"use client";

import { AlertCircle } from "lucide-react";

export function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-coral/10">
        <AlertCircle className="h-10 w-10 text-coral" />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-wine">Oups, une erreur est survenue</h3>
      <p className="max-w-xs text-sm leading-relaxed text-ink/60">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-6 rounded-full bg-wine px-6 py-2.5 text-sm font-semibold text-cream transition-all hover:bg-coral"
        >
          Réessayer
        </button>
      )}
    </div>
  );
}
