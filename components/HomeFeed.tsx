"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { RefreshCcw } from "lucide-react";
import { useCatsStore } from "@/lib/stores/useCatsStore";
import { CatGrid } from "@/components/CatGrid";
import { LoadingState } from "@/components/ui/LoadingState";
import { ErrorState } from "@/components/ui/ErrorState";
import { EmptyState } from "@/components/ui/EmptyState";

export function HomeFeed() {
  const { items, loading, error, fetchCats } = useCatsStore();

  useEffect(() => {
    fetchCats();
  }, [fetchCats]);

  if (loading) {
    return (
      <div className="py-16">
        <LoadingState message="Nous réveillons les chattes..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-10">
        <ErrorState message={error} onRetry={fetchCats} />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="py-10"
      >
        <EmptyState
          title="Aucune chatte en vue"
          message="Soyez la première à partager une photo de votre compagne féline."
        />
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mb-8 flex items-center justify-between">
        <p className="text-sm font-medium text-ink/60">
          {items.length} {items.length === 1 ? "photo" : "photos"} partagée
          {items.length === 1 ? "" : "s"}
        </p>
        <button
          onClick={fetchCats}
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-wine shadow-sm ring-1 ring-rose/10 transition hover:bg-blush/40"
          aria-label="Actualiser le flux"
        >
          <RefreshCcw className="h-4 w-4" />
          Actualiser
        </button>
      </div>
      <CatGrid cats={items} />
    </motion.div>
  );
}
