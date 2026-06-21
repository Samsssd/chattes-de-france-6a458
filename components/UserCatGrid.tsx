"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Trash2, Loader2 } from "lucide-react";
import { CatRow } from "@/lib/supabase/tables";
import { deleteCat } from "@/app/actions/deleteCat";

interface UserCatGridProps {
  cats: CatRow[];
  onChange?: () => void;
}

export function UserCatGrid({ cats, onChange }: UserCatGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {cats.map((cat, index) => (
        <UserCatCard
          key={cat.id}
          cat={cat}
          index={index}
          onChange={onChange}
        />
      ))}
    </div>
  );
}

function UserCatCard({
  cat,
  index,
  onChange,
}: {
  cat: CatRow;
  index: number;
  onChange?: () => void;
}) {
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (!confirm("Supprimer définitivement cette photo ?")) return;

    setIsDeleting(true);
    const result = await deleteCat(cat.id);
    setIsDeleting(false);

    if (result.success) {
      onChange?.();
    } else {
      alert(result.error);
    }
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="group relative overflow-hidden rounded-3xl bg-white shadow-lg shadow-rose/5 ring-1 ring-rose/10 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-rose/10"
    >
      <Link href={`/chattes/${cat.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cat.image_url}
            alt={cat.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-wine/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>
        <div className="p-5">
          <h3 className="truncate text-lg font-semibold text-wine">
            {cat.name}
          </h3>
          {cat.description && (
            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-ink/60">
              {cat.description}
            </p>
          )}
        </div>
      </Link>

      <button
        type="button"
        onClick={handleDelete}
        disabled={isDeleting}
        className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-red-500 shadow-sm backdrop-blur-sm transition hover:scale-110 hover:bg-white disabled:opacity-60"
        aria-label="Supprimer la photo"
      >
        {isDeleting ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Trash2 className="h-4 w-4" />
        )}
      </button>
    </motion.article>
  );
}
