"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CalendarDays,
  Loader2,
  Trash2,
  User,
} from "lucide-react";
import { supabase } from "@/lib/supabase/client";
import { TABLES, CatRow } from "@/lib/supabase/tables";
import { deleteCat } from "@/app/actions/deleteCat";
import { LoadingState } from "@/components/ui/LoadingState";
import { ErrorState } from "@/components/ui/ErrorState";
import { EmptyState } from "@/components/ui/EmptyState";

interface CatDetailClientProps {
  id: string;
}

export function CatDetailClient({ id }: CatDetailClientProps) {
  const router = useRouter();
  const { user, isLoaded } = useUser();
  const [cat, setCat] = useState<CatRow | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchCat() {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from(TABLES.cats)
        .select("*")
        .eq("id", id)
        .single();

      if (cancelled) return;

      if (fetchError || !data) {
        setError(fetchError?.message || "Chatte introuvable");
        setCat(null);
      } else {
        setCat(data as CatRow);
      }

      setLoading(false);
    }

    fetchCat();

    return () => {
      cancelled = true;
    };
  }, [id]);

  async function handleDelete() {
    if (!cat) return;
    if (!confirm("Supprimer définitivement cette photo ?")) return;

    setIsDeleting(true);
    const result = await deleteCat(cat.id);
    setIsDeleting(false);

    if (result.success) {
      router.push("/mes-chattes");
    } else {
      setError(result.error);
    }
  }

  if (loading || !isLoaded) {
    return (
      <section className="flex flex-1 flex-col px-6 pb-24 pt-24">
        <LoadingState message="Nous cherchons cette belle chatte..." />
      </section>
    );
  }

  if (error) {
    return (
      <section className="flex flex-1 flex-col px-6 pb-24 pt-24">
        <div className="mx-auto max-w-2xl">
          <ErrorState message={error} />
          <div className="mt-8 text-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-coral/20 transition hover:bg-rose"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour à l&apos;accueil
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (!cat) {
    return (
      <section className="flex flex-1 flex-col px-6 pb-24 pt-24">
        <div className="mx-auto max-w-xl">
          <EmptyState
            title="Chatte introuvable"
            message="Cette photo n'existe pas ou a été supprimée."
          />
          <div className="mt-8 text-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-coral/20 transition hover:bg-rose"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour à l&apos;accueil
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const isOwner = user?.id === cat.user_id;
  const createdAt = new Date(cat.created_at).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <section className="flex flex-1 flex-col">
      <div className="relative overflow-hidden px-6 pb-8 pt-20 sm:pt-28">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-blush via-cream to-cream" />
        <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-rose/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-coral/10 blur-3xl" />

        <div className="mx-auto max-w-5xl">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-ink/70 transition hover:text-coral"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour au flux
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-rose/5 ring-1 ring-rose/10"
          >
            <div className="grid lg:grid-cols-[1.2fr_1fr]">
              <div className="relative aspect-[4/3] bg-blush/30 lg:aspect-auto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cat.image_url}
                  alt={cat.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
                <div className="mb-6 flex flex-wrap items-center gap-3 text-sm text-ink/60">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blush/50 px-3 py-1">
                    <CalendarDays className="h-4 w-4 text-coral" />
                    {createdAt}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1">
                    <User className="h-4 w-4 text-coral" />
                    Membre de la communauté
                  </span>
                </div>

                <h1 className="text-3xl font-bold leading-tight text-wine sm:text-4xl">
                  {cat.name}
                </h1>

                {cat.description ? (
                  <p className="mt-5 whitespace-pre-wrap text-base leading-relaxed text-ink/70">
                    {cat.description}
                  </p>
                ) : (
                  <p className="mt-5 italic text-ink/50">
                    Aucune description pour le moment.
                  </p>
                )}

                {isOwner && (
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      href="/mes-chattes"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-coral/20 transition hover:bg-rose"
                    >
                      Voir ma galerie
                    </Link>
                    <button
                      type="button"
                      onClick={handleDelete}
                      disabled={isDeleting}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-red-600 shadow-sm ring-1 ring-rose/20 transition hover:bg-red-50 disabled:opacity-60"
                    >
                      {isDeleting ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                      Supprimer
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
