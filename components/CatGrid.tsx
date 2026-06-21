"use client";

import { CatRow } from "@/lib/supabase/tables";
import { CatCard } from "./CatCard";

export function CatGrid({ cats }: { cats: CatRow[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {cats.map((cat, index) => (
        <CatCard key={cat.id} cat={cat} priority={index < 3} />
      ))}
    </div>
  );
}
