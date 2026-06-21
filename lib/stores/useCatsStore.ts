"use client";

import { create } from "zustand";
import { z } from "zod";
import { supabase } from "@/lib/supabase/client";
import { TABLES, CatRow } from "@/lib/supabase/tables";

const catRowSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  description: z.string().nullable(),
  image_url: z.string(),
  user_id: z.string(),
  created_at: z.string(),
});

type CatsState = {
  items: CatRow[];
  loading: boolean;
  error: string | null;
  fetchCats: () => Promise<void>;
  fetchUserCats: (userId: string) => Promise<void>;
  prependCat: (cat: CatRow) => void;
  removeCat: (id: string) => void;
};

export const useCatsStore = create<CatsState>((set) => ({
  items: [],
  loading: false,
  error: null,

  fetchCats: async () => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from(TABLES.cats)
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      const parsed = z.array(catRowSchema).safeParse(data ?? []);
      if (!parsed.success) {
        throw new Error(
          parsed.error.issues.map((i) => i.message).join(", ")
        );
      }

      set({ items: parsed.data, loading: false });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : "Erreur de chargement",
        loading: false,
      });
    }
  },

  fetchUserCats: async (userId: string) => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from(TABLES.cats)
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (error) throw error;

      const parsed = z.array(catRowSchema).safeParse(data ?? []);
      if (!parsed.success) {
        throw new Error(
          parsed.error.issues.map((i) => i.message).join(", ")
        );
      }

      set({ items: parsed.data, loading: false });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : "Erreur de chargement",
        loading: false,
      });
    }
  },

  prependCat: (cat) =>
    set((state) => ({ items: [cat, ...state.items] })),

  removeCat: (id) =>
    set((state) => ({
      items: state.items.filter((cat) => cat.id !== id),
    })),
}));
