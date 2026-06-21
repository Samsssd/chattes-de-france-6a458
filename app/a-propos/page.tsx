import type { Metadata } from "next";
import { Heart, Camera, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "À propos — La Ronronnerie",
  description:
    "Découvrez La Ronronnerie, la communauté dédiée aux photos de chattes.",
};

export default function AboutPage() {
  return (
    <section className="flex flex-1 flex-col">
      <div className="relative overflow-hidden px-6 pb-16 pt-20 sm:pt-28">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-blush via-cream to-cream" />
        <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-rose/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-coral/10 blur-3xl" />

        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-coral shadow-sm ring-1 ring-rose/10 backdrop-blur-sm">
            Notre histoire
          </span>
          <h1 className="text-4xl font-bold leading-tight text-wine sm:text-5xl lg:text-6xl">
            À propos de <span className="text-coral">La Ronronnerie</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
            Un espace doux, bienveillant et résolument féminin pour célébrer
            nos compagnes à moustaches.
          </p>
        </div>
      </div>

      <div className="flex-1 px-6 pb-24">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <FeatureCard
              icon={Camera}
              title="Partage"
              description="Publiez facilement les plus belles photos de votre chatte en quelques clics."
            />
            <FeatureCard
              icon={Heart}
              title="Communauté"
              description="Rejoignez une communauté passionnée par la grâce féline."
            />
            <FeatureCard
              icon={ShieldCheck}
              title="Bienveillance"
              description="Un environnement respectueux où seules les chattes sont les stars."
            />
            <FeatureCard
              icon={Sparkles}
              title="Élégance"
              description="Une interface soignée pour mettre en valeur chaque ronron."
            />
          </div>

          <div className="mt-16 rounded-[2rem] bg-white p-8 shadow-xl shadow-rose/5 ring-1 ring-rose/10 sm:p-12">
            <h2 className="text-2xl font-bold text-wine">
              Pourquoi ce site ?
            </h2>
            <div className="mt-6 space-y-4 text-ink/70">
              <p>
                La Ronronnerie est né d&apos;une envie simple : offrir un
                endroit dédié aux photos de nos chattes. Ici, pas de chiens, pas
                de mâles : seulement la douceur, la curiosité et les ronrons de
                nos compagnes préférées.
              </p>
              <p>
                Que vous souhaitiez montrer les aventures de votre chatte, sa
                pose royale ou simplement son regard de conspiratrice, notre
                plateforme vous permet de le faire dans un cadre élégant et
                bienveillant.
              </p>
              <p>
                Nous croyons que chaque chatte mérite son moment de gloire. Alors
                prenez votre appareil, attendez le bon ronron, et partagez.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/ajouter"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-coral/20 transition hover:bg-rose"
              >
                Partager une photo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-3xl bg-white p-6 text-center shadow-lg shadow-rose/5 ring-1 ring-rose/10 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-rose/10">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blush/50">
        <Icon className="h-7 w-7 text-coral" />
      </div>
      <h3 className="text-lg font-semibold text-wine">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/60">{description}</p>
    </div>
  );
}
