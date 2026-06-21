"use client";

import Link from "next/link";
import Image from "next/image";
import { CatRow } from "@/lib/supabase/tables";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";

export function CatCard({ cat, priority = false }: { cat: CatRow; priority?: boolean }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-rose/10 transition-shadow hover:shadow-xl"
    >
      <Link href={`/chattes/${cat.id}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={cat.image_url}
            alt={cat.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="cat-photo object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-coral shadow-sm backdrop-blur-sm">
            Chatte
          </span>
        </div>
      </Link>

      <div className="p-5">
        <div className="mb-2 flex items-start justify-between gap-2">
          <Link href={`/chattes/${cat.id}`}>
            <h3 className="text-lg font-bold text-wine transition-colors group-hover:text-coral">
              {cat.name}
            </h3>
          </Link>
          <button
            aria-label="Aimer"
            className="rounded-full p-1.5 text-rose transition-colors hover:bg-rose/10"
          >
            <Heart className="h-5 w-5" />
          </button>
        </div>
        {cat.description ? (
          <p className="line-clamp-2 text-sm leading-relaxed text-ink/70">{cat.description}</p>
        ) : (
          <p className="text-sm italic text-ink/40">Pas de description</p>
        )}
        <p className="mt-4 text-xs text-ink/40">
          Ajoutée le{" "}
          {new Date(cat.created_at).toLocaleDateString("fr-FR", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
      </div>
    </motion.article>
  );
}
