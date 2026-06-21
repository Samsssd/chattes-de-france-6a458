"use client";

import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { SignedIn, SignedOut } from "@/components/AuthBoundary";
import { Heart, Menu, X, Cat } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/ajouter", label: "Ajouter" },
  { href: "/mes-chattes", label: "Mes chattes" },
  { href: "/a-propos", label: "À propos" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-rose/20 bg-cream/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2 text-xl font-bold tracking-tight text-wine"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-rose to-coral text-white shadow-md transition-transform group-hover:scale-110">
            <Cat className="h-5 w-5" />
          </span>
          <span className="hidden sm:inline">La Ronronnerie</span>
          <Heart className="h-4 w-4 fill-rose text-rose transition-transform group-hover:scale-125" />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative rounded-full px-4 py-2 text-sm font-medium text-ink/80 transition-colors hover:bg-rose/10 hover:text-wine"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <SignedIn>
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "h-9 w-9 ring-2 ring-rose/30 ring-offset-2",
                },
              }}
            />
          </SignedIn>
          <SignedOut>
            <Link
              href={"/connexion"}
              className="hidden rounded-full bg-wine px-5 py-2.5 text-sm font-semibold text-cream shadow-sm transition-all hover:bg-coral hover:shadow-md md:inline-flex"
            >
              Connexion
            </Link>
          </SignedOut>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-rose/10 text-wine md:hidden"
            aria-label="Ouvrir le menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-rose/10 bg-cream md:hidden"
          >
            <nav className="flex flex-col gap-1 p-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-ink/80 transition-colors hover:bg-rose/10 hover:text-wine"
                >
                  {link.label}
                </Link>
              ))}
              <SignedOut>
                <Link
                  href={"/connexion"}
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 rounded-full bg-wine px-5 py-3 text-center text-sm font-semibold text-cream"
                >
                  Connexion
                </Link>
              </SignedOut>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
