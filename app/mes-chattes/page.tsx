"use client";

import { useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { SignedIn, SignedOut } from "@/components/AuthBoundary";
import { motion } from "framer-motion";
import { Heart, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useCatsStore } from "@/lib/stores/useCatsStore";
import { UserCatGrid } from "@/components/UserCatGrid";
import { LoadingState } from "@/components/ui/LoadingState";
import { ErrorState } from "@/components/ui/ErrorState";
import { EmptyState } from "@/components/ui/EmptyState";

export default function MyCatsPage() {
  return (
    <section className="flex flex-1 flex-col">
      <div className="relative overflow-hidden px-6 pb-12 pt-20 sm:pt-28">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-blush via-cream to-cream" />
        <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-rose/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-coral/10 blur-3xl" />

        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-coral shadow-sm ring-1 ring-rose/10 backdrop-blur-sm">
            Votre galerie
          </span>
          <h1 className="text-4xl font-bold leading-tight text-wine sm:text-5xl lg:text-6xl">
            Mes <span className="text-coral">chattes</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
            Retrouvez toutes les photos que vous avez partagées et gérez votre
            collection.
          </p>
        </div>
      </div>

      <div className="flex-1 px-6 pb-24">
        <div className="mx-auto max-w-7xl">
          <SignedIn>
            <MyCatsFeed />
          </SignedIn>
          <SignedOut>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto max-w-md rounded-3xl bg-white p-8 text-center shadow-xl shadow-rose/5 ring-1 ring-rose/10"
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blush/50">
                <Heart className="h-7 w-7 text-coral" />
              </div>
              <h2 className="text-xl font-semibold text-wine">
                Connectez-vous pour voir vos photos
              </h2>
              <p className="mt-3 text-ink/60">
                Accédez à votre galerie personnelle en quelques clics.
              </p>
              <Link
                href={"/connexion"}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-coral/20 transition hover:bg-rose"
              >
                Se connecter
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </SignedOut>
        </div>
      </div>
    </section>
  );
}

function MyCatsFeed() {
  const { user, isLoaded } = useUser();
  const { items, loading, error, fetchUserCats } = useCatsStore();

  useEffect(() => {
    if (user?.id) {
      fetchUserCats(user.id);
    }
  }, [user?.id, fetchUserCats]);

  if (!isLoaded || loading) {
    return (
      <div className="py-16">
        <LoadingState message="Nous cherchons vos compagnes..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-10">
        <ErrorState
          message={error}
          onRetry={() => user?.id && fetchUserCats(user.id)}
        />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="py-10"
      >
        <EmptyState
          title="Votre galerie est vide"
          message="Vous n'avez pas encore partagé de photo. C'est le moment de faire briller votre chatte."
        />
        <div className="mt-8 text-center">
          <Link
            href="/ajouter"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-coral/20 transition hover:bg-rose"
          >
            Ajouter une photo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <p className="mb-8 text-sm font-medium text-ink/60">
        {items.length} {items.length === 1 ? "photo" : "photos"} dans votre
        galerie
      </p>
      <UserCatGrid cats={items} onChange={() => user?.id && fetchUserCats(user.id)} />
    </motion.div>
  );
}
