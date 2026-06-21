import Link from "next/link";
import { Heart, Cat } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-rose/20 bg-cream">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 text-lg font-bold text-wine">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-rose to-coral text-white">
                <Cat className="h-4 w-4" />
              </span>
              La Ronronnerie
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-ink/70">
              Un refuge visuel dédié aux chattes. Partagez la douceur, la grâce et les ronrons de
              vos compagnes félines.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-wine">Explorer</h3>
            <ul className="space-y-2 text-sm text-ink/70">
              <li>
                <Link href="/" className="transition-colors hover:text-coral">
                  Dernières chattes
                </Link>
              </li>
              <li>
                <Link href="/ajouter" className="transition-colors hover:text-coral">
                  Ajouter une chatte
                </Link>
              </li>
              <li>
                <Link href="/mes-chattes" className="transition-colors hover:text-coral">
                  Mes chattes
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="transition-colors hover:text-coral">
                  À propos
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-wine">Mentions</h3>
            <ul className="space-y-2 text-sm text-ink/70">
              <li>
                <Link href="/a-propos" className="transition-colors hover:text-coral">
                  Crédits
                </Link>
              </li>
              <li>
                <span className="transition-colors hover:text-coral cursor-pointer">
                  Mentions légales
                </span>
              </li>
              <li>
                <span className="transition-colors hover:text-coral cursor-pointer">
                  Politique de confidentialité
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-rose/10 pt-8 sm:flex-row">
          <p className="text-xs text-ink/50">
            © {currentYear} La Ronronnerie. Tous droits réservés.
          </p>
          <p className="flex items-center gap-1.5 text-xs text-ink/50">
            Fait avec <Heart className="h-3.5 w-3.5 fill-rose text-rose" /> pour les chattes
          </p>
        </div>
      </div>
    </footer>
  );
}
