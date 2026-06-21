"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SignedIn, SignedOut } from "@/components/AuthBoundary";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { createCat } from "@/app/actions/createCat";
import { ImageUpload } from "@/components/ImageUpload";
import { ErrorState } from "@/components/ui/ErrorState";

export default function AddCatPage() {
  return (
    <section className="flex flex-1 flex-col">
      <div className="relative overflow-hidden px-6 pb-12 pt-20 sm:pt-28">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-blush via-cream to-cream" />
        <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-rose/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-coral/10 blur-3xl" />

        <div className="mx-auto max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-coral shadow-sm ring-1 ring-rose/10 backdrop-blur-sm">
            Partager
          </span>
          <h1 className="text-4xl font-bold leading-tight text-wine sm:text-5xl">
            Ajoutez votre <span className="text-coral">chatte</span>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-ink/70">
            Un nom, une petite description et une photo : c&apos;est tout ce
            qu&apos;il faut pour faire rayonner votre compagne préférée.
          </p>
        </div>
      </div>

      <div className="flex-1 px-6 pb-24">
        <div className="mx-auto max-w-xl">
          <SignedIn>
            <AddCatForm />
          </SignedIn>
          <SignedOut>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl bg-white p-8 text-center shadow-xl shadow-rose/5 ring-1 ring-rose/10 sm:p-12"
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blush/50">
                <Heart className="h-7 w-7 text-coral" />
              </div>
              <h2 className="text-xl font-semibold text-wine">
                Connectez-vous pour partager
              </h2>
              <p className="mt-3 text-ink/60">
                Rejoignez la communauté et montrez votre chatte au monde.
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

function AddCatForm() {
  const router = useRouter();
  const [imageUrl, setImageUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!imageUrl) {
      setError("Veuillez d'abord télécharger une photo.");
      return;
    }

    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    formData.set("image_url", imageUrl);

    const result = await createCat(formData);

    setIsSubmitting(false);

    if (!result.success) {
      setError(result.error);
      return;
    }

    setSuccess(true);
    event.currentTarget.reset();
    setImageUrl("");

    setTimeout(() => {
      router.push("/mes-chattes");
    }, 1800);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl bg-white p-6 shadow-xl shadow-rose/5 ring-1 ring-rose/10 sm:p-10"
    >
      <AnimatePresence mode="wait">
        {success ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="flex flex-col items-center py-10 text-center"
          >
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
              <CheckCircle2 className="h-8 w-8 text-emerald-500" />
            </div>
            <h2 className="text-xl font-semibold text-wine">
              Photo publiée avec succès !
            </h2>
            <p className="mt-2 text-ink/60">
              Votre chatte rejoint la communauté. Redirection en cours...
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {error && (
              <ErrorState
                message={error}
                onRetry={() => setError(null)}
              />
            )}

            <div className="space-y-2">
              <label
                htmlFor="name"
                className="text-sm font-semibold text-wine"
              >
                Nom de la chatte
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                maxLength={80}
                placeholder="Ex. Minette, Bella, Luna..."
                className="w-full rounded-xl border border-rose/20 bg-cream px-4 py-3 text-wine placeholder:text-ink/40 focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="description"
                className="text-sm font-semibold text-wine"
              >
                Description
              </label>
              <textarea
                id="description"
                name="description"
                rows={4}
                maxLength={500}
                placeholder="Racontez un peu sa personnalité, ses préférences, son caractère..."
                className="w-full resize-none rounded-xl border border-rose/20 bg-cream px-4 py-3 text-wine placeholder:text-ink/40 focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20"
              />
              <p className="text-right text-xs text-ink/50">
                500 caractères maximum
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-sm font-semibold text-wine">Photo</span>
              <ImageUpload onUpload={setImageUrl} value={imageUrl} />
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !imageUrl}
              className="group flex w-full items-center justify-center gap-2 rounded-full bg-coral py-3.5 text-sm font-semibold text-white shadow-lg shadow-coral/20 transition hover:bg-rose disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-coral" />
                  Publication en cours...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 transition-transform group-hover:rotate-12" />
                  Publier la photo
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
