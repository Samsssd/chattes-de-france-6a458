import type { Metadata } from "next";
import { HomeFeed } from "@/components/HomeFeed";

export const metadata: Metadata = {
  title: "Accueil — La Ronronnerie",
  description:
    "Découvrez les dernières chattes partagées par la communauté de La Ronronnerie.",
};

export default function HomePage() {
  return (
    <section className="flex flex-1 flex-col">
      <div className="relative overflow-hidden px-6 pb-12 pt-20 sm:pt-28">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-blush via-cream to-cream" />
        <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-rose/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-coral/10 blur-3xl" />

        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-coral shadow-sm ring-1 ring-rose/10 backdrop-blur-sm">
            Communauté féline
          </span>
          <h1 className="text-4xl font-bold leading-tight text-wine sm:text-5xl lg:text-6xl">
            Les dernières <span className="text-coral">chattes</span> partagées
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
            Plongez dans un univers doux et élégant où chaque photo célèbre la
            grâce, la curiosité et les ronrons de nos compagnes préférées.
          </p>
        </div>
      </div>

      <div className="flex-1 px-6 pb-24">
        <div className="mx-auto max-w-7xl">
          <HomeFeed />
        </div>
      </div>
    </section>
  );
}
