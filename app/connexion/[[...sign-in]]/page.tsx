import { SignIn } from "@clerk/nextjs";
import { Cat, Heart } from "lucide-react";

export const metadata = {
  title: "Connexion — La Ronronnerie",
  description: "Connectez-vous pour partager les photos de vos chattes.",
};

export default function SignInPage() {
  return (
    <section className="relative flex flex-1 items-center justify-center overflow-hidden px-6 py-24">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-blush via-cream to-rose/10" />
      <div className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-rose/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-20 h-80 w-80 rounded-full bg-coral/10 blur-3xl" />

      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-rose to-coral text-white shadow-lg">
            <Cat className="h-8 w-8" />
          </div>
          <h1 className="font-serif text-3xl font-semibold text-wine">
            Bienvenue
          </h1>
          <p className="mt-2 flex items-center justify-center gap-2 text-sm text-ink/70">
            Connectez-vous pour rejoindre la ronronnerie
            <Heart className="h-3.5 w-3.5 fill-rose text-rose" />
          </p>
        </div>

        <div className="rounded-3xl border border-rose/20 bg-white/80 p-6 shadow-xl shadow-rose/10 backdrop-blur-sm sm:p-8">
          <SignIn
            routing="path"
            path="/connexion"
            signUpUrl="/inscription"
            appearance={{
              elements: {
                card: "shadow-none bg-transparent",
                headerTitle: "text-wine",
                headerSubtitle: "text-ink/70",
                socialButtonsBlockButton:
                  "border-rose/20 hover:bg-rose/5 text-ink",
                formFieldLabel: "text-ink/80",
                formFieldInput:
                  "border-rose/20 focus:border-coral focus:ring-coral",
                formButtonPrimary:
                  "bg-gradient-to-r from-rose to-coral hover:from-coral hover:to-rose text-white",
                footerActionLink: "text-coral hover:text-rose",
                identityPreviewText: "text-ink",
                identityPreviewEditButton: "text-coral",
              },
            }}
          />
        </div>
      </div>
    </section>
  );
}
