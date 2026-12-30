import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

export const metadata = {
  title: "Page introuvable — SYNERGIE SARL",
};

export default function NotFound() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center min-h-[60vh] text-center px-4">
      <AlertCircle className="mx-auto h-12 w-12 text-zinc-400" />
      <h1 className="font-titres text-3xl font-bold text-anthracite mt-4 mb-2">
        Page introuvable
      </h1>
      <p className="text-zinc-600 mb-6">
        La page que vous recherchez n’existe pas.
      </p>
      <Button asChild>
        <Link href="/">Retour à l’accueil</Link>
      </Button>
    </div>
  );
}
